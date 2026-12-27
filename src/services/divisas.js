// ============================================================
//  DIVISAS EN FIREBASE
//  Documento: configuracion/divisas
//  Guarda las tasas vigentes (cuántas unidades de COP / BS
//  equivalen a 1 USD). Lo lee toda la tienda en tiempo real y
//  solo el administrador autorizado puede actualizarlo.
// ============================================================
import { doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { TASAS_POR_DEFECTO } from '../config/tasasDolar';
import { registrarBitacora } from './bitacora';

export const RUTA_CONFIG_DIVISAS = ['configuracion', 'divisas'];

const requerirDb = () => {
  if (!db) throw new Error('Firebase no está configurado. Revisa GUIA-FIREBASE.md');
  return db;
};

const numeroPositivo = (valor) => {
  if (valor === null || valor === undefined || valor === '') return null;
  const numero = Number(valor);
  return Number.isFinite(numero) && numero > 0 ? numero : null;
};

export const normalizarTasas = (datos = {}) => {
  const bs = numeroPositivo(datos.BS ?? datos.bs);
  const cop = numeroPositivo(datos.COP ?? datos.cop);
  return {
    USD: 1,
    BS: bs ?? TASAS_POR_DEFECTO.BS,
    COP: cop ?? TASAS_POR_DEFECTO.COP,
  };
};

export const normalizarConfigDivisas = (datos = {}) => ({
  existe: Boolean(datos && Object.keys(datos).length > 0),
  tasas: normalizarTasas(datos),
  actualizadoPor: String(datos.actualizadoPor || ''),
  fechaActualizacionISO: String(datos.fechaActualizacionISO || ''),
  fechaActualizacionMs: Number(datos.fechaActualizacionMs) || 0,
});

// Lee las tasas en tiempo real. Si Firebase no está configurado
// devuelve una función vacía y la tienda usa las tasas por defecto.
export function suscribirDivisas(onData, onError) {
  if (!db) return () => {};
  const ref = doc(db, ...RUTA_CONFIG_DIVISAS);
  return onSnapshot(
    ref,
    (snap) => {
      const datos = snap.exists() ? snap.data() : {};
      onData(normalizarConfigDivisas(datos));
    },
    (error) => {
      if (typeof onError === 'function') onError(error);
    }
  );
}

// Guarda las nuevas tasas (solo admin autorizado por reglas de Firestore)
export async function actualizarDivisas({ COP, BS } = {}, adminEmail = '') {
  const base = requerirDb();
  const cop = numeroPositivo(COP);
  const bs = numeroPositivo(BS);

  if (!cop || !bs) {
    throw new Error('Las tasas de pesos colombianos y bolívares deben ser números mayores que 0.');
  }
  if (cop > 100000000 || bs > 100000000) {
    throw new Error('La tasa parece demasiado alta. Revisa el valor ingresado.');
  }

  const ahora = Date.now();
  const iso = new Date(ahora).toISOString();
  await setDoc(
    doc(base, ...RUTA_CONFIG_DIVISAS),
    {
      USD: 1,
      COP: cop,
      BS: bs,
      actualizadoPor: String(adminEmail || ''),
      fechaActualizacionISO: iso,
      fechaActualizacionMs: ahora,
      fechaActualizacion: serverTimestamp(),
    },
    { merge: true }
  );

  registrarBitacora({
    accion: 'divisas_actualizadas',
    entidad: 'configuracion',
    entidadId: 'divisas',
    descripcion: `Tasas actualizadas: 1 USD = Bs ${bs.toLocaleString('es-VE')} = COP ${cop.toLocaleString('es-VE')}`,
    adminEmail,
    actorRol: 'admin',
    meta: { BS: bs, COP: cop },
  }).catch(() => {});

  return { USD: 1, COP: cop, BS: bs };
}
