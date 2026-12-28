// ============================================================
//  SISTEMA DE BYTES (moneda de recompensa de BytesGames)
//  Documento de configuración: configuracion/bytes
//  - Cada compra genera Bytes según el % configurado.
//  - El administrador acredita los Bytes al perfil del cliente.
//  - El cliente decide si los usa (checkbox) o los acumula.
//  - Canje limitado por un % máximo del subtotal tras cupón.
// ============================================================
import {
  doc,
  getDoc,
  increment,
  onSnapshot,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { normalizarEstado } from '../config/pedidos';
import { registrarBitacora } from './bitacora';

export const RUTA_CONFIG_BYTES = ['configuracion', 'bytes'];

export const BYTES_POR_DEFECTO = {
  activo: true,
  porcentajeGanancia: 5,
  valorByteUSD: 0.01,
  porcentajeMaximoCanje: 30,
};

const numero = (valor, defecto = 0) => {
  const n = Number(String(valor ?? '').replace(',', '.'));
  return Number.isFinite(n) ? n : defecto;
};

const limitar = (valor, min, max) => Math.min(max, Math.max(min, valor));

const redondear2 = (valor) => Math.round((Number(valor) + Number.EPSILON) * 100) / 100;

export const formatearBytes = (cantidad) => {
  const n = Math.max(0, Math.floor(Number(cantidad) || 0));
  try {
    return n.toLocaleString('es-VE');
  } catch {
    return String(n);
  }
};

export const normalizarConfigBytes = (datos = {}) => ({
  existe: Boolean(datos && (datos.actualizadoISO || datos.actualizadoMs)),
  activo: datos?.activo !== false,
  porcentajeGanancia: limitar(
    numero(datos?.porcentajeGanancia, BYTES_POR_DEFECTO.porcentajeGanancia),
    0,
    100
  ),
  valorByteUSD: limitar(
    numero(datos?.valorByteUSD, BYTES_POR_DEFECTO.valorByteUSD),
    0.0001,
    100
  ),
  porcentajeMaximoCanje: limitar(
    numero(datos?.porcentajeMaximoCanje, BYTES_POR_DEFECTO.porcentajeMaximoCanje),
    0,
    100
  ),
  actualizadoPor: String(datos?.actualizadoPor || ''),
  actualizadoISO: String(datos?.actualizadoISO || ''),
});

// Bytes que genera una compra pagada (en USD) según la configuración.
export const calcularBytesGanados = (totalUSD, config = {}) => {
  const cfg = normalizarConfigBytes(config);
  const total = Math.max(0, Number(totalUSD) || 0);
  if (!cfg.activo || cfg.porcentajeGanancia <= 0 || cfg.valorByteUSD <= 0) return 0;
  const valorBytes = (total * cfg.porcentajeGanancia) / 100;
  return Math.max(0, Math.floor(valorBytes / cfg.valorByteUSD + 1e-9));
};

// Calcula cuántos Bytes puede usar el cliente y el descuento en USD.
// base: subtotal del carrito después del cupón (antes de Bytes).
export const calcularDescuentoBytes = ({
  baseUSD = 0,
  bytesDisponibles = 0,
  config = {},
} = {}) => {
  const cfg = normalizarConfigBytes(config);
  const base = Math.max(0, Number(baseUSD) || 0);
  const valor = cfg.valorByteUSD;
  const disponibles = Math.max(0, Math.floor(Number(bytesDisponibles) || 0));
  const vacio = {
    bytesUsados: 0,
    descuentoUSD: 0,
    maxDescuentoUSD: 0,
    maxBytesUsables: 0,
    valorByteUSD: valor,
    porcentajeMaximoCanje: cfg.porcentajeMaximoCanje,
  };
  if (!cfg.activo || valor <= 0 || base <= 0 || disponibles <= 0) return vacio;

  const maxPorPorcentaje = (base * cfg.porcentajeMaximoCanje) / 100;
  const topeUSD = Math.min(base, maxPorPorcentaje || 0);
  const maxBytesUsables = Math.max(
    0,
    Math.min(disponibles, Math.floor(topeUSD / valor + 1e-9))
  );
  const bytesUsados = maxBytesUsables;
  const descuentoUSD = Math.min(
    base,
    Math.floor(bytesUsados * valor * 100 + 1e-6) / 100
  );
  return {
    bytesUsados,
    descuentoUSD: redondear2(descuentoUSD),
    maxDescuentoUSD: redondear2(Math.min(topeUSD, disponibles * valor)),
    maxBytesUsables,
    valorByteUSD: valor,
    porcentajeMaximoCanje: cfg.porcentajeMaximoCanje,
  };
};

export function suscribirConfigBytes(onData, onError) {
  if (!db) return () => {};
  return onSnapshot(
    doc(db, ...RUTA_CONFIG_BYTES),
    (snap) => onData(normalizarConfigBytes(snap.exists() ? snap.data() : {})),
    (error) => {
      if (typeof onError === 'function') onError(error);
    }
  );
}

export async function guardarConfigBytes(config = {}, adminEmail = '') {
  if (!db) throw new Error('Firebase no está configurado.');
  const normalizada = normalizarConfigBytes(config);
  if (normalizada.porcentajeGanancia < 0 || normalizada.porcentajeGanancia > 100) {
    throw new Error('El porcentaje de ganancia debe estar entre 0 y 100.');
  }
  if (normalizada.valorByteUSD <= 0) {
    throw new Error('El valor de 1 Byte en USD debe ser mayor que 0.');
  }
  if (normalizada.porcentajeMaximoCanje < 0 || normalizada.porcentajeMaximoCanje > 100) {
    throw new Error('El porcentaje máximo de canje debe estar entre 0 y 100.');
  }
  const ahora = Date.now();
  const iso = new Date(ahora).toISOString();
  await setDoc(
    doc(db, ...RUTA_CONFIG_BYTES),
    {
      activo: normalizada.activo,
      porcentajeGanancia: normalizada.porcentajeGanancia,
      valorByteUSD: normalizada.valorByteUSD,
      porcentajeMaximoCanje: normalizada.porcentajeMaximoCanje,
      actualizadoPor: String(adminEmail || ''),
      actualizadoISO: iso,
      actualizadoMs: ahora,
      actualizadoEn: serverTimestamp(),
    },
    { merge: true }
  );
  registrarBitacora({
    accion: 'bytes_config_actualizada',
    entidad: 'configuracion',
    entidadId: 'bytes',
    descripcion: `Configuración de Bytes actualizada: ${normalizada.porcentajeGanancia}% ganancia, ${
      normalizada.porcentajeMaximoCanje
    }% canje máximo, 1 Byte = $${normalizada.valorByteUSD}`,
    adminEmail,
    actorRol: 'admin',
    meta: { ...normalizada },
  }).catch(() => {});
  return normalizarConfigBytes({
    ...normalizada,
    actualizadoISO: iso,
    actualizadoPor: adminEmail,
    actualizadoMs: ahora,
  });
}

// Acredita los Bytes ganados por un pedido al perfil del cliente (admin).
export async function acreditarBytesPedido(pedido, { adminEmail = '' } = {}) {
  if (!db) throw new Error('Firebase no está configurado.');
  if (!pedido?.id) throw new Error('Pedido inválido.');
  const bytes = Math.max(0, Math.floor(Number(pedido.bytesGanados) || 0));
  if (bytes <= 0) throw new Error('Este pedido no tiene Bytes para acreditar.');
  if (pedido.bytesAcreditado) throw new Error('Los Bytes de este pedido ya fueron acreditados.');
  const estado = normalizarEstado(pedido.estado);
  if (estado === 'reembolsado' || estado === 'reembolso_en_proceso') {
    throw new Error('No se pueden acreditar Bytes de un pedido reembolsado o en proceso de reembolso.');
  }
  if (!pedido.uid) throw new Error('El pedido no tiene cliente asociado.');

  const ahora = Date.now();
  const iso = new Date(ahora).toISOString();
  await runTransaction(db, async (tx) => {
    const pedidoRef = doc(db, 'pedidos', pedido.id);
    const pedidoSnap = await tx.get(pedidoRef);
    if (pedidoSnap.exists() && pedidoSnap.data().bytesAcreditado) {
      throw new Error('Los Bytes de este pedido ya fueron acreditados.');
    }
    const usuarioRef = doc(db, 'usuarios', pedido.uid);
    const usuarioSnap = await tx.get(usuarioRef);
    const actuales = Math.max(0, Math.floor(Number(usuarioSnap.data()?.bytes) || 0));
    const datosUsuario = {
      bytes: actuales + bytes,
      bytesActualizadoISO: iso,
    };
    if (!usuarioSnap.exists()) {
      datosUsuario.uid = pedido.uid;
      datosUsuario.nombre = String(pedido.cliente?.nombre || '');
      datosUsuario.email = String(pedido.cliente?.correo || '');
    }
    tx.set(usuarioRef, datosUsuario, { merge: true });
    tx.update(pedidoRef, {
      bytesAcreditado: true,
      bytesAcreditadoPor: String(adminEmail || ''),
      bytesAcreditadoISO: iso,
      bytesAcreditadoMs: ahora,
      fechaActualizacion: serverTimestamp(),
    });
  });

  registrarBitacora({
    accion: 'bytes_acreditados',
    entidad: 'pedido',
    entidadId: pedido.id,
    pedidoId: pedido.id,
    numero: pedido.numero || '',
    descripcion: `Se acreditaron ${bytes} Bytes al cliente por el pedido ${pedido.numero || pedido.id}`,
    adminEmail,
    actorRol: 'admin',
    uid: pedido.uid,
    meta: { bytes, totalUSD: Number(pedido.totalUSD) || 0 },
  }).catch(() => {});

  return { bytes, bytesAcreditadoISO: iso };
}

// Ajuste manual del saldo de Bytes de un cliente (positivo o negativo).
export async function ajustarBytesCliente(uid, { delta = 0, motivo = '', adminEmail = '' } = {}) {
  if (!db) throw new Error('Firebase no está configurado.');
  if (!uid) throw new Error('Cliente inválido.');
  const cantidad = Math.trunc(numero(delta, 0));
  if (!cantidad) throw new Error('Indica una cantidad de Bytes distinta de 0.');
  const razon = String(motivo || '').trim();
  if (razon.length < 3) throw new Error('Indica el motivo del ajuste (mínimo 3 caracteres).');

  const ahora = Date.now();
  const iso = new Date(ahora).toISOString();
  let saldoFinal = 0;
  await runTransaction(db, async (tx) => {
    const usuarioRef = doc(db, 'usuarios', uid);
    const snap = await tx.get(usuarioRef);
    if (!snap.exists()) throw new Error('El perfil del cliente no existe.');
    const actuales = Math.max(0, Math.floor(Number(snap.data()?.bytes) || 0));
    saldoFinal = actuales + cantidad;
    if (saldoFinal < 0) {
      throw new Error(`El cliente solo tiene ${actuales} Bytes; el ajuste dejaría el saldo en negativo.`);
    }
    tx.update(usuarioRef, {
      bytes: saldoFinal,
      bytesActualizadoISO: iso,
      fechaActualizacion: serverTimestamp(),
    });
  });

  registrarBitacora({
    accion: 'bytes_ajuste_manual',
    entidad: 'usuario',
    entidadId: uid,
    descripcion: `Ajuste manual de Bytes (${cantidad > 0 ? '+' : ''}${cantidad}): ${razon}`,
    adminEmail,
    actorRol: 'admin',
    uid,
    meta: { delta: cantidad, saldoFinal, motivo: razon },
  }).catch(() => {});

  return { saldoFinal };
}

// (Compatibilidad) Operación antigua de incremento directo.
export async function sumarBytesUsuario(uid, cantidad) {
  if (!db) throw new Error('Firebase no está configurado.');
  await updateDoc(doc(db, 'usuarios', uid), { bytes: increment(Math.trunc(Number(cantidad) || 0)) });
}

export async function obtenerBytesUsuario(uid) {
  if (!db || !uid) return 0;
  const snap = await getDoc(doc(db, 'usuarios', uid));
  return Math.max(0, Math.floor(Number(snap.data()?.bytes) || 0));
}
