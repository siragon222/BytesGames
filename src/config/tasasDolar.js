// ============================================================
//  TASAS DE CAMBIO
//  Cuántas unidades de cada moneda equivalen a 1 USD.
//  Estos son los valores POR DEFECTO: el administrador puede
//  actualizarlos desde el panel de gestión y se guardan en
//  Firestore (configuracion/divisas). Si cambia el valor del
//  dólar, actualiza estos números o hazlo desde el panel.
// ============================================================
export const TASAS_DOLAR = {
  BS: 1100,   // Bolívar (Venezuela)
  COP: 3500,  // Peso colombiano
};

// Datos base de las monedas disponibles en la tienda
export const MONEDAS = {
  USD: { code: 'USD', nombre: 'USA', etiqueta: 'Dólar estadounidense', symbol: '$ ', factor: 1 },
  BS: {
    code: 'BS',
    nombre: 'Venezuela',
    etiqueta: 'Bolívar venezolano',
    symbol: 'Bs ',
    factor: TASAS_DOLAR.BS,
  },
  COP: {
    code: 'COP',
    nombre: 'Colombia',
    etiqueta: 'Peso colombiano',
    symbol: 'COP ',
    factor: TASAS_DOLAR.COP,
  },
};

// Valores por defecto de las tasas (1 USD = X moneda)
export const TASAS_POR_DEFECTO = {
  USD: 1,
  BS: TASAS_DOLAR.BS,
  COP: TASAS_DOLAR.COP,
};

// Acepta códigos y nombres comunes (para URLs y datos antiguos)
const ALIAS_MONEDAS = {
  USD: 'USD',
  US: 'USD',
  USA: 'USD',
  DOLAR: 'USD',
  DOLARES: 'USD',
  DOLLAR: 'USD',
  DOLLARS: 'USD',
  BS: 'BS',
  BSS: 'BS',
  VES: 'BS',
  VEF: 'BS',
  BOLIVAR: 'BS',
  BOLIVARES: 'BS',
  VENEZUELA: 'BS',
  COP: 'COP',
  COL: 'COP',
  PESO: 'COP',
  PESOS: 'COP',
  COLOMBIA: 'COP',
};

export const normalizarCodigoMoneda = (valor) => {
  if (!valor) return null;
  const limpio = String(valor)
    .trim()
    .toUpperCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  return ALIAS_MONEDAS[limpio] || null;
};

export const esMonedaValida = (valor) => Boolean(normalizarCodigoMoneda(valor));

export default TASAS_DOLAR;
