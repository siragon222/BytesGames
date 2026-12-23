// Coincidencias de búsqueda del catálogo.
// Permite encontrar un juego escribiendo un alias habitual, por ejemplo
// "GTA" o "Grand Theft Auto", en cualquiera de las dos direcciones.

const ALIAS_BUSQUEDA = [
  ['gta', 'grand theft auto'],
  ['grand theft auto', 'gta'],
];

// Pasa el texto a minúsculas, sin acentos ni signos, para comparar.
const normalizarTexto = (texto = '') =>
  texto
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

// Devuelve el término original y sus variantes con alias aplicados.
export const expandirAliasBusqueda = (termino = '') => {
  const normalizado = normalizarTexto(termino);
  if (!normalizado) return [];

  const variantes = new Set([normalizado]);

  ALIAS_BUSQUEDA.forEach(([alias, reemplazo]) => {
    const aliasNormalizado = normalizarTexto(alias);
    const reemplazoNormalizado = normalizarTexto(reemplazo);
    const escapado = aliasNormalizado.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b${escapado}\\b`, 'g');
    const conAlias = normalizado.replace(regex, reemplazoNormalizado);
    if (conAlias !== normalizado) variantes.add(conAlias);
  });

  return [...variantes];
};

// Indica si el texto contiene el término buscado o alguna de sus variantes.
export const coincideBusqueda = (texto = '', termino = '') => {
  const variantes = expandirAliasBusqueda(termino);
  if (variantes.length === 0) return true;

  const textoNormalizado = normalizarTexto(texto);
  return variantes.some((variante) => textoNormalizado.includes(variante));
};
