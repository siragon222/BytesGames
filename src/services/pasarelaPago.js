// ============================================================
//  ESTADO LOCAL DE LA PASARELA DE PAGO (DEMO)
//  Guarda en localStorage:
//   - La orden pendiente que crea el checkout al ir a pagar
//   - El resultado del pago para que BytesGames detecte si
//     la transferencia fue exitosa al regresar
//  Al ser una simulación local, no se envía nada a un banco.
// ============================================================

const CLAVE_ORDEN = 'bytesgames_pasarela_orden';
const CLAVE_RESULTADO = 'bytesgames_pasarela_resultado';

const leer = (clave) => {
  try {
    const raw = localStorage.getItem(clave);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const escribir = (clave, valor) => {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
    return true;
  } catch {
    return false;
  }
};

const borrar = (clave) => {
  try {
    localStorage.removeItem(clave);
  } catch {
    /* modo privado: se ignora */
  }
};

// ---------- Orden pendiente ----------
export const leerOrdenPendiente = () => leer(CLAVE_ORDEN);

export const guardarOrdenPendiente = (orden) => escribir(CLAVE_ORDEN, orden);

export const actualizarOrdenPendiente = (cambios) => {
  const actual = leerOrdenPendiente();
  if (!actual) return null;
  const nuevo = { ...actual, ...cambios };
  escribir(CLAVE_ORDEN, nuevo);
  return nuevo;
};

export const limpiarOrdenPendiente = () => borrar(CLAVE_ORDEN);

// ---------- Resultado del pago ----------
export const leerResultadoPago = () => leer(CLAVE_RESULTADO);

export const guardarResultadoPago = (resultado) => escribir(CLAVE_RESULTADO, resultado);

export const actualizarResultadoPago = (cambios) => {
  const actual = leerResultadoPago();
  if (!actual) return null;
  const nuevo = { ...actual, ...cambios };
  escribir(CLAVE_RESULTADO, nuevo);
  return nuevo;
};

export const limpiarResultadoPago = () => borrar(CLAVE_RESULTADO);

// ---------- Generadores ----------
export function generarIdOrden() {
  const ahora = new Date();
  const y = ahora.getFullYear();
  const m = String(ahora.getMonth() + 1).padStart(2, '0');
  const d = String(ahora.getDate()).padStart(2, '0');
  const aleatorio = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `BG-${y}${m}${d}-${aleatorio}`;
}

export function generarReferencia(prefijo = 'BG') {
  const ahora = new Date();
  const y = String(ahora.getFullYear()).slice(-2);
  const m = String(ahora.getMonth() + 1).padStart(2, '0');
  const d = String(ahora.getDate()).padStart(2, '0');
  const aleatorio = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `REF-${String(prefijo).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4) || 'BG'}-${y}${m}${d}-${aleatorio}`;
}
