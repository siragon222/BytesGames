import React, { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { WHATSAPP_EMPRESA } from '../../config/pagos';
import './PreguntasFrecuentes.css';

// ============================================================
//  PREGUNTAS FRECUENTES
//  - Búsqueda por texto (sin distinguir acentos/mayúsculas)
//  - Filtros por categoría
//  - Deep-links: #/PreguntasFrecuentes#<id> o ?faq=<id>
// ============================================================

const CATEGORIAS = [
  { id: 'todas', label: 'Todas' },
  { id: 'licencias', label: 'Cuentas y licencias' },
  { id: 'descargas', label: 'Descargas e instalación' },
  { id: 'pedidos', label: 'Pedidos y seguimiento' },
  { id: 'pagos', label: 'Pagos y cupones' },
  { id: 'reembolsos', label: 'Reembolsos y soporte' },
  { id: 'playstation', label: 'PlayStation Plus' },
];

const FAQS = [
  {
    id: 'cuenta-principal',
    categoria: 'licencias',
    question: '¿Qué significa "CUENTA PRINCIPAL"?',
    keywords: ['principal', 'consola', 'trofeos', 'licencia', 'ps4', 'ps5', 'cambiar juego'],
    answer: [
      'Una Cuenta Principal en una PS4 o PS5 es aquella que permite acceder y jugar a los juegos descargados desde cualquier otra cuenta en la misma consola, sin ninguna restricción; permitiendo poder ganar trofeos con tu usuario.',
      'Además, el juego asociado a esta cuenta es elegible para ser cambiado por otro del catálogo.',
    ],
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
  },
  {
    id: 'stock-agotado',
    categoria: 'pedidos',
    question: '¿Qué pasa si un juego está agotado u oculto?',
    keywords: ['agotado', 'stock', 'disponible', 'oculto', 'sin stock'],
    answer: [
      'Si un producto no tiene stock disponible, no podrás agregarlo al carrito. Si ya realizaste un pedido y el producto no está disponible, el gestor se comunicará contigo para ofrecerte una alternativa o gestionar el reembolso correspondiente.',
    ],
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
  },
  {
    id: 'factura-pdf',
    categoria: 'pagos',
    question: '¿Cómo descargo la factura de mi compra?',
    keywords: ['factura', 'pdf', 'recibo', 'descargar', 'comprobante'],
    answer: [
      'Al confirmar tu pedido y también desde tu perfil, en el detalle de cada compra, encontrarás el botón para descargar la factura en PDF con tus datos, productos, descuentos y total.',
    ],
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
  },
  {
    id: 'tiempo-reembolso',
    categoria: 'reembolsos',
    question: '¿Cuánto tarda en procesarse un reembolso?',
    keywords: ['reembolso', 'tiempo', 'demora', 'cuánto tarda', 'devolución'],
    answer: [
      'Cada solicitud se revisa manualmente. El tiempo depende del método de pago utilizado y de la revisión del caso; el gestor te indicará por WhatsApp y en tu perfil el estado y los detalles de la resolución.',
    ],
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
  },
  {
    id: 'playstation-plus',
    categoria: 'playstation',
    question: '¿Qué es PlayStation Plus?',
    keywords: ['playstation plus', 'ps plus', 'suscripción', 'multijugador', 'nube'],
    answer: [
      'PlayStation Plus es un servicio de suscripción de pago que te da acceso a un catálogo oficial de 640 juegos, multijugador online y almacenamiento en la nube para tus partidas guardadas.',
    ],
  },
];

const CATEGORIA_LABEL = CATEGORIAS.reduce((mapa, categoria) => {
  mapa[categoria.id] = categoria.label;
  return mapa;
}, {});

const normalizarTexto = (texto) =>
  String(texto || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

const PreguntasFrecuentes = () => {
  const location = useLocation();
  const [activeId, setActiveId] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState('todas');

  // Deep-link por hash (#id) o por query (?faq=id)
  useEffect(() => {
    const hashId = decodeURIComponent((location.hash || '').replace(/^#/, '')).trim();
    const queryId = String(new URLSearchParams(location.search || '').get('faq') || '').trim();
    const objetivo = hashId || queryId;
    if (!objetivo) return undefined;
    const faq = FAQS.find((item) => item.id === objetivo);
    if (!faq) return undefined;
    setCategoria('todas');
    setBusqueda('');
    setActiveId(faq.id);
    const temporizador = setTimeout(() => {
      const elemento = document.getElementById(faq.id);
      if (elemento) {
        elemento.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 150);
    return () => clearTimeout(temporizador);
  }, [location.hash, location.search]);

  const lista = useMemo(() => {
    const tokens = normalizarTexto(busqueda).split(/\s+/).filter(Boolean);
    return FAQS.filter((faq) => {
      if (categoria !== 'todas' && faq.categoria !== categoria) return false;
      if (!tokens.length) return true;
      const texto = normalizarTexto(
        [
          faq.question,
          ...(faq.answer || []),
          ...(faq.keywords || []),
          CATEGORIA_LABEL[faq.categoria] || '',
        ].join(' ')
      );
      return tokens.every((token) => texto.includes(token));
    });
  }, [busqueda, categoria]);

  const hayFiltros = Boolean(busqueda.trim()) || categoria !== 'todas';

  const limpiarFiltros = () => {
    setBusqueda('');
    setCategoria('todas');
  };

  const alternar = (id) => {
    setActiveId((actual) => (actual === id ? null : id));
  };

  const urlSoporte = `https://wa.me/${String(WHATSAPP_EMPRESA).replace(/\D/g, '')}`;

  return (
    <div className="faq-container">
      <header className="faq-encabezado">
        <span className="faq-eyebrow">CENTRO DE AYUDA BYTESGAMES</span>
        <h1>Preguntas Frecuentes</h1>
        <p className="faq-intro">
          Respuestas rápidas sobre cuentas, licencias, descargas, pagos, cupones, entregas y
          reembolsos. Busca tu duda o filtra por categoría.
        </p>
      </header>

      <div className="faq-controles">
        <div className="faq-buscador">
          <span aria-hidden="true">🔎</span>
          <input
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Busca tu duda: cómo pagar, cupones, reembolsos, PS4, PC…"
            aria-label="Buscar en preguntas frecuentes"
          />
          {busqueda && (
            <button
              type="button"
              className="faq-buscador-limpiar"
              onClick={() => setBusqueda('')}
              aria-label="Limpiar búsqueda"
            >
              ✕
            </button>
          )}
        </div>

        <div className="faq-categorias" role="tablist" aria-label="Categorías de ayuda">
          {CATEGORIAS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={categoria === item.id}
              className={`faq-categoria ${categoria === item.id ? 'faq-categoria-activa' : ''}`}
              onClick={() => setCategoria(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="faq-resultados">
          <span>
            Mostrando <strong>{lista.length}</strong>{' '}
            {lista.length === 1 ? 'pregunta' : 'preguntas'}
            {hayFiltros ? ` de ${FAQS.length}` : ''}
          </span>
          {hayFiltros && (
            <button type="button" className="faq-limpiar" onClick={limpiarFiltros}>
              Limpiar filtros
            </button>
          )}
        </div>
      </div>

      {lista.length === 0 ? (
        <div className="faq-vacio">
          <span className="faq-vacio-icono" aria-hidden="true">
            🔎
          </span>
          <h3>No encontramos preguntas con esa búsqueda</h3>
          <p>Prueba con otras palabras o revisa todas las categorías disponibles.</p>
          <button type="button" className="faq-limpiar faq-limpiar-grande" onClick={limpiarFiltros}>
            Ver todas las preguntas
          </button>
        </div>
      ) : (
        <div className="faq-list">
          {lista.map((faq) => {
            const abierta = activeId === faq.id;
            return (
              <div
                key={faq.id}
                id={faq.id}
                className={`faq-item ${abierta ? 'faq-item-abierta' : ''}`}
              >
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => alternar(faq.id)}
                  aria-expanded={abierta}
                  aria-controls={`${faq.id}-respuesta`}
                >
                  <span className="faq-question-texto">
                    <span className="faq-etiqueta">{CATEGORIA_LABEL[faq.categoria]}</span>
                    <span className="question-text">{faq.question}</span>
                  </span>
                  <span className={`arrow ${abierta ? 'up' : 'down'}`} aria-hidden="true" />
                </button>
                {abierta && (
                  <div className="faq-answer" id={`${faq.id}-respuesta`}>
                    {faq.answer.map((parrafo, indice) => (
                      <p key={indice}>{parrafo}</p>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <section className="faq-ayuda">
        <div>
          <strong>¿No encontraste lo que buscabas?</strong>
          <p>
            Escríbenos por WhatsApp con tu número de pedido o tu consulta y te atenderemos lo antes
            posible.
          </p>
        </div>
        <a
          className="faq-ayuda-btn"
          href={urlSoporte}
          target="_blank"
          rel="noopener noreferrer"
        >
          💬 Escribir por WhatsApp
        </a>
      </section>
    </div>
  );
};

export default PreguntasFrecuentes;
