// ============================================================
//  ESTADOS, MOTIVOS Y RESPUESTAS DE PEDIDOS / REEMBOLSOS
//  Se usan tanto en el perfil del cliente como en el panel
//  de gestión para que ambos lados hablen el mismo idioma.
// ============================================================

export const ESTADOS_PEDIDO = {
  en_proceso: {
    id: 'en_proceso',
    etiqueta: 'En proceso',
    tono: 'proceso',
    descripcion: 'Pago recibido. El gestor está verificando el pedido.',
  },
  completado: {
    id: 'completado',
    etiqueta: 'Compra exitosa',
    tono: 'exito',
    descripcion: 'Compra finalizada con éxito por el gestor.',
  },
  reembolso_en_proceso: {
    id: 'reembolso_en_proceso',
    etiqueta: 'Reembolso en proceso',
    tono: 'proceso',
    descripcion: 'Solicitud de reembolso en revisión por el gestor.',
  },
  reembolsado: {
    id: 'reembolsado',
    etiqueta: 'Reembolso exitoso',
    tono: 'reembolso',
    descripcion: 'Reembolso aprobado y procesado.',
  },
};

export const normalizarEstado = (estado) => {
  if (estado === 'pagado') return 'completado'; // pedidos antiguos
  if (ESTADOS_PEDIDO[estado]) return estado;
  return 'en_proceso';
};

export const obtenerInfoEstado = (estado) =>
  ESTADOS_PEDIDO[normalizarEstado(estado)] || ESTADOS_PEDIDO.en_proceso;

export const reembolsoFueRechazado = (pedido) =>
  Boolean(pedido?.reembolso && pedido.reembolso.estado === 'rechazado');

export const puedeSolicitarReembolso = (pedido) => {
  if (!pedido || pedido.legacy) return false;
  const estado = normalizarEstado(pedido.estado);
  if (!['en_proceso', 'completado'].includes(estado)) return false;
  return !(pedido.reembolso && pedido.reembolso.estado === 'en_proceso');
};

// ---------- Motivos frecuentes que elige el cliente ----------
// El texto se precarga en el campo de descripción y puede editarse.
export const MOTIVOS_REEMBOLSO = [
  {
    id: 'no_recibido',
    label: 'No recibí el pedido',
    texto:
      'Realicé el pago pero aún no he recibido el juego ni los datos de acceso correspondientes.',
  },
  {
    id: 'producto_con_problema',
    label: 'El producto presenta un problema',
    texto:
      'El juego o la cuenta presenta un error y no puedo usarlo correctamente. Adjunto los detalles en el siguiente mensaje.',
  },
  {
    id: 'compra_equivocada',
    label: 'Compré el producto equivocado',
    texto:
      'Compré por error un juego o una plataforma que no era la que necesitaba para mi consola.',
  },
  {
    id: 'pago_duplicado',
    label: 'Pago duplicado',
    texto: 'El pago del mismo pedido se realizó dos veces y solicito la devolución del duplicado.',
  },
  {
    id: 'otro',
    label: 'Otro motivo',
    texto: '',
  },
];

export const obtenerMotivoReembolso = (id) =>
  MOTIVOS_REEMBOLSO.find((motivo) => motivo.id === id) || null;

// ---------- Respuestas rápidas del gestor ----------
export const RESPUESTAS_REEMBOLSO = {
  aprobado: [
    'Reembolso aprobado. El dinero será devuelto por el mismo método de pago utilizado.',
    'Reembolso aprobado tras verificar tu caso. Disculpa las molestias ocasionadas.',
  ],
  rechazado: [
    'El reembolso fue rechazado porque el producto ya fue entregado y activado correctamente.',
    'El reembolso fue rechazado porque la solicitud no cumple con las condiciones de compra.',
    'El reembolso fue rechazado porque los datos de pago no coinciden con el pedido.',
  ],
  directo: [
    'Reembolso emitido por el equipo de BytesGames. El dinero será devuelto por el mismo método de pago.',
    'Reembolso gestionado directamente por administración tras revisar el pedido.',
  ],
};
