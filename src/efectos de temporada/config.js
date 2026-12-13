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
  // (valor bajo: el efecto es decorativo y no debe llamar la atencion)
  densidad: 0.5,

  // Rapidez de caida: 0.5 = lento | 1 = normal | 1.5 = rapido
  velocidad: 0.8,

  // Transparencia: 0.1 casi invisible | 0.55 suave | 1 totalmente visible
  // (muy bajo para no estorbar la lectibilidad del texto)
  opacidad: 0.3,
};
