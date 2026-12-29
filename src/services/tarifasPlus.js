// ============================================================
//  TARIFAS DE PLAYSTATION PLUS EN FIREBASE
//  Documento: configuracion/tarifasPlus
//  Guarda el precio base en USD de cada membresía (PS4, PS5 y
//  secundaria). La página de Plus y el carrito lo leen en tiempo
//  real y lo convierten a la divisa elegida con las tasas de
//  configuracion/divisas.
// ============================================================
import { doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { registrarBitacora } from './bitacora';

export const RUTA_CONFIG_TARIFAS_PLUS = ['configuracion', 'tarifasPlus'];

export const PRECIOS_PLUS_POR_DEFECTO = {
  ps4: 9,
  ps5: 14,
  secundaria: 7,
};

export const PLANES_TARIFAS_PLUS = [
  {
    id: 'ps4',
    nombre: 'PlayStation Plus PS4',
    etiqueta: 'Para tu PS4',
    consola: 'PS4',
    licencia: 'Principal',
  },
  {
    id: 'ps5',
    nombre: 'PlayStation Plus PS5',
    etiqueta: 'La más elegida',
    consola: 'PS5',
    licencia: 'Principal',
  },
  {
    id: 'secundaria',
    nombre: 'PlayStation Plus Secundaria',
    etiqueta: 'Ahorra compartiendo',
    consola: 'PS4 y PS5',
    licencia: 'Secundaria',
  },
];

const LIMITE_PRECIO_USD = 100000;

const requerirDb = () => {
  if (!db) throw new Error('Firebase no está configurado. Revisa GUIA-FIREBASE.md');
  return db;
};

const errorUsuario = (mensaje) => {
  const error = new Error(mensaje);
  error.esMensajeUsuario = true;
  return error;
};

const parsearPrecio = (valor) => {
  if (valor === null || valor === undefined || valor === '') return null;
  const numero = Number(String(valor).trim().replace(',', '.'));
  if (!Number.isFinite(numero) || numero <= 0) return null;
  return numero;
};

const redondear2 = (valor) => Math.round((Number(valor) + Number.EPSILON) * 100) / 100;

export const normalizarConfigTarifasPlus = (datos = {}) => {
  const raiz = datos && typeof datos === 'object' ? datos : {};
  const origen =
    raiz.precios && typeof raiz.precios === 'object' ? raiz.precios : raiz;

  const leerPrecio = (claves, defecto) => {
    for (const clave of claves) {
      const valor = parsearPrecio(origen[clave]);
      if (valor !== null) return valor;
    }
    return defecto;
  };

  return {
    existe: Boolean(datos && Object.keys(raiz).length > 0),
    precios: {
      ps4: leerPrecio(['ps4', 'PS4'], PRECIOS_PLUS_POR_DEFECTO.ps4),
      ps5: leerPrecio(['ps5', 'PS5'], PRECIOS_PLUS_POR_DEFECTO.ps5),
      secundaria: leerPrecio(
        ['secundaria', 'Secundaria', 'secondary'],
        PRECIOS_PLUS_POR_DEFECTO.secundaria
      ),
    },
    actualizadoPor: String(raiz.actualizadoPor || ''),
    fechaActualizacionISO: String(raiz.fechaActualizacionISO || ''),
    fechaActualizacionMs: Number(raiz.fechaActualizacionMs) || 0,
  };
};

// Muestra un precio en USD sin ceros decimales innecesarios: $9, $9.99.
export const formatearPrecioUSD = (valor) => {
  const numero = Number(valor);
  if (!Number.isFinite(numero)) return '$0';
  const tieneDecimales = Math.abs(numero - Math.round(numero)) > 1e-9;
  try {
    return `$${numero.toLocaleString('en-US', {
      minimumFractionDigits: tieneDecimales ? 2 : 0,
      maximumFractionDigits: 2,
    })}`;
  } catch {
    return `$${numero}`;
  }
};

// Lee las tarifas en tiempo real. Si el documento no existe, devuelve
// los precios por defecto para que la web siga funcionando.
export function suscribirTarifasPlus(onData, onError) {
  if (!db) return () => {};
  return onSnapshot(
    doc(db, ...RUTA_CONFIG_TARIFAS_PLUS),
    (snap) => {
      const datos = snap.exists() ? snap.data() : {};
      onData(normalizarConfigTarifasPlus(datos));
    },
    (error) => {
      if (typeof onError === 'function') onError(error);
    }
  );
}

// Guarda los precios base en USD (solo admin autorizado por reglas).
export async function actualizarTarifasPlus(
  { ps4, ps5, secundaria } = {},
  adminEmail = ''
) {
  const base = requerirDb();
  const etiquetas = {
    ps4: 'PlayStation Plus PS4',
    ps5: 'PlayStation Plus PS5',
    secundaria: 'PlayStation Plus Secundaria',
  };
  const entrada = { ps4, ps5, secundaria };
  const precios = {};

  for (const id of ['ps4', 'ps5', 'secundaria']) {
    const numero = parsearPrecio(entrada[id]);
    if (numero === null) {
      throw errorUsuario(`El precio de ${etiquetas[id]} debe ser un número mayor que 0.`);
    }
    if (numero > LIMITE_PRECIO_USD) {
      throw errorUsuario(
        `El precio de ${etiquetas[id]} parece demasiado alto. Revisa el valor ingresado.`
      );
    }
    const redondeado = redondear2(numero);
    if (redondeado <= 0) {
      throw errorUsuario(`El precio de ${etiquetas[id]} debe ser al menos $0.01.`);
    }
    precios[id] = redondeado;
  }

  const ahora = Date.now();
  const iso = new Date(ahora).toISOString();
  await setDoc(
    doc(base, ...RUTA_CONFIG_TARIFAS_PLUS),
    {
      ps4: precios.ps4,
      ps5: precios.ps5,
      secundaria: precios.secundaria,
      actualizadoPor: String(adminEmail || ''),
      fechaActualizacionISO: iso,
      fechaActualizacionMs: ahora,
      fechaActualizacion: serverTimestamp(),
    },
    { merge: true }
  );

  registrarBitacora({
    accion: 'tarifas_plus_actualizadas',
    entidad: 'configuracion',
    entidadId: 'tarifasPlus',
    descripcion: `Tarifas PS Plus actualizadas: PS4 ${formatearPrecioUSD(
      precios.ps4
    )}, PS5 ${formatearPrecioUSD(precios.ps5)}, Secundaria ${formatearPrecioUSD(
      precios.secundaria
    )}`,
    adminEmail,
    actorRol: 'admin',
    meta: { ...precios },
  }).catch(() => {});

  return normalizarConfigTarifasPlus({
    ...precios,
    actualizadoPor: adminEmail,
    fechaActualizacionISO: iso,
    fechaActualizacionMs: ahora,
  });
}
