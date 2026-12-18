// ============================================================
//  REGLAS DE STOCK / AGOTADO
//  - Una licencia o edición con precio 0 está AGOTADA en esa
//    consola / launcher.
//  - Si TODAS las licencias/ediciones de un producto cuestan 0,
//    el producto se considera automáticamente AGOTADO.
// ============================================================

// Detalle de licencia/edición con precio 0 = agotado
export const detalleAgotado = (detalle) =>
  Boolean(detalle) && typeof detalle.price === 'number' && detalle.price <= 0;

// Un bloque (consola/launcher) está agotado si tiene precios y todos son 0
export const bloqueAgotado = (bloque) => {
  if (!bloque || typeof bloque !== 'object') return false;
  const detalles = Object.values(bloque).filter(
    (valor) => valor && typeof valor === 'object' && typeof valor.price === 'number'
  );
  return detalles.length > 0 && detalles.every((detalle) => detalle.price <= 0);
};

// True si el producto tiene precios y absolutamente todos son 0
export const todasPreciosEnCero = (producto) => {
  if (!producto) return false;
  const precios = [];
  const recorrer = (valor) => {
    if (!valor || typeof valor !== 'object') return;
    if (typeof valor.price === 'number') {
      precios.push(valor.price);
      return;
    }
    Object.values(valor).forEach(recorrer);
  };
  recorrer(producto.licensePrices);
  recorrer(producto.editions);
  return precios.length > 0 && precios.every((precio) => precio <= 0);
};

// Producto agotado por stock manual o por tener todas las licencias en $0
export const productoAgotado = (producto) =>
  Boolean(producto) && (producto.stock === 'no' || todasPreciosEnCero(producto));
