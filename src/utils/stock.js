// ============================================================
//  REGLAS DE STOCK / AGOTADO
//  - Una licencia o edición con precio 0 está AGOTADA en esa
//    consola / launcher.
//  - El agotamiento general del producto depende del stock manual.
// ============================================================

// Detalle de licencia/edición: agotado por bandera manual o por precio 0.
export const detalleAgotado = (detalle) => {
  if (!detalle || typeof detalle !== 'object') return false;
  if (detalle.agotado === true) return true;
  if (detalle.agotado === false) return false;
  return typeof detalle.price === 'number' && detalle.price <= 0;
};

// Un bloque (consola/launcher) está agotado si tiene precios y todos están agotados
export const bloqueAgotado = (bloque) => {
  if (!bloque || typeof bloque !== 'object') return false;
  const detalles = Object.values(bloque).filter(
    (valor) => valor && typeof valor === 'object' && typeof valor.price === 'number'
  );
  return detalles.length > 0 && detalles.every((detalle) => detalleAgotado(detalle));
};

// Un precio de $0 no marca agotado el producto completo.
export const productoAgotado = (producto) =>
  Boolean(producto) && producto.stock === 'no';

export const tarjetaAgotada = (stock, price) => {
  if (stock !== 'no') return false;
  if (price === undefined || price === null || price === '') return true;

  const numericPrice =
    typeof price === 'number'
      ? price
      : Number(String(price).replace(/[^\d.-]/g, ''));

  return !Number.isFinite(numericPrice) || numericPrice !== 0;
};
