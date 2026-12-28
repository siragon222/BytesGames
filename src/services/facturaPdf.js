// ============================================================
//  FACTURA EN PDF (cliente y panel)
//  Genera un archivo PDF descargable con jsPDF (carga diferida).
//  Incluye número de pedido, cliente, juegos, método de pago,
//  desglose de ahorro/descuento, tasa de cambio, totales,
//  referencia/comprobante y enlace de seguimiento.
// ============================================================
import { obtenerInfoEstado } from '../config/pedidos';
import {
  formatearFechaMs,
  formatearMontoMoneda,
  formatearUSD,
  nombreClientePedido,
} from '../utils/pedidos';
import { formatearGB } from '../utils/peso';
import { obtenerRegalosItem } from '../utils/regalos';
import { formatearBytes } from './bytes';

const limpiarArchivo = (texto) =>
  String(texto || 'factura')
    .replace(/[\\/:*?"<>|]+/g, '-')
    .replace(/\s+/g, '-')
    .slice(0, 80);

const numero = (valor) => Number(valor) || 0;

export async function generarFacturaPDF(pedido) {
  if (!pedido) throw new Error('No hay pedido para generar la factura.');
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
  const paginaAncho = doc.internal.pageSize.getWidth();
  const paginaAlto = doc.internal.pageSize.getHeight();
  const margen = 36;
  const contenidoAncho = paginaAncho - margen * 2;
  const moneda = pedido.moneda || { code: 'USD', symbol: '$ ', factor: 1 };
  const info = obtenerInfoEstado(pedido.estado);
  const cliente = pedido.cliente || {};
  const items = Array.isArray(pedido.items) ? pedido.items : [];
  const totalUSD = numero(pedido.totalUSD);
  const subtotalOriginalUSD =
    numero(pedido.subtotalOriginalUSD) ||
    items.reduce(
      (suma, item) => suma + (numero(item.precioOriginalUSD) || numero(item.precioUSD)) * (numero(item.cantidad) || 1),
      0
    ) ||
    totalUSD;
  const descuentoUSD = numero(pedido.descuentoUSD);
  const descuentoBytesUSD = Math.max(0, numero(pedido.descuentoBytesUSD));
  const bytesUsados = Math.max(0, Math.floor(numero(pedido.bytesUsados)));
  const bytesGanados = Math.max(0, Math.floor(numero(pedido.bytesGanados)));
  const ahorroCatalogoUSD =
    numero(pedido.ahorroCatalogoUSD) ||
    Math.max(0, subtotalOriginalUSD - descuentoUSD - descuentoBytesUSD - totalUSD);
  const factor = numero(moneda.factor) || 1;
  const codigoMoneda = moneda.code || 'USD';
  const totalMoneda = formatearMontoMoneda(totalUSD, moneda);
  const fecha = formatearFechaMs(pedido.fechaPagoMs || Date.now());
  const seguimiento = (() => {
    const n = encodeURIComponent(pedido.numero || pedido.id || '');
    try {
      const { origin, pathname } = window.location;
      return `${origin}${pathname}#/perfil?pedido=${n}`;
    } catch {
      return `#/perfil?pedido=${n}`;
    }
  })();

  let y = 0;

  const piePagina = () => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(120, 120, 120);
    doc.text('BytesGames · Factura generada automáticamente desde la tienda', margen, paginaAlto - 22);
    doc.text(`Página ${doc.internal.getNumberOfPages()}`, paginaAncho - margen, paginaAlto - 22, {
      align: 'right',
    });
  };

  const nuevaPagina = () => {
    piePagina();
    doc.addPage();
    y = margen;
  };

  const asegurarEspacio = (alto) => {
    if (y + alto > paginaAlto - 48) nuevaPagina();
  };

  // ---------- Cabecera ----------
  doc.setFillColor(17, 17, 17);
  doc.rect(0, 0, paginaAncho, 78, 'F');
  doc.setFillColor(255, 204, 0);
  doc.rect(0, 76, paginaAncho, 4, 'F');
  doc.setTextColor(255, 204, 0);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('BytesGames', margen, 38);
  doc.setTextColor(200, 200, 200);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text('Tienda de videojuegos y membresías digitales', margen, 54);
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('FACTURA / PEDIDO', paginaAncho - margen, 34, { align: 'right' });
  doc.setFontSize(11);
  doc.setTextColor(255, 204, 0);
  doc.text(String(pedido.numero || pedido.id || '—'), paginaAncho - margen, 52, { align: 'right' });
  y = 100;

  // ---------- Estado y datos generales ----------
  doc.setFillColor(245, 245, 245);
  doc.roundedRect(margen, y, contenidoAncho, 42, 6, 6, 'F');
  doc.setTextColor(30, 30, 30);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text(`Estado: ${info.etiqueta}`, margen + 12, y + 17);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(90, 90, 90);
  doc.text(`Fecha del pedido: ${fecha}`, margen + 12, y + 31);
  doc.text(
    `Método: ${pedido.metodoLabel || pedido.metodo || '—'}`,
    paginaAncho - margen - 12,
    y + 17,
    { align: 'right' }
  );
  doc.text(
    `Origen: ${pedido.origen === 'web' ? 'Pedido web' : pedido.origen === 'whatsapp' ? 'Factura por WhatsApp' : pedido.origen === 'legacy' ? 'Compra anterior' : pedido.origen || 'web'}`,
    paginaAncho - margen - 12,
    y + 31,
    { align: 'right' }
  );
  y += 60;

  // ---------- Cliente y pago ----------
  const colAncho = (contenidoAncho - 16) / 2;
  const bloque = (x, titulo, lineas) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(160, 120, 0);
    doc.text(titulo.toUpperCase(), x, y);
    let yy = y + 15;
    lineas.forEach((linea) => {
      const partes = doc.splitTextToSize(String(linea || '—'), colAncho - 10);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      doc.setTextColor(35, 35, 35);
      doc.text(partes, x, yy);
      yy += Math.max(1, partes.length) * 11.5;
    });
    return yy;
  };

  const finIzq = bloque(margen, 'Datos del cliente', [
    nombreClientePedido(pedido),
    `Correo: ${cliente.correo || '—'}`,
    `Teléfono: ${cliente.telefono || '—'}`,
    ...(cliente.documento ? [`Documento: ${cliente.documento}`] : []),
    `País: ${cliente.pais || '—'}`,
  ]);
  const finDer = bloque(margen + colAncho + 16, 'Datos de pago', [
    `Método: ${pedido.metodo || '—'}`,
    ...(pedido.referencia ? [`Referencia: ${pedido.referencia}`] : []),
    ...(pedido.pago?.entidad ? [`Entidad: ${pedido.pago.entidad}`] : []),
    ...(pedido.pago?.titular ? [`Titular: ${pedido.pago.titular}`] : []),
    ...(pedido.comprobante?.url || pedido.comprobante?.dataUrl
      ? [`Comprobante: ${pedido.comprobante.url || 'captura adjunta'}`]
      : []),
  ]);
  y = Math.max(finIzq, finDer) + 14;

  // ---------- Tabla de productos ----------
  const columnas = [
    { titulo: 'Producto', ancho: 255 },
    { titulo: 'Cant.', ancho: 42, align: 'center' },
    { titulo: 'P. unitario', ancho: 115, align: 'right' },
    { titulo: 'Subtotal', ancho: 130, align: 'right' },
  ];
  const dibujarCabeceraItems = () => {
    doc.setFillColor(30, 30, 30);
    doc.rect(margen, y, contenidoAncho, 20, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    let x = margen;
    columnas.forEach((col) => {
      const tx = col.align === 'right' ? x + col.ancho - 6 : col.align === 'center' ? x + col.ancho / 2 : x + 6;
      doc.text(col.titulo, tx, y + 13, { align: col.align || 'left' });
      x += col.ancho;
    });
    y += 20;
  };
  dibujarCabeceraItems();

  items.forEach((item, index) => {
    const nombre = String(item.title || item.nombre || 'Producto');
    const regalosItem = obtenerRegalosItem(item);
    const detalles = [
      item.plataforma,
      item.consola,
      item.tipo && item.opcion ? `${item.tipo}: ${item.opcion}` : '',
      item.idioma,
      regalosItem.length > 0
        ? `${regalosItem.length > 1 ? 'Regalos' : 'Regalo'}: ${regalosItem.join(', ')}`
        : '',
    ]
      .filter(Boolean)
      .join(' · ');
    const lineasNombre = doc.splitTextToSize(nombre, columnas[0].ancho - 12);
    const lineasDetalle = detalles
      ? doc.splitTextToSize(detalles, columnas[0].ancho - 12)
      : [];
    const alto = Math.max(28, (lineasNombre.length + lineasDetalle.length) * 9.5 + 12);
    asegurarEspacio(alto);
    if (index % 2 === 0) {
      doc.setFillColor(249, 249, 249);
      doc.rect(margen, y, contenidoAncho, alto, 'F');
    }
    doc.setDrawColor(228, 228, 228);
    doc.line(margen, y + alto, margen + contenidoAncho, y + alto);
    let x = margen;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(25, 25, 25);
    doc.text(lineasNombre, x + 6, y + 11);
    if (lineasDetalle.length) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(100, 100, 100);
      doc.text(lineasDetalle, x + 6, y + 11 + lineasNombre.length * 9.5);
    }
    x += columnas[0].ancho;
    const cantidad = numero(item.cantidad) || 1;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(30, 30, 30);
    doc.text(String(cantidad), x + columnas[1].ancho / 2, y + 14, { align: 'center' });
    x += columnas[1].ancho;
    doc.text(formatearMontoMoneda(item.precioUSD, moneda), x + columnas[2].ancho - 6, y + 14, {
      align: 'right',
    });
    x += columnas[2].ancho;
    doc.setFont('helvetica', 'bold');
    doc.text(
      formatearMontoMoneda(numero(item.precioUSD) * cantidad, moneda),
      x + columnas[3].ancho - 6,
      y + 14,
      { align: 'right' }
    );
    y += alto;
  });

  if (!items.length) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(110, 110, 110);
    doc.text('Sin productos registrados.', margen + 6, y + 16);
    y += 28;
  }

  y += 18;
  asegurarEspacio(150);

  // ---------- Totales y desglose ----------
  const cajaAncho = 270;
  const cajaX = paginaAncho - margen - cajaAncho;
  let yy = y;
  const filaTotal = (etiqueta, valor, { strong = false, descuento = false } = {}) => {
    doc.setFont('helvetica', strong ? 'bold' : 'normal');
    doc.setFontSize(strong ? 10.5 : 8.8);
    doc.setTextColor(strong ? 20 : 80, strong ? 20 : 80, strong ? 20 : 80);
    doc.text(etiqueta, cajaX, yy);
    if (descuento) doc.setTextColor(180, 40, 40);
    else if (strong) doc.setTextColor(20, 20, 20);
    doc.text(valor, cajaX + cajaAncho, yy, { align: 'right' });
    yy += strong ? 18 : 14;
  };

  filaTotal('Precio original', formatearMontoMoneda(subtotalOriginalUSD, moneda));
  if (ahorroCatalogoUSD > 0) {
    filaTotal('Ahorro por descuentos', `− ${formatearMontoMoneda(ahorroCatalogoUSD, moneda)}`, {
      descuento: true,
    });
  }
  if (descuentoUSD > 0) {
    filaTotal(
      `Cupón${pedido.cupon?.codigo ? ` (${pedido.cupon.codigo})` : ''}`,
      `− ${formatearMontoMoneda(descuentoUSD, moneda)}`,
      { descuento: true }
    );
  }
  if (descuentoBytesUSD > 0) {
    filaTotal(
      `Bytes aplicados (${formatearBytes(bytesUsados)} Bytes)`,
      `− ${formatearMontoMoneda(descuentoBytesUSD, moneda)}`,
      { descuento: true }
    );
  }
  doc.setDrawColor(200, 200, 200);
  doc.line(cajaX, yy - 4, cajaX + cajaAncho, yy - 4);
  yy += 8;
  filaTotal('TOTAL', totalMoneda, { strong: true });
  if (codigoMoneda !== 'USD') {
    filaTotal('Total de referencia en USD', formatearUSD(totalUSD));
    filaTotal('Tasa aplicada', `1 USD = ${factor.toLocaleString('en-US', { maximumFractionDigits: 4 })} ${codigoMoneda}`);
  } else {
    filaTotal('Moneda', 'USD');
  }
  if (bytesGanados > 0) {
    filaTotal(
      `Bytes ganados${pedido.bytesAcreditado ? ' (acreditados)' : ' (pendientes)'}`,
      `${formatearBytes(bytesGanados)} Bytes`
    );
  }

  // Columna izquierda: seguimiento, entrega y notas
  let yIzq = y;
  const anchoIzq = contenidoAncho - cajaAncho - 20;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(160, 120, 0);
  doc.text('SEGUIMIENTO DEL PEDIDO', margen, yIzq);
  yIzq += 14;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(60, 60, 60);
  const lineasSeguimiento = doc.splitTextToSize(seguimiento, anchoIzq);
  doc.textWithLink(lineasSeguimiento.join('\n'), margen, yIzq, { url: seguimiento });
  yIzq += lineasSeguimiento.length * 10 + 8;

  if (pedido.gestionadoPor) {
    doc.text(`Gestionado por: ${pedido.gestionadoPor}`, margen, yIzq);
    yIzq += 11;
  }
  if (pedido.asignadoA) {
    doc.text(`Asignado a: ${pedido.asignadoA}`, margen, yIzq);
    yIzq += 11;
  }
  if (pedido.totalGB > 0) {
    doc.text(`Peso total en disco: ${formatearGB(pedido.totalGB)}`, margen, yIzq);
    yIzq += 11;
  }
  if (pedido.concepto) {
    const lineasConcepto = doc.splitTextToSize(`Concepto: ${pedido.concepto}`, anchoIzq);
    doc.text(lineasConcepto, margen, yIzq);
    yIzq += lineasConcepto.length * 10 + 2;
  }

  // Historial de estados (últimos 6)
  const historial = Array.isArray(pedido.historialEstados) ? pedido.historialEstados : [];
  if (historial.length) {
    const inicioHistorial = Math.max(yIzq + 10, yy + 4, y + 20);
    let yh = inicioHistorial;
    if (yh + 40 > paginaAlto - 48) {
      nuevaPagina();
      yh = y + 4;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(160, 120, 0);
    doc.text('HISTORIAL DE ESTADOS', margen, yh);
    yh += 14;
    historial.slice(-8).forEach((entrada) => {
      if (yh > paginaAlto - 54) {
        nuevaPagina();
        yh = y + 4;
      }
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(70, 70, 70);
      const etiqueta = entrada.etiqueta || obtenerInfoEstado(entrada.estado).etiqueta;
      const fechaEntrada = formatearFechaMs(entrada.fechaMs || entrada.fechaISO);
      doc.text(`• ${etiqueta} — ${fechaEntrada}`, margen, yh);
      yh += 10.5;
    });
  }

  // Nota de reembolso si existe
  const reembolso = pedido.reembolso;
  if (reembolso) {
    const yReembolso = Math.max(yy + 10, yIzq + 4);
    asegurarEspacio(74);
    const yFinal = Math.max(yReembolso, y + 4);
    doc.setFillColor(250, 242, 242);
    doc.roundedRect(margen, yFinal, contenidoAncho, 66, 5, 5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(160, 40, 40);
    const estadoReembolso =
      reembolso.estado === 'aprobado'
        ? 'Reembolso aprobado'
        : reembolso.estado === 'rechazado'
          ? 'Solicitud de reembolso rechazada'
          : 'Reembolso en proceso';
    doc.text(estadoReembolso.toUpperCase(), margen + 10, yFinal + 15);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(70, 70, 70);
    const textoReembolso = [
      reembolso.motivoResolucion || reembolso.motivo ? `Motivo: ${reembolso.motivoResolucion || reembolso.motivo}` : '',
      reembolso.respuestaGestor ? `Respuesta: ${reembolso.respuestaGestor}` : '',
      reembolso.aprobadoPor ? `Gestionado por: ${reembolso.aprobadoPor}` : '',
    ].filter(Boolean);
    const lineasReembolso = doc.splitTextToSize(textoReembolso.join(' · '), contenidoAncho - 20);
    doc.text(lineasReembolso.slice(0, 4), margen + 10, yFinal + 29);
  }

  piePagina();
  doc.save(`Factura-${limpiarArchivo(pedido.numero || pedido.id)}.pdf`);
}
