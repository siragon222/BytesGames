// ============================================================
//  GESTIÓN DEL CATÁLOGO SIN TOCAR CÓDIGO (Firestore)
//  Colección: catalogo/{gameId}
//  Overrides sobre la base estática GameDatabase:
//    oculto (bool) · stock ('si'|'no') · precio (USD) · regalo ('si'|'no')
//  La tienda aplica los overrides en tiempo real mediante
//  CatalogoContext; la base de código permanece intacta.
// ============================================================
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { registrarBitacora } from './bitacora';

export const normalizarOverrideCatalogo = (gameId, datos = {}) => ({
  gameId: String(gameId),
  oculto: typeof datos.oculto === 'boolean' ? datos.oculto : null,
  stock: datos.stock === 'si' || datos.stock === 'no' ? datos.stock : null,
  precio:
    datos.precio === null || datos.precio === undefined || datos.precio === ''
      ? null
      : Number.isFinite(Number(datos.precio)) && Number(datos.precio) > 0
        ? Number(datos.precio)
        : null,
  regalo: datos.regalo === 'si' || datos.regalo === 'no' ? datos.regalo : null,
  titulo: String(datos.titulo || ''),
  actualizadoPor: String(datos.actualizadoPor || ''),
  fechaActualizacionISO: String(datos.fechaActualizacionISO || ''),
});

export const overrideTieneCambios = (override) =>
  Boolean(
    override &&
      (override.oculto !== null ||
        override.stock !== null ||
        override.precio !== null ||
        override.regalo !== null)
  );

export function suscribirCatalogoOverrides(onData, onError) {
  if (!db) return () => {};
  return onSnapshot(
    collection(db, 'catalogo'),
    (snap) => {
      const mapa = new Map();
      snap.docs.forEach((d) => {
        mapa.set(String(d.id), normalizarOverrideCatalogo(d.id, d.data()));
      });
      onData(mapa);
    },
    (error) => {
      if (typeof onError === 'function') onError(error);
    }
  );
}

export async function guardarOverrideCatalogo(gameId, datos, adminEmail = '') {
  if (!db) throw new Error('Firebase no está configurado.');
  const id = String(gameId);
  const override = normalizarOverrideCatalogo(id, {
    ...datos,
    actualizadoPor: adminEmail,
    fechaActualizacionISO: new Date().toISOString(),
  });
  if (!overrideTieneCambios(override)) {
    throw new Error('No hay cambios para guardar. Usa “Restablecer” para quitar la personalización.');
  }
  await setDoc(
    doc(db, 'catalogo', id),
    { ...override, fechaActualizacion: serverTimestamp() },
    { merge: true }
  );
  registrarBitacora({
    accion: 'catalogo_editado',
    entidad: 'catalogo',
    entidadId: id,
    descripcion: `Catálogo: ${override.titulo || `Juego #${id}`} actualizado${
      override.oculto === true ? ' (oculto)' : override.oculto === false ? ' (visible)' : ''
    }${override.precio !== null ? ` · precio $${override.precio}` : ''}${
      override.stock ? ` · stock ${override.stock}` : ''
    }${override.regalo ? ` · regalo ${override.regalo}` : ''}`,
    adminEmail,
    actorRol: 'admin',
    meta: {
      gameId: id,
      oculto: override.oculto,
      stock: override.stock,
      precio: override.precio,
      regalo: override.regalo,
    },
  }).catch(() => {});
  return override;
}

export async function restablecerOverrideCatalogo(gameId, adminEmail = '', titulo = '') {
  if (!db) throw new Error('Firebase no está configurado.');
  const id = String(gameId);
  await deleteDoc(doc(db, 'catalogo', id));
  registrarBitacora({
    accion: 'catalogo_restablecido',
    entidad: 'catalogo',
    entidadId: id,
    descripcion: `Catálogo: ${titulo || `Juego #${id}`} volvió a sus valores originales`,
    adminEmail,
    actorRol: 'admin',
    meta: { gameId: id },
  }).catch(() => {});
}

const formatearPrecioStatic = (precio) => {
  const n = Number(precio);
  if (!Number.isFinite(n)) return '$0';
  return `$${n.toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
};

const aplicarPrecioALicencias = (mapa, precio) => {
  if (!mapa || typeof mapa !== 'object') return mapa;
  const salida = {};
  Object.entries(mapa).forEach(([plataforma, licencias]) => {
    if (!licencias || typeof licencias !== 'object') {
      salida[plataforma] = licencias;
      return;
    }
    const nuevas = {};
    Object.entries(licencias).forEach(([nombre, detalle]) => {
      if (detalle && typeof detalle === 'object' && Object.prototype.hasOwnProperty.call(detalle, 'price')) {
        nuevas[nombre] = { ...detalle, price: precio };
      } else {
        nuevas[nombre] = detalle;
      }
    });
    salida[plataforma] = nuevas;
  });
  return salida;
};

// Aplica los overrides a la lista estática y devuelve una lista nueva.
export function aplicarOverridesJuegos(games = [], overrides = new Map()) {
  if (!overrides || overrides.size === 0) return games;
  return games.map((game) => {
    const override = overrides.get(String(game.id));
    if (!override || !overrideTieneCambios(override)) return game;
    const siguiente = { ...game };
    if (override.oculto !== null) siguiente.Oculto = override.oculto ? 'si' : 'no';
    if (override.stock !== null) siguiente.stock = override.stock;
    if (override.regalo !== null) siguiente.regalo = override.regalo;
    if (override.precio !== null) {
      siguiente.price = formatearPrecioStatic(override.precio);
      if (siguiente.licensePrices) {
        siguiente.licensePrices = aplicarPrecioALicencias(siguiente.licensePrices, override.precio);
      }
      if (siguiente.editions) {
        siguiente.editions = aplicarPrecioALicencias(siguiente.editions, override.precio);
      }
    }
    return siguiente;
  });
}
