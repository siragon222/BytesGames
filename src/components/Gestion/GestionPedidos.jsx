import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  normalizarEstado,
  obtenerInfoEstado,
  reembolsoFueRechazado,
  RESPUESTAS_REEMBOLSO,
} from '../../config/pedidos';
import {
  aprobarReembolso,
  convertirMs,
  fechaPagoMsPedido,
  marcarPedidoCompletado,
  mensajeErrorFirestore,
  rechazarReembolso,
  reembolsarPedidoDirecto,
} from '../../services/pedidos';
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
//  Lista en tiempo real de todos los pedidos. Cada pedido abre
//  su factura completa y las acciones para finalizarlo, aprobar
//  o rechazar reembolsos, o reembolsar directamente.
// ============================================================

const FILTROS_ESTADO = [
  { id: 'todos', label: 'Todos los estados' },
  { id: 'en_proceso', label: 'En proceso' },
  { id: 'completado', label: 'Compra exitosa' },
  { id: 'reembolso_en_proceso', label: 'Reembolso en proceso' },
  { id: 'reembolsado', label: 'Reembolso exitoso' },
];

const etiquetaOrigenPedido = (origen) => {
  if (origen === 'web') return 'Pedido desde la web';
  if (origen === 'whatsapp') return 'Factura por WhatsApp';
  if (origen === 'pasarela_demo') return 'Registro anterior';
  if (origen === 'legacy') return 'Compra anterior';
  return 'Pedido desde la web';
};

const GestionPedidos = ({
  pedidos,
  adminEmail,
  busqueda,
  onBusqueda,
  clienteFiltro,
  onQuitarClienteFiltro,
}) => {
  const [estadoFiltro, setEstadoFiltro] = useState('todos');
  const [detalleId, setDetalleId] = useState(null);

  const pedidosOrdenados = useMemo(
    () => [...pedidos].sort((a, b) => fechaPagoMsPedido(b) - fechaPagoMsPedido(a)),
    [pedidos]
  );

  const conteos = useMemo(() => {
    const base = {
      todos: pedidos.length,
      en_proceso: 0,
      completado: 0,
      reembolso_en_proceso: 0,
      reembolsado: 0,
    };
    pedidos.forEach((pedido) => {
      const estado = normalizarEstado(pedido.estado);
      if (base[estado] !== undefined) base[estado] += 1;
    });
    return base;
  }, [pedidos]);

  const filtrados = useMemo(() => {
    const texto = String(busqueda || '').trim().toLowerCase();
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
          pedido.referencia,
          pedido.metodo,
          pedido.metodoLabel,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(texto);
      if (!coincideTexto) return false;
      if (estadoFiltro === 'todos') return true;
      return normalizarEstado(pedido.estado) === estadoFiltro;
    });
  }, [pedidosOrdenados, busqueda, estadoFiltro, clienteFiltro]);

  const detalle = detailExists(detalleId, pedidosOrdenados);

  return (
    <div className="pg-seccion">
      <div className="pg-seccion-cabecera">
        <div>
          <span className="pg-eyebrow">GESTOR DE COMPRAS</span>
          <h2>Pedidos y compras</h2>
          <p>
            Aquí llegan las facturas en tiempo real. Finaliza las compras exitosas, gestiona los
            reembolsos y consulta cada pedido.
          </p>
        </div>
        <div className="pg-pedidos-contadores">
          <span className="pg-contador-chip pg-contador-proceso">
            <strong>{conteos.en_proceso}</strong> por finalizar
          </span>
          <span className="pg-contador-chip pg-contador-reembolso">
            <strong>{conteos.reembolso_en_proceso}</strong> reembolsos por revisar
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
            placeholder="Buscar por factura, cliente, correo, teléfono o referencia…"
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
        {(busqueda || estadoFiltro !== 'todos' || clienteFiltro) && (
          <button
            type="button"
            className="pg-btn pg-btn-ghost"
            onClick={() => {
              onBusqueda('');
              setEstadoFiltro('todos');
              if (onQuitarClienteFiltro) onQuitarClienteFiltro();
            }}
          >
            Limpiar filtros
          </button>
        )}
      </div>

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

      {filtrados.length === 0 ? (
        <div className="pg-vacio">
          <div className="pg-vacio-icono">🧾</div>
          <h3>{pedidos.length === 0 ? 'Aún no hay pedidos registrados' : 'Sin resultados'}</h3>
          <p>
            {pedidos.length === 0
              ? 'Cuando un cliente confirme su pedido desde la tienda, aparecerá aquí automáticamente para gestionarlo.'
              : 'Prueba con otro texto de búsqueda o cambia el filtro de estado.'}
          </p>
        </div>
      ) : (
        <div className="pg-pedidos-lista">
          {filtrados.map((pedido) => {
            const info = obtenerInfoEstado(pedido.estado);
            const rechazado = reembolsoFueRechazado(pedido);
            const cliente = pedido.cliente || {};
            const unidades = totalUnidadesPedido(pedido);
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
const ACCIONES = {
  completar: {
    titulo: 'Finalizar compra con éxito',
    texto:
      'El pedido pasará a “Compra exitosa” en el perfil del cliente y se sumará a la caja en la fecha de hoy.',
    boton: 'Sí, finalizar compra',
  },
  aprobar: {
    titulo: 'Aprobar reembolso',
    texto:
      'El pedido pasará a “Reembolso exitoso” en el perfil del cliente y el monto se restará de la caja en la fecha de hoy.',
    boton: 'Sí, aprobar reembolso',
  },
  rechazar: {
    titulo: 'Rechazar solicitud de reembolso',
    texto:
      'El pedido volverá a su estado anterior (“Compra exitosa” o “En proceso”) y el cliente verá tu respuesta en su historial.',
    boton: 'Sí, rechazar reembolso',
  },
  reembolsar: {
    titulo: 'Reembolsar pedido directamente',
    texto:
      'El pedido pasará a “Reembolso exitoso” y el monto se restará de la caja en la fecha de hoy.',
    boton: 'Sí, reembolsar pedido',
  },
};

const DetallePedido = ({ pedido, adminEmail, onCerrar }) => {
  const [respuesta, setRespuesta] = useState('');
  const [accionPendiente, setAccionPendiente] = useState(null);
  const [procesando, setProcesando] = useState(false);
  const [errorAccion, setErrorAccion] = useState('');
  const [exitoAccion, setExitoAccion] = useState('');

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

  const estado = normalizarEstado(pedido.estado);
  const info = obtenerInfoEstado(pedido.estado);
  const cliente = pedido.cliente || {};
  const reembolso = pedido.reembolso || null;
  const rechazado = reembolsoFueRechazado(pedido);
  const items = Array.isArray(pedido.items) ? pedido.items : [];
  const unidades = totalUnidadesPedido(pedido);

  const abrirConfirmacion = (tipo) => {
    setAccionPendiente(tipo);
    setErrorAccion('');
    setExitoAccion('');
  };

  const confirmarAccion = async () => {
    if (!accionPendiente || procesando) return;
    setProcesando(true);
    setErrorAccion('');
    setExitoAccion('');
    try {
      if (accionPendiente === 'completar') {
        await marcarPedidoCompletado(pedido, adminEmail);
        setExitoAccion('Compra finalizada con éxito. El cliente ya la verá como “Compra exitosa”.');
      } else if (accionPendiente === 'aprobar') {
        await aprobarReembolso(pedido, { respuesta, adminEmail });
        setExitoAccion('Reembolso aprobado. El cliente ya verá “Reembolso exitoso”.');
      } else if (accionPendiente === 'rechazar') {
        await rechazarReembolso(pedido, { respuesta, adminEmail });
        setExitoAccion('Solicitud rechazada. El cliente verá tu respuesta en su historial.');
      } else if (accionPendiente === 'reembolsar') {
        await reembolsarPedidoDirecto(pedido, { respuesta, adminEmail });
        setExitoAccion('Reembolso emitido. El cliente ya verá “Reembolso exitoso”.');
      }
      setAccionPendiente(null);
      setRespuesta('');
    } catch (err) {
      setErrorAccion(mensajeErrorFirestore(err, 'gestión del pedido'));
    } finally {
      setProcesando(false);
    }
  };

  // Respuestas rápidas según la acción o el estado del pedido
  let respuestasRapidas = [];
  if (accionPendiente === 'rechazar') respuestasRapidas = RESPUESTAS_REEMBOLSO.rechazado;
  else if (accionPendiente === 'aprobar') respuestasRapidas = RESPUESTAS_REEMBOLSO.aprobado;
  else if (accionPendiente === 'reembolsar') respuestasRapidas = RESPUESTAS_REEMBOLSO.directo;
  else if (estado === 'reembolso_en_proceso') {
    respuestasRapidas = [...RESPUESTAS_REEMBOLSO.aprobado, ...RESPUESTAS_REEMBOLSO.rechazado];
  } else if (estado === 'completado') respuestasRapidas = RESPUESTAS_REEMBOLSO.directo;

  const mostrarRespuesta = estado === 'reembolso_en_proceso' || estado === 'completado';
  const telefonoCliente = String(cliente.telefono || '').replace(/\D/g, '');
  const mensajeWhatsApp = `Hola ${nombreClientePedido(pedido)}, te escribimos de BytesGames por tu pedido ${
    pedido.numero || pedido.id
  }. Estado actual: ${info.etiqueta}.`;

  const fechaSolicitud = reembolso
    ? convertirMs(reembolso.fechaSolicitudMs) || convertirMs(reembolso.fechaSolicitudISO)
    : 0;
  const fechaRespuesta = reembolso
    ? convertirMs(reembolso.fechaRespuestaMs) ||
      convertirMs(reembolso.fechaRespuestaISO) ||
      convertirMs(reembolso.fechaResolucionMs) ||
      convertirMs(reembolso.fechaResolucionISO)
    : 0;

  return (
    <div className="pg-modal-overlay" onClick={() => !procesando && onCerrar()} role="presentation">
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
              const detalles = [
                item.plataforma,
                item.consola,
                item.tipo && item.opcion ? `${item.tipo}: ${item.opcion}` : '',
                item.idioma,
                item.regalo ? `Regalo: ${item.regalo}` : '',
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
            <div>
              <span>Total del pedido</span>
              <strong>{formatearMontoPedido(pedido)}</strong>
            </div>
            {pedido.moneda?.code && pedido.moneda.code !== 'USD' && (
              <small>≈ {formatearUSD(pedido.totalUSD)} USD</small>
            )}
          </div>
        </section>

        {pedido.pago && pedido.referencia && (
          <div className="pg-modal-meta">
            <div>
              <span>Referencia</span>
              <strong>{pedido.referencia}</strong>
            </div>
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
            {pedido.gestionadoPor && (
              <div>
                <span>Gestionado por</span>
                <strong>{pedido.gestionadoPor}</strong>
              </div>
            )}
          </div>
        )}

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
            {reembolso.respuestaGestor && (
              <p>
                <strong>Respuesta enviada:</strong> {reembolso.respuestaGestor}
              </p>
            )}
            {fechaRespuesta > 0 && (
              <p className="pg-modal-tenue">Respondido: {formatearFechaMs(fechaRespuesta)}</p>
            )}
          </section>
        )}

        {mostrarRespuesta && estado !== 'reembolsado' && (
          <section className="pg-modal-respuesta">
            <label htmlFor="pg-respuesta-gestor" className="pg-modal-respuesta-label">
              Respuesta para el cliente (opcional)
            </label>
            <textarea
              id="pg-respuesta-gestor"
              value={respuesta}
              onChange={(e) => setRespuesta(e.target.value)}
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
          </section>
        )}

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

        {accionPendiente && (
          <div className="pg-modal-confirmar">
            <div>
              <strong>{ACCIONES[accionPendiente].titulo}</strong>
              <p>{ACCIONES[accionPendiente].texto}</p>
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
                className={`pg-btn ${
                  accionPendiente === 'rechazar' ? 'pg-btn-peligro' : 'pg-btn-exito'
                }`}
                onClick={confirmarAccion}
                disabled={procesando}
              >
                {procesando ? 'Guardando…' : ACCIONES[accionPendiente].boton}
              </button>
            </div>
          </div>
        )}

        <footer className="pg-modal-acciones">
          {estado === 'en_proceso' && (
            <button
              type="button"
              className="pg-btn pg-btn-exito"
              onClick={() => abrirConfirmacion('completar')}
              disabled={procesando}
            >
              ✅ Finalizar compra con éxito
            </button>
          )}

          {estado === 'completado' && (
            <button
              type="button"
              className="pg-btn pg-btn-peligro"
              onClick={() => abrirConfirmacion('reembolsar')}
              disabled={procesando}
            >
              💸 Reembolsar pedido
            </button>
          )}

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

          {estado === 'reembolsado' && (
            <span className="pg-modal-final">Reembolso exitoso · No hay más acciones pendientes.</span>
          )}

          {telefonoCliente.length >= 7 && (
            <a
              className="pg-btn pg-btn-ghost"
              href={`https://wa.me/${telefonoCliente}?text=${encodeURIComponent(mensajeWhatsApp)}`}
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
