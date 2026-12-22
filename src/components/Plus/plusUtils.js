// Utilidades compartidas por la página de PlayStation Plus.
// Cruza el catálogo de referencia de PS Plus con los juegos que
// ya están a la venta en BytesGames para poder compararlos.

// Algunos títulos del Plus se llaman distinto en la tienda.
const ALIAS_TIENDA = {
  'Resident Evil HD Remaster': 'Resident Evil 1 HD Remaster',
  'Final Fantasy XV': 'FINAL FANTASY XV - ROYAL EDITION',
  'Rise of the Tomb Raider: 20 Year Celebration': 'Rise of the Tomb Raider',
};

// Normaliza un título para compararlos sin importar acentos,
// mayúsculas, signos ni palabras de relleno.
export const normalizar = (texto = '') =>
  texto
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/&/g, ' y ')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\b(ps1|ps2|ps3|ps4|ps5|playstation)\b/g, ' ')
    .replace(
      /\b(the|el|la|los|las|a|an|y|edition|edicion|remastered|remaster|hd|complete|completa|definitive|definitiva)\b/g,
      ' '
    )
    .replace(/\s+/g, ' ')
    .trim();

// Devuelve el catálogo del Plus con el juego de la tienda asociado
// (o null si ese título no está a la venta en BytesGames).
export const construirCatalogo = (juegosTienda, catalogoPlus) => {
  const mapaTienda = new Map();
  juegosTienda.forEach((juego) => {
    mapaTienda.set(normalizar(juego.title), juego);
  });

  return catalogoPlus.map((juego) => {
    const tituloTienda = ALIAS_TIENDA[juego.title] || juego.title;
    return {
      ...juego,
      enTienda: mapaTienda.get(normalizar(tituloTienda)) || null,
    };
  });
};

// Iniciales para dibujar la portada de los juegos que solo están en Plus.
export const iniciales = (titulo = '') =>
  titulo
    .replace(/[^a-zA-Z0-9ÁÉÍÓÚÜÑáéíóúüñ ]/g, ' ')
    .split(/\s+/)
    .filter((palabra) => palabra.length > 2)
    .slice(0, 2)
    .map((palabra) => palabra[0])
    .join('')
    .toUpperCase() || 'PS';

// Ruta interna de la ficha de un juego de la tienda.
export const rutaDetalles = (titulo) =>
  `/ver-detalles?q=${encodeURIComponent(titulo.replace(/\s+/g, '-'))}`;
