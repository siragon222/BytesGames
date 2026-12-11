// ============================================================
//  CONFIGURACIÓN DE EFECTOS DE TEMPORADA
// ------------------------------------------------------------
//  PARA ACTIVAR O DESACTIVAR, CAMBIA SOLO ESTE ARCHIVO:
//
//     activo: true   →  efecto ENCENDIDO
//     activo: false  →  efecto APAGADO
//
//  El resto de opciones ajustan la intensidad del efecto.
// ============================================================

export const configEfectos = {
  // ▶▼ ENCENDER / APAGAR EL EFECTO ▼▶
  activo: true,

  // Tema de la temporada: "navidad" (se pueden agregar más después)
  festivo: "navidad",

  // Cantidad de partículas: 0.5 = pocas | 1 = normal | 1.5 = muchas
  densidad: 1,

  // Rapidez de caida: 0.5 = lento | 1 = normal | 1.5 = rapido
  velocidad: 1,

  // Transparencia: 0.1 casi invisible | 0.55 suave | 1 totalmente visible
  // (bajo para no estorbar la lectibilidad del texto)
  opacidad: 0.5,
};
