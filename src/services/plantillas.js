// ============================================================
//  PLANTILLAS RÁPIDAS DE WHATSAPP (Firestore)
//  Documento: configuracion/plantillasWhatsApp
//  El panel las edita y las usa para abrir WhatsApp con el
//  mensaje ya redactado. Variables disponibles:
//    {cliente} {pedido} {estado} {total} {productos} {metodo}
// ============================================================
import { doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { obtenerInfoEstado } from '../config/pedidos';
import { registrarBitacora } from './bitacora';
import { formatearMontoPedido, nombreClientePedido, resumenItemsPedido } from '../utils/pedidos';

export const RUTA_CONFIG_PLANTILLAS = ['configuracion', 'plantillasWhatsApp'];

export const VARIABLES_PLANTILLAS = [
  { clave: 'cliente', ayuda: 'Nombre del cliente' },
  { clave: 'pedido', ayuda: 'Número de factura / pedido' },
  { clave: 'estado', ayuda: 'Estado actual del pedido' },
  { clave: 'total', ayuda: 'Total del pedido en su moneda' },
  { clave: 'productos', ayuda: 'Lista resumida de productos' },
  { clave: 'metodo', ayuda: 'Método de pago indicado' },
];

export const PLANTILLAS_WHATSAPP_POR_DEFECTO = [
  {
    id: 'pedido_creado',
    label: 'Pedido creado',
    descripcion: 'Confirmación inicial al recibir el pedido.',
    texto:
      'Hola {cliente} 👋, recibimos tu pedido {pedido} en BytesGames por {total} ({productos}). Estado actual: {estado}. Estamos verificando tu pago y te avisamos por aquí.',
  },
  {
    id: 'recordatorio_pago',
    label: 'Recordatorio de pago',
    descripcion: 'Para pedidos que aún no tienen comprobante verificado.',
    texto:
      'Hola {cliente} 👋, te recordamos que tu pedido {pedido} por {total} está en estado {estado}. Método: {metodo}. Envíanos tu referencia o comprobante para agilizar la verificación.',
  },
  {
    id: 'pago_confirmado',
    label: 'Pago confirmado',
    descripcion: 'Aviso cuando el pago ya fue verificado.',
    texto:
      'Hola {cliente} ✅, tu pago del pedido {pedido} fue confirmado. Total: {total}. Ya estamos preparando tu entrega.',
  },
  {
    id: 'en_entrega',
    label: 'Pedido en entrega',
    descripcion: 'Aviso cuando el pedido está en preparación/entrega.',
    texto:
      'Hola {cliente} 🎮, tu pedido {pedido} está en proceso de entrega. En breve recibirás los datos de acceso correspondientes.',
  },
  {
    id: 'entregado',
    label: 'Pedido entregado',
    descripcion: 'Cierre exitoso de la compra.',
    texto:
      'Hola {cliente} ✅, tu pedido {pedido} fue entregado. ¡Gracias por comprar en BytesGames! Si necesitas algo, responde por aquí.',
  },
  {
    id: 'reembolso_en_proceso',
    label: 'Reembolso en revisión',
    descripcion: 'Acuse de recibo de una solicitud de reembolso.',
    texto:
      'Hola {cliente}, recibimos tu solicitud de reembolso del pedido {pedido} por {total}. Está en revisión y te responderemos por aquí y en tu perfil.',
  },
  {
    id: 'reembolso_aprobado',
    label: 'Reembolso aprobado',
    descripcion: 'Aviso de reembolso aprobado.',
    texto:
      'Hola {cliente}, tu reembolso del pedido {pedido} por {total} fue aprobado. El dinero se devolverá por el mismo método de pago ({metodo}).',
  },
  {
    id: 'reembolso_rechazado',
    label: 'Reembolso rechazado',
    descripcion: 'Aviso de solicitud de reembolso rechazada.',
    texto:
      'Hola {cliente}, revisamos tu solicitud de reembolso del pedido {pedido} y fue rechazada. Escríbenos por aquí si tienes dudas.',
  },
];

export const normalizarPlantillas = (datos = {}) => {
  const guardadas = datos && typeof datos.plantillas === 'object' && datos.plantillas
    ? datos.plantillas
    : {};
  const plantillas = PLANTILLAS_WHATSAPP_POR_DEFECTO.map((base) => {
    const personalizada = Array.isArray(guardadas)
      ? guardadas.find((p) => p && p.id === base.id)
      : guardadas[base.id];
    const texto =
      typeof personalizada === 'string'
        ? personalizada
        : personalizada && typeof personalizada.texto === 'string'
          ? personalizada.texto
          : '';
    return {
      ...base,
      texto: texto.trim() ? texto : base.texto,
    };
  });
  return {
    existe: Boolean(datos && datos.actualizadoISO),
    plantillas,
    actualizadoPor: String(datos?.actualizadoPor || ''),
    actualizadoISO: String(datos?.actualizadoISO || ''),
  };
};

export function suscribirPlantillas(onData, onError) {
  if (!db) return () => {};
  return onSnapshot(
    doc(db, ...RUTA_CONFIG_PLANTILLAS),
    (snap) => onData(normalizarPlantillas(snap.exists() ? snap.data() : {})),
    (error) => {
      if (typeof onError === 'function') onError(error);
    }
  );
}

export async function guardarPlantillas(plantillas = [], adminEmail = '') {
  if (!db) throw new Error('Firebase no está configurado.');
  const mapa = {};
  PLANTILLAS_WHATSAPP_POR_DEFECTO.forEach((base) => {
    const encontrada = plantillas.find((p) => p && p.id === base.id);
    const texto = String(encontrada?.texto || '').trim();
    if (texto.length < 5) {
      throw new Error(`La plantilla “${base.label}” debe tener al menos 5 caracteres.`);
    }
    mapa[base.id] = { texto };
  });
  const ahora = Date.now();
  await setDoc(
    doc(db, ...RUTA_CONFIG_PLANTILLAS),
    {
      plantillas: mapa,
      actualizadoPor: String(adminEmail || ''),
      actualizadoISO: new Date(ahora).toISOString(),
      actualizadoMs: ahora,
      actualizadoEn: serverTimestamp(),
    },
    { merge: true }
  );
  registrarBitacora({
    accion: 'plantillas_actualizadas',
    entidad: 'configuracion',
    entidadId: 'plantillasWhatsApp',
    descripcion: 'Plantillas rápidas de WhatsApp actualizadas',
    adminEmail,
    actorRol: 'admin',
    meta: { cantidad: Object.keys(mapa).length },
  }).catch(() => {});
  return normalizarPlantillas({ plantillas: mapa, actualizadoISO: new Date(ahora).toISOString(), actualizadoPor: adminEmail });
}

// Reemplaza las variables {clave} por sus valores.
export const renderizarPlantilla = (texto, variables = {}) => {
  let salida = String(texto || '');
  Object.entries(variables).forEach(([clave, valor]) => {
    salida = salida.split(`{${clave}}`).join(String(valor ?? ''));
  });
  return salida;
};

export const variablesDePedido = (pedido, extras = {}) => ({
  cliente: nombreClientePedido(pedido),
  pedido: pedido?.numero || pedido?.id || '',
  estado: obtenerInfoEstado(pedido?.estado).etiqueta,
  total: formatearMontoPedido(pedido),
  productos: resumenItemsPedido(pedido),
  metodo: pedido?.metodoLabel || pedido?.metodo || 'Pago',
  ...extras,
});

export const obtenerPlantilla = (plantillas, id) =>
  (plantillas || PLANTILLAS_WHATSAPP_POR_DEFECTO).find((p) => p.id === id) ||
  PLANTILLAS_WHATSAPP_POR_DEFECTO.find((p) => p.id === id) ||
  null;

export const construirMensajePlantilla = (plantillas, id, pedido, extras = {}) => {
  const plantilla = obtenerPlantilla(plantillas, id);
  if (!plantilla) return '';
  return renderizarPlantilla(plantilla.texto, variablesDePedido(pedido, extras));
};

export const urlWhatsAppConMensaje = (telefono, mensaje) => {
  const numero = String(telefono || '').replace(/\D/g, '');
  if (numero.length < 7) return '';
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje || '')}`;
};
