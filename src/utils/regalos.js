import { games } from '../WebLinks/DataBaseGames/GameDatabase';
import { combos } from '../WebLinks/DataBaseGames/CombosDatabase';

// Devuelve la lista de títulos de regalo de un ítem del carrito o pedido.
// Los ítems nuevos guardan `regalos` como array; los antiguos solo
// guardan `regalo` como texto (uno o varios títulos separados por coma).
export const obtenerRegalosItem = (item) => {
  if (!item) return [];

  const desdeArray = Array.isArray(item.regalos)
    ? item.regalos.map((titulo) => String(titulo || '').trim()).filter(Boolean)
    : [];
  if (desdeArray.length > 0) return desdeArray;

  return String(item.regalo || '')
    .split(',')
    .map((titulo) => titulo.trim())
    .filter(Boolean);
};

// Devuelve la portada del juego de regalo a partir de su título
// (los regalos pueden ser juegos individuales o combos).
export const obtenerPortadaRegalo = (titulo) => {
  if (!titulo) return '';
  const producto = [...games, ...combos].find((p) => p.title === titulo);
  return producto ? producto.image : '';
};
