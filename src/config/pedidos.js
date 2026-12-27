// ============================================================
//  ESTADOS, MOTIVOS Y RESPUESTAS DE PEDIDOS / REEMBOLSOS
//  Se usan tanto en el perfil del cliente como en el panel
//  de gestión para que ambos lados hablen el mismo idioma.
// ============================================================

export const ESTADOS_PEDIDO = {
  pago_por_verificar: {
    id: 'pago_por_verificar',
    etiqueta: 'Pago por verificar',
    tono: 'proceso',
    paso: 1,
    descripcion: 'Recibimos tu pedido. El gestor está verificando el pago.',
  },
  en_proceso: {
    id: 'en_proceso',
    etiqueta: 'En proceso',
    tono: 'proceso',
    paso: 1,
    descripcion: 'Pedido recibido. El gestor está revisando tu compra.',
  },
  pago_confirmado: {
    id: 'pago_confirmado',
    etiqueta: 'Pago confirmado',
    tono: 'exito',
    paso: 2,
    descripcion: 'Tu pago fue verificado y confirmado por el gestor.',
  },
  en_entrega: {
    id: 'en_entrega',
    etiqueta: 'En proceso de entrega',
    tono: 'exito',
    paso: 3,
    descripcion: 'Estamos preparando y entregando los datos de acceso de tu compra.',
  },
  entregado: {
    id: 'entregado',
    etiqueta: 'Entregado',
    tono: 'exito',
    paso: 4,
    descripcion: 'Pedido entregado y finalizado con éxito.',
  },
  completado: {
    id: 'completado',
    etiqueta: 'Compra exitosa',
    tono: 'exito',
    paso: 4,
    descripcion: 'Compra finalizada con éxito por el gestor.',
  },
  reembolso_en_proceso: {
    id: 'reembolso_en_proceso',
    etiqueta: 'Reembolso en proceso',
    tono: 'proceso',
    paso: 0,
    descripcion: 'Solicitud de reembolso en revisión por el gestor.',
  },
  reembolsado: {
    id: 'reembolsado',
    etiqueta: 'Reembolso exitoso',
    tono: 'reembolso',
    paso: 0,
    descripcion: 'Reembolso aprobado y procesado.',
  },
};

// Pasos visibles del seguimiento en el perfil del cliente.
export const PASOS_SEGUIMIENTO = [
  { id: 'recibido', etiqueta: 'Pedido recibido', estados: ['pago_por_verificar', 'en_proceso', 'pago_confirmado', 'en_entrega', 'entregado', 'completado'] },
  { id: 'pago', etiqueta: 'Pago confirmado', estados: ['pago_confirmado', 'en_entrega', 'entregado', 'completado'] },
  { id: 'entrega', etiqueta: 'En entrega', estados: ['en_entrega', 'entregado', 'completado'] },
  { id: 'entregado', etiqueta: 'Entregado', estados: ['entregado', 'completado'] },
];

// Estados que ya cuentan como venta cobrada en caja.
export const ESTADOS_VENTA = ['completado', 'entregado', 'reembolso_en_proceso', 'reembolsado'];

// Estados "vivos" (aún no finalizados) que requieren atención del panel.
export const ESTADOS_PENDIENTES = [
  'pago_por_verificar',
  'en_proceso',
  'pago_confirmado',
  'en_entrega',
  'reembolso_en_proceso',
];

// Estados sobre los que el cliente puede pedir reembolso.
export const ESTADOS_REEMBOLSABLES = [
  'pago_por_verificar',
  'en_proceso',
  'pago_confirmado',
  'en_entrega',
  'entregado',
  'completado',
];

// Siguiente paso natural del flujo de verificación de pago.
export const SIGUIENTE_ESTADO = {
  en_proceso: { estado: 'pago_confirmado', accion: 'Confirmar pago', texto: 'Pago verificado y confirmado' },
  pago_por_verificar: { estado: 'pago_confirmado', accion: 'Confirmar pago', texto: 'Pago verificado y confirmado' },
  pago_confirmado: { estado: 'en_entrega', accion: 'Iniciar entrega', texto: 'Pedido en proceso de entrega' },
  en_entrega: { estado: 'entregado', accion: 'Marcar como entregado', texto: 'Pedido entregado al cliente' },
};

export const normalizarEstado = (estado) => {
  if (estado === 'pagado') return 'completado'; // pedidos antiguos
  if (ESTADOS_PEDIDO[estado]) return estado;
  return 'pago_por_verificar';
};

export const obtenerInfoEstado = (estado) =>
  ESTADOS_PEDIDO[normalizarEstado(estado)] || ESTADOS_PEDIDO.pago_por_verificar;

export const esEstadoVenta = (estado) => ESTADOS_VENTA.includes(normalizarEstado(estado));

export const esEstadoPendiente = (estado) =>
  ESTADOS_PENDIENTES.includes(normalizarEstado(estado));

export const reembolsoFueRechazado = (pedido) =>
  Boolean(pedido?.reembolso && pedido.reembolso.estado === 'rechazado');

export const puedeSolicitarReembolso = (pedido) => {
  if (!pedido || pedido.legacy) return false;
  const estado = normalizarEstado(pedido.estado);
  if (ESTADOS_REEMBOLSABLES.includes(estado) === false) return false;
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

// ---------- Motivos internos para reembolsos directos ----------
export const MOTIVOS_REEMBOLSO_GESTOR = [
  'Pedido no disponible o sin stock',
  'Pago duplicado confirmado por administración',
  'Error de precio o de producto en el pedido',
  'Solicitud atendida directamente por administración',
  'Otro motivo (indicar en la respuesta al cliente)',
];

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
