// ============================================================
//  PREGUNTAS FRECUENTES DINÁMICAS (Firestore)
//  Documento: configuracion/preguntasFrecuentes
//  Contiene dos conjuntos editables desde el panel:
//    - general: Preguntas Frecuentes públicas de la tienda
//    - plus:    Preguntas Frecuentes de PlayStation Plus
//  Si el documento no existe, se usan los valores por defecto.
// ============================================================
import { doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { WHATSAPP_EMPRESA } from '../config/pagos';
import { registrarBitacora } from './bitacora';

export const RUTA_CONFIG_PREGUNTAS = ['configuracion', 'preguntasFrecuentes'];

export const CATEGORIAS_FAQ = [
  { id: 'todas', label: 'Todas' },
  { id: 'licencias', label: 'Cuentas y licencias' },
  { id: 'descargas', label: 'Descargas e instalación' },
  { id: 'pedidos', label: 'Pedidos y seguimiento' },
  { id: 'pagos', label: 'Pagos y cupones' },
  { id: 'reembolsos', label: 'Reembolsos y soporte' },
  { id: 'playstation', label: 'PlayStation Plus' },
];

export const CATEGORIAS_EDITABLES = CATEGORIAS_FAQ.filter((c) => c.id !== 'todas');

export const PREGUNTAS_GENERALES_POR_DEFECTO = [
  {
    id: 'cuenta-principal',
    categoria: 'licencias',
    question: '¿Qué significa "CUENTA PRINCIPAL"?',
    keywords: ['principal', 'consola', 'trofeos', 'licencia', 'ps4', 'ps5', 'cambiar juego'],
    answer: [
      'Una Cuenta Principal en una PS4 o PS5 es aquella que permite acceder y jugar a los juegos descargados desde cualquier otra cuenta en la misma consola, sin ninguna restricción; permitiendo poder ganar trofeos con tu usuario.',
      'Además, el juego asociado a esta cuenta es elegible para ser cambiado por otro del catálogo.',
    ],
    activo: true,
  },
  {
    id: 'cuenta-secundaria',
    categoria: 'licencias',
    question: '¿Qué significa "CUENTA SECUNDARIA"?',
    keywords: ['secundaria', 'licencia', 'ps4', 'ps5', 'jugar', 'cambiar juego'],
    answer: [
      'Una Cuenta Secundaria en una PS4 o PS5 es aquella en la que se debe jugar el juego directamente desde la cuenta proporcionada.',
      'Esta opción es ideal para aquellos que buscan solo disfrutar sus juegos favoritos sin exceder en gastos; el juego asociado a esta cuenta también es elegible para ser cambiado por otro del catálogo.',
    ],
    activo: true,
  },
  {
    id: 'diferencia-licencias',
    categoria: 'licencias',
    question: '¿Cuál es la diferencia entre cuenta principal y secundaria?',
    keywords: ['diferencia', 'principal', 'secundaria', 'comparar', 'elegir'],
    answer: [
      'Con la Cuenta Principal puedes jugar desde tu propio usuario de la consola, ganar trofeos y compartir el juego con otras cuentas del mismo equipo. La Cuenta Secundaria se usa directamente desde la cuenta que te entregamos y suele ser la opción más económica.',
      'Si tienes dudas sobre cuál te conviene según tu consola, escríbenos por WhatsApp antes de comprar y te orientamos.',
    ],
    activo: true,
  },
  {
    id: 'cambiar-juego',
    categoria: 'licencias',
    question: '¿Puedo cambiar un juego por otro del catálogo?',
    keywords: ['cambio', 'canje', 'cambiar', 'otro juego', 'catálogo'],
    answer: [
      'Los juegos adquiridos como cuenta principal o secundaria son elegibles para cambio por otro título del catálogo, siempre que el pedido cumpla las condiciones vigentes.',
      'Escríbenos por WhatsApp con tu número de pedido para revisar la disponibilidad del juego que deseas y coordinar el cambio.',
    ],
    activo: true,
  },
  {
    id: 'cuenta-segura',
    categoria: 'licencias',
    question: '¿Es seguro usar una cuenta compartida?',
    keywords: ['seguro', 'seguridad', 'cuenta', 'compartida', 'contraseña', 'datos'],
    answer: [
      'Sí. Las cuentas son cuentas de juego legítimas con los juegos adquiridos en la tienda oficial. Te recomendamos no modificar los datos de la cuenta, no vincular correos ni cambiar la contraseña.',
      'Si notas algún inconveniente con el acceso, contáctanos por WhatsApp para ayudarte a resolverlo.',
    ],
    activo: true,
  },
  {
    id: 'descargar-ps3',
    categoria: 'descargas',
    question: '¿Cómo descargar un juego de PS3?',
    keywords: ['descargar', 'ps3', 'playstation 3', 'instalar', 'store'],
    answer: [
      '1) Antes que nada vamos a verificar que no hayan errores por actualizaciones pendientes o algún mantenimiento. Favor entrar en la Store de su usuario.',
      '2) Una vez verificado que no hay problemas, nos salimos de la store y procedemos a crear un usuario. Este usuario debe llamarse como el nombre del juego para que no se pierda o se modifique.',
    ],
    activo: true,
  },
  {
    id: 'descargar-ps4-ps5',
    categoria: 'descargas',
    question: '¿Cómo descargo e instalo un juego de PS4 o PS5?',
    keywords: ['descargar', 'instalar', 'ps4', 'ps5', 'biblioteca', 'cuenta'],
    answer: [
      'Inicia sesión en la consola con la cuenta que te entregamos, entra a la Biblioteca de juegos y selecciona el juego para descargarlo. Mantén la consola conectada a internet y con espacio suficiente en el disco.',
      'Cuando la descarga termine, podrás jugar desde la cuenta indicada según el tipo de licencia (principal o secundaria). Si tienes problemas para ver el juego en la biblioteca, escríbenos por WhatsApp.',
    ],
    activo: true,
  },
  {
    id: 'descargar-pc',
    categoria: 'descargas',
    question: '¿Cómo recibo y descargo un juego de PC?',
    keywords: ['pc', 'steam', 'epic', 'launcher', 'descargar', 'instalar'],
    answer: [
      'Los juegos de PC se entregan según la plataforma indicada en el producto (por ejemplo, cuenta o clave para el launcher correspondiente). Recibirás las instrucciones y datos de acceso por WhatsApp o en el detalle de tu pedido.',
      'Instala el launcher oficial, inicia sesión con los datos entregados y comienza la descarga. Si el launcher solicita verificación adicional, contáctanos para apoyarte.',
    ],
    activo: true,
  },
  {
    id: 'descargar-xbox',
    categoria: 'descargas',
    question: '¿Cómo descargo un juego de Xbox?',
    keywords: ['xbox', 'xbox 360', 'xbox one', 'series', 'descargar', 'instalar'],
    answer: [
      'Inicia sesión en tu consola Xbox con la cuenta proporcionada, abre la biblioteca de juegos y descarga el título adquirido.',
      'Asegúrate de mantener la sesión iniciada durante la descarga y de no cerrar sesión hasta que la instalación finalice. Ante cualquier error, envíanos una captura por WhatsApp.',
    ],
    activo: true,
  },
  {
    id: 'tiempo-entrega',
    categoria: 'pedidos',
    question: '¿Cuánto tarda la entrega de mi pedido?',
    keywords: ['tiempo', 'entrega', 'demora', 'cuánto tarda', 'cuando llega'],
    answer: [
      'Los pedidos se revisan y verifican manualmente desde la gestión interna de BytesGames. Una vez confirmado el pago, el pedido pasa a “Pago confirmado” y luego a “En proceso de entrega”.',
      'La entrega suele ser rápida cuando el comprobante de pago está completo, pero puede variar según la disponibilidad del producto. Puedes seguir el estado en tiempo real desde tu perfil.',
    ],
    activo: true,
  },
  {
    id: 'seguimiento-pedido',
    categoria: 'pedidos',
    question: '¿Dónde puedo ver el estado de mi compra?',
    keywords: ['seguimiento', 'estado', 'perfil', 'pedido', 'compras', 'factura'],
    answer: [
      'Entra a tu perfil en la tienda y abre la sección de tus pedidos. Allí verás el estado actualizado en tiempo real: Pago por verificar, Pago confirmado, En proceso de entrega, Entregado, Reembolso en proceso o Reembolso exitoso.',
      'También puedes descargar la factura en PDF y consultar el detalle de productos, descuentos y comprobante de pago.',
    ],
    activo: true,
  },
  {
    id: 'estados-pedido',
    categoria: 'pedidos',
    question: '¿Qué significa cada estado de mi pedido?',
    keywords: ['estados', 'pago por verificar', 'pago confirmado', 'en entrega', 'entregado', 'reembolso'],
    answer: [
      '• Pago por verificar: recibimos tu pedido y estamos revisando el pago.',
      '• Pago confirmado: el pago fue verificado correctamente.',
      '• En proceso de entrega: estamos preparando los datos de acceso o la entrega del producto.',
      '• Entregado: el pedido fue completado con éxito.',
      '• Reembolso en proceso / Reembolso exitoso: tu solicitud de reembolso está en revisión o ya fue resuelta.',
    ],
    activo: true,
  },
  {
    id: 'stock-agotado',
    categoria: 'pedidos',
    question: '¿Qué pasa si un juego está agotado u oculto?',
    keywords: ['agotado', 'stock', 'disponible', 'oculto', 'sin stock'],
    answer: [
      'Si un producto no tiene stock disponible, no podrás agregarlo al carrito. Si ya realizaste un pedido y el producto no está disponible, el gestor se comunicará contigo para ofrecerte una alternativa o gestionar el reembolso correspondiente.',
    ],
    activo: true,
  },
  {
    id: 'metodos-pago',
    categoria: 'pagos',
    question: '¿Qué métodos de pago aceptan?',
    keywords: ['pago', 'zelle', 'zinli', 'binance', 'pago móvil', 'bancolombia', 'transferencia'],
    answer: [
      'Aceptamos Zelle, Zinli, Binance ID, Transferencia Venezuela / Pago Móvil y Bancolombia / Llave Bre-b. Al finalizar la compra, en el paso de pago verás los datos de la cuenta correspondiente al método que elijas.',
      'Realiza el pago por el monto exacto indicado en tu moneda seleccionada y guarda tu referencia o comprobante para agilizar la verificación.',
    ],
    activo: true,
  },
  {
    id: 'registrar-pago',
    categoria: 'pagos',
    question: '¿Cómo registro mi pago y envío el comprobante?',
    keywords: ['comprobante', 'referencia', 'pago', 'captura', 'enviar pago', 'verificar'],
    answer: [
      'Durante el checkout puedes colocar la referencia del pago y adjuntar una captura o enlace del comprobante. También puedes actualizarlo después desde tu perfil en el detalle del pedido.',
      'Si prefieres, puedes enviar la factura y el comprobante por WhatsApp con el número de tu pedido para acelerar la verificación.',
    ],
    activo: true,
  },
  {
    id: 'cupones',
    categoria: 'pagos',
    question: '¿Cómo aplico un cupón o una promoción 2x1?',
    keywords: ['cupón', 'cupon', 'descuento', 'promoción', '2x1', 'código'],
    answer: [
      'Agrega tus productos al carrito o al checkout y escribe el código del cupón en el campo correspondiente. El descuento se calcula automáticamente y queda guardado en tu pedido.',
      'En las promociones 2x1, por cada par de unidades la de menor precio es gratis. Si el cupón deja de aplicar por cambios en el carrito, se retirará automáticamente.',
    ],
    activo: true,
  },
  {
    id: 'bytes',
    categoria: 'pagos',
    question: '¿Qué son los Bytes y cómo funcionan?',
    keywords: ['bytes', 'puntos', 'canjeo', 'recompensa', 'descuento', 'moneda', 'cashback'],
    answer: [
      'Los Bytes son la moneda de recompensa de BytesGames: ganas Bytes por cada compra y el administrador los acredita en tu perfil una vez verificado el pedido.',
      'Puedes acumularlos o usarlos cuando quieras en tu próxima compra. Antes de confirmar el pedido, marca la casilla “Usar mis Bytes” para aplicar el descuento disponible; si la dejas desmarcada, tus Bytes se conservan para después.',
    ],
    activo: true,
  },
  {
    id: 'divisas',
    categoria: 'pagos',
    question: '¿En qué monedas puedo ver los precios?',
    keywords: ['divisas', 'moneda', 'usd', 'bolívares', 'pesos', 'tasa', 'cambio'],
    answer: [
      'Los precios base están en USD, pero puedes verlos en bolívares (BS) o pesos colombianos (COP) según la tasa de cambio vigente configurada por la tienda.',
      'En el resumen del carrito y del checkout se muestra el desglose en tu moneda, la tasa aplicada y el total en USD.',
    ],
    activo: true,
  },
  {
    id: 'factura-pdf',
    categoria: 'pagos',
    question: '¿Cómo descargo la factura de mi compra?',
    keywords: ['factura', 'pdf', 'recibo', 'descargar', 'comprobante'],
    answer: [
      'Al confirmar tu pedido y también desde tu perfil, en el detalle de cada compra, encontrarás el botón para descargar la factura en PDF con tus datos, productos, descuentos y total.',
    ],
    activo: true,
  },
  {
    id: 'como-solicitar-reembolso',
    categoria: 'reembolsos',
    question: '¿Cómo solicito un reembolso?',
    keywords: ['reembolso', 'devolución', 'solicitar', 'dinero', 'pedido'],
    answer: [
      'Desde tu perfil, abre el detalle del pedido y selecciona la opción de solicitar reembolso. Indica el motivo y envía la solicitud; el pedido pasará a “Reembolso en proceso”.',
      'El gestor revisará tu caso y te dará una respuesta con el motivo de la decisión. Si se aprueba, verás el estado “Reembolso exitoso” y el detalle del reembolso en tu perfil.',
    ],
    activo: true,
  },
  {
    id: 'tiempo-reembolso',
    categoria: 'reembolsos',
    question: '¿Cuánto tarda en procesarse un reembolso?',
    keywords: ['reembolso', 'tiempo', 'demora', 'cuánto tarda', 'devolución'],
    answer: [
      'Cada solicitud se revisa manualmente. El tiempo depende del método de pago utilizado y de la revisión del caso; el gestor te indicará por WhatsApp y en tu perfil el estado y los detalles de la resolución.',
    ],
    activo: true,
  },
  {
    id: 'juego-no-funciona',
    categoria: 'reembolsos',
    question: '¿Qué hago si el juego o la cuenta presenta un problema?',
    keywords: ['problema', 'error', 'no funciona', 'soporte', 'ayuda', 'acceso'],
    answer: [
      'Primero revisa que estás usando la cuenta y la licencia correctas según tu pedido. Si el problema continúa, escríbenos por WhatsApp con una captura o video del error y tu número de pedido.',
      'También puedes abrir una solicitud de reembolso desde tu perfil si el producto no se puede usar correctamente; el equipo revisará tu caso.',
    ],
    activo: true,
  },
  {
    id: 'contacto-soporte',
    categoria: 'reembolsos',
    question: '¿Cómo contacto a soporte?',
    keywords: ['soporte', 'contacto', 'whatsapp', 'ayuda', 'atención'],
    answer: [
      `Puedes escribirnos por WhatsApp al ${WHATSAPP_EMPRESA} con tu número de pedido y el detalle de tu consulta. Te responderemos lo antes posible en horario de atención.`,
      'Si tu consulta es sobre un pedido, tener a mano la referencia del pago y el comprobante nos ayuda a atenderte más rápido.',
    ],
    activo: true,
  },
  {
    id: 'playstation-plus',
    categoria: 'playstation',
    question: '¿Qué es PlayStation Plus?',
    keywords: ['playstation plus', 'ps plus', 'suscripción', 'multijugador', 'nube'],
    answer: [
      'PlayStation Plus es un servicio de suscripción de pago que te da acceso a un catálogo oficial de 640 juegos, multijugador online y almacenamiento en la nube para tus partidas guardadas.',
    ],
    activo: true,
  },
];

export const PREGUNTAS_PLUS_POR_DEFECTO = [
  {
    id: 'plus-que-es',
    question: '¿Qué es PlayStation Plus?',
    answer:
      'PlayStation Plus es el servicio de suscripción de PlayStation: te da acceso a un catálogo de juegos que rota mes a mes, multijugador online, descuentos exclusivos y almacenamiento en la nube para tus partidas guardadas.',
    activo: true,
  },
  {
    id: 'plus-cuanto-cuesta',
    question: '¿Cuánto cuesta PlayStation Plus en BytesGames?',
    answer:
      'Tenemos tres planes: PS4, PS5 y la licencia secundaria para PS4 y PS5. El precio vigente de cada uno se muestra en las tarjetas de la página de PlayStation Plus, está en dólares (USD) y se convierte automáticamente a la moneda que elijas en el header de la web.',
    activo: true,
  },
  {
    id: 'plus-licencia-principal-secundaria',
    question: '¿Cuál es la diferencia entre licencia principal y secundaria?',
    answer:
      'La licencia principal se activa en tu consola y tu cuenta como cuenta principal. La licencia secundaria está pensada para una segunda consola o para compartir con otra cuenta: es la opción más económica y también funciona en PS4 y PS5.',
    activo: true,
  },
  {
    id: 'plus-como-comprar',
    question: '¿Cómo compro mi membresía del Plus?',
    answer:
      'Elige el plan en esta página y pulsa «Añadir al carrito». La membresía entra al mismo carrito de BytesGames: completas tus datos, eliges el método de pago y envías la factura por WhatsApp, igual que con cualquier juego.',
    activo: true,
  },
  {
    id: 'plus-catalogo-para-siempre',
    question: '¿Los 640 juegos del catálogo son para siempre?',
    answer:
      'No. El catálogo de PlayStation Plus rota mes a mes: unos juegos entran y otros salen. La lista de esta página es la lista oficial de 640 títulos del catálogo y puede cambiar sin previo aviso.',
    activo: true,
  },
  {
    id: 'plus-jugar-online',
    question: '¿Puedo jugar online sin PlayStation Plus?',
    answer:
      'Para la mayoría de los juegos multijugador online en consolas PlayStation se necesita una suscripción activa a PlayStation Plus. Los juegos free-to-play son la excepción más común.',
    activo: true,
  },
  {
    id: 'plus-juego-en-plus-y-tienda',
    question: '¿Qué pasa si un juego está en el Plus y también en la tienda?',
    answer:
      'Lo marcamos con «EN BYTESGAMES + PLUS». Puedes comprarlo en la tienda para tener acceso a su licencia sin depender de la suscripción, o jugarlo con tu membresía del Plus mientras esté en el catálogo.',
    activo: true,
  },
  {
    id: 'plus-cancelar-suscripcion',
    question: '¿Qué sucede con los juegos si cancelo mi suscripción?',
    answer:
      'Si cancelas la suscripción pierdes el acceso a los juegos descargados desde los catálogos del Plus (Extra y Premium). Los juegos que hayas comprado por separado en BytesGames siguen siendo tuyos.',
    activo: true,
  },
];

const normalizarTexto = (valor) => String(valor ?? '').trim();

const normalizarParrafos = (respuesta) => {
  if (Array.isArray(respuesta)) {
    return respuesta.map((p) => normalizarTexto(p)).filter(Boolean);
  }
  return String(respuesta ?? '')
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
};

const normalizarLista = (valor) => {
  if (Array.isArray(valor)) {
    return valor.map((v) => normalizarTexto(v)).filter(Boolean);
  }
  return String(valor ?? '')
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean);
};

const normalizarId = (valor, indice, prefijo) => {
  const limpio = normalizarTexto(valor)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  return limpio || `${prefijo}-${indice + 1}`;
};

export const normalizarPreguntaGeneral = (item = {}, indice = 0) => ({
  id: normalizarId(item.id, indice, 'faq'),
  categoria: CATEGORIAS_EDITABLES.some((c) => c.id === item.categoria)
    ? item.categoria
    : 'pedidos',
  question: normalizarTexto(item.question),
  answer: normalizarParrafos(item.answer),
  keywords: normalizarLista(item.keywords),
  activo: item.activo !== false,
  orden: Number.isFinite(Number(item.orden)) ? Number(item.orden) : indice + 1,
});

export const normalizarPreguntaPlus = (item = {}, indice = 0) => ({
  id: normalizarId(item.id, indice, 'plus'),
  question: normalizarTexto(item.question),
  answer: normalizarParrafos(item.answer).join('\n\n'),
  activo: item.activo !== false,
  orden: Number.isFinite(Number(item.orden)) ? Number(item.orden) : indice + 1,
});

export const normalizarPreguntasFrecuentes = (datos = {}) => {
  const tieneGeneral = Array.isArray(datos?.general);
  const tienePlus = Array.isArray(datos?.plus);
  const general = (tieneGeneral ? datos.general : PREGUNTAS_GENERALES_POR_DEFECTO)
    .map((item, i) => normalizarPreguntaGeneral(item, i))
    .sort((a, b) => a.orden - b.orden);
  const plus = (tienePlus ? datos.plus : PREGUNTAS_PLUS_POR_DEFECTO)
    .map((item, i) => normalizarPreguntaPlus(item, i))
    .sort((a, b) => a.orden - b.orden);
  return {
    existe: Boolean(datos && (datos.actualizadoISO || tieneGeneral || tienePlus)),
    general,
    plus,
    actualizadoPor: String(datos?.actualizadoPor || ''),
    actualizadoISO: String(datos?.actualizadoISO || ''),
  };
};

export function suscribirPreguntasFrecuentes(onData, onError) {
  if (!db) return () => {};
  return onSnapshot(
    doc(db, ...RUTA_CONFIG_PREGUNTAS),
    (snap) => onData(normalizarPreguntasFrecuentes(snap.exists() ? snap.data() : {})),
    (error) => {
      if (typeof onError === 'function') onError(error);
    }
  );
}

export async function guardarPreguntasFrecuentes(datos = {}, adminEmail = '') {
  if (!db) throw new Error('Firebase no está configurado.');
  const generalEntrada = Array.isArray(datos.general) ? datos.general : [];
  const plusEntrada = Array.isArray(datos.plus) ? datos.plus : [];

  const general = generalEntrada.map((item, indice) => {
    const normalizada = normalizarPreguntaGeneral(item, indice);
    if (normalizada.question.length < 3) {
      throw new Error(`La pregunta general #${indice + 1} necesita un texto de al menos 3 caracteres.`);
    }
    if (normalizada.answer.length === 0) {
      throw new Error(`La pregunta “${normalizada.question.slice(0, 50)}” necesita una respuesta.`);
    }
    return { ...normalizada, orden: indice + 1 };
  });

  const plus = plusEntrada.map((item, indice) => {
    const normalizada = normalizarPreguntaPlus(item, indice);
    if (normalizada.question.length < 3) {
      throw new Error(`La pregunta de PS Plus #${indice + 1} necesita un texto de al menos 3 caracteres.`);
    }
    if (normalizada.answer.length === 0) {
      throw new Error(`La pregunta “${normalizada.question.slice(0, 50)}” necesita una respuesta.`);
    }
    return { ...normalizada, orden: indice + 1 };
  });

  const usadosGeneral = new Set();
  general.forEach((item, indice) => {
    if (usadosGeneral.has(item.id)) item.id = `${item.id}-${indice + 1}`;
    usadosGeneral.add(item.id);
  });
  const usadosPlus = new Set();
  plus.forEach((item, indice) => {
    if (usadosPlus.has(item.id)) item.id = `${item.id}-${indice + 1}`;
    usadosPlus.add(item.id);
  });

  const ahora = Date.now();
  const iso = new Date(ahora).toISOString();
  await setDoc(
    doc(db, ...RUTA_CONFIG_PREGUNTAS),
    {
      general,
      plus,
      actualizadoPor: String(adminEmail || ''),
      actualizadoISO: iso,
      actualizadoMs: ahora,
      actualizadoEn: serverTimestamp(),
    },
    { merge: true }
  );
  registrarBitacora({
    accion: 'preguntas_actualizadas',
    entidad: 'configuracion',
    entidadId: 'preguntasFrecuentes',
    descripcion: `Preguntas frecuentes actualizadas (${general.length} generales, ${plus.length} de PS Plus)`,
    adminEmail,
    actorRol: 'admin',
    meta: { general: general.length, plus: plus.length },
  }).catch(() => {});
  return normalizarPreguntasFrecuentes({
    general,
    plus,
    actualizadoISO: iso,
    actualizadoPor: adminEmail,
  });
}

export const respuestaATexto = (pregunta) =>
  Array.isArray(pregunta?.answer)
    ? pregunta.answer.join('\n\n')
    : String(pregunta?.answer || '');

export const textoARespuesta = (texto) => normalizarParrafos(texto);

export const palabrasClaveATexto = (keywords) =>
  Array.isArray(keywords) ? keywords.join(', ') : String(keywords || '');

export const textoAPalabrasClave = (texto) => normalizarLista(texto);
