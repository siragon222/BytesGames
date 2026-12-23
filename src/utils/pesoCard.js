// ============================================================
//  PESO EN CARDS
//  Funciones puras (sin imports) para que Card y Regalos_Card
//  puedan mostrar el peso sin crear dependencias circulares con
//  GameDatabase / CombosDatabase.
// ============================================================

const ORDEN_CONSOLAS = ['PS3', 'PS4', 'PS5'];

const esNumeroPeso = (valor) => typeof valor === 'number' && Number.isFinite(valor) && valor > 0;

/**
 * Devuelve los pesos disponibles de un producto para mostrar en cards.
 * Acepta `sizes` (juegos) y `comboObjects` (combos, que suman sus juegos).
 */
export const obtenerPesosCard = (sizes, comboObjects) => {
  const pesos = {};

  ORDEN_CONSOLAS.forEach((consola) => {
    if (esNumeroPeso(sizes?.[consola])) {
      pesos[consola] = sizes[consola];
      return;
    }

    if (Array.isArray(comboObjects) && comboObjects.length > 0) {
      const pesosIncluidos = comboObjects.map((juego) => juego?.sizes?.[consola]);
      if (pesosIncluidos.length > 0 && pesosIncluidos.every(esNumeroPeso)) {
        pesos[consola] = pesosIncluidos.reduce((total, gb) => total + gb, 0);
      }
    }
  });

  return ORDEN_CONSOLAS.filter((consola) => pesos[consola] !== undefined).map((consola) => ({
    consola,
    gb: pesos[consola],
  }));
};

export const formatearGBCard = (gb) => {
  if (!Number.isFinite(gb)) return '';
  const redondeado = Math.round(gb * 100) / 100;
  return `${redondeado.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })} GB`;
};

/**
 * Texto compacto: "PS4: 20 GB · PS5: 20 GB".
 */
export const textoPesosCard = (sizes, comboObjects) =>
  obtenerPesosCard(sizes, comboObjects)
    .map(({ consola, gb }) => `${consola}: ${formatearGBCard(gb)}`)
    .join(' · ');
