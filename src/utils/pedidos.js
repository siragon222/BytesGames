// ============================================================
//  UTILIDADES DE PRESENTACIÓN PARA PEDIDOS
//  Formateo de montos, fechas, nombres y agrupaciones por
//  mes/día (hora local del navegador).
// ============================================================
import { fechaPagoMsPedido, fechaReembolsoMsPedido, fechaVentaMsPedido } from '../services/pedidos';

export const formatearUSD = (usd) =>
  `$ ${(Number(usd) || 0).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export const formatearMontoMoneda = (usd, moneda) => {
  const simbolo = moneda?.symbol ?? '$ ';
  const factor = Number(moneda?.factor) || 1;
  return `${simbolo}${((Number(usd) || 0) * factor).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

export const formatearMontoPedido = (pedido) => {
  if (!pedido) return formatearUSD(0);
  return formatearMontoMoneda(pedido.totalUSD, pedido.moneda);
};

export const formatearFechaMs = (ms, opciones = {}) => {
  if (!ms) return '—';
  try {
    return new Date(ms).toLocaleString('es-VE', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      ...opciones,
    });
  } catch {
    return '—';
  }
};

export const formatearFechaCortaMs = (ms) => {
  if (!ms) return '—';
  try {
    return new Date(ms).toLocaleDateString('es-VE', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '—';
  }
};

export const nombreClientePedido = (pedido) => {
  const cliente = pedido?.cliente || {};
  const nombre = `${cliente.nombre || ''} ${cliente.apellido || ''}`.trim();
  return nombre || pedido?.correo || 'Cliente';
};

export const resumenItemsPedido = (pedido) => {
  const items = Array.isArray(pedido?.items) ? pedido.items : [];
  if (!items.length) return 'Sin productos';
  return items
    .map((item) => {
      const nombre = item.title || item.nombre || 'Producto';
      const cantidad = Number(item.cantidad) || 1;
      return cantidad > 1 ? `${cantidad}× ${nombre}` : nombre;
    })
    .join(', ');
};

export const totalUnidadesPedido = (pedido) =>
  Number(pedido?.unidades) ||
  (Array.isArray(pedido?.items)
    ? pedido.items.reduce((suma, item) => suma + (Number(item.cantidad) || 1), 0)
    : 0);

// ---------- Fechas locales para caja / filtros ----------
export const claveMes = (ms) => {
  if (!ms) return '';
  const fecha = new Date(ms);
  return `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}`;
};

export const claveDia = (ms) => {
  if (!ms) return '';
  const fecha = new Date(ms);
  return `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}-${String(
    fecha.getDate()
  ).padStart(2, '0')}`;
};

export const mesActualClave = () => claveMes(Date.now());

export const nombreMesClave = (clave) => {
  if (!clave || !/^\d{4}-\d{2}$/.test(clave)) return '';
  const [anio, mes] = clave.split('-').map(Number);
  try {
    return new Date(anio, mes - 1, 1).toLocaleDateString('es-VE', {
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return clave;
  }
};

export const etiquetaDiaClave = (clave) => {
  if (!clave || !/^\d{4}-\d{2}-\d{2}$/.test(clave)) return clave;
  const [anio, mes, dia] = clave.split('-').map(Number);
  try {
    return new Date(anio, mes - 1, dia).toLocaleDateString('es-VE', {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return clave;
  }
};

export const diasDelMes = (claveMesStr) => {
  if (!claveMesStr || !/^\d{4}-\d{2}$/.test(claveMesStr)) return 31;
  const [anio, mes] = claveMesStr.split('-').map(Number);
  return new Date(anio, mes, 0).getDate();
};

export { fechaPagoMsPedido, fechaVentaMsPedido, fechaReembolsoMsPedido };
