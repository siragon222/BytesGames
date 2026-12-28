import { games } from '../WebLinks/DataBaseGames/GameDatabase';
import { combos } from '../WebLinks/DataBaseGames/CombosDatabase';
import { obtenerRegalosItem } from './regalos';

// ============================================================
//  PESO / ESPACIO EN DISCO DE LOS JUEGOS
//  Cada juego declara en GameDatabase.jsx un objeto `sizes` con
//  el peso de instalación en GB de las consolas que ofrece.
//  Los combos suman el peso de los juegos que incluyen.
// ============================================================

const ORDEN_CONSOLAS = ['PS3', 'PS4', 'PS5'];

const esNumeroPeso = (valor) => typeof valor === 'number' && Number.isFinite(valor) && valor > 0;

/**
 * Devuelve el peso en GB de un producto para una consola concreta.
 * - Si el producto declara `sizes`, usa ese valor.
 * - Si es un combo, suma el peso de sus juegos incluidos.
 * - Si no se pasa producto, lo busca por id/título en el catálogo.
 */
export const obtenerPesoGB = (producto, consola) => {
  if (!producto || !consola) return null;

  if (esNumeroPeso(producto.sizes?.[consola])) {
    return producto.sizes[consola];
  }

  if (producto.type === 'combo' && Array.isArray(producto.comboObjects)) {
    const pesos = producto.comboObjects
      .map((incluido) => obtenerPesoGB(incluido, consola))
      .filter(esNumeroPeso);
    if (pesos.length === producto.comboObjects.length && pesos.length > 0) {
      return pesos.reduce((total, gb) => total + gb, 0);
    }
    return null;
  }

  return null;
};

/**
 * Lista ordenada de pesos por consola para mostrar en la ficha.
 * Solo incluye las consolas con dato declarado en `sizes`.
 */
export const obtenerPesosProducto = (producto) => {
  if (!producto) return [];

  if (producto.sizes && typeof producto.sizes === 'object') {
    return ORDEN_CONSOLAS.filter((consola) => esNumeroPeso(producto.sizes[consola])).map(
      (consola) => ({ consola, gb: producto.sizes[consola] })
    );
  }

  if (producto.type === 'combo' && Array.isArray(producto.comboObjects)) {
    return ORDEN_CONSOLAS.map((consola) => ({
      consola,
      gb: obtenerPesoGB(producto, consola),
    })).filter((item) => esNumeroPeso(item.gb));
  }

  return [];
};

const normalizarTitulo = (titulo) =>
  String(titulo || '')
    .trim()
    .toLowerCase();

const buscarProductoPorTitulo = (titulo) => {
  const buscado = normalizarTitulo(titulo);
  if (!buscado) return null;
  return (
    games.find((game) => normalizarTitulo(game.title) === buscado) ||
    combos.find((combo) => normalizarTitulo(combo.title) === buscado) ||
    null
  );
};

/**
 * Resuelve el peso de un ítem del carrito.
 * Los ítems nuevos guardan `pesoGB`; los antiguos guardados en
 * localStorage no lo traen, así que se busca por gameId + consola.
 */
export const resolverPesoItem = (item) => {
  if (!item) return null;
  if (esNumeroPeso(item.pesoGB)) return item.pesoGB;

  const consola = item.consola || '';
  const producto =
    games.find((game) => String(game.id) === String(item.gameId)) ||
    combos.find((combo) => String(combo.id) === String(item.gameId)) ||
    buscarProductoPorTitulo(item.title);

  return obtenerPesoGB(producto, consola);
};

/**
 * Peso del juego de regalo asociado a una línea del carrito.
 * El regalo puede ser un juego individual o un combo y se pesa
 * en la misma consola del producto comprado.
 */
export const resolverPesoRegaloItem = (item) => {
  if (!item) return null;
  const titulosRegalo = obtenerRegalosItem(item);
  if (titulosRegalo.length === 0) return null;
  const pesos = titulosRegalo
    .map((titulo) => buscarProductoPorTitulo(titulo))
    .map((productoRegalo) =>
      productoRegalo ? obtenerPesoGB(productoRegalo, item.consola || '') : null
    )
    .filter(esNumeroPeso);
  if (pesos.length === 0) return null;
  return pesos.reduce((total, gb) => total + gb, 0);
};

/**
 * Peso unitario total de una línea: juego comprado + regalo (si lo hay).
 * El regalo se suma una vez por unidad porque cada unidad lo incluye.
 */
export const resolverPesoUnitarioItem = (item) => {
  const pesoJuego = resolverPesoItem(item);
  const pesoRegalo = resolverPesoRegaloItem(item);
  const hayJuego = esNumeroPeso(pesoJuego);
  const hayRegalo = esNumeroPeso(pesoRegalo);
  if (!hayJuego && !hayRegalo) return null;
  return (hayJuego ? pesoJuego : 0) + (hayRegalo ? pesoRegalo : 0);
};

/**
 * Peso total de una línea del carrito (peso unitario con regalo × cantidad).
 */
export const pesoTotalItem = (item) => {
  const peso = resolverPesoUnitarioItem(item);
  if (!esNumeroPeso(peso)) return null;
  return peso * (Number(item?.cantidad) || 1);
};

/**
 * Formatea un peso en GB de forma legible (hasta 2 decimales,
 * sin ceros sobrantes: 48.2 GB, 36 GB, 7.9 GB).
 */
export const formatearGB = (gb) => {
  if (!Number.isFinite(gb)) return '';
  const redondeado = Math.round(gb * 100) / 100;
  return `${redondeado.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })} GB`;
};
