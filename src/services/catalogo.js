// ============================================================
//  GESTIÓN DEL CATÁLOGO SIN TOCAR CÓDIGO (Firestore)
//  Colección: catalogo/{gameId}
//  Overrides sobre la base estática GameDatabase:
//    oculto (bool) · stock ('si'|'no') · regalo ('si'|'no')
//    precio (USD global) · PlystationPlus ('si'|'no')
//    descuento (0-100) · discountDate ('YYYY-MM-DD'|'')
//    cantidadRegalos · excluirDeRegalos
//    consolas: activa, licencias y ediciones por consola
//      (precio y bandera de agotado por opción)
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

export const CONSOLAS_CATALOGO = ['PS3', 'PS4', 'PS5'];

const esObjeto = (valor) =>
  Boolean(valor) && typeof valor === 'object' && !Array.isArray(valor);

const normalizarPrecioGlobal = (valor) => {
  if (valor === null || valor === undefined || valor === '') return null;
  const numero = Number(String(valor).replace(',', '.'));
  return Number.isFinite(numero) && numero > 0 ? numero : null;
};

const normalizarPrecioOpcion = (valor) => {
  if (valor === null || valor === undefined || valor === '') return null;
  const numero = Number(String(valor).replace(',', '.'));
  return Number.isFinite(numero) && numero >= 0 ? numero : null;
};

const normalizarMapaOpciones = (mapa) => {
  const salida = {};
  if (!esObjeto(mapa)) return salida;
  Object.entries(mapa).forEach(([nombre, opcion]) => {
    if (!esObjeto(opcion)) return;
    const precio = normalizarPrecioOpcion(opcion.precio);
    const agotado = typeof opcion.agotado === 'boolean' ? opcion.agotado : null;
    if (precio !== null || agotado !== null) {
      salida[String(nombre)] = { precio, agotado };
    }
  });
  return salida;
};

const normalizarConsolasOverride = (consolas) => {
  const salida = {};
  if (!esObjeto(consolas)) return salida;
  Object.entries(consolas).forEach(([consola, config]) => {
    if (!esObjeto(config)) return;
    const activa = typeof config.activa === 'boolean' ? config.activa : null;
    const licencias = normalizarMapaOpciones(config.licencias);
    const ediciones = normalizarMapaOpciones(config.ediciones);
    if (
      activa !== null ||
      Object.keys(licencias).length > 0 ||
      Object.keys(ediciones).length > 0
    ) {
      salida[String(consola)] = { activa, licencias, ediciones };
    }
  });
  return salida;
};

export const normalizarOverrideCatalogo = (gameId, datos = {}) => {
  let descuento = null;
  if (
    datos.descuento !== null &&
    datos.descuento !== undefined &&
    datos.descuento !== ''
  ) {
    const numero = Number(String(datos.descuento).replace('%', '').replace(',', '.'));
    if (Number.isFinite(numero)) {
      descuento = Math.min(100, Math.max(0, numero));
    }
  }

  let discountDate = null;
  if (datos.discountDate !== null && datos.discountDate !== undefined) {
    const texto = String(datos.discountDate).trim();
    if (texto === '') {
      discountDate = '';
    } else if (/^\d{4}-\d{2}-\d{2}$/.test(texto)) {
      discountDate = texto;
    }
  }

  let cantidadRegalos = null;
  if (
    datos.cantidadRegalos !== null &&
    datos.cantidadRegalos !== undefined &&
    String(datos.cantidadRegalos).trim() !== ''
  ) {
    const cantidad = parseInt(datos.cantidadRegalos, 10);
    if (Number.isFinite(cantidad) && cantidad >= 1) {
      cantidadRegalos = String(cantidad);
    }
  }

  return {
    gameId: String(gameId),
    oculto: typeof datos.oculto === 'boolean' ? datos.oculto : null,
    stock: datos.stock === 'si' || datos.stock === 'no' ? datos.stock : null,
    precio: normalizarPrecioGlobal(datos.precio),
    regalo: datos.regalo === 'si' || datos.regalo === 'no' ? datos.regalo : null,
    PlystationPlus:
      datos.PlystationPlus === 'si' || datos.PlystationPlus === 'no'
        ? datos.PlystationPlus
        : null,
    descuento,
    discountDate,
    cantidadRegalos,
    excluirDeRegalos:
      datos.excluirDeRegalos === 'si' || datos.excluirDeRegalos === 'no'
        ? datos.excluirDeRegalos
        : null,
    consolas: normalizarConsolasOverride(datos.consolas),
    titulo: String(datos.titulo || ''),
    actualizadoPor: String(datos.actualizadoPor || ''),
    fechaActualizacionISO: String(datos.fechaActualizacionISO || ''),
  };
};

export const overrideTieneCambios = (override) =>
  Boolean(
    override &&
      (override.oculto !== null ||
        override.stock !== null ||
        override.precio !== null ||
        override.regalo !== null ||
        override.PlystationPlus !== null ||
        override.descuento !== null ||
        override.discountDate !== null ||
        override.cantidadRegalos !== null ||
        override.excluirDeRegalos !== null ||
        Object.keys(override.consolas || {}).length > 0)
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
  await setDoc(doc(db, 'catalogo', id), {
    ...override,
    fechaActualizacion: serverTimestamp(),
  });
  const resumenConsolas = Object.entries(override.consolas || {})
    .map(([consola, config]) => {
      const partes = [];
      if (config.activa === false) partes.push('desactivada');
      if (config.activa === true) partes.push('activa');
      const opciones = [
        ...Object.entries(config.licencias || {}).map(([nombre, op]) => ({
          nombre,
          ...op,
        })),
        ...Object.entries(config.ediciones || {}).map(([nombre, op]) => ({
          nombre,
          ...op,
        })),
      ];
      opciones.forEach((op) => {
        if (op.precio !== null) partes.push(`${op.nombre} $${op.precio}`);
        if (op.agotado === true) partes.push(`${op.nombre} agotado`);
      });
      return partes.length ? `${consola} (${partes.join(', ')})` : consola;
    })
    .join(' · ');

  registrarBitacora({
    accion: 'catalogo_editado',
    entidad: 'catalogo',
    entidadId: id,
    descripcion: `Catálogo: ${override.titulo || `Juego #${id}`} actualizado${
      override.oculto === true ? ' (oculto)' : override.oculto === false ? ' (visible)' : ''
    }${override.precio !== null ? ` · precio $${override.precio}` : ''}${
      override.stock ? ` · stock ${override.stock}` : ''
    }${override.regalo ? ` · regalo ${override.regalo}` : ''}${
      override.descuento !== null && override.descuento > 0
        ? ` · descuento ${override.descuento}%${
            override.discountDate ? ` hasta ${override.discountDate}` : ''
          }`
        : ''
    }${resumenConsolas ? ` · ${resumenConsolas}` : ''}`,
    adminEmail,
    actorRol: 'admin',
    meta: {
      gameId: id,
      oculto: override.oculto,
      stock: override.stock,
      precio: override.precio,
      regalo: override.regalo,
      PlystationPlus: override.PlystationPlus,
      descuento: override.descuento,
      discountDate: override.discountDate,
      consolas: override.consolas,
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

const esDetalleConPrecio = (detalle) =>
  esObjeto(detalle) && typeof detalle.price === 'number';

const aplicarPrecioALicencias = (mapa, precio) => {
  if (!esObjeto(mapa)) return mapa;
  const salida = {};
  Object.entries(mapa).forEach(([plataforma, licencias]) => {
    if (!esObjeto(licencias)) {
      salida[plataforma] = licencias;
      return;
    }
    const nuevas = {};
    Object.entries(licencias).forEach(([nombre, detalle]) => {
      if (esDetalleConPrecio(detalle)) {
        nuevas[nombre] = { ...detalle, price: precio };
      } else {
        nuevas[nombre] = detalle;
      }
    });
    salida[plataforma] = nuevas;
  });
  return salida;
};

const actualizarBloqueOpciones = (bloque, opciones) => {
  if (!esObjeto(bloque) || !esObjeto(opciones)) return bloque;
  let cambio = false;
  const salida = { ...bloque };
  Object.entries(opciones).forEach(([nombre, opcion]) => {
    if (!esObjeto(opcion)) return;
    if (!Object.prototype.hasOwnProperty.call(salida, nombre)) return;
    const actual = salida[nombre];
    if (!esDetalleConPrecio(actual)) return;
    const nuevo = { ...actual };
    if (opcion.precio !== null) nuevo.price = opcion.precio;
    if (opcion.agotado !== null) nuevo.agotado = opcion.agotado;
    salida[nombre] = nuevo;
    cambio = true;
  });
  return cambio ? salida : bloque;
};

// Aplica los overrides a la lista estática y devuelve una lista nueva.
export function aplicarOverridesJuegos(games = [], overrides = new Map()) {
  if (!overrides || overrides.size === 0) return games;
  return games.map((game) => {
    const override = overrides.get(String(game.id));
    if (!override || !overrideTieneCambios(override)) return game;
    const siguiente = { ...game };

    // Campos generales
    if (override.oculto !== null) siguiente.Oculto = override.oculto ? 'si' : 'no';
    if (override.stock !== null) siguiente.stock = override.stock;
    if (override.regalo !== null) siguiente.regalo = override.regalo;
    if (override.excluirDeRegalos !== null) {
      siguiente.excluirDeRegalos = override.excluirDeRegalos;
    }
    if (override.cantidadRegalos !== null) {
      siguiente.cantidadRegalos = override.cantidadRegalos;
    }
    if (override.PlystationPlus !== null) {
      siguiente.PlystationPlus = override.PlystationPlus;
    }

    // Descuento y fecha de cierre
    if (override.descuento !== null) {
      if (override.descuento > 0) {
        siguiente.discount = `${override.descuento}%`;
      } else {
        siguiente.discount = '';
        if (override.discountDate === null) siguiente.discountDate = '';
      }
    }
    if (override.discountDate !== null) {
      siguiente.discountDate = override.discountDate;
    }

    let licencias = game.licensePrices;
    let ediciones = game.editions;
    let pesos = esObjeto(game.sizes) ? { ...game.sizes } : game.sizes;

    // Precio global (compatibilidad): se aplica antes que los precios por opción
    if (override.precio !== null) {
      siguiente.price = formatearPrecioStatic(override.precio);
      if (licencias) licencias = aplicarPrecioALicencias(licencias, override.precio);
      if (ediciones) ediciones = aplicarPrecioALicencias(ediciones, override.precio);
    }

    const consolasOverride = esObjeto(override.consolas) ? override.consolas : {};
    if (Object.keys(consolasOverride).length > 0) {
      let listaPlataformas = String(game.platforms || '')
        .split(',')
        .map((parte) => parte.trim())
        .filter(Boolean);
      let plataformasCambiadas = false;
      let licenciasCambiadas = false;
      let edicionesCambiadas = false;
      let pesosCambiados = false;

      Object.entries(consolasOverride).forEach(([consola, config]) => {
        if (!esObjeto(config)) return;

        if (config.activa === false) {
          if (esObjeto(licencias) && Object.prototype.hasOwnProperty.call(licencias, consola)) {
            if (!licenciasCambiadas) {
              licencias = { ...licencias };
              licenciasCambiadas = true;
            }
            delete licencias[consola];
          }
          if (esObjeto(ediciones) && Object.prototype.hasOwnProperty.call(ediciones, consola)) {
            if (!edicionesCambiadas) {
              ediciones = { ...ediciones };
              edicionesCambiadas = true;
            }
            delete ediciones[consola];
          }
          if (esObjeto(pesos) && Object.prototype.hasOwnProperty.call(pesos, consola)) {
            if (!pesosCambiados) {
              pesos = { ...pesos };
              pesosCambiados = true;
            }
            delete pesos[consola];
          }
          if (listaPlataformas.includes(consola)) {
            listaPlataformas = listaPlataformas.filter((item) => item !== consola);
            plataformasCambiadas = true;
          }
        } else if (config.activa === true) {
          if (esObjeto(ediciones)) {
            const necesitaPlayStation = !ediciones.PlayStation;
            const necesitaConsola = !ediciones[consola];
            if (necesitaPlayStation || necesitaConsola) {
              ediciones = {
                ...ediciones,
                ...(necesitaPlayStation ? { PlayStation: {} } : {}),
                ...(necesitaConsola ? { [consola]: {} } : {}),
              };
              edicionesCambiadas = true;
            }
          } else {
            ediciones = { PlayStation: {}, [consola]: {} };
            edicionesCambiadas = true;
          }
          if (esObjeto(licencias)) {
            if (!licencias[consola]) {
              licencias = { ...licencias, [consola]: {} };
              licenciasCambiadas = true;
            }
          } else {
            licencias = { PlayStation: {}, [consola]: {} };
            licenciasCambiadas = true;
          }
          if (!listaPlataformas.includes(consola)) {
            listaPlataformas.push(consola);
            plataformasCambiadas = true;
          }
        }

        if (esObjeto(config.licencias) && esObjeto(licencias) && licencias[consola]) {
          const actualizado = actualizarBloqueOpciones(licencias[consola], config.licencias);
          if (actualizado !== licencias[consola]) {
            if (!licenciasCambiadas) {
              licencias = { ...licencias };
              licenciasCambiadas = true;
            }
            licencias[consola] = actualizado;
          }
        }
        if (esObjeto(config.ediciones) && esObjeto(ediciones) && ediciones[consola]) {
          const actualizado = actualizarBloqueOpciones(ediciones[consola], config.ediciones);
          if (actualizado !== ediciones[consola]) {
            if (!edicionesCambiadas) {
              ediciones = { ...ediciones };
              edicionesCambiadas = true;
            }
            ediciones[consola] = actualizado;
          }
        }
      });

      if (plataformasCambiadas) {
        listaPlataformas.sort((a, b) => {
          const ia = CONSOLAS_CATALOGO.indexOf(a);
          const ib = CONSOLAS_CATALOGO.indexOf(b);
          if (ia === -1 && ib === -1) return 0;
          if (ia === -1) return 1;
          if (ib === -1) return -1;
          return ia - ib;
        });
        siguiente.platforms = listaPlataformas.join(', ');
      }
      if (pesosCambiados) siguiente.sizes = pesos;
      if (licenciasCambiadas) siguiente.licensePrices = licencias;
      if (edicionesCambiadas) siguiente.editions = ediciones;
    }

    if (override.precio !== null) {
      if (licencias) siguiente.licensePrices = licencias;
      if (ediciones) siguiente.editions = ediciones;
    }

    return siguiente;
  });
}
