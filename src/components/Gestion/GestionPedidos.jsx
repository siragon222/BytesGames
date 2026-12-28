import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { ADMIN_EMAILS } from '../../config/admin';
import {
  ESTADOS_PEDIDO,
  MOTIVOS_REEMBOLSO_GESTOR,
  RESPUESTAS_REEMBOLSO,
  SIGUIENTE_ESTADO,
  normalizarEstado,
  obtenerInfoEstado,
  reembolsoFueRechazado,
} from '../../config/pedidos';
import {
  actualizarEstadoPedido,
  agregarNotaInterna,
  aprobarReembolso,
  asignarPedido,
  convertirMs,
  fechaPagoMsPedido,
  mensajeErrorFirestore,
  rechazarReembolso,
  reembolsarPedidoDirecto,
} from '../../services/pedidos';
import { descargarCSV, descargarPDF } from '../../services/exportaciones';
import { generarFacturaPDF } from '../../services/facturaPdf';
import { acreditarBytesPedido, formatearBytes } from '../../services/bytes';
import {
  PLANTILLAS_WHATSAPP_POR_DEFECTO,
  construirMensajePlantilla,
  urlWhatsAppConMensaje,
} from '../../services/plantillas';
import { leerComprobanteArchivo, urlComprobanteValida } from '../../utils/comprobante';
import { obtenerRegalosItem } from '../../utils/regalos';
import {
  formatearFechaCortaMs,
  formatearFechaMs,
  formatearMontoMoneda,
  formatearMontoPedido,
  formatearUSD,
  nombreClientePedido,
  resumenItemsPedido,
  totalUnidadesPedido,
} from '../../utils/pedidos';

// ============================================================
//  PEDIDOS Y FACTURAS (PANEL DE GESTIÓN)
//  Lista en tiempo real de todos los pedidos con filtros
//  avanzados y exportación CSV/PDF. Cada pedido abre su factura
//  completa: verificación de pago, asignación, notas internas,
//  historial, comprobante, reembolsos con doble control y
//  plantillas rápidas de WhatsApp.
// ============================================================

const FILTROS_ESTADO = [
  { id: 'todos', label: 'Todos los estados' },
  ...Object.values(ESTADOS_PEDIDO).map((estado) => ({ id: estado.id, label: estado.etiqueta })),
];

const ESTADOS_POR_GESTIONAR = ['pago_por_verificar', 'en_proceso', 'pago_confirmado', 'en_entrega'];
const ESTADOS_FINALES = ['entregado', 'completado'];
const ESTADOS_SIN_FLUJO = ['reembolso_en_proceso', 'reembolsado'];

const inicioDiaMs = (fecha) => {
  if (!fecha) return 0;
  const ms = new Date(`${fecha}T00:00:00`).getTime();
  return Number.isNaN(ms) ? 0 : ms;
};

const finDiaMs = (fecha) => {
  if (!fecha) return 0;
  const ms = new Date(`${fecha}T23:59:59.999`).getTime();
  return Number.isNaN(ms) ? 0 : ms;
};

const etiquetaOrigenPedido = (origen) => {
  if (origen === 'web') return 'Pedido desde la web';
  if (origen === 'whatsapp') return 'Factura por WhatsApp';
  if (origen === 'pasarela_demo') return 'Registro anterior';
  if (origen === 'legacy') return 'Compra anterior';
  return 'Pedido desde la web';
};

const plantillaInicialParaEstado = (estado) => {
  if (estado === 'reembolso_en_proceso') return 'reembolso_en_proceso';
  if (estado === 'reembolsado') return 'reembolso_aprobado';
  if (estado === 'entregado' || estado === 'completado') return 'entregado';
  if (estado === 'en_entrega') return 'en_entrega';
  if (estado === 'pago_confirmado') return 'pago_confirmado';
  if (estado === 'en_proceso' || estado === 'pago_por_verificar') return 'pedido_creado';
  return 'pedido_creado';
};

const GestionPedidos = ({
  pedidos,
  adminEmail,
  busqueda,
  onBusqueda,
  clienteFiltro,
  onQuitarClienteFiltro,
  plantillas,
}) => {
  const [estadoFiltro, setEstadoFiltro] = useState('todos');
  const [metodoFiltro, setMetodoFiltro] = useState('todos');
  const [asignadoFiltro, setAsignadoFiltro] = useState('todos');
  const [fechaDesde, setFechaDesde] = useState('');
  const [fechaHasta, setFechaHasta] = useState('');
  const [detalleId, setDetalleId] = useState(null);
  const [errorExport, setErrorExport] = useState('');

  const pedidosOrdenados = useMemo(
    () => [...pedidos].sort((a, b) => fechaPagoMsPedido(b) - fechaPagoMsPedido(a)),
    [pedidos]
  );

  const conteos = useMemo(() => {
    const base = { todos: pedidos.length };
    Object.keys(ESTADOS_PEDIDO).forEach((clave) => {
      base[clave] = 0;
    });
    pedidos.forEach((pedido) => {
      const estado = normalizarEstado(pedido.estado);
      if (base[estado] !== undefined) base[estado] += 1;
    });
    return base;
  }, [pedidos]);

  const metodosDisponibles = useMemo(
    () =>
      Array.from(
        new Set(
          pedidos
            .map((pedido) => pedido.metodoLabel || pedido.metodo)
            .filter(Boolean)
        )
      ).sort((a, b) => String(a).localeCompare(String(b))),
    [pedidos]
  );

  const asignadosDisponibles = useMemo(
    () =>
      Array.from(
        new Set(
          pedidos
            .map((pedido) => pedido.asignadoA || pedido.asignadoNombre)
            .filter(Boolean)
        )
      ).sort((a, b) => String(a).localeCompare(String(b))),
    [pedidos]
  );

  const filtrados = useMemo(() => {
    const texto = String(busqueda || '').trim().toLowerCase();
    const desde = inicioDiaMs(fechaDesde);
    const hasta = finDiaMs(fechaHasta);
    return pedidosOrdenados.filter((pedido) => {
      const cliente = pedido.cliente || {};
      if (clienteFiltro && String(pedido.uid) !== String(clienteFiltro.uid)) return false;
      const coincideTexto =
        !texto ||
        [
          pedido.id,
          pedido.numero,
          pedido.uid,
          cliente.nombre,
          cliente.apellido,
          cliente.correo,
          cliente.telefono,
          cliente.documento,
          pedido.referencia,
          pedido.metodo,
          pedido.metodoLabel,
          pedido.asignadoA,
          pedido.asignadoNombre,
          pedido.cupon?.codigo,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(texto);
      if (!coincideTexto) return false;

      if (estadoFiltro !== 'todos' && normalizarEstado(pedido.estado) !== estadoFiltro) {
        return false;
      }
      if (metodoFiltro !== 'todos' && (pedido.metodoLabel || pedido.metodo) !== metodoFiltro) {
        return false;
      }
      if (asignadoFiltro !== 'todos') {
        const asignado = pedido.asignadoA || pedido.asignadoNombre || '';
        if (asignadoFiltro === 'sin_asignar') {
          if (asignado) return false;
        } else if (asignado !== asignadoFiltro) {
          return false;
        }
      }
      const fechaMs = fechaPagoMsPedido(pedido);
      if (desde && fechaMs < desde) return false;
      if (hasta && fechaMs > hasta) return false;
      return true;
    });
  }, [
    pedidosOrdenados,
    busqueda,
    estadoFiltro,
    metodoFiltro,
    asignadoFiltro,
    fechaDesde,
    fechaHasta,
    clienteFiltro,
  ]);

  const hayFiltros =
    Boolean(busqueda) ||
    estadoFiltro !== 'todos' ||
    metodoFiltro !== 'todos' ||
    asignadoFiltro !== 'todos' ||
    Boolean(fechaDesde) ||
    Boolean(fechaHasta) ||
    Boolean(clienteFiltro);

  const limpiarFiltros = () => {
    onBusqueda('');
    setEstadoFiltro('todos');
    setMetodoFiltro('todos');
    setAsignadoFiltro('todos');
    setFechaDesde('');
    setFechaHasta('');
    if (onQuitarClienteFiltro) onQuitarClienteFiltro();
  };

  const filasExportacion = useMemo(
    () =>
      filtrados.map((pedido) => ({
        factura: pedido.numero || `#${String(pedido.id).slice(0, 8).toUpperCase()}`,
        fecha: formatearFechaMs(fechaPagoMsPedido(pedido)),
        cliente: nombreClientePedido(pedido),
        correo: pedido.cliente?.correo || '',
        telefono: pedido.cliente?.telefono || '',
        documento: pedido.cliente?.documento || '',
        productos: resumenItemsPedido(pedido),
        unidades: totalUnidadesPedido(pedido),
        metodo: pedido.metodoLabel || pedido.metodo || '',
        referencia: pedido.referencia || '',
        estado: obtenerInfoEstado(pedido.estado).etiqueta,
        asignado: pedido.asignadoA || pedido.asignadoNombre || '',
        cupon: pedido.cupon?.codigo || '',
        totalUSD: (Number(pedido.totalUSD) || 0).toFixed(2),
        moneda: pedido.moneda?.code || 'USD',
        total: formatearMontoPedido(pedido),
        comprobante:
          pedido.comprobante?.url ||
          (pedido.comprobante?.dataUrl
            ? 'captura adjunta'
            : pedido.comprobante?.nombreArchivo || ''),
      })),
    [filtrados]
  );

  const columnasCSV = [
    { clave: 'factura', titulo: 'Factura' },
    { clave: 'fecha', titulo: 'Fecha' },
    { clave: 'cliente', titulo: 'Cliente' },
    { clave: 'correo', titulo: 'Correo' },
    { clave: 'telefono', titulo: 'Teléfono' },
    { clave: 'documento', titulo: 'Documento' },
    { clave: 'productos', titulo: 'Productos' },
    { clave: 'unidades', titulo: 'Unidades' },
    { clave: 'metodo', titulo: 'Método de pago' },
    { clave: 'referencia', titulo: 'Referencia' },
    { clave: 'estado', titulo: 'Estado' },
    { clave: 'asignado', titulo: 'Asignado a' },
    { clave: 'cupon', titulo: 'Cupón' },
    { clave: 'totalUSD', titulo: 'Total USD' },
    { clave: 'moneda', titulo: 'Moneda' },
    { clave: 'total', titulo: 'Total' },
    { clave: 'comprobante', titulo: 'Comprobante' },
  ];

  const columnasPDF = [
    { clave: 'factura', titulo: 'Factura', peso: 1.2 },
    { clave: 'fecha', titulo: 'Fecha', peso: 1.4 },
    { clave: 'cliente', titulo: 'Cliente', peso: 1.4 },
    { clave: 'productos', titulo: 'Productos', peso: 2.2 },
    { clave: 'metodo', titulo: 'Método', peso: 1 },
    { clave: 'estado', titulo: 'Estado', peso: 1 },
    { clave: 'asignado', titulo: 'Asignado', peso: 1.1 },
    { clave: 'totalUSD', titulo: 'Total USD', peso: 0.8 },
  ];

  const exportarCSV = () => {
    if (!filtrados.length) {
      setErrorExport('No hay pedidos para exportar con los filtros actuales.');
      return;
    }
    setErrorExport('');
    descargarCSV(`pedidos-bytesgames-${Date.now()}`, columnasCSV, filasExportacion);
  };

  const exportarPDF = async () => {
    if (!filtrados.length) {
      setErrorExport('No hay pedidos para exportar con los filtros actuales.');
      return;
    }
    setErrorExport('');
    try {
      const totalUSD = filtrados.reduce((suma, p) => suma + (Number(p.totalUSD) || 0), 0);
      const reembolsadosUSD = filtrados
        .filter((p) => normalizarEstado(p.estado) === 'reembolsado')
        .reduce((suma, p) => suma + (Number(p.totalUSD) || 0), 0);
      await descargarPDF({
        nombreArchivo: `pedidos-bytesgames-${Date.now()}`,
        titulo: 'Reporte de pedidos',
        subtitulo: `${filtrados.length} pedido(s) · Filtros: estado ${estadoFiltro}, método ${metodoFiltro}`,
        columnas: columnasPDF,
        filas: filasExportacion,
        resumen: [
          { etiqueta: 'Pedidos', valor: String(filtrados.length) },
          { etiqueta: 'Total USD', valor: formatearUSD(totalUSD) },
          { etiqueta: 'Reembolsados', valor: formatearUSD(reembolsadosUSD) },
        ],
      });
    } catch (err) {
      setErrorExport(err?.message || 'No se pudo generar el PDF.');
    }
  };

  const detalle = detailExists(detalleId, pedidosOrdenados);
  const plantillasUsadas =
    Array.isArray(plantillas) && plantillas.length ? plantillas : PLANTILLAS_WHATSAPP_POR_DEFECTO;

  return (
    <div className="pg-seccion">
      <div className="pg-seccion-cabecera">
        <div>
          <span className="pg-eyebrow">GESTOR DE COMPRAS</span>
          <h2>Pedidos y compras</h2>
          <p>
            Aquí llegan las facturas en tiempo real. Verifica pagos, asigna pedidos, gestiona
            entregas y reembolsos, y consulta cada factura.
          </p>
        </div>
        <div className="pg-pedidos-contadores">
          <span className="pg-contador-chip pg-contador-proceso">
            <strong>
              {ESTADOS_POR_GESTIONAR.reduce((suma, clave) => suma + (conteos[clave] || 0), 0)}
            </strong>{' '}
            por gestionar
          </span>
          <span className="pg-contador-chip pg-contador-reembolso">
            <strong>{conteos.reembolso_en_proceso || 0}</strong> reembolsos por revisar
          </span>
        </div>
      </div>

      <div className="pg-filtros">
        <div className="pg-buscador">
          <span aria-hidden="true">🔎</span>
          <input
            type="search"
            value={busqueda}
            onChange={(e) => onBusqueda(e.target.value)}
            placeholder="Buscar por factura, cliente, correo, teléfono, referencia, cupón o asignado…"
            aria-label="Buscar pedidos"
          />
        </div>
        <select
          value={estadoFiltro}
          onChange={(e) => setEstadoFiltro(e.target.value)}
          aria-label="Filtrar por estado"
          className="pg-select"
        >
          {FILTROS_ESTADO.map((filtro) => (
            <option key={filtro.id} value={filtro.id}>
              {filtro.label} ({conteos[filtro.id] ?? 0})
            </option>
          ))}
        </select>
      </div>

      <div className="pg-filtros pg-filtros-avanzados">
        <select
          value={metodoFiltro}
          onChange={(e) => setMetodoFiltro(e.target.value)}
          aria-label="Filtrar por método de pago"
          className="pg-select"
        >
          <option value="todos">Todos los métodos de pago</option>
          {metodosDisponibles.map((metodo) => (
            <option key={metodo} value={metodo}>
              {metodo}
            </option>
          ))}
        </select>
        <select
          value={asignadoFiltro}
          onChange={(e) => setAsignadoFiltro(e.target.value)}
          aria-label="Filtrar por asignación"
          className="pg-select"
        >
          <option value="todos">Cualquier asignación</option>
          <option value="sin_asignar">Sin asignar</option>
          {asignadosDisponibles.map((asignado) => (
            <option key={asignado} value={asignado}>
              Asignado a {asignado}
            </option>
          ))}
        </select>
        <label className="pg-filtro-fecha">
          <span>Desde</span>
          <input
            type="date"
            value={fechaDesde}
            onChange={(e) => setFechaDesde(e.target.value)}
            aria-label="Fecha desde"
          />
        </label>
        <label className="pg-filtro-fecha">
          <span>Hasta</span>
          <input
            type="date"
            value={fechaHasta}
            onChange={(e) => setFechaHasta(e.target.value)}
            aria-label="Fecha hasta"
          />
        </label>
        <div className="pg-filtros-acciones">
          <button type="button" className="pg-btn pg-btn-ghost" onClick={exportarCSV}>
            ⬇️ Exportar CSV
          </button>
          <button type="button" className="pg-btn pg-btn-ghost" onClick={exportarPDF}>
            📄 Exportar PDF
          </button>
        </div>
      </div>

      {hayFiltros && (
        <div className="pg-filtro-activo">
          <span>
            Mostrando <strong>{filtrados.length}</strong> de {pedidos.length} pedidos con filtros
            activos.
          </span>
          <button type="button" className="pg-btn pg-btn-ghost" onClick={limpiarFiltros}>
            Limpiar filtros
          </button>
        </div>
      )}

      {clienteFiltro && (
        <div className="pg-filtro-cliente">
          <span>
            👤 Mostrando pedidos de{' '}
            <strong>{clienteFiltro.nombre || clienteFiltro.email || 'cliente'}</strong>
          </span>
          {onQuitarClienteFiltro && (
            <button type="button" className="pg-btn-mini" onClick={onQuitarClienteFiltro}>
              Quitar filtro
            </button>
          )}
        </div>
      )}

      {errorExport && (
        <div className="pg-modal-error" role="alert">
          ⚠️ {errorExport}
        </div>
      )}

      {filtrados.length === 0 ? (
        <div className="pg-vacio">
          <div className="pg-vacio-icono">🧾</div>
          <h3>{pedidos.length === 0 ? 'Aún no hay pedidos registrados' : 'Sin resultados'}</h3>
          <p>
            {pedidos.length === 0
              ? 'Cuando un cliente confirme su pedido desde la tienda, aparecerá aquí automáticamente para gestionarlo.'
              : 'Prueba con otro texto de búsqueda o cambia los filtros aplicados.'}
          </p>
        </div>
      ) : (
        <div className="pg-pedidos-lista">
          {filtrados.map((pedido) => {
            const info = obtenerInfoEstado(pedido.estado);
            const rechazado = reembolsoFueRechazado(pedido);
            const cliente = pedido.cliente || {};
            const unidades = totalUnidadesPedido(pedido);
            const asignado = pedido.asignadoA || pedido.asignadoNombre || '';
            const tieneComprobante = Boolean(
              pedido.comprobante &&
                (pedido.comprobante.url ||
                  pedido.comprobante.dataUrl ||
                  pedido.comprobante.nombreArchivo)
            );
            return (
              <article key={pedido.id} className={`pg-pedido pg-pedido-${info.tono}`}>
                <div className="pg-pedido-top">
                  <div className="pg-pedido-id">
                    <span className="pg-pedido-numero">
                      Factura {pedido.numero || `#${String(pedido.id).slice(0, 8).toUpperCase()}`}
                    </span>
                    <span className="pg-pedido-fecha">
                      {formatearFechaMs(fechaPagoMsPedido(pedido))}
                    </span>
                  </div>
                  <div className="pg-badges">
                    <span className={`pg-badge pg-badge-${info.tono}`}>{info.etiqueta}</span>
                    {rechazado && <span className="pg-badge pg-badge-rechazo">Reembolso rechazado</span>}
                    {pedido.cupon?.codigo && (
                      <span className="pg-badge pg-badge-neutro">🏷️ {pedido.cupon.codigo}</span>
                    )}
                    {tieneComprobante && (
                      <span className="pg-badge pg-badge-neutro">🧾 Comprobante</span>
                    )}
                    {asignado && (
                      <span className="pg-badge pg-badge-neutro">👤 {asignado}</span>
                    )}
                    {pedido.origen === 'web' && (
                      <span className="pg-badge pg-badge-neutro">Pedido web</span>
                    )}
                    {pedido.origen === 'whatsapp' && (
                      <span className="pg-badge pg-badge-neutro">WhatsApp</span>
                    )}
                  </div>
                </div>

                <div className="pg-pedido-cuerpo">
                  <div className="pg-pedido-bloque">
                    <span className="pg-pedido-etiqueta">Cliente</span>
                    <strong>{nombreClientePedido(pedido)}</strong>
                    <span>{cliente.correo || 'Sin correo'}</span>
                    {cliente.telefono && <span>Tel: {cliente.telefono}</span>}
                  </div>
                  <div className="pg-pedido-bloque pg-pedido-productos">
                    <span className="pg-pedido-etiqueta">
                      Productos ({unidades} {unidades === 1 ? 'unidad' : 'unidades'})
                    </span>
                    <strong>{resumenItemsPedido(pedido)}</strong>
                    <span>
                      {pedido.metodoLabel || pedido.metodo || 'Método no indicado'}
                      {pedido.referencia ? ` · Ref: ${pedido.referencia}` : ''}
                    </span>
                  </div>
                </div>

                <div className="pg-pedido-pie">
                  <div className="pg-pedido-total">
                    <strong>{formatearMontoPedido(pedido)}</strong>
                    {pedido.moneda?.code && pedido.moneda.code !== 'USD' && (
                      <span>≈ {formatearUSD(pedido.totalUSD)} USD</span>
                    )}
                  </div>
                  <button
                    type="button"
                    className="pg-btn pg-btn-primario"
                    onClick={() => setDetalleId(pedido.id)}
                  >
                    Gestionar pedido →
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {detalle &&
        createPortal(
          <DetallePedido
            key={detalle.id}
            pedido={detalle}
            adminEmail={adminEmail}
            plantillas={plantillasUsadas}
            onCerrar={() => setDetalleId(null)}
          />,
          document.body
        )}
    </div>
  );
};

function detailExists(id, lista) {
  if (!id) return null;
  return lista.find((pedido) => pedido.id === id) || null;
}

// ---------- Modal con la factura y acciones ----------
const DetallePedido = ({ pedido, adminEmail, plantillas, onCerrar }) => {
  const estado = normalizarEstado(pedido.estado);
  const info = obtenerInfoEstado(pedido.estado);
  const cliente = pedido.cliente || {};
  const reembolso = pedido.reembolso || null;
  const rechazado = reembolsoFueRechazado(pedido);
  const items = Array.isArray(pedido.items) ? pedido.items : [];
  const unidades = totalUnidadesPedido(pedido);
  const siguiente = SIGUIENTE_ESTADO[estado] || null;
  const puedeFlujo = !ESTADOS_SIN_FLUJO.includes(estado);
  const puedeReembolsarDirecto = ESTADOS_FINALES.includes(estado);

  const [respuesta, setRespuesta] = useState('');
  const [motivoResolucion, setMotivoResolucion] = useState('');
  const [compUrlReembolso, setCompUrlReembolso] = useState('');
  const [compArchivoReembolso, setCompArchivoReembolso] = useState(null);
  const [leyendoCompReembolso, setLeyendoCompReembolso] = useState(false);
  const [notaTransicion, setNotaTransicion] = useState('');
  const [estadoDestinoSel, setEstadoDestinoSel] = useState('');
  const [notaInterna, setNotaInterna] = useState('');
  const [asignadoInput, setAsignadoInput] = useState(
    pedido.asignadoA || pedido.asignadoNombre || ''
  );
  const [accionPendiente, setAccionPendiente] = useState(null);
  const [procesando, setProcesando] = useState(false);
  const [guardandoNota, setGuardandoNota] = useState(false);
  const [guardandoAsignacion, setGuardandoAsignacion] = useState(false);
  const [pdfGenerando, setPdfGenerando] = useState(false);
  const [errorAccion, setErrorAccion] = useState('');
  const [exitoAccion, setExitoAccion] = useState('');
  const [plantillaWAId, setPlantillaWAId] = useState(() =>
    plantillaInicialParaEstado(estado)
  );
  const [mensajeWA, setMensajeWA] = useState(() =>
    construirMensajePlantilla(plantillas, plantillaInicialParaEstado(estado), pedido)
  );

  useEffect(() => {
    const anterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const alPulsarTecla = (e) => {
      if (e.key === 'Escape' && !procesando) onCerrar();
    };
    document.addEventListener('keydown', alPulsarTecla);
    return () => {
      document.body.style.overflow = anterior;
      document.removeEventListener('keydown', alPulsarTecla);
    };
  }, [onCerrar, procesando]);

  const historial = Array.isArray(pedido.historialEstados) ? pedido.historialEstados : [];
  const notasInternas = Array.isArray(pedido.notasInternas) ? pedido.notasInternas : [];
  const fechaSolicitud = reembolso
    ? convertirMs(reembolso.fechaSolicitudMs) || convertirMs(reembolso.fechaSolicitudISO)
    : 0;
  const fechaRespuesta = reembolso
    ? convertirMs(reembolso.fechaRespuestaMs) ||
      convertirMs(reembolso.fechaRespuestaISO) ||
      convertirMs(reembolso.fechaResolucionMs) ||
      convertirMs(reembolso.fechaResolucionISO)
    : 0;
  const comprobante = pedido.comprobante || null;
  const compReembolso = reembolso?.comprobanteReembolso || null;

  const totalUSD = Number(pedido.totalUSD) || 0;
  const descuentoUSD = Number(pedido.descuentoUSD) || 0;
  const descuentoBytesUSD = Math.max(0, Number(pedido.descuentoBytesUSD) || 0);
  const bytesUsados = Math.max(0, Math.floor(Number(pedido.bytesUsados) || 0));
  const bytesGanados = Math.max(0, Math.floor(Number(pedido.bytesGanados) || 0));
  const bytesAcreditado = pedido.bytesAcreditado === true;
  const bytesRestituidos = pedido.bytesRestituidos === true;
  const subtotalOriginalUSD =
    Number(pedido.subtotalOriginalUSD) ||
    items.reduce(
      (suma, item) =>
        suma +
        (Number(item.precioOriginalUSD) || Number(item.precioUSD) || 0) *
          (Number(item.cantidad) || 1),
      0
    ) ||
    totalUSD;
  const ahorroCatalogoUSD =
    Number(pedido.ahorroCatalogoUSD) ||
    Math.max(0, subtotalOriginalUSD - descuentoUSD - descuentoBytesUSD - totalUSD);
  const mostrarDesglose =
    ahorroCatalogoUSD > 0 ||
    descuentoUSD > 0 ||
    descuentoBytesUSD > 0 ||
    Boolean(pedido.cupon) ||
    (pedido.moneda?.code && pedido.moneda.code !== 'USD');
  const pedidoReembolsado = estado === 'reembolsado' || estado === 'reembolso_en_proceso';
  const puedeAcreditarBytes =
    bytesGanados > 0 && !bytesAcreditado && Boolean(pedido.uid) && !pedidoReembolsado;

  const estadosDisponibles = Object.values(ESTADOS_PEDIDO).filter(
    (e) => !ESTADOS_SIN_FLUJO.includes(e.id) && e.id !== estado
  );

  const telefonoCliente = String(cliente.telefono || '').replace(/\D/g, '');
  const urlWhatsApp = urlWhatsAppConMensaje(telefonoCliente, mensajeWA);

  const mostrarResolucion =
    estado === 'reembolso_en_proceso' || puedeReembolsarDirecto;

  const respuestasRapidas =
    accionPendiente?.tipo === 'rechazar'
      ? RESPUESTAS_REEMBOLSO.rechazado
      : accionPendiente?.tipo === 'aprobar'
        ? RESPUESTAS_REEMBOLSO.aprobado
        : accionPendiente?.tipo === 'reembolsar' || puedeReembolsarDirecto
          ? RESPUESTAS_REEMBOLSO.directo
          : estado === 'reembolso_en_proceso'
            ? [...RESPUESTAS_REEMBOLSO.aprobado, ...RESPUESTAS_REEMBOLSO.rechazado]
            : [];

  const abrirConfirmacion = (tipo, extra = {}) => {
    if (procesando) return;
    setErrorAccion('');
    setExitoAccion('');
    if (tipo !== 'transicion' && tipo !== 'acreditar_bytes') {
      if (motivoResolucion.trim().length < 5) {
        setErrorAccion('El motivo de la resolución es obligatorio (mínimo 5 caracteres).');
        return;
      }
      if (respuesta.trim().length < 5) {
        setErrorAccion('Escribe una respuesta para el cliente (mínimo 5 caracteres).');
        return;
      }
      if (compUrlReembolso.trim() && !urlComprobanteValida(compUrlReembolso.trim())) {
        setErrorAccion('El enlace del comprobante debe iniciar con http:// o https://');
        return;
      }
    }
    setAccionPendiente({ tipo, ...extra });
  };

  const construirComprobanteReembolso = () => {
    const url = compUrlReembolso.trim();
    const dataUrl = compArchivoReembolso?.dataUrl || '';
    if (!url && !dataUrl) return null;
    return {
      url,
      dataUrl,
      nombreArchivo:
        compArchivoReembolso?.nombreArchivo || (url ? 'enlace-comprobante' : ''),
    };
  };

  const confirmarAccion = async () => {
    if (!accionPendiente || procesando) return;
    setProcesando(true);
    setErrorAccion('');
    setExitoAccion('');
    try {
      if (accionPendiente.tipo === 'transicion') {
        await actualizarEstadoPedido(pedido, accionPendiente.estado, {
          adminEmail,
          nota: notaTransicion,
        });
        setExitoAccion(
          `Pedido actualizado a “${obtenerInfoEstado(accionPendiente.estado).etiqueta}”.`
        );
        setNotaTransicion('');
        setEstadoDestinoSel('');
      } else if (accionPendiente.tipo === 'aprobar') {
        await aprobarReembolso(pedido, {
          respuesta,
          motivo: motivoResolucion,
          adminEmail,
          comprobante: construirComprobanteReembolso(),
        });
        setExitoAccion('Reembolso aprobado. El cliente ya verá “Reembolso exitoso”.');
      } else if (accionPendiente.tipo === 'rechazar') {
        await rechazarReembolso(pedido, {
          respuesta,
          motivo: motivoResolucion,
          adminEmail,
        });
        setExitoAccion('Solicitud rechazada. El cliente verá tu respuesta en su historial.');
      } else if (accionPendiente.tipo === 'reembolsar') {
        await reembolsarPedidoDirecto(pedido, {
          respuesta,
          motivo: motivoResolucion,
          adminEmail,
          comprobante: construirComprobanteReembolso(),
        });
        setExitoAccion('Reembolso emitido. El cliente ya verá “Reembolso exitoso”.');
      } else if (accionPendiente.tipo === 'acreditar_bytes') {
        const resultado = await acreditarBytesPedido(pedido, { adminEmail });
        setExitoAccion(
          `Se acreditaron ${formatearBytes(resultado.bytes)} Bytes al perfil del cliente.`
        );
      }
      if (accionPendiente.tipo !== 'transicion' && accionPendiente.tipo !== 'acreditar_bytes') {
        setRespuesta('');
        setMotivoResolucion('');
        setCompUrlReembolso('');
        setCompArchivoReembolso(null);
      }
      setAccionPendiente(null);
    } catch (err) {
      setErrorAccion(mensajeErrorFirestore(err, 'gestión del pedido'));
    } finally {
      setProcesando(false);
    }
  };

  const guardarAsignacion = async () => {
    if (guardandoAsignacion) return;
    setErrorAccion('');
    setExitoAccion('');
    setGuardandoAsignacion(true);
    try {
      const valor = asignadoInput.trim();
      await asignarPedido(pedido, {
        asignadoA: valor,
        asignadoNombre: valor,
        adminEmail,
      });
      setExitoAccion(valor ? `Pedido asignado a ${valor}.` : 'Pedido sin asignar.');
    } catch (err) {
      setErrorAccion(mensajeErrorFirestore(err, 'asignación del pedido'));
    } finally {
      setGuardandoAsignacion(false);
    }
  };

  const guardarNota = async () => {
    if (guardandoNota) return;
    if (notaInterna.trim().length < 2) {
      setErrorAccion('Escribe la nota interna antes de guardarla.');
      return;
    }
    setErrorAccion('');
    setExitoAccion('');
    setGuardandoNota(true);
    try {
      await agregarNotaInterna(pedido, { texto: notaInterna, adminEmail });
      setNotaInterna('');
      setExitoAccion('Nota interna guardada.');
    } catch (err) {
      setErrorAccion(mensajeErrorFirestore(err, 'guardado de la nota interna'));
    } finally {
      setGuardandoNota(false);
    }
  };

  const elegirCompReembolso = async (e) => {
    const archivo = e.target.files?.[0];
    if (!archivo) return;
    setErrorAccion('');
    setLeyendoCompReembolso(true);
    try {
      const leido = await leerComprobanteArchivo(archivo);
      setCompArchivoReembolso(leido);
    } catch (err) {
      setErrorAccion(err?.message || 'No se pudo leer la imagen del comprobante.');
      setCompArchivoReembolso(null);
    } finally {
      setLeyendoCompReembolso(false);
      e.target.value = '';
    }
  };

  const cambiarPlantillaWA = (id) => {
    setPlantillaWAId(id);
    setMensajeWA(construirMensajePlantilla(plantillas, id, pedido));
  };

  const descargarPDFPedido = async () => {
    if (pdfGenerando) return;
    setErrorAccion('');
    setPdfGenerando(true);
    try {
      await generarFacturaPDF(pedido);
    } catch (err) {
      setErrorAccion(err?.message || 'No se pudo generar la factura PDF.');
    } finally {
      setPdfGenerando(false);
    }
  };

  const confirmacion = (() => {
    if (!accionPendiente) return null;
    if (accionPendiente.tipo === 'transicion') {
      const destino = obtenerInfoEstado(accionPendiente.estado);
      return {
        titulo: `Cambiar estado a “${destino.etiqueta}”`,
        texto: `El pedido pasará a “${destino.etiqueta}”. Se enviará correo al cliente y el cambio quedará en el historial y la bitácora.`,
        boton: 'Sí, cambiar estado',
        clase: 'pg-btn-primario',
      };
    }
    if (accionPendiente.tipo === 'aprobar') {
      return {
        titulo: 'Aprobar reembolso',
        texto:
          'El pedido pasará a “Reembolso exitoso” en el perfil del cliente y el monto se restará de la caja en la fecha de hoy.',
        boton: 'Sí, aprobar reembolso',
        clase: 'pg-btn-exito',
      };
    }
    if (accionPendiente.tipo === 'rechazar') {
      return {
        titulo: 'Rechazar solicitud de reembolso',
        texto:
          'El pedido volverá a su estado anterior y el cliente verá tu respuesta en su historial.',
        boton: 'Sí, rechazar reembolso',
        clase: 'pg-btn-peligro',
      };
    }
    if (accionPendiente.tipo === 'acreditar_bytes') {
      return {
        titulo: `Acreditar ${formatearBytes(bytesGanados)} Bytes al cliente`,
        texto: `Se sumarán ${formatearBytes(
          bytesGanados
        )} Bytes al saldo del perfil del cliente por este pedido. Esta acción no se puede deshacer y quedará en la bitácora.`,
        boton: 'Sí, acreditar Bytes',
        clase: 'pg-btn-primario',
      };
    }
    return {
      titulo: 'Reembolsar pedido directamente',
      texto:
        'El pedido pasará a “Reembolso exitoso” y el monto se restará de la caja en la fecha de hoy.',
      boton: 'Sí, reembolsar pedido',
      clase: 'pg-btn-exito',
    };
  })();

  return (
    <div
      className="pg-modal-overlay"
      onClick={() => !procesando && onCerrar()}
      role="presentation"
    >
      <div
        className="pg-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pg-modal-titulo"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="pg-modal-cabecera">
          <div>
            <span className="pg-eyebrow">FACTURA DEL PEDIDO</span>
            <h2 id="pg-modal-titulo">
              {pedido.numero || `#${String(pedido.id).slice(0, 8).toUpperCase()}`}
            </h2>
            <p>
              {formatearFechaMs(fechaPagoMsPedido(pedido))} ·{' '}
              {pedido.metodoLabel || pedido.metodo || 'Método no indicado'}
              {pedido.referencia ? ` · Ref: ${pedido.referencia}` : ''}
            </p>
          </div>
          <div className="pg-modal-cabecera-derecha">
            <div className="pg-badges">
              <span className={`pg-badge pg-badge-${info.tono}`}>{info.etiqueta}</span>
              {rechazado && <span className="pg-badge pg-badge-rechazo">Reembolso rechazado</span>}
            </div>
            <button
              type="button"
              className="pg-modal-cerrar"
              onClick={onCerrar}
              disabled={procesando}
              aria-label="Cerrar factura"
            >
              ✕
            </button>
          </div>
        </header>

        <div className="pg-modal-grid">
          <section className="pg-modal-bloque">
            <h3>Cliente</h3>
            <p className="pg-modal-destacado">{nombreClientePedido(pedido)}</p>
            <p>Correo: {cliente.correo || '—'}</p>
            <p>Teléfono: {cliente.telefono || '—'}</p>
            {cliente.documento && <p>Documento: {cliente.documento}</p>}
            <p>País: {cliente.pais || '—'}</p>
            <p className="pg-modal-tenue">UID: {pedido.uid || '—'}</p>
          </section>
          <section className="pg-modal-bloque">
            <h3>Pago recibido</h3>
            <p className="pg-modal-destacado">
              {pedido.pago?.titular || pedido.metodoLabel || pedido.metodo || '—'}
            </p>
            <p>Entidad: {pedido.pago?.entidad || '—'}</p>
            {pedido.pago?.cuenta && (
              <p>
                {pedido.pago.tipoCuenta || 'Cuenta'}: {pedido.pago.cuenta}
              </p>
            )}
            {pedido.concepto && <p>Concepto: {pedido.concepto}</p>}
            <p className="pg-modal-tenue">
              Origen: {etiquetaOrigenPedido(pedido.origen)}
            </p>
          </section>
        </div>

        <section className="pg-modal-items">
          <div className="pg-modal-items-cabecera">
            <h3>Productos ({unidades})</h3>
            <span>{pedido.moneda?.code || 'USD'}</span>
          </div>
          <ul className="pg-items-lista">
            {items.map((item, index) => {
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
              return (
                <li key={item.key || `${item.title}-${index}`} className="pg-item">
                  <div className="pg-item-info">
                    <strong>{item.title || item.nombre || 'Producto'}</strong>
                    {detalles && <span>{detalles}</span>}
                  </div>
                  <span className="pg-item-cant">×{Number(item.cantidad) || 1}</span>
                  <span className="pg-item-precio">
                    {formatearMontoMoneda(
                      (Number(item.precioUSD) || 0) * (Number(item.cantidad) || 1),
                      pedido.moneda
                    )}
                  </span>
                </li>
              );
            })}
            {items.length === 0 && <li className="pg-item-vacia">Sin productos registrados.</li>}
          </ul>
          <div className="pg-modal-totales">
            {mostrarDesglose && (
              <div className="pg-modal-desglose">
                {ahorroCatalogoUSD > 0 && (
                  <>
                    <div className="pg-modal-desglose-fila">
                      <span>Precio original</span>
                      <span>{formatearMontoMoneda(subtotalOriginalUSD, pedido.moneda)}</span>
                    </div>
                    <div className="pg-modal-desglose-fila pg-modal-desglose-ahorro">
                      <span>Ahorro por promociones del catálogo</span>
                      <span>
                        − {formatearMontoMoneda(ahorroCatalogoUSD, pedido.moneda)}
                      </span>
                    </div>
                  </>
                )}
                {descuentoUSD > 0 && (
                  <div className="pg-modal-desglose-fila pg-modal-desglose-ahorro">
                    <span>
                      Cupón {pedido.cupon?.codigo ? `(${pedido.cupon.codigo})` : ''}
                      {pedido.cupon?.descripcion ? ` · ${pedido.cupon.descripcion}` : ''}
                    </span>
                    <span>− {formatearMontoMoneda(descuentoUSD, pedido.moneda)}</span>
                  </div>
                )}
                {descuentoBytesUSD > 0 && (
                  <div className="pg-modal-desglose-fila pg-modal-desglose-ahorro">
                    <span>
                      Bytes aplicados ({formatearBytes(bytesUsados)} Bytes)
                    </span>
                    <span>− {formatearMontoMoneda(descuentoBytesUSD, pedido.moneda)}</span>
                  </div>
                )}
                {pedido.moneda?.code && pedido.moneda.code !== 'USD' && (
                  <div className="pg-modal-desglose-fila pg-modal-desglose-tasa">
                    <span>
                      Tasa: 1 USD ={' '}
                      {(Number(pedido.moneda.factor) || 1).toLocaleString('en-US', {
                        maximumFractionDigits: 4,
                      })}{' '}
                      {pedido.moneda.code}
                    </span>
                    <span>Total USD: {formatearUSD(totalUSD)}</span>
                  </div>
                )}
              </div>
            )}
            <div>
              <span>Total del pedido</span>
              <strong>{formatearMontoPedido(pedido)}</strong>
            </div>
            {pedido.moneda?.code && pedido.moneda.code !== 'USD' && (
              <small>≈ {formatearUSD(totalUSD)} USD</small>
            )}
          </div>
        </section>

        {(bytesUsados > 0 || bytesGanados > 0) && (
          <section className="pg-modal-bytes">
            <div className="pg-modal-bytes-cabecera">
              <h3>🪙 Bytes del pedido</h3>
              {bytesGanados > 0 && (
                <span
                  className={`pg-badge ${
                    bytesAcreditado
                      ? 'pg-badge-exito'
                      : pedidoReembolsado
                        ? 'pg-badge-neutro'
                        : 'pg-badge-proceso'
                  }`}
                >
                  {bytesAcreditado
                    ? 'Bytes acreditados'
                    : pedidoReembolsado
                      ? 'No aplica (reembolso)'
                      : 'Pendientes por acreditar'}
                </span>
              )}
            </div>
            <div className="pg-modal-bytes-datos">
              {bytesUsados > 0 && (
                <div>
                  <span>Bytes usados por el cliente</span>
                  <strong>{formatearBytes(bytesUsados)} Bytes</strong>
                  <small>
                    Descuento aplicado: {formatearUSD(descuentoBytesUSD)}
                    {bytesRestituidos ? ' · Restituidos al cliente por el reembolso' : ''}
                  </small>
                </div>
              )}
              {bytesGanados > 0 && (
                <div>
                  <span>Bytes ganados por esta compra</span>
                  <strong>{formatearBytes(bytesGanados)} Bytes</strong>
                  <small>
                    {bytesAcreditado
                      ? `Acreditados${pedido.bytesAcreditadoISO ? ` el ${formatearFechaMs(pedido.bytesAcreditadoISO)}` : ''}${
                          pedido.bytesAcreditadoPor ? ` · ${pedido.bytesAcreditadoPor}` : ''
                        }`
                      : pedidoReembolsado
                        ? 'Pedido reembolsado: no se acreditan Bytes.'
                        : 'Pendientes de acreditar al perfil del cliente.'}
                  </small>
                </div>
              )}
            </div>
            {puedeAcreditarBytes && (
              <div className="pg-modal-bytes-acciones">
                <button
                  type="button"
                  className="pg-btn pg-btn-primario"
                  onClick={() => abrirConfirmacion('acreditar_bytes')}
                  disabled={procesando}
                >
                  🪙 Acreditar {formatearBytes(bytesGanados)} Bytes al cliente
                </button>
              </div>
            )}
          </section>
        )}

        <section className="pg-modal-comprobante">
          <h3>Comprobante de pago</h3>
          {comprobante && (comprobante.url || comprobante.dataUrl || comprobante.nombreArchivo) ? (
            <div className="pg-comprobante-vista">
              {comprobante.url && (
                <a
                  href={comprobante.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pg-comprobante-enlace"
                >
                  🔗 Abrir enlace del comprobante
                </a>
              )}
              {comprobante.dataUrl && (
                <a
                  href={comprobante.dataUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pg-comprobante-miniatura"
                  title="Abrir captura del comprobante"
                >
                  <img src={comprobante.dataUrl} alt="Comprobante de pago" />
                </a>
              )}
              {!comprobante.url && !comprobante.dataUrl && (
                <span>{comprobante.nombreArchivo}</span>
              )}
            </div>
          ) : (
            <p className="pg-modal-tenue">El cliente aún no ha adjuntado comprobante.</p>
          )}
        </section>

        <div className="pg-modal-meta">
          {(pedido.pago && pedido.referencia) || pedido.referencia ? (
            <div>
              <span>Referencia</span>
              <strong>{pedido.referencia || '—'}</strong>
            </div>
          ) : null}
          <div>
            <span>Fecha de pago</span>
            <strong>{formatearFechaCortaMs(fechaPagoMsPedido(pedido))}</strong>
          </div>
          {pedido.fechaCompletadoMs && (
            <div>
              <span>Finalizado</span>
              <strong>{formatearFechaCortaMs(convertirMs(pedido.fechaCompletadoMs))}</strong>
            </div>
          )}
          {pedido.asignadoA && (
            <div>
              <span>Asignado a</span>
              <strong>{pedido.asignadoA}</strong>
            </div>
          )}
          {pedido.gestionadoPor && (
            <div>
              <span>Gestionado por</span>
              <strong>{pedido.gestionadoPor}</strong>
            </div>
          )}
        </div>

        {reembolso && (
          <section className={`pg-modal-reembolso pg-modal-reembolso-${reembolso.estado || 'en_proceso'}`}>
            <h3>Solicitud de reembolso</h3>
            <div className="pg-modal-reembolso-estado">
              <span
                className={`pg-badge ${
                  reembolso.estado === 'aprobado'
                    ? 'pg-badge-reembolso'
                    : reembolso.estado === 'rechazado'
                      ? 'pg-badge-rechazo'
                      : 'pg-badge-proceso'
                }`}
              >
                {reembolso.estado === 'aprobado'
                  ? 'Reembolso exitoso'
                  : reembolso.estado === 'rechazado'
                    ? 'Reembolso rechazado'
                    : 'Reembolso en proceso'}
              </span>
              {fechaSolicitud > 0 && (
                <span className="pg-modal-tenue">Solicitado: {formatearFechaMs(fechaSolicitud)}</span>
              )}
            </div>
            {reembolso.motivoLabel && (
              <p>
                <strong>Motivo seleccionado:</strong> {reembolso.motivoLabel}
              </p>
            )}
            {reembolso.motivo && (
              <p className="pg-modal-reembolso-texto">“{reembolso.motivo}”</p>
            )}
            {reembolso.motivoResolucion && (
              <p>
                <strong>Motivo de la resolución:</strong> {reembolso.motivoResolucion}
              </p>
            )}
            {reembolso.respuestaGestor && (
              <p>
                <strong>Respuesta enviada:</strong> {reembolso.respuestaGestor}
              </p>
            )}
            {reembolso.aprobadoPor && (
              <p className="pg-modal-tenue">Aprobado / gestionado por: {reembolso.aprobadoPor}</p>
            )}
            {compReembolso && (compReembolso.url || compReembolso.dataUrl) && (
              <div className="pg-comprobante-vista">
                <span className="pg-modal-tenue">Comprobante del reembolso:</span>
                {compReembolso.url && (
                  <a
                    href={compReembolso.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pg-comprobante-enlace"
                  >
                    🔗 Ver comprobante
                  </a>
                )}
                {compReembolso.dataUrl && (
                  <a
                    href={compReembolso.dataUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pg-comprobante-miniatura"
                    title="Abrir comprobante del reembolso"
                  >
                    <img src={compReembolso.dataUrl} alt="Comprobante del reembolso" />
                  </a>
                )}
              </div>
            )}
            {fechaRespuesta > 0 && (
              <p className="pg-modal-tenue">Respondido: {formatearFechaMs(fechaRespuesta)}</p>
            )}
          </section>
        )}

        {puedeFlujo && (
          <section className="pg-modal-transicion">
            <h3>Flujo de verificación y entrega</h3>
            {siguiente && (
              <p className="pg-modal-transicion-sugerida">
                Siguiente paso sugerido: <strong>{siguiente.texto}</strong>.
              </p>
            )}
            <div className="pg-transicion-fila">
              <select
                value={estadoDestinoSel}
                onChange={(e) => setEstadoDestinoSel(e.target.value)}
                disabled={procesando}
                aria-label="Cambiar estado del pedido"
              >
                <option value="">Cambiar estado manualmente…</option>
                {estadosDisponibles.map((opcion) => (
                  <option key={opcion.id} value={opcion.id}>
                    {opcion.etiqueta}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="pg-btn pg-btn-primario"
                disabled={!estadoDestinoSel || procesando}
                onClick={() => abrirConfirmacion('transicion', { estado: estadoDestinoSel })}
              >
                Aplicar estado
              </button>
              {siguiente && (
                <button
                  type="button"
                  className="pg-btn pg-btn-exito"
                  disabled={procesando}
                  onClick={() => abrirConfirmacion('transicion', { estado: siguiente.estado })}
                >
                  ✅ {siguiente.accion}
                </button>
              )}
            </div>
            <label htmlFor="pg-nota-transicion" className="pg-modal-respuesta-label">
              Nota del cambio de estado (opcional)
            </label>
            <textarea
              id="pg-nota-transicion"
              value={notaTransicion}
              onChange={(e) => setNotaTransicion(e.target.value)}
              rows={2}
              maxLength={300}
              disabled={procesando}
              placeholder="Ej: Pago verificado en Zelle con referencia…"
            />
          </section>
        )}

        {mostrarResolucion && (
          <section className="pg-modal-resolucion">
            <h3>
              {estado === 'reembolso_en_proceso'
                ? 'Resolver solicitud de reembolso'
                : 'Reembolso directo del pedido'}
            </h3>
            <p className="pg-modal-tenue">
              Doble control: indica el motivo de la resolución, escribe la respuesta para el
              cliente y, si aplica, adjunta el comprobante del reembolso. Quedará registrado quién
              lo gestionó.
            </p>

            <label htmlFor="pg-motivo-resolucion" className="pg-modal-respuesta-label">
              Motivo de la resolución * (mínimo 5 caracteres)
            </label>
            <textarea
              id="pg-motivo-resolucion"
              value={motivoResolucion}
              onChange={(e) => {
                setMotivoResolucion(e.target.value);
                setErrorAccion('');
              }}
              rows={2}
              maxLength={400}
              disabled={procesando}
              placeholder="Explica internamente por qué se aprueba o rechaza…"
            />
            <div className="pg-respuestas-rapidas">
              <span>Motivos frecuentes:</span>
              <div className="pg-respuestas-lista">
                {MOTIVOS_REEMBOLSO_GESTOR.map((texto) => (
                  <button
                    key={texto}
                    type="button"
                    className="pg-respuesta-chip"
                    onClick={() => setMotivoResolucion(texto)}
                    disabled={procesando}
                  >
                    {texto}
                  </button>
                ))}
              </div>
            </div>

            <label htmlFor="pg-respuesta-gestor" className="pg-modal-respuesta-label">
              Respuesta para el cliente * (mínimo 5 caracteres)
            </label>
            <textarea
              id="pg-respuesta-gestor"
              value={respuesta}
              onChange={(e) => {
                setRespuesta(e.target.value);
                setErrorAccion('');
              }}
              rows={2}
              maxLength={500}
              disabled={procesando}
              placeholder="Escribe una respuesta o elige una respuesta rápida…"
            />
            {respuestasRapidas.length > 0 && (
              <div className="pg-respuestas-rapidas">
                <span>Respuestas rápidas:</span>
                <div className="pg-respuestas-lista">
                  {respuestasRapidas.map((texto) => (
                    <button
                      key={texto}
                      type="button"
                      className="pg-respuesta-chip"
                      onClick={() => setRespuesta(texto)}
                      disabled={procesando}
                    >
                      {texto}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="pg-resolucion-comprobante">
              <label htmlFor="pg-comp-reembolso-url" className="pg-modal-respuesta-label">
                Comprobante del reembolso (enlace)
              </label>
              <input
                id="pg-comp-reembolso-url"
                type="url"
                value={compUrlReembolso}
                onChange={(e) => {
                  setCompUrlReembolso(e.target.value);
                  setErrorAccion('');
                }}
                placeholder="https://…"
                disabled={procesando || leyendoCompReembolso}
              />
              <label htmlFor="pg-comp-reembolso-archivo" className="pg-modal-respuesta-label">
                O adjunta una captura del reembolso (JPG, PNG o WebP)
              </label>
              <input
                id="pg-comp-reembolso-archivo"
                type="file"
                accept="image/*"
                onChange={elegirCompReembolso}
                disabled={procesando || leyendoCompReembolso}
              />
              {leyendoCompReembolso && <span className="pg-modal-tenue">Procesando imagen…</span>}
              {compArchivoReembolso && (
                <div className="pg-comprobante-vista">
                  <img
                    src={compArchivoReembolso.dataUrl}
                    alt="Comprobante del reembolso"
                    className="pg-comprobante-preview"
                  />
                  <span className="pg-modal-tenue">{compArchivoReembolso.nombreArchivo}</span>
                  <button
                    type="button"
                    className="pg-btn-mini"
                    onClick={() => setCompArchivoReembolso(null)}
                    disabled={procesando}
                  >
                    Quitar captura
                  </button>
                </div>
              )}
            </div>
          </section>
        )}

        {historial.length > 0 && (
          <section className="pg-modal-historial">
            <h3>Historial de estados</h3>
            <ol className="pg-historial-lista">
              {[...historial].reverse().map((entrada, indice) => (
                <li key={`${entrada.fechaISO || entrada.fechaMs || indice}-${indice}`}>
                  <span className={`pg-badge pg-badge-${obtenerInfoEstado(entrada.estado).tono}`}>
                    {entrada.etiqueta || obtenerInfoEstado(entrada.estado).etiqueta}
                  </span>
                  <div className="pg-historial-info">
                    <span>
                      {formatearFechaMs(entrada.fechaMs || entrada.fechaISO)}
                      {entrada.adminEmail ? ` · ${entrada.adminEmail}` : ''}
                      {entrada.origen === 'cliente' ? ' · Cliente' : ''}
                    </span>
                    {entrada.nota && <p>{entrada.nota}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="pg-modal-notas">
          <h3>Notas internas</h3>
          {notasInternas.length > 0 ? (
            <ul className="pg-notas-lista">
              {[...notasInternas].reverse().map((nota) => (
                <li key={nota.id || `${nota.fechaMs}-${nota.texto}`}>
                  <p>{nota.texto}</p>
                  <span>
                    {nota.autor || 'Administrador'} · {formatearFechaMs(nota.fechaMs || nota.fechaISO)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="pg-modal-tenue">Sin notas internas todavía.</p>
          )}
          <div className="pg-nota-form">
            <textarea
              value={notaInterna}
              onChange={(e) => setNotaInterna(e.target.value)}
              rows={2}
              maxLength={500}
              disabled={guardandoNota || procesando}
              placeholder="Escribe una nota visible solo para el equipo…"
              aria-label="Nueva nota interna"
            />
            <button
              type="button"
              className="pg-btn pg-btn-ghost"
              onClick={guardarNota}
              disabled={guardandoNota || procesando}
            >
              {guardandoNota ? 'Guardando…' : '📝 Agregar nota'}
            </button>
          </div>
        </section>

        <section className="pg-modal-asignacion">
          <h3>Asignación de pedido</h3>
          <div className="pg-asignacion-fila">
            <input
              type="text"
              list="pg-admin-lista"
              value={asignadoInput}
              onChange={(e) => setAsignadoInput(e.target.value)}
              placeholder="Correo o nombre del responsable (vacío = sin asignar)"
              disabled={guardandoAsignacion || procesando}
              aria-label="Asignar pedido a"
            />
            <datalist id="pg-admin-lista">
              {ADMIN_EMAILS.map((correo) => (
                <option key={correo} value={correo} />
              ))}
              {adminEmail && !ADMIN_EMAILS.includes(adminEmail) && (
                <option value={adminEmail} />
              )}
            </datalist>
            <button
              type="button"
              className="pg-btn pg-btn-ghost"
              onClick={guardarAsignacion}
              disabled={guardandoAsignacion || procesando}
            >
              {guardandoAsignacion ? 'Asignando…' : '👤 Guardar asignación'}
            </button>
          </div>
          {pedido.asignadoA && (
            <p className="pg-modal-tenue">
              Asignado a <strong>{pedido.asignadoA}</strong>
              {pedido.fechaAsignacionMs
                ? ` · ${formatearFechaMs(convertirMs(pedido.fechaAsignacionMs))}`
                : ''}
            </p>
          )}
        </section>

        <section className="pg-modal-wa">
          <h3>Plantilla de WhatsApp</h3>
          <div className="pg-wa-controles">
            <select
              value={plantillaWAId}
              onChange={(e) => cambiarPlantillaWA(e.target.value)}
              disabled={procesando}
              aria-label="Elegir plantilla de WhatsApp"
            >
              {plantillas.map((plantilla) => (
                <option key={plantilla.id} value={plantilla.id}>
                  {plantilla.label || plantilla.id}
                </option>
              ))}
            </select>
            <textarea
              value={mensajeWA}
              onChange={(e) => setMensajeWA(e.target.value)}
              rows={4}
              maxLength={1200}
              disabled={procesando}
              aria-label="Mensaje de WhatsApp"
            />
          </div>
          <p className="pg-modal-tenue">
            Puedes editar el mensaje antes de abrir WhatsApp. Las plantillas se administran en la
            pestaña “Plantillas”.
          </p>
        </section>

        {exitoAccion && (
          <div className="pg-modal-exito" role="status">
            ✅ {exitoAccion}
          </div>
        )}
        {errorAccion && (
          <div className="pg-modal-error" role="alert">
            ⚠️ {errorAccion}
          </div>
        )}

        {confirmacion && (
          <div className="pg-modal-confirmar">
            <div>
              <strong>{confirmacion.titulo}</strong>
              <p>{confirmacion.texto}</p>
            </div>
            <div className="pg-modal-confirmar-botones">
              <button
                type="button"
                className="pg-btn pg-btn-ghost"
                onClick={() => setAccionPendiente(null)}
                disabled={procesando}
              >
                Cancelar
              </button>
              <button
                type="button"
                className={`pg-btn ${confirmacion.clase}`}
                onClick={confirmarAccion}
                disabled={procesando}
              >
                {procesando ? 'Guardando…' : confirmacion.boton}
              </button>
            </div>
          </div>
        )}

        <footer className="pg-modal-acciones">
          {estado === 'reembolso_en_proceso' && (
            <>
              <button
                type="button"
                className="pg-btn pg-btn-exito"
                onClick={() => abrirConfirmacion('aprobar')}
                disabled={procesando}
              >
                ✅ Aprobar reembolso
              </button>
              <button
                type="button"
                className="pg-btn pg-btn-peligro"
                onClick={() => abrirConfirmacion('rechazar')}
                disabled={procesando}
              >
                ❌ Rechazar reembolso
              </button>
            </>
          )}

          {puedeReembolsarDirecto && (
            <button
              type="button"
              className="pg-btn pg-btn-peligro"
              onClick={() => abrirConfirmacion('reembolsar')}
              disabled={procesando}
            >
              💸 Reembolsar pedido
            </button>
          )}

          {estado === 'reembolsado' && (
            <span className="pg-modal-final">Reembolso exitoso · No hay más acciones pendientes.</span>
          )}

          {siguiente && (
            <button
              type="button"
              className="pg-btn pg-btn-exito"
              onClick={() => abrirConfirmacion('transicion', { estado: siguiente.estado })}
              disabled={procesando}
            >
              ✅ {siguiente.accion}
            </button>
          )}

          <button
            type="button"
            className="pg-btn pg-btn-ghost"
            onClick={descargarPDFPedido}
            disabled={pdfGenerando || procesando}
          >
            {pdfGenerando ? 'Generando PDF…' : '📄 Factura PDF'}
          </button>

          {urlWhatsApp && (
            <a
              className="pg-btn pg-btn-ghost"
              href={urlWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
            >
              💬 WhatsApp al cliente
            </a>
          )}
          <button type="button" className="pg-btn pg-btn-ghost" onClick={onCerrar} disabled={procesando}>
            Cerrar
          </button>
        </footer>
      </div>
    </div>
  );
};

export default GestionPedidos;
