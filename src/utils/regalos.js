import { games } from '../WebLinks/DataBaseGames/GameDatabase';
import { combos } from '../WebLinks/DataBaseGames/CombosDatabase';

// Devuelve la portada del juego de regalo a partir de su título
// (los regalos pueden ser juegos individuales o combos).
export const obtenerPortadaRegalo = (titulo) => {
  if (!titulo) return '';
  const producto = [...games, ...combos].find((p) => p.title === titulo);
  return producto ? producto.image : '';
};
