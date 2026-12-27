// ============================================================
//  CORREOS TRANSACCIONALES (cola compatible con Trigger Email)
//  Colección: correos/{id}  ->  { to, message: { subject, html, text } }
//  Se encola el correo en Firestore. Si tienes instalada la extensión
//  "Trigger Email" de Firebase apuntando a la colección "correos",
//  el envío se realiza automáticamente. Si no está instalada, los
//  documentos quedan en la cola sin afectar la compra ni el panel.
//  Ver GUIA-FIREBASE.md → Correos transaccionales.
// ============================================================
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../config/firebase';
import { ADMIN_EMAILS } from '../config/admin';
import { formatearFechaMs, formatearMontoMoneda, formatearUSD, resumenItemsPedido } from '../utils/pedidos';
import { obtenerInfoEstado } from '../config/pedidos';

const escaparHtml = (valor) =>
  String(valor ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const urlSeguimientoPedido = (pedido) => {
  const numero = encodeURIComponent(pedido?.numero || pedido?.id || '');
  try {
    const { origin, pathname } = window.location;
    return `${origin}${pathname}#/perfil?pedido=${numero}`;
  } catch {
    return `#/perfil?pedido=${numero}`;
  }
};

const nombreCliente = (pedido) =>
  `${pedido?.cliente?.nombre || ''} ${pedido?.cliente?.apellido || ''}`.trim() || 'cliente';

const plantillaHtml = ({ titulo, saludo, lineas = [], boton = null, pie = '' }) => {
  const cuerpo = lineas
    .map((linea) => `<p style="margin:0 0 10px;color:#d6d6d6;font-size:14px;line-height:1.55;">${linea}</p>`)
    .join('');
  const botonHtml = boton
    ? `<p style="margin:22px 0;"><a href="${escaparHtml(boton.url)}" style="display:inline-block;background:#ffcc00;color:#111;text-decoration:none;font-weight:700;padding:12px 20px;border-radius:8px;">${escaparHtml(boton.texto)}</a></p>`
    : '';
  return `<!doctype html><html><body style="margin:0;background:#0b0b0b;padding:24px;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:560px;margin:0 auto;background:#161616;border:1px solid #2b2b2b;border-radius:14px;overflow:hidden;">
    <div style="padding:20px 24px;background:#111;border-bottom:3px solid #ffcc00;">
      <strong style="color:#ffcc00;font-size:20px;letter-spacing:.5px;">BytesGames</strong>
    </div>
    <div style="padding:24px;">
      <h1 style="margin:0 0 14px;color:#fff;font-size:20px;">${escaparHtml(titulo)}</h1>
      <p style="margin:0 0 14px;color:#d6d6d6;font-size:14px;">${escaparHtml(saludo)}</p>
      ${cuerpo}
      ${botonHtml}
      ${pie ? `<p style="margin:18px 0 0;color:#8c8c8c;font-size:12px;line-height:1.5;">${pie}</p>` : ''}
    </div>
  </div>
</body></html>`;
};

async function encolarCorreo(to, { plantilla, asunto, texto, html, pedidoId = '', extra = {} }) {
  if (!db) return false;
  const destinatarios = Array.isArray(to) ? to.filter(Boolean) : [to].filter(Boolean);
  if (!destinatarios.length) return false;
  try {
    await Promise.all(
      destinatarios.map((destinatario) =>
        addDoc(collection(db, 'correos'), {
          to: String(destinatario),
          message: { subject: asunto, text: texto, html },
          plantilla,
          pedidoId: String(pedidoId || ''),
          ...extra,
          fechaISO: new Date().toISOString(),
          creadoEn: serverTimestamp(),
        })
      )
    );
    return true;
  } catch {
    // La cola de correo es opcional; nunca debe romper el flujo principal.
    return false;
  }
}

const datosPedidoTexto = (pedido) => {
  const estado = obtenerInfoEstado(pedido?.estado);
  const total = formatearMontoMoneda(pedido?.totalUSD, pedido?.moneda);
  return {
    numero: pedido?.numero || pedido?.id || '—',
    estado: estado.etiqueta,
    total,
    resumen: resumenItemsPedido(pedido),
    fecha: formatearFechaMs(pedido?.fechaPagoMs || Date.now()),
    enlace: urlSeguimientoPedido(pedido),
  };
};

// ---------- Pedido creado ----------
export async function enviarCorreoPedidoCreado(pedido) {
  if (!pedido) return false;
  const correo = pedido.cliente?.correo;
  if (!correo) return false;
  const d = datosPedidoTexto({ ...pedido, estado: 'pago_por_verificar' });
  const lineas = [
    `Recibimos tu pedido <strong>${escaparHtml(d.numero)}</strong> por un total de <strong>${escaparHtml(d.total)}</strong>.`,
    `Productos: ${escaparHtml(d.resumen)}.`,
    'Estado actual: <strong>Pago por verificar</strong>. Nuestro equipo revisará tu pago y te avisará por correo cuando lo confirme.',
    'Puedes seguir el estado en tiempo real desde tu perfil.',
  ];
  const texto = `Hola ${nombreCliente(pedido)}, recibimos tu pedido ${d.numero} por ${d.total}. Estado: Pago por verificar. Síguelo aquí: ${d.enlace}`;
  return encolarCorreo(correo, {
    plantilla: 'pedido_creado',
    asunto: `Recibimos tu pedido ${d.numero} · BytesGames`,
    texto,
    html: plantillaHtml({
      titulo: `Pedido ${d.numero} recibido`,
      saludo: `Hola ${nombreCliente(pedido)},`,
      lineas,
      boton: { texto: 'Ver seguimiento del pedido', url: d.enlace },
      pie: 'Si ya realizaste el pago, responde a este correo o envíanos el comprobante por WhatsApp para agilizar la verificación.',
    }),
    pedidoId: pedido.id,
  });
}

// ---------- Aviso interno al equipo por pedido nuevo ----------
export async function notificarAdminNuevoPedido(pedido) {
  if (!pedido || !ADMIN_EMAILS.length) return false;
  const d = datosPedidoTexto(pedido);
  const lineas = [
    `Entró un pedido nuevo de <strong>${escaparHtml(nombreCliente(pedido))}</strong> (${escaparHtml(pedido.cliente?.correo || 'sin correo')}).`,
    `Pedido <strong>${escaparHtml(d.numero)}</strong> · ${escaparHtml(d.resumen)} · <strong>${escaparHtml(d.total)}</strong>.`,
    `Método: ${escaparHtml(pedido.metodo || '—')}${pedido.referencia ? ` · Ref: ${escaparHtml(pedido.referencia)}` : ''}.`,
  ];
  return encolarCorreo(ADMIN_EMAILS, {
    plantilla: 'admin_pedido_nuevo',
    asunto: `Nuevo pedido ${d.numero} · ${d.total}`,
    texto: `Nuevo pedido ${d.numero} de ${nombreCliente(pedido)} por ${d.total}. Revísalo en el panel de gestión.`,
    html: plantillaHtml({
      titulo: 'Nuevo pedido en la tienda',
      saludo: 'Equipo de BytesGames:',
      lineas,
      boton: { texto: 'Abrir historial del cliente', url: d.enlace },
    }),
    pedidoId: pedido.id,
    tipo: 'admin',
  });
}

// ---------- Cambio de estado ----------
export async function enviarCorreoEstadoPedido(pedido, nuevoEstado, nota = '') {
  if (!pedido?.cliente?.correo) return false;
  const d = datosPedidoTexto({ ...pedido, estado: nuevoEstado });
  const asuntos = {
    pago_confirmado: `Pago confirmado · Pedido ${d.numero}`,
    en_entrega: `Tu pedido ${d.numero} está en entrega`,
    entregado: `Pedido ${d.numero} entregado · BytesGames`,
    completado: `Pedido ${d.numero} finalizado · BytesGames`,
  };
  const notas = {
    pago_confirmado: 'Verificamos tu pago correctamente. Ya estamos preparando tu pedido.',
    en_entrega: 'Tu pedido está en proceso de entrega. En breve recibirás los datos de acceso.',
    entregado: 'Tu pedido fue entregado. ¡Gracias por comprar en BytesGames!',
    completado: 'Tu pedido fue finalizado con éxito. ¡Gracias por comprar en BytesGames!',
  };
  const detalle = notas[nuevoEstado] || 'Tu pedido fue actualizado.';
  const lineas = [
    `El estado de tu pedido <strong>${escaparHtml(d.numero)}</strong> cambió a <strong>${escaparHtml(d.estado)}</strong>.`,
    escaparHtml(detalle),
    ...(nota ? [`Nota del equipo: ${escaparHtml(nota)}`] : []),
  ];
  return encolarCorreo(pedido.cliente.correo, {
    plantilla: `estado_${nuevoEstado}`,
    asunto: asuntos[nuevoEstado] || `Pedido ${d.numero} actualizado · BytesGames`,
    texto: `Hola ${nombreCliente(pedido)}, tu pedido ${d.numero} está ahora en estado ${d.estado}. ${detalle}${nota ? ` Nota: ${nota}` : ''} Seguimiento: ${d.enlace}`,
    html: plantillaHtml({
      titulo: `Pedido ${d.numero}: ${d.estado}`,
      saludo: `Hola ${nombreCliente(pedido)},`,
      lineas,
      boton: { texto: 'Ver mi pedido', url: d.enlace },
    }),
    pedidoId: pedido.id,
  });
}

// ---------- Reembolsos ----------
export async function enviarCorreoSolicitudReembolso(pedido) {
  if (!pedido?.cliente?.correo) return false;
  const d = datosPedidoTexto(pedido);
  return encolarCorreo(pedido.cliente.correo, {
    plantilla: 'reembolso_solicitado',
    asunto: `Solicitud de reembolso recibida · Pedido ${d.numero}`,
    texto: `Hola ${nombreCliente(pedido)}, recibimos tu solicitud de reembolso del pedido ${d.numero}. Te responderemos pronto. Seguimiento: ${d.enlace}`,
    html: plantillaHtml({
      titulo: 'Recibimos tu solicitud de reembolso',
      saludo: `Hola ${nombreCliente(pedido)},`,
      lineas: [
        `Tu solicitud para el pedido <strong>${escaparHtml(d.numero)}</strong> quedó registrada y está en revisión.`,
        `Motivo indicado: ${escaparHtml(pedido.reembolso?.motivoLabel || pedido.reembolso?.motivo || '—')}.`,
        'Cuando el equipo la resuelva, verás la respuesta en tu historial de pedidos y te avisaremos por correo.',
      ],
      boton: { texto: 'Ver estado de mi solicitud', url: d.enlace },
    }),
    pedidoId: pedido.id,
  });
}

export async function notificarAdminReembolso(pedido) {
  if (!pedido || !ADMIN_EMAILS.length) return false;
  const d = datosPedidoTexto(pedido);
  return encolarCorreo(ADMIN_EMAILS, {
    plantilla: 'admin_reembolso_solicitado',
    asunto: `Solicitud de reembolso · Pedido ${d.numero}`,
    texto: `${nombreCliente(pedido)} solicitó reembolso del pedido ${d.numero} (${formatearUSD(pedido.totalUSD)}).`,
    html: plantillaHtml({
      titulo: 'Nueva solicitud de reembolso',
      saludo: 'Equipo de BytesGames:',
      lineas: [
        `<strong>${escaparHtml(nombreCliente(pedido))}</strong> solicitó reembolso del pedido <strong>${escaparHtml(d.numero)}</strong> por <strong>${escaparHtml(formatearMontoMoneda(pedido.totalUSD, pedido.moneda))}</strong>.`,
        `Motivo: ${escaparHtml(pedido.reembolso?.motivoLabel || '—')} — “${escaparHtml(pedido.reembolso?.motivo || '')}”.`,
      ],
      boton: { texto: 'Ver perfil del cliente', url: d.enlace },
    }),
    pedidoId: pedido.id,
    tipo: 'admin',
  });
}

export async function enviarCorreoReembolsoResuelto(pedido, resultado = 'aprobado') {
  if (!pedido?.cliente?.correo) return false;
  const d = datosPedidoTexto(pedido);
  const aprobado = resultado === 'aprobado';
  const reembolso = pedido.reembolso || {};
  const lineas = [
    aprobado
      ? `Tu reembolso del pedido <strong>${escaparHtml(d.numero)}</strong> fue <strong>aprobado</strong> por ${escaparHtml(formatearUSD(pedido.totalUSD))}.`
      : `Tu solicitud de reembolso del pedido <strong>${escaparHtml(d.numero)}</strong> fue <strong>rechazada</strong>.`,
    reembolso.respuestaGestor ? `Respuesta del equipo: ${escaparHtml(reembolso.respuestaGestor)}` : '',
    aprobado
      ? 'El dinero se devuelve por el mismo método de pago utilizado. Si adjuntamos comprobante, lo verás en tu historial.'
      : 'El pedido conserva su estado anterior. Puedes consultar los detalles en tu perfil.',
  ].filter(Boolean);
  return encolarCorreo(pedido.cliente.correo, {
    plantilla: aprobado ? 'reembolso_aprobado' : 'reembolso_rechazado',
    asunto: aprobado
      ? `Reembolso aprobado · Pedido ${d.numero}`
      : `Respuesta a tu solicitud de reembolso · Pedido ${d.numero}`,
    texto: `Hola ${nombreCliente(pedido)}, ${aprobado ? 'tu reembolso fue aprobado' : 'tu solicitud de reembolso fue rechazada'} (pedido ${d.numero}). ${reembolso.respuestaGestor || ''} Seguimiento: ${d.enlace}`,
    html: plantillaHtml({
      titulo: aprobado ? 'Reembolso aprobado' : 'Solicitud de reembolso rechazada',
      saludo: `Hola ${nombreCliente(pedido)},`,
      lineas,
      boton: { texto: 'Ver mi historial', url: d.enlace },
    }),
    pedidoId: pedido.id,
  });
}
