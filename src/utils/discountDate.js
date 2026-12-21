// ============================================================
//  FECHAS DE OFERTA
//  Las fechas sin hora (ej: "2026-12-21") son inclusivas: la
//  oferta termina al final de ese día (23:59:59.999 hora local),
//  no al empezar el día. Si se incluye una hora explícita, se
//  respeta esa hora.
// ============================================================

export const parseDiscountEndDate = (value) => {
  if (!value) return null;

  const text = String(value).trim();
  const soloFecha = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);

  if (soloFecha) {
    const [, anio, mes, dia] = soloFecha;
    return new Date(Number(anio), Number(mes) - 1, Number(dia), 23, 59, 59, 999);
  }

  const fecha = new Date(text);
  return Number.isNaN(fecha.getTime()) ? null : fecha;
};

// Devuelve true si la oferta aún está vigente para la fecha dada.
export const ofertaVigente = (fechaFin, ahora = new Date()) => {
  const fin = parseDiscountEndDate(fechaFin);
  return Boolean(fin) && ahora.getTime() < fin.getTime();
};
