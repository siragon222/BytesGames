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
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { normalizarEstado, obtenerInfoEstado } from '../config/pedidos';
import { TASAS_DOLAR } from '../config/tasasDolar';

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

// Fecha en que el pedido entra a caja: cuando el gestor lo finaliza.
export const fechaVentaMsPedido = (pedido) =>
  convertirMs(pedido?.fechaCompletadoMs) ||
  convertirMs(pedido?.fechaCompletadoISO) ||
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

const normalizarItem = (item = {}) => ({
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
  regalo: String(item.regalo || ''),
  precioUSD: Number(item.precioUSD) || 0,
  cantidad: Math.max(1, Number(item.cantidad) || 1),
  pesoGB: typeof item.pesoGB === 'number' ? item.pesoGB : null,
});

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

  const pedido = {
    uid: String(uid),
    numero,
    cliente: {
      nombre: String(clienteDatos.nombre || '').trim(),
      apellido: String(clienteDatos.apellido || '').trim(),
      correo: String(clienteDatos.correo || '').trim(),
      telefono: String(clienteDatos.telefono || '').trim(),
      pais: String(clienteDatos.pais || '').trim(),
    },
    items,
    totalUSD: Number(datos.totalUSD) || 0,
    totalTexto: String(datos.totalTexto || ''),
    moneda: normalizarMoneda(datos.moneda),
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
    origen: String(datos.origen || 'web'),
    estado: 'en_proceso',
    reembolso: null,
    fechaPagoISO,
    fechaPagoMs,
    fechaCompletadoISO: null,
    fechaCompletadoMs: null,
    fechaReembolsoISO: null,
    fechaReembolsoMs: null,
    gestionadoPor: '',
  };

  // Los serverTimestamp se agregan DESPUÉS de limpiar, porque el
  // limpiador convertía el FieldValue en un objeto plano.
  const ref = await addDoc(collection(base, 'pedidos'), {
    ...limpiarParaFirestore(pedido),
    fechaCreacion: serverTimestamp(),
    fechaActualizacion: serverTimestamp(),
  });

  // Contador del perfil (no es crítico si el doc de usuario aún no existe)
  try {
    await updateDoc(doc(base, 'usuarios', uid), { compras: increment(1) });
  } catch {
    /* se ignora */
  }

  return { id: ref.id, numero };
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
    totalUSD: Number(compra.totalUSD) || 0,
    totalTexto: String(compra.totalTexto || ''),
    moneda,
    unidades:
      Number(compra.unidades) || items.reduce((suma, item) => suma + item.cantidad, 0),
    totalGB: Number(compra.totalGB) || 0,
    metodo: String(compra.metodo || 'WhatsApp'),
    metodoLabel: String(compra.metodo || 'WhatsApp'),
    referencia: String(compra.referencia || ''),
    concepto: '',
    pago: {},
    origen: 'legacy',
    estado,
    reembolso: null,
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

// ---------- Solicitud de reembolso del cliente ----------
export async function solicitarReembolso(pedido, datos = {}) {
  const base = requerirDb();
  if (!pedido?.id) throw new Error('Pedido inválido.');
  const estadoActual = normalizarEstado(pedido.estado);
  if (!['en_proceso', 'completado'].includes(estadoActual)) {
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
    fechaRespuestaISO: null,
    fechaRespuestaMs: null,
    fechaResolucionISO: null,
    fechaResolucionMs: null,
    resueltoPor: '',
  });

  await updateDoc(doc(base, 'pedidos', pedido.id), {
    estado: 'reembolso_en_proceso',
    reembolso,
    fechaActualizacion: serverTimestamp(),
  });

  return reembolso;
}

// ---------- Gestión del administrador ----------
export async function marcarPedidoCompletado(pedido, adminEmail = '') {
  const base = requerirDb();
  if (!pedido?.id) throw new Error('Pedido inválido.');
  const ahora = Date.now();
  const iso = new Date(ahora).toISOString();
  await updateDoc(doc(base, 'pedidos', pedido.id), {
    estado: 'completado',
    fechaCompletadoISO: iso,
    fechaCompletadoMs: ahora,
    gestionadoPor: String(adminEmail || ''),
    fechaActualizacion: serverTimestamp(),
  });
}

export async function aprobarReembolso(pedido, { respuesta = '', adminEmail = '' } = {}) {
  const base = requerirDb();
  if (!pedido?.id) throw new Error('Pedido inválido.');
  const ahora = Date.now();
  const iso = new Date(ahora).toISOString();
  const reembolsoActual = pedido.reembolso && typeof pedido.reembolso === 'object' ? pedido.reembolso : {};
  const reembolso = limpiarParaFirestore({
    ...reembolsoActual,
    estado: 'aprobado',
    respuestaGestor:
      String(respuesta || '').trim() ||
      'Reembolso aprobado. El dinero será devuelto por el mismo método de pago utilizado.',
    fechaRespuestaISO: iso,
    fechaRespuestaMs: ahora,
    fechaResolucionISO: iso,
    fechaResolucionMs: ahora,
    resueltoPor: String(adminEmail || ''),
  });

  await updateDoc(doc(base, 'pedidos', pedido.id), {
    estado: 'reembolsado',
    reembolso,
    fechaReembolsoISO: iso,
    fechaReembolsoMs: ahora,
    gestionadoPor: String(adminEmail || ''),
    fechaActualizacion: serverTimestamp(),
  });
}

export async function rechazarReembolso(pedido, { respuesta = '', adminEmail = '' } = {}) {
  const base = requerirDb();
  if (!pedido?.id) throw new Error('Pedido inválido.');
  const ahora = Date.now();
  const iso = new Date(ahora).toISOString();
  const reembolsoActual = pedido.reembolso && typeof pedido.reembolso === 'object' ? pedido.reembolso : {};
  const estadoAnterior =
    reembolsoActual.estadoAnterior === 'en_proceso' ? 'en_proceso' : 'completado';
  const reembolso = limpiarParaFirestore({
    ...reembolsoActual,
    estado: 'rechazado',
    respuestaGestor:
      String(respuesta || '').trim() ||
      'La solicitud de reembolso fue rechazada después de revisar el pedido.',
    fechaRespuestaISO: iso,
    fechaRespuestaMs: ahora,
    fechaResolucionISO: null,
    fechaResolucionMs: null,
    resueltoPor: String(adminEmail || ''),
  });

  await updateDoc(doc(base, 'pedidos', pedido.id), {
    estado: estadoAnterior,
    reembolso,
    gestionadoPor: String(adminEmail || ''),
    fechaActualizacion: serverTimestamp(),
  });
}

export async function reembolsarPedidoDirecto(pedido, { respuesta = '', adminEmail = '' } = {}) {
  const base = requerirDb();
  if (!pedido?.id) throw new Error('Pedido inválido.');
  const ahora = Date.now();
  const iso = new Date(ahora).toISOString();
  const mensaje =
    String(respuesta || '').trim() ||
    'Reembolso emitido por el equipo de BytesGames. El dinero será devuelto por el mismo método de pago.';
  const reembolso = limpiarParaFirestore({
    estado: 'aprobado',
    motivo: '',
    categoria: 'gestor',
    motivoLabel: 'Reembolso gestionado por administración',
    origen: 'gestor',
    estadoAnterior: 'completado',
    fechaSolicitudISO: iso,
    fechaSolicitudMs: ahora,
    respuestaGestor: mensaje,
    fechaRespuestaISO: iso,
    fechaRespuestaMs: ahora,
    fechaResolucionISO: iso,
    fechaResolucionMs: ahora,
    resueltoPor: String(adminEmail || ''),
  });

  await updateDoc(doc(base, 'pedidos', pedido.id), {
    estado: 'reembolsado',
    reembolso,
    fechaReembolsoISO: iso,
    fechaReembolsoMs: ahora,
    gestionadoPor: String(adminEmail || ''),
    fechaActualizacion: serverTimestamp(),
  });
}

export const etiquetaEstadoPedido = (estado) => obtenerInfoEstado(estado).etiqueta;
