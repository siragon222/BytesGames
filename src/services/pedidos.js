// ============================================================
//  SERVICIO DE PEDIDOS (Firestore)
//  Colección principal: pedidos/{id}
//  Cada pedido guarda una copia completa de la factura para que
//  el panel de gestión pueda verlo y actualizarlo en tiempo real.
//  Las compras antiguas siguen viviendo en
//  usuarios/{uid}/compras y se leen como respaldo (legacy).
// ============================================================
import {
  addDoc,
  collection,
  doc,
  getDocs,
  increment,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from '../config/firebase';
import {
  ESTADOS_PEDIDO,
  ESTADOS_REEMBOLSABLES,
  normalizarEstado,
  obtenerInfoEstado,
} from '../config/pedidos';
import { TASAS_DOLAR } from '../config/tasasDolar';
import { obtenerRegalosItem } from '../utils/regalos';
import { registrarBitacora } from './bitacora';
import { calcularBytesGanados, normalizarConfigBytes } from './bytes';
import {
  enviarCorreoEstadoPedido,
  enviarCorreoPedidoCreado,
  enviarCorreoReembolsoResuelto,
  enviarCorreoSolicitudReembolso,
  notificarAdminNuevoPedido,
  notificarAdminReembolso,
} from './correos';

const requerirDb = () => {
  if (!db) throw new Error('Firebase no está configurado. Revisa GUIA-FIREBASE.md');
  return db;
};

export function generarIdOrden() {
  const ahora = new Date();
  const y = ahora.getFullYear();
  const m = String(ahora.getMonth() + 1).padStart(2, '0');
  const d = String(ahora.getDate()).padStart(2, '0');
  const aleatorio = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `BG-${y}${m}${d}-${aleatorio}`;
}

export const mensajeErrorFirestore = (error, contexto = 'operación') => {
  if (error?.esMensajeUsuario) return error.message;
  const code = error?.code || '';
  const msg = error?.message || String(error || '');
  if (code === 'permission-denied' || /insufficient permissions|permission/i.test(msg)) {
    return 'Firebase rechazó la operación por permisos. Publica las reglas actualizadas de Firestore (archivo firestore.rules) con tu correo autorizado.';
  }
  if (/undefined|unsupported field value/i.test(msg)) {
    return `No se pudo guardar el pedido: contiene un dato inválido (${msg}).`;
  }
  return `No se pudo completar la ${contexto}: ${msg || 'error de conexión'}`;
};

// ---------- Utilidades de fechas ----------
export const convertirMs = (valor) => {
  if (valor === null || valor === undefined) return 0;
  if (typeof valor === 'number') return Number.isFinite(valor) ? valor : 0;
  if (typeof valor === 'string') {
    const ms = Date.parse(valor);
    return Number.isNaN(ms) ? 0 : ms;
  }
  if (valor instanceof Date) return valor.getTime();
  if (typeof valor.toDate === 'function') {
    try {
      return valor.toDate().getTime();
    } catch {
      return 0;
    }
  }
  if (typeof valor.seconds === 'number') return valor.seconds * 1000;
  return 0;
};

export const fechaPagoMsPedido = (pedido) =>
  convertirMs(pedido?.fechaPagoMs) ||
  convertirMs(pedido?.fechaPagoISO) ||
  convertirMs(pedido?.fecha) ||
  convertirMs(pedido?.fechaCreacion) ||
  0;

// Fecha en que el pedido entra a caja: cuando el gestor lo entrega/finaliza.
export const fechaVentaMsPedido = (pedido) =>
  convertirMs(pedido?.fechaCompletadoMs) ||
  convertirMs(pedido?.fechaCompletadoISO) ||
  convertirMs(pedido?.fechaEntregaMs) ||
  convertirMs(pedido?.fechaEntregaISO) ||
  fechaPagoMsPedido(pedido);

// Fecha en que el reembolso sale de caja: cuando se aprueba/resuelve.
export const fechaReembolsoMsPedido = (pedido) =>
  convertirMs(pedido?.fechaReembolsoMs) ||
  convertirMs(pedido?.fechaReembolsoISO) ||
  convertirMs(pedido?.reembolso?.fechaResolucionMs) ||
  convertirMs(pedido?.reembolso?.fechaResolucionISO) ||
  0;

// Quita undefined/null problemáticos y funciones antes de escribir en Firestore.
const limpiarParaFirestore = (valor) => {
  if (valor === undefined) return undefined;
  if (valor === null) return null;
  if (Array.isArray(valor)) {
    return valor.map((v) => {
      if (v === undefined) return null;
      const limpio = limpiarParaFirestore(v);
      return limpio === undefined ? null : limpio;
    });
  }
  if (valor instanceof Date) return valor.toISOString();
  if (typeof valor === 'object') {
    if (typeof valor.toDate === 'function') return valor;
    const salida = {};
    Object.entries(valor).forEach(([clave, v]) => {
      if (v === undefined || typeof v === 'function') return;
      const limpio = limpiarParaFirestore(v);
      if (limpio !== undefined) salida[clave] = limpio;
    });
    return salida;
  }
  return valor;
};

const normalizarItem = (item = {}) => {
  const precioUSD = Number(item.precioUSD) || 0;
  const precioOriginalUSD = Number(item.precioOriginalUSD) || precioUSD;
  const regalos = obtenerRegalosItem(item);
  return {
    key: String(item.key || ''),
    gameId: String(item.gameId ?? ''),
    title: String(item.title || item.nombre || 'Producto'),
    nombre: String(item.nombre || item.title || 'Producto'),
    image: typeof item.image === 'string' ? item.image : '',
    plataforma: String(item.plataforma || ''),
    consola: String(item.consola || ''),
    tipo: String(item.tipo || ''),
    opcion: String(item.opcion || ''),
    idioma: String(item.idioma || ''),
    regalo: regalos.join(', '),
    regalos,
    precioUSD,
    precioOriginalUSD: Math.max(precioOriginalUSD, precioUSD),
    cantidad: Math.max(1, Number(item.cantidad) || 1),
    pesoGB: typeof item.pesoGB === 'number' ? item.pesoGB : null,
  };
};

const normalizarMoneda = (moneda) => {
  if (moneda && typeof moneda === 'object') {
    return {
      code: String(moneda.code || 'USD'),
      symbol: String(moneda.symbol || '$ '),
      factor: Number(moneda.factor) || 1,
    };
  }
  const code = String(moneda || 'USD');
  if (code === 'BS') return { code, symbol: 'Bs ', factor: TASAS_DOLAR.BS };
  if (code === 'COP') return { code, symbol: 'COP ', factor: TASAS_DOLAR.COP };
  return { code: 'USD', symbol: '$ ', factor: 1 };
};

const normalizarComprobante = (comprobante) => {
  if (!comprobante || typeof comprobante !== 'object') return null;
  const url = String(comprobante.url || '').trim();
  const dataUrl = typeof comprobante.dataUrl === 'string' ? comprobante.dataUrl : '';
  const nombreArchivo = String(comprobante.nombreArchivo || '').trim();
  if (!url && !dataUrl && !nombreArchivo) return null;
  return {
    url,
    dataUrl,
    nombreArchivo,
    fechaISO: String(comprobante.fechaISO || new Date().toISOString()),
  };
};

const construirEntradaHistorial = (estado, { adminEmail = '', nota = '', origen = 'sistema' } = {}) => {
  const ahora = Date.now();
  return {
    estado,
    etiqueta: obtenerInfoEstado(estado).etiqueta,
    fechaISO: new Date(ahora).toISOString(),
    fechaMs: ahora,
    adminEmail: String(adminEmail || ''),
    nota: String(nota || ''),
    origen,
  };
};

const datosClienteCompra = (cliente = {}, extra = {}) => ({
  nombre: String(cliente.nombre || '').trim(),
  apellido: String(cliente.apellido || '').trim(),
  correo: String(cliente.correo || '').trim(),
  telefono: String(cliente.telefono || '').trim(),
  pais: String(cliente.pais || '').trim(),
  documento: String(cliente.documento || '').trim(),
  ...extra,
});

// ---------- Crear un pedido nuevo ----------
export async function crearPedido(uid, datos = {}) {
  const base = requerirDb();
  if (!uid) throw new Error('Falta el UID del usuario autenticado.');

  const items = (Array.isArray(datos.items) ? datos.items : []).map(normalizarItem);
  const unidades =
    Number(datos.unidades ?? datos.totalUnidades) ||
    items.reduce((suma, item) => suma + item.cantidad, 0);
  const ahora = Date.now();
  const fechaPagoMs =
    convertirMs(datos.fechaPagoMs) || convertirMs(datos.fechaPagoISO) || ahora;
  const fechaPagoISO = String(datos.fechaPagoISO || new Date(fechaPagoMs).toISOString());
  const numero = String(datos.numero || datos.id || generarIdOrden()).trim();
  const clienteDatos = datos.cliente && typeof datos.cliente === 'object' ? datos.cliente : {};
  const pagoDatos = datos.pago && typeof datos.pago === 'object' ? datos.pago : {};
  const moneda = normalizarMoneda(datos.moneda);
  const subtotalOriginalUSD =
    Number(datos.subtotalOriginalUSD) ||
    items.reduce((suma, i) => suma + i.precioOriginalUSD * i.cantidad, 0) ||
    Number(datos.totalUSD) ||
    0;
  const subtotalUSD =
    Math.max(0, Number(datos.subtotalUSD) || 0) ||
    items.reduce((suma, i) => suma + i.precioUSD * i.cantidad, 0);
  const descuentoUSD = Math.max(0, Number(datos.descuentoUSD) || 0);
  const totalUSD = Math.max(0, Number(datos.totalUSD) || 0);
  const bytesUsadosSolicitados = Math.max(0, Math.floor(Number(datos.bytesUsados) || 0));
  const descuentoBytesUSD =
    bytesUsadosSolicitados > 0
      ? Math.max(0, Math.round((Number(datos.descuentoBytesUSD) || 0) * 100) / 100)
      : 0;
  const ahorroCatalogoUSD = Math.max(
    0,
    Number(datos.ahorroCatalogoUSD) ||
      Math.max(
        0,
        subtotalOriginalUSD - descuentoUSD - descuentoBytesUSD - totalUSD
      )
  );
  const cupon =
    datos.cupon && typeof datos.cupon === 'object' && datos.cupon.codigo
      ? {
          codigo: String(datos.cupon.codigo).toUpperCase(),
          tipo: String(datos.cupon.tipo || ''),
          valor: Number(datos.cupon.valor) || 0,
          descripcion: String(datos.cupon.descripcion || ''),
        }
      : null;

  // Configuración de Bytes vigente al momento de la compra (copia en el pedido).
  const configBytes = normalizarConfigBytes(datos.bytesConfig || {});
  const bytesConfig = {
    activo: configBytes.activo,
    porcentajeGanancia: configBytes.porcentajeGanancia,
    valorByteUSD: configBytes.valorByteUSD,
    porcentajeMaximoCanje: configBytes.porcentajeMaximoCanje,
  };
  const bytesGanados = calcularBytesGanados(totalUSD, configBytes);

  if (bytesUsadosSolicitados > 0) {
    if (!configBytes.activo) {
      const err = new Error('El programa de Bytes no está activo en este momento.');
      err.esMensajeUsuario = true;
      throw err;
    }
    if (descuentoBytesUSD <= 0 || bytesUsadosSolicitados * configBytes.valorByteUSD + 0.01 < descuentoBytesUSD) {
      const err = new Error('El descuento por Bytes no es válido. Vuelve a intentarlo.');
      err.esMensajeUsuario = true;
      throw err;
    }
    if (descuentoBytesUSD > subtotalUSD - descuentoUSD + 0.001) {
      const err = new Error('El descuento por Bytes supera el total del pedido.');
      err.esMensajeUsuario = true;
      throw err;
    }
  }

  const estadoInicial = 'pago_por_verificar';
  const notasCreacion = [];
  if (datos.cupon && cupon) notasCreacion.push(`cupón ${cupon.codigo}`);
  if (bytesUsadosSolicitados > 0) notasCreacion.push(`${bytesUsadosSolicitados} Bytes`);
  const historialInicial = [
    construirEntradaHistorial(estadoInicial, {
      nota: notasCreacion.length
        ? `Pedido creado desde la tienda con ${notasCreacion.join(' y ')}.`
        : 'Pedido creado desde la tienda.',
      origen: 'cliente',
    }),
  ];

  const pedido = {
    uid: String(uid),
    numero,
    cliente: {
      nombre: String(clienteDatos.nombre || '').trim(),
      apellido: String(clienteDatos.apellido || '').trim(),
      correo: String(clienteDatos.correo || '').trim(),
      telefono: String(clienteDatos.telefono || '').trim(),
      documento: String(clienteDatos.documento || '').trim(),
      pais: String(clienteDatos.pais || '').trim(),
    },
    items,
    subtotalUSD,
    subtotalOriginalUSD,
    ahorroCatalogoUSD,
    descuentoUSD,
    descuentoBytesUSD,
    bytesUsados: bytesUsadosSolicitados,
    bytesGanados,
    bytesConfig,
    bytesAcreditado: false,
    bytesAcreditadoPor: '',
    bytesAcreditadoISO: null,
    bytesAcreditadoMs: null,
    bytesRestituidos: false,
    bytesRestituidosISO: null,
    bytesRestituidosMs: null,
    cupon,
    totalUSD,
    totalTexto: String(datos.totalTexto || ''),
    moneda,
    tasaCambio: {
      code: moneda.code,
      symbol: moneda.symbol,
      factor: moneda.factor,
    },
    unidades,
    totalGB: Number(datos.totalGB) || 0,
    metodo: String(datos.metodo || ''),
    metodoId: String(datos.metodoId || ''),
    referencia: String(datos.referencia || pagoDatos.referencia || ''),
    concepto: String(datos.concepto || pagoDatos.concepto || ''),
    pago: {
      entidad: String(pagoDatos.entidad || ''),
      titular: String(pagoDatos.titular || ''),
      cuenta: String(pagoDatos.cuenta || ''),
      tipoCuenta: String(pagoDatos.tipoCuenta || ''),
      banco: String(pagoDatos.banco || ''),
      referencia: String(pagoDatos.referencia || datos.referencia || ''),
      concepto: String(pagoDatos.concepto || datos.concepto || ''),
      fecha: String(pagoDatos.fecha || fechaPagoISO),
    },
    comprobante: normalizarComprobante(datos.comprobante),
    origen: String(datos.origen || 'web'),
    estado: estadoInicial,
    historialEstados: historialInicial,
    reembolso: null,
    asignadoA: '',
    asignadoNombre: '',
    fechaAsignacionISO: null,
    fechaAsignacionMs: null,
    notasInternas: [],
    fechaPagoISO,
    fechaPagoMs,
    fechaCompletadoISO: null,
    fechaCompletadoMs: null,
    fechaEntregaISO: null,
    fechaEntregaMs: null,
    fechaReembolsoISO: null,
    fechaReembolsoMs: null,
    gestionadoPor: '',
  };

  const pedidoRef = doc(collection(base, 'pedidos'));
  const usuarioRef = doc(base, 'usuarios', uid);

  try {
    await runTransaction(base, async (tx) => {
      const usuarioSnap = await tx.get(usuarioRef);
      const perfilActual = usuarioSnap.exists() ? usuarioSnap.data() : {};
      const bytesDisponibles = Math.max(0, Math.floor(Number(perfilActual.bytes) || 0));
      if (bytesUsadosSolicitados > bytesDisponibles) {
        throw new Error(`BYTES_INSUFICIENTES:${bytesDisponibles}`);
      }

      // Los serverTimestamp se agregan DESPUÉS de limpiar, porque el
      // limpiador convertía el FieldValue en un objeto plano.
      tx.set(pedidoRef, {
        ...limpiarParaFirestore(pedido),
        fechaCreacion: serverTimestamp(),
        fechaActualizacion: serverTimestamp(),
      });

      const datosPerfil = {
        compras: increment(1),
        datosCompra: datosClienteCompra(clienteDatos, {
          metodoPago: String(datos.metodoId || ''),
          actualizadoISO: fechaPagoISO,
        }),
      };
      if (bytesUsadosSolicitados > 0) {
        datosPerfil.bytes = bytesDisponibles - bytesUsadosSolicitados;
        datosPerfil.bytesActualizadoISO = fechaPagoISO;
      }
      if (usuarioSnap.exists()) {
        tx.update(usuarioRef, datosPerfil);
      } else {
        tx.set(
          usuarioRef,
          {
            uid: String(uid),
            nombre: String(clienteDatos.nombre || '').trim(),
            email: String(clienteDatos.correo || '').trim(),
            bytes: 0,
            ...datosPerfil,
          },
          { merge: true }
        );
      }
    });
  } catch (error) {
    const msg = error?.message || '';
    if (msg.includes('BYTES_INSUFICIENTES')) {
      const disponibles = msg.split(':')[1] || '0';
      const err = new Error(
        `No tienes Bytes suficientes para aplicar ese descuento (saldo actual: ${disponibles} Bytes). Desmarca “Usar mis Bytes” o vuelve a intentarlo.`
      );
      err.esMensajeUsuario = true;
      throw err;
    }
    throw error;
  }

  const pedidoGuardado = { ...pedido, id: pedidoRef.id };
  // Correos transaccionales y aviso al equipo (no bloquean la compra)
  enviarCorreoPedidoCreado(pedidoGuardado).catch(() => {});
  notificarAdminNuevoPedido(pedidoGuardado).catch(() => {});
  registrarBitacora({
    accion: 'pedido_creado',
    entidad: 'pedido',
    entidadId: pedidoRef.id,
    pedidoId: pedidoRef.id,
    numero,
    descripcion: `Pedido ${numero} creado desde la tienda por ${pedido.cliente.nombre} ${pedido.cliente.apellido}`.trim(),
    adminEmail: pedido.cliente.correo,
    actorRol: 'cliente',
    uid: String(uid),
    meta: {
      totalUSD: pedido.totalUSD,
      metodo: pedido.metodo,
      bytesUsados: bytesUsadosSolicitados,
      descuentoBytesUSD,
      bytesGanados,
    },
  }).catch(() => {});

  return { id: pedidoRef.id, numero, pedido: pedidoGuardado };
}

// ---------- Pedidos del usuario (tiempo real) ----------
export function suscribirPedidosUsuario(uid, onData, onError) {
  const base = requerirDb();
  const q = query(collection(base, 'pedidos'), where('uid', '==', uid));
  return onSnapshot(
    q,
    (snap) => onData(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError
  );
}

// ---------- Compras antiguas (respaldo de solo lectura) ----------
const normalizarCompraLegacy = (compra) => {
  const fechaMs =
    convertirMs(compra.fechaPagoMs) ||
    convertirMs(compra.fecha) ||
    convertirMs(compra.fechaCreacion) ||
    0;
  const estado = normalizarEstado(compra.estado || 'pagado');
  const moneda = normalizarMoneda(compra.moneda);
  const items = (Array.isArray(compra.items) ? compra.items : []).map((item) =>
    normalizarItem({
      ...item,
      title: item.title || item.nombre,
      precioUSD: item.precioUSD,
      cantidad: item.cantidad,
    })
  );

  return {
    id: `legacy_${compra.id}`,
    legacy: true,
    uid: compra.uid || '',
    numero:
      compra.numero ||
      compra.referencia ||
      (compra.id ? `#${String(compra.id).slice(0, 8).toUpperCase()}` : 'Pedido anterior'),
    cliente: {
      nombre: String(compra.cliente || ''),
      apellido: '',
      correo: String(compra.correo || ''),
      telefono: String(compra.telefono || ''),
      pais: String(compra.pais || ''),
    },
    items,
    subtotalOriginalUSD: Number(compra.subtotalOriginalUSD) || Number(compra.totalUSD) || 0,
    ahorroCatalogoUSD: Number(compra.ahorroCatalogoUSD) || 0,
    descuentoUSD: Number(compra.descuentoUSD) || 0,
    cupon: compra.cupon || null,
    totalUSD: Number(compra.totalUSD) || 0,
    totalTexto: String(compra.totalTexto || ''),
    moneda,
    tasaCambio: moneda,
    unidades:
      Number(compra.unidades) || items.reduce((suma, item) => suma + item.cantidad, 0),
    totalGB: Number(compra.totalGB) || 0,
    metodo: String(compra.metodo || 'WhatsApp'),
    metodoLabel: String(compra.metodo || 'WhatsApp'),
    referencia: String(compra.referencia || ''),
    concepto: '',
    pago: {},
    comprobante: null,
    origen: 'legacy',
    estado,
    historialEstados: [],
    reembolso: null,
    notasInternas: [],
    asignadoA: '',
    fechaPagoISO: fechaMs ? new Date(fechaMs).toISOString() : '',
    fechaPagoMs: fechaMs,
    fechaCompletadoISO: fechaMs ? new Date(fechaMs).toISOString() : '',
    fechaCompletadoMs: fechaMs,
    fechaReembolsoISO: '',
    fechaReembolsoMs: 0,
    gestionadoPor: '',
  };
};

export async function obtenerComprasLegacy(uid) {
  const base = requerirDb();
  const q = query(collection(base, 'usuarios', uid, 'compras'), orderBy('fecha', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => normalizarCompraLegacy({ id: d.id, ...d.data() }));
}

// ---------- Tiempo real para el panel de gestión ----------
export function suscribirTodosPedidos(onData, onError) {
  const base = requerirDb();
  return onSnapshot(
    collection(base, 'pedidos'),
    (snap) => onData(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError
  );
}

export function suscribirClientes(onData, onError) {
  const base = requerirDb();
  return onSnapshot(
    collection(base, 'usuarios'),
    (snap) =>
      onData(
        snap.docs.map((d) => {
          const datos = d.data();
          return { ...datos, id: d.id, uid: datos.uid || d.id };
        })
      ),
    onError
  );
}

// ---------- Comprobante de pago del cliente ----------
export async function actualizarComprobantePedido(pedido, comprobante) {
  const base = requerirDb();
  if (!pedido?.id) throw new Error('Pedido inválido.');
  const normalizado = normalizarComprobante({
    ...comprobante,
    fechaISO: new Date().toISOString(),
  });
  if (!normalizado) throw new Error('Indica una URL o adjunta una captura del comprobante.');
  await updateDoc(doc(base, 'pedidos', pedido.id), {
    comprobante: limpiarParaFirestore(normalizado),
    fechaActualizacion: serverTimestamp(),
  });
  return normalizado;
}

// ---------- Solicitud de reembolso del cliente ----------
export async function solicitarReembolso(pedido, datos = {}) {
  const base = requerirDb();
  if (!pedido?.id) throw new Error('Pedido inválido.');
  const estadoActual = normalizarEstado(pedido.estado);
  if (!ESTADOS_REEMBOLSABLES.includes(estadoActual)) {
    throw new Error('Este pedido ya tiene un reembolso en gestión o ya fue reembolsado.');
  }

  const ahora = Date.now();
  const iso = new Date(ahora).toISOString();
  const reembolso = limpiarParaFirestore({
    estado: 'en_proceso',
    motivo: String(datos.motivo || '').trim(),
    categoria: String(datos.categoria || 'otro'),
    motivoLabel: String(datos.motivoLabel || ''),
    origen: 'cliente',
    estadoAnterior: estadoActual,
    fechaSolicitudISO: iso,
    fechaSolicitudMs: ahora,
    respuestaGestor: '',
    motivoResolucion: '',
    aprobadoPor: '',
    comprobanteReembolso: null,
    fechaRespuestaISO: null,
    fechaRespuestaMs: null,
    fechaResolucionISO: null,
    fechaResolucionMs: null,
    resueltoPor: '',
  });
  const historial = Array.isArray(pedido.historialEstados) ? pedido.historialEstados : [];

  await updateDoc(doc(base, 'pedidos', pedido.id), {
    estado: 'reembolso_en_proceso',
    reembolso,
    historialEstados: [
      ...historial,
      construirEntradaHistorial('reembolso_en_proceso', {
        nota: `Solicitud del cliente: ${reembolso.motivoLabel || 'reembolso'}.`,
        origen: 'cliente',
      }),
    ],
    fechaActualizacion: serverTimestamp(),
  });

  enviarCorreoSolicitudReembolso({ ...pedido, estado: 'reembolso_en_proceso', reembolso }).catch(
    () => {}
  );
  notificarAdminReembolso({ ...pedido, estado: 'reembolso_en_proceso', reembolso }).catch(() => {});
  registrarBitacora({
    accion: 'solicitud_reembolso',
    entidad: 'pedido',
    entidadId: pedido.id,
    pedidoId: pedido.id,
    numero: pedido.numero || '',
    descripcion: `El cliente solicitó reembolso del pedido ${pedido.numero || pedido.id}: ${
      reembolso.motivoLabel || 'otro motivo'
    }`,
    adminEmail: pedido.cliente?.correo || '',
    actorRol: 'cliente',
    uid: pedido.uid || '',
  }).catch(() => {});

  return reembolso;
}

// ---------- Flujo de verificación de pago (administrador) ----------
export async function actualizarEstadoPedido(
  pedido,
  nuevoEstado,
  { adminEmail = '', nota = '' } = {}
) {
  const base = requerirDb();
  if (!pedido?.id) throw new Error('Pedido inválido.');
  if (!ESTADOS_PEDIDO[nuevoEstado]) throw new Error('Estado de pedido inválido.');
  if (['reembolso_en_proceso', 'reembolsado'].includes(nuevoEstado)) {
    throw new Error('Los estados de reembolso se gestionan desde sus acciones propias.');
  }

  const ahora = Date.now();
  const iso = new Date(ahora).toISOString();
  const historial = Array.isArray(pedido.historialEstados) ? pedido.historialEstados : [];
  const entrada = construirEntradaHistorial(nuevoEstado, {
    adminEmail,
    nota: String(nota || '').trim() || `Estado actualizado a ${obtenerInfoEstado(nuevoEstado).etiqueta}.`,
    origen: 'gestor',
  });

  const cambios = {
    estado: nuevoEstado,
    historialEstados: [...historial, entrada],
    gestionadoPor: String(adminEmail || ''),
    fechaActualizacion: serverTimestamp(),
  };
  if (nuevoEstado === 'entregado' || nuevoEstado === 'completado') {
    cambios.fechaCompletadoISO = iso;
    cambios.fechaCompletadoMs = ahora;
    cambios.fechaEntregaISO = iso;
    cambios.fechaEntregaMs = ahora;
  }
  if (nuevoEstado === 'en_entrega') {
    cambios.fechaEntregaISO = iso;
    cambios.fechaEntregaMs = ahora;
  }

  await updateDoc(doc(base, 'pedidos', pedido.id), cambios);

  const actualizado = { ...pedido, estado: nuevoEstado, historialEstados: [...historial, entrada] };
  enviarCorreoEstadoPedido(actualizado, nuevoEstado, nota).catch(() => {});
  registrarBitacora({
    accion: 'cambio_estado',
    entidad: 'pedido',
    entidadId: pedido.id,
    pedidoId: pedido.id,
    numero: pedido.numero || '',
    descripcion: `Pedido ${pedido.numero || pedido.id}: ${obtenerInfoEstado(
      pedido.estado
    ).etiqueta} → ${obtenerInfoEstado(nuevoEstado).etiqueta}`,
    adminEmail,
    actorRol: 'admin',
    meta: { estadoAnterior: normalizarEstado(pedido.estado), estadoNuevo: nuevoEstado, nota },
  }).catch(() => {});

  return actualizado;
}

// Se conserva por compatibilidad con llamadas anteriores.
export async function marcarPedidoCompletado(pedido, adminEmail = '', nota = '') {
  return actualizarEstadoPedido(pedido, 'entregado', { adminEmail, nota });
}

export async function asignarPedido(pedido, { asignadoA = '', asignadoNombre = '', adminEmail = '' } = {}) {
  const base = requerirDb();
  if (!pedido?.id) throw new Error('Pedido inválido.');
  const ahora = Date.now();
  const destino = String(asignadoA || '').trim();
  await updateDoc(doc(base, 'pedidos', pedido.id), {
    asignadoA: destino,
    asignadoNombre: destino ? String(asignadoNombre || destino) : '',
    fechaAsignacionISO: destino ? new Date(ahora).toISOString() : null,
    fechaAsignacionMs: destino ? ahora : null,
    fechaActualizacion: serverTimestamp(),
  });
  registrarBitacora({
    accion: 'asignar_pedido',
    entidad: 'pedido',
    entidadId: pedido.id,
    pedidoId: pedido.id,
    numero: pedido.numero || '',
    descripcion: destino
      ? `Pedido ${pedido.numero || pedido.id} asignado a ${destino}`
      : `Pedido ${pedido.numero || pedido.id} quedó sin asignar`,
    adminEmail,
    actorRol: 'admin',
    meta: { asignadoA: destino },
  }).catch(() => {});
  return destino;
}

export async function agregarNotaInterna(pedido, { texto = '', adminEmail = '' } = {}) {
  const base = requerirDb();
  if (!pedido?.id) throw new Error('Pedido inválido.');
  const limpio = String(texto || '').trim();
  if (limpio.length < 2) throw new Error('Escribe una nota interna antes de guardarla.');
  const ahora = Date.now();
  const notas = Array.isArray(pedido.notasInternas) ? pedido.notasInternas : [];
  const nota = {
    id: `nota_${ahora}_${Math.random().toString(36).slice(2, 6)}`,
    texto: limpio,
    autor: String(adminEmail || ''),
    fechaISO: new Date(ahora).toISOString(),
    fechaMs: ahora,
  };
  await updateDoc(doc(base, 'pedidos', pedido.id), {
    notasInternas: [...notas, nota],
    fechaActualizacion: serverTimestamp(),
  });
  registrarBitacora({
    accion: 'nota_interna',
    entidad: 'pedido',
    entidadId: pedido.id,
    pedidoId: pedido.id,
    numero: pedido.numero || '',
    descripcion: `Nota interna agregada al pedido ${pedido.numero || pedido.id}`,
    adminEmail,
    actorRol: 'admin',
    meta: { nota: limpio.slice(0, 200) },
  }).catch(() => {});
  return nota;
}

// ---------- Reembolsos (doble control) ----------
// Lee (dentro de una transacción) si el pedido tiene Bytes usados que deban
// devolverse al cliente. Devuelve también las referencias para actualizar.
const leerRestitucionBytes = async (tx, base, pedidoId, pedidoRespaldo = {}) => {
  const pedidoRef = doc(base, 'pedidos', pedidoId);
  const pedidoSnap = await tx.get(pedidoRef);
  const actual = pedidoSnap.exists() ? pedidoSnap.data() : pedidoRespaldo;
  const bytesUsados = Math.max(0, Math.floor(Number(actual?.bytesUsados) || 0));
  const uid = String(actual?.uid || pedidoRespaldo?.uid || '');
  const restituir = bytesUsados > 0 && !actual?.bytesRestituidos && Boolean(uid);
  let usuarioRef = null;
  let usuarioSnap = null;
  if (restituir) {
    usuarioRef = doc(base, 'usuarios', uid);
    usuarioSnap = await tx.get(usuarioRef);
  }
  return {
    actual,
    pedidoRef,
    uid,
    bytesUsados,
    restituir,
    usuarioRef,
    usuarioSnap,
  };
};

// Aplica la devolución de Bytes al perfil y devuelve los campos para el pedido.
const aplicarRestitucionBytes = (tx, datos, { iso, ahora, cliente = {} }) => {
  if (!datos?.restituir || !datos.usuarioRef) {
    return { bytesRestituidos: 0, camposPedido: {} };
  }
  const perfil = datos.usuarioSnap?.exists() ? datos.usuarioSnap.data() : {};
  const saldoActual = Math.max(0, Math.floor(Number(perfil.bytes) || 0));
  const datosUsuario = {
    bytes: saldoActual + datos.bytesUsados,
    bytesActualizadoISO: iso,
  };
  if (!datos.usuarioSnap?.exists()) {
    datosUsuario.uid = datos.uid;
    datosUsuario.nombre = String(cliente?.nombre || '');
    datosUsuario.email = String(cliente?.correo || '');
  }
  tx.set(datos.usuarioRef, datosUsuario, { merge: true });
  return {
    bytesRestituidos: datos.bytesUsados,
    camposPedido: {
      bytesRestituidos: true,
      bytesRestituidosCantidad: datos.bytesUsados,
      bytesRestituidosISO: iso,
      bytesRestituidosMs: ahora,
    },
  };
};

const normalizarComprobanteReembolso = (comprobante) => {
  if (!comprobante || typeof comprobante !== 'object') return null;
  const url = String(comprobante.url || '').trim();
  const dataUrl = typeof comprobante.dataUrl === 'string' ? comprobante.dataUrl : '';
  const nombreArchivo = String(comprobante.nombreArchivo || '').trim();
  if (!url && !dataUrl && !nombreArchivo) return null;
  return { url, dataUrl, nombreArchivo, fechaISO: new Date().toISOString() };
};

export async function aprobarReembolso(
  pedido,
  { respuesta = '', motivo = '', adminEmail = '', comprobante = null } = {}
) {
  const base = requerirDb();
  if (!pedido?.id) throw new Error('Pedido inválido.');
  const motivoLimpio = String(motivo || '').trim();
  if (motivoLimpio.length < 5) {
    throw new Error('El motivo de la resolución es obligatorio (mínimo 5 caracteres).');
  }
  const ahora = Date.now();
  const iso = new Date(ahora).toISOString();
  const reembolsoActual = pedido.reembolso && typeof pedido.reembolso === 'object' ? pedido.reembolso : {};
  const reembolso = limpiarParaFirestore({
    ...reembolsoActual,
    estado: 'aprobado',
    motivoResolucion: motivoLimpio,
    aprobadoPor: String(adminEmail || ''),
    comprobanteReembolso: normalizarComprobanteReembolso(comprobante),
    respuestaGestor:
      String(respuesta || '').trim() ||
      'Reembolso aprobado. El dinero será devuelto por el mismo método de pago utilizado.',
    fechaRespuestaISO: iso,
    fechaRespuestaMs: ahora,
    fechaResolucionISO: iso,
    fechaResolucionMs: ahora,
    resueltoPor: String(adminEmail || ''),
  });
  const historial = Array.isArray(pedido.historialEstados) ? pedido.historialEstados : [];
  let bytesRestituidos = 0;

  await runTransaction(base, async (tx) => {
    const datosBytes = await leerRestitucionBytes(tx, base, pedido.id, pedido);
    const restitucion = aplicarRestitucionBytes(tx, datosBytes, {
      iso,
      ahora,
      cliente: pedido.cliente,
    });
    bytesRestituidos = restitucion.bytesRestituidos;
    tx.update(datosBytes.pedidoRef, {
      estado: 'reembolsado',
      reembolso,
      historialEstados: [
        ...historial,
        construirEntradaHistorial('reembolsado', {
          adminEmail,
          nota: `Reembolso aprobado. Motivo: ${motivoLimpio}`,
          origen: 'gestor',
        }),
      ],
      fechaReembolsoISO: iso,
      fechaReembolsoMs: ahora,
      gestionadoPor: String(adminEmail || ''),
      fechaActualizacion: serverTimestamp(),
      ...restitucion.camposPedido,
    });
  });

  const actualizado = {
    ...pedido,
    estado: 'reembolsado',
    reembolso,
    ...(bytesRestituidos > 0
      ? {
          bytesRestituidos: true,
          bytesRestituidosCantidad: bytesRestituidos,
          bytesRestituidosISO: iso,
          bytesRestituidosMs: ahora,
        }
      : {}),
  };
  enviarCorreoReembolsoResuelto(actualizado, 'aprobado').catch(() => {});
  registrarBitacora({
    accion: 'reembolso_aprobado',
    entidad: 'pedido',
    entidadId: pedido.id,
    pedidoId: pedido.id,
    numero: pedido.numero || '',
    descripcion: `Reembolso aprobado del pedido ${pedido.numero || pedido.id}. Motivo: ${motivoLimpio}`,
    adminEmail,
    actorRol: 'admin',
    meta: {
      motivo: motivoLimpio,
      montoUSD: Number(pedido.totalUSD) || 0,
      conComprobante: Boolean(reembolso.comprobanteReembolso),
      bytesRestituidos,
    },
  }).catch(() => {});
}

export async function rechazarReembolso(
  pedido,
  { respuesta = '', motivo = '', adminEmail = '' } = {}
) {
  const base = requerirDb();
  if (!pedido?.id) throw new Error('Pedido inválido.');
  const motivoLimpio = String(motivo || '').trim();
  if (motivoLimpio.length < 5) {
    throw new Error('Indica el motivo del rechazo (mínimo 5 caracteres).');
  }
  const ahora = Date.now();
  const iso = new Date(ahora).toISOString();
  const reembolsoActual = pedido.reembolso && typeof pedido.reembolso === 'object' ? pedido.reembolso : {};
  const anterior = normalizarEstado(reembolsoActual.estadoAnterior || 'entregado');
  const estadoAnterior = ESTADOS_REEMBOLSABLES.includes(anterior) ? anterior : 'entregado';
  const reembolso = limpiarParaFirestore({
    ...reembolsoActual,
    estado: 'rechazado',
    motivoResolucion: motivoLimpio,
    aprobadoPor: String(adminEmail || ''),
    respuestaGestor:
      String(respuesta || '').trim() ||
      'La solicitud de reembolso fue rechazada después de revisar el pedido.',
    fechaRespuestaISO: iso,
    fechaRespuestaMs: ahora,
    fechaResolucionISO: null,
    fechaResolucionMs: null,
    resueltoPor: String(adminEmail || ''),
  });
  const historial = Array.isArray(pedido.historialEstados) ? pedido.historialEstados : [];

  await updateDoc(doc(base, 'pedidos', pedido.id), {
    estado: estadoAnterior,
    reembolso,
    historialEstados: [
      ...historial,
      construirEntradaHistorial(estadoAnterior, {
        adminEmail,
        nota: `Solicitud de reembolso rechazada. Motivo: ${motivoLimpio}`,
        origen: 'gestor',
      }),
    ],
    gestionadoPor: String(adminEmail || ''),
    fechaActualizacion: serverTimestamp(),
  });

  enviarCorreoReembolsoResuelto({ ...pedido, estado: estadoAnterior, reembolso }, 'rechazado').catch(
    () => {}
  );
  registrarBitacora({
    accion: 'reembolso_rechazado',
    entidad: 'pedido',
    entidadId: pedido.id,
    pedidoId: pedido.id,
    numero: pedido.numero || '',
    descripcion: `Solicitud de reembolso rechazada para el pedido ${pedido.numero || pedido.id}. Motivo: ${motivoLimpio}`,
    adminEmail,
    actorRol: 'admin',
    meta: { motivo: motivoLimpio, estadoRestaurado: estadoAnterior },
  }).catch(() => {});
}

export async function reembolsarPedidoDirecto(
  pedido,
  { respuesta = '', motivo = '', adminEmail = '', comprobante = null } = {}
) {
  const base = requerirDb();
  if (!pedido?.id) throw new Error('Pedido inválido.');
  const motivoLimpio = String(motivo || '').trim();
  if (motivoLimpio.length < 5) {
    throw new Error('El motivo del reembolso directo es obligatorio (mínimo 5 caracteres).');
  }
  const ahora = Date.now();
  const iso = new Date(ahora).toISOString();
  const mensaje =
    String(respuesta || '').trim() ||
    'Reembolso emitido por el equipo de BytesGames. El dinero será devuelto por el mismo método de pago.';
  const reembolso = limpiarParaFirestore({
    estado: 'aprobado',
    motivo: motivoLimpio,
    categoria: 'gestor',
    motivoLabel: 'Reembolso gestionado por administración',
    motivoResolucion: motivoLimpio,
    origen: 'gestor',
    estadoAnterior: normalizarEstado(pedido.estado),
    fechaSolicitudISO: iso,
    fechaSolicitudMs: ahora,
    respuestaGestor: mensaje,
    aprobadoPor: String(adminEmail || ''),
    comprobanteReembolso: normalizarComprobanteReembolso(comprobante),
    fechaRespuestaISO: iso,
    fechaRespuestaMs: ahora,
    fechaResolucionISO: iso,
    fechaResolucionMs: ahora,
    resueltoPor: String(adminEmail || ''),
  });
  const historial = Array.isArray(pedido.historialEstados) ? pedido.historialEstados : [];
  let bytesRestituidos = 0;

  await runTransaction(base, async (tx) => {
    const datosBytes = await leerRestitucionBytes(tx, base, pedido.id, pedido);
    const restitucion = aplicarRestitucionBytes(tx, datosBytes, {
      iso,
      ahora,
      cliente: pedido.cliente,
    });
    bytesRestituidos = restitucion.bytesRestituidos;
    tx.update(datosBytes.pedidoRef, {
      estado: 'reembolsado',
      reembolso,
      historialEstados: [
        ...historial,
        construirEntradaHistorial('reembolsado', {
          adminEmail,
          nota: `Reembolso directo emitido. Motivo: ${motivoLimpio}`,
          origen: 'gestor',
        }),
      ],
      fechaReembolsoISO: iso,
      fechaReembolsoMs: ahora,
      gestionadoPor: String(adminEmail || ''),
      fechaActualizacion: serverTimestamp(),
      ...restitucion.camposPedido,
    });
  });

  const actualizado = {
    ...pedido,
    estado: 'reembolsado',
    reembolso,
    ...(bytesRestituidos > 0
      ? {
          bytesRestituidos: true,
          bytesRestituidosCantidad: bytesRestituidos,
          bytesRestituidosISO: iso,
          bytesRestituidosMs: ahora,
        }
      : {}),
  };
  enviarCorreoReembolsoResuelto(actualizado, 'aprobado').catch(() => {});
  registrarBitacora({
    accion: 'reembolso_directo',
    entidad: 'pedido',
    entidadId: pedido.id,
    pedidoId: pedido.id,
    numero: pedido.numero || '',
    descripcion: `Reembolso directo emitido para el pedido ${pedido.numero || pedido.id}. Motivo: ${motivoLimpio}`,
    adminEmail,
    actorRol: 'admin',
    meta: {
      motivo: motivoLimpio,
      montoUSD: Number(pedido.totalUSD) || 0,
      conComprobante: Boolean(reembolso.comprobanteReembolso),
      bytesRestituidos,
    },
  }).catch(() => {});
}

export const etiquetaEstadoPedido = (estado) => obtenerInfoEstado(estado).etiqueta;
