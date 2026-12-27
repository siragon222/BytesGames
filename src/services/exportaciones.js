// ============================================================
//  EXPORTACIONES DEL PANEL (CSV y PDF)
//  - CSV con BOM UTF-8 y separador ";" (compatible con Excel es-VE)
//  - PDF con jsPDF (carga diferida para no inflar el bundle inicial)
// ============================================================

const limpiarNombreArchivo = (nombre) =>
  String(nombre || 'exportacion')
    .replace(/[\\/:*?"<>|]+/g, '-')
    .replace(/\s+/g, '-')
    .slice(0, 90);

export function descargarCSV(nombreArchivo, columnas = [], filas = []) {
  const escapar = (valor) => {
    const texto = valor === null || valor === undefined ? '' : String(valor);
    return `"${texto.replace(/"/g, '""').replace(/\r?\n/g, ' ')}"`;
  };
  const lineas = [
    columnas.map((c) => escapar(c.titulo || c)).join(';'),
    ...filas.map((fila) =>
      columnas
        .map((col) => {
          const clave = typeof col === 'string' ? col : col.clave;
          return escapar(typeof fila === 'object' && fila !== null ? fila[clave] : '');
        })
        .join(';')
    ),
  ];
  const contenido = `\uFEFF${lineas.join('\r\n')}`;
  const blob = new Blob([contenido], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement('a');
  enlace.href = url;
  enlace.download = `${limpiarNombreArchivo(nombreArchivo)}.csv`;
  document.body.appendChild(enlace);
  enlace.click();
  document.body.removeChild(enlace);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export async function descargarPDF({
  nombreArchivo = 'exportacion',
  titulo = 'Reporte',
  subtitulo = '',
  columnas = [],
  filas = [],
  resumen = [],
  horizontal = true,
  pie = 'BytesGames · Panel de gestión interno',
}) {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({
    orientation: horizontal ? 'landscape' : 'portrait',
    unit: 'pt',
    format: 'a4',
  });
  const anchoPagina = doc.internal.pageSize.getWidth();
  const altoPagina = doc.internal.pageSize.getHeight();
  const margen = 32;
  let y = margen;

  const dibujarCabecera = () => {
    doc.setFillColor(17, 17, 17);
    doc.rect(0, 0, anchoPagina, 56, 'F');
    doc.setTextColor(255, 204, 0);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text('BytesGames', margen, 34);
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text(
      new Date().toLocaleString('es-VE'),
      anchoPagina - margen,
      34,
      { align: 'right' }
    );
    y = 76;
    doc.setTextColor(20, 20, 20);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text(String(titulo), margen, y);
    y += 16;
    if (subtitulo) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(90, 90, 90);
      doc.text(String(subtitulo), margen, y);
      y += 14;
    }
    doc.setTextColor(20, 20, 20);
  };

  const dibujarPie = () => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(120, 120, 120);
    doc.text(String(pie), margen, altoPagina - 18);
    doc.text(
      `Página ${doc.internal.getNumberOfPages()}`,
      anchoPagina - margen,
      altoPagina - 18,
      { align: 'right' }
    );
  };

  const nuevaPagina = () => {
    dibujarPie();
    doc.addPage();
    dibujarCabecera();
  };

  dibujarCabecera();

  // Bloque de resumen (métricas)
  if (resumen.length) {
    const anchoDisponible = anchoPagina - margen * 2;
    const columnasResumen = Math.min(4, resumen.length);
    const anchoCaja = anchoDisponible / columnasResumen;
    resumen.forEach((item, index) => {
      const col = index % columnasResumen;
      const fila = Math.floor(index / columnasResumen);
      const x = margen + col * anchoCaja;
      const yCaja = y + fila * 38;
      doc.setFillColor(245, 245, 245);
      doc.roundedRect(x + 2, yCaja, anchoCaja - 4, 32, 4, 4, 'F');
      doc.setFontSize(7.5);
      doc.setTextColor(100, 100, 100);
      doc.text(String(item.etiqueta || ''), x + 10, yCaja + 12);
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(20, 20, 20);
      doc.text(String(item.valor || ''), x + 10, yCaja + 25);
      doc.setFont('helvetica', 'normal');
    });
    y += Math.ceil(resumen.length / columnasResumen) * 38 + 8;
  }

  if (!columnas.length) {
    dibujarPie();
    doc.save(`${limpiarNombreArchivo(nombreArchivo)}.pdf`);
    return;
  }

  const anchoTabla = anchoPagina - margen * 2;
  const pesos = columnas.map((c) => Number(c.peso) || 1);
  const sumaPesos = pesos.reduce((a, b) => a + b, 0) || 1;
  const anchos = pesos.map((p) => (p / sumaPesos) * anchoTabla);

  const dibujarCabeceraTabla = () => {
    doc.setFillColor(30, 30, 30);
    doc.rect(margen, y, anchoTabla, 20, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    let x = margen;
    columnas.forEach((col, i) => {
      doc.text(String(col.titulo || col), x + 4, y + 13, {
        maxWidth: anchos[i] - 8,
      });
      x += anchos[i];
    });
    y += 20;
    doc.setTextColor(25, 25, 25);
    doc.setFont('helvetica', 'normal');
  };

  dibujarCabeceraTabla();

  if (!filas.length) {
    doc.setFontSize(9);
    doc.setTextColor(110, 110, 110);
    doc.text('Sin registros para mostrar.', margen + 4, y + 16);
    y += 24;
  }

  filas.forEach((fila, indiceFila) => {
    const celdas = columnas.map((col) => {
      const clave = typeof col === 'string' ? col : col.clave;
      const valor = typeof fila === 'object' && fila !== null ? fila[clave] : '';
      return valor === null || valor === undefined ? '' : String(valor);
    });
    doc.setFontSize(7.6);
    const alturas = celdas.map((texto, i) => {
      const lineas = doc.splitTextToSize(texto || '—', Math.max(20, anchos[i] - 8));
      return { lineas, alto: Math.max(1, lineas.length) * 9.5 + 6 };
    });
    const altoFila = Math.max(...alturas.map((a) => a.alto), 18);

    if (y + altoFila > altoPagina - 36) {
      nuevaPagina();
      dibujarCabeceraTabla();
    }

    if (indiceFila % 2 === 0) {
      doc.setFillColor(248, 248, 248);
      doc.rect(margen, y, anchoTabla, altoFila, 'F');
    }
    doc.setDrawColor(225, 225, 225);
    doc.line(margen, y + altoFila, margen + anchoTabla, y + altoFila);

    let x = margen;
    alturas.forEach((celda, i) => {
      doc.setTextColor(25, 25, 25);
      doc.text(celda.lineas, x + 4, y + 11);
      x += anchos[i];
    });
    y += altoFila;
  });

  dibujarPie();
  doc.save(`${limpiarNombreArchivo(nombreArchivo)}.pdf`);
}
