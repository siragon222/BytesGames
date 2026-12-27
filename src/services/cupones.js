// ============================================================
//  CUPONES Y PROMOCIONES (Firestore)
//  Colección: cupones/{CODIGO}
//  Tipos: porcentaje (%) · monto fijo (USD) · 2x1 (paga 1 lleva 2)
//  Los cupones se leen desde el carrito y se administran en el panel.
// ============================================================
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { registrarBitacora } from './bitacora';

export const TIPOS_CUPON = [
  { id: 'porcentaje', label: 'Porcentaje de descuento (%)', ayuda: 'Ej: 10 = 10% de descuento.' },
  { id: 'monto', label: 'Monto fijo en USD ($)', ayuda: 'Ej: 5 = $5 de descuento.' },
  { id: '2x1', label: 'Promoción 2x1', ayuda: 'En cada par de unidades, la de menor precio es gratis.' },
];

export const normalizarCodigoCupon = (codigo) =>
  String(codigo || '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9_-]/g, '')
    .slice(0, 24);

export const normalizarCupon = (codigo, datos = {}) => {
  const tipo = TIPOS_CUPON.some((t) => t.id === datos.tipo) ? datos.tipo : 'porcentaje';
  const valor = tipo === '2x1' ? 0 : Math.max(0, Number(datos.valor) || 0);
  const minimoUSD = Math.max(0, Number(datos.minimoUSD) || 0);
  return {
    codigo: normalizarCodigoCupon(codigo || datos.codigo),
    tipo,
    valor: tipo === 'porcentaje' ? Math.min(100, valor) : valor,
    activo: datos.activo !== false,
    minimoUSD,
    descripcion: String(datos.descripcion || '').trim(),
    fechaExpiracionISO: String(datos.fechaExpiracionISO || ''),
    fechaCreacionISO: String(datos.fechaCreacionISO || ''),
    fechaActualizacionISO: String(datos.fechaActualizacionISO || ''),
    creadoPor: String(datos.creadoPor || ''),
  };
};

export const cuponExpirado = (cupon) => {
  if (!cupon?.fechaExpiracionISO) return false;
  const ms = Date.parse(cupon.fechaExpiracionISO);
  return Number.isFinite(ms) && ms < Date.now();
};

export const cuponVigente = (cupon) =>
  Boolean(cupon && cupon.activo !== false && !cuponExpirado(cupon));

export const etiquetaValorCupon = (cupon) => {
  if (!cupon) return '';
  if (cupon.tipo === 'porcentaje') return `${Number(cupon.valor) || 0}%`;
  if (cupon.tipo === 'monto') return `$ ${Number(cupon.valor) || 0} USD`;
  if (cupon.tipo === '2x1') return '2x1';
  return '';
};

export const descripcionCupon = (cupon) => {
  if (!cupon) return '';
  if (cupon.descripcion) return cupon.descripcion;
  if (cupon.tipo === 'porcentaje') return `${cupon.valor}% de descuento`;
  if (cupon.tipo === 'monto') return `$${cupon.valor} USD de descuento`;
  if (cupon.tipo === '2x1') return 'Promoción 2x1 (la unidad de menor precio es gratis en cada par)';
  return 'Cupón de descuento';
};

// Calcula el descuento en USD de un cupón sobre el carrito actual.
export const calcularDescuentoCupon = (cupon, items = [], subtotalUSD = 0) => {
  const subtotal = Math.max(0, Number(subtotalUSD) || 0);
  if (!cupon || !items.length || subtotal <= 0) return 0;
  if (cupon.tipo === 'porcentaje') {
    const pct = Math.min(100, Math.max(0, Number(cupon.valor) || 0));
    return redondear(subtotal * (pct / 100));
  }
  if (cupon.tipo === 'monto') {
    return redondear(Math.min(subtotal, Math.max(0, Number(cupon.valor) || 0)));
  }
  if (cupon.tipo === '2x1') {
    const unidades = [];
    items.forEach((item) => {
      const cantidad = Math.max(0, Math.floor(Number(item.cantidad) || 0));
      const precio = Math.max(0, Number(item.precioUSD) || 0);
      for (let i = 0; i < cantidad; i += 1) unidades.push(precio);
    });
    if (unidades.length < 2) return 0;
    unidades.sort((a, b) => b - a);
    let gratis = 0;
    for (let i = 1; i < unidades.length; i += 2) gratis += unidades[i];
    return redondear(Math.min(subtotal, gratis));
  }
  return 0;
};

const redondear = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;

// Valida el cupón contra Firestore antes de aplicarlo en el carrito.
export async function validarCupon(codigo, { subtotalUSD = 0, items = [] } = {}) {
  const limpio = normalizarCodigoCupon(codigo);
  if (!limpio) return { ok: false, error: 'Escribe un código de cupón.' };
  if (!db) return { ok: false, error: 'Firebase no está configurado.' };
  let snap;
  try {
    snap = await getDoc(doc(db, 'cupones', limpio));
  } catch {
    return {
      ok: false,
      error: 'No se pudo validar el cupón en este momento. Inténtalo de nuevo más tarde.',
    };
  }
  if (!snap.exists()) return { ok: false, error: 'El cupón no existe o fue eliminado.' };
  const cupon = normalizarCupon(snap.id, snap.data());
  if (!cupon.activo) return { ok: false, error: 'Este cupón no está activo.' };
  if (cuponExpirado(cupon)) return { ok: false, error: 'Este cupón ya expiró.' };
  if (cupon.minimoUSD > 0 && Number(subtotalUSD) < cupon.minimoUSD) {
    return {
      ok: false,
      error: `Este cupón aplica en compras desde $ ${cupon.minimoUSD.toFixed(2)} USD.`,
    };
  }
  if (cupon.tipo === '2x1') {
    const unidades = items.reduce((s, i) => s + (Number(i.cantidad) || 0), 0);
    if (unidades < 2) return { ok: false, error: 'La promoción 2x1 requiere al menos 2 productos.' };
  }
  const descuento = calcularDescuentoCupon(cupon, items, subtotalUSD);
  if (descuento <= 0) return { ok: false, error: 'Este cupón no genera descuento con el carrito actual.' };
  return { ok: true, cupon, descuento };
}

export function suscribirCupones(onData, onError) {
  if (!db) return () => {};
  return onSnapshot(
    collection(db, 'cupones'),
    (snap) =>
      onData(
        snap.docs
          .map((d) => normalizarCupon(d.id, d.data()))
          .sort((a, b) => a.codigo.localeCompare(b.codigo))
      ),
    (error) => {
      if (typeof onError === 'function') onError(error);
    }
  );
}

export async function guardarCupon(codigo, datos, adminEmail = '') {
  if (!db) throw new Error('Firebase no está configurado.');
  const limpio = normalizarCodigoCupon(codigo);
  if (limpio.length < 3) throw new Error('El código debe tener al menos 3 caracteres (A-Z, 0-9).');
  const tipo = datos.tipo;
  if (!TIPOS_CUPON.some((t) => t.id === tipo)) throw new Error('Tipo de cupón inválido.');
  const valor = Number(datos.valor) || 0;
  if (tipo === 'porcentaje' && (valor <= 0 || valor > 100)) {
    throw new Error('El porcentaje debe estar entre 1 y 100.');
  }
  if (tipo === 'monto' && valor <= 0) throw new Error('El monto debe ser mayor que 0.');
  if (Number(datos.minimoUSD) < 0) throw new Error('La compra mínima no puede ser negativa.');
  if (datos.fechaExpiracionISO && Number.isNaN(Date.parse(datos.fechaExpiracionISO))) {
    throw new Error('La fecha de expiración no es válida.');
  }

  const ahora = Date.now();
  const iso = new Date(ahora).toISOString();
  const normalizado = normalizarCupon(limpio, {
    ...datos,
    activo: datos.activo !== false,
    fechaActualizacionISO: iso,
    creadoPor: String(adminEmail || ''),
  });
  const existente = await getDoc(doc(db, 'cupones', limpio));
  await setDoc(
    doc(db, 'cupones', limpio),
    {
      ...normalizado,
      fechaCreacionISO: existente.exists() ? existente.data().fechaCreacionISO || iso : iso,
      fechaActualizacion: serverTimestamp(),
    },
    { merge: true }
  );
  registrarBitacora({
    accion: existente.exists() ? 'cupon_editado' : 'cupon_creado',
    entidad: 'cupon',
    entidadId: limpio,
    descripcion: `Cupón ${limpio} (${descripcionCupon(normalizado)}) ${datos.activo === false ? 'desactivado' : 'guardado'}`,
    adminEmail,
    actorRol: 'admin',
    meta: { tipo: normalizado.tipo, valor: normalizado.valor, activo: normalizado.activo },
  }).catch(() => {});
  return normalizado;
}

export async function eliminarCupon(codigo, adminEmail = '') {
  if (!db) throw new Error('Firebase no está configurado.');
  const limpio = normalizarCodigoCupon(codigo);
  await deleteDoc(doc(db, 'cupones', limpio));
  registrarBitacora({
    accion: 'cupon_eliminado',
    entidad: 'cupon',
    entidadId: limpio,
    descripcion: `Cupón ${limpio} eliminado`,
    adminEmail,
    actorRol: 'admin',
  }).catch(() => {});
}
