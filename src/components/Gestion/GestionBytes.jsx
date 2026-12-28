import React, { useEffect, useMemo, useState } from 'react';
import { normalizarEstado } from '../../config/pedidos';
import {
  ajustarBytesCliente,
  calcularBytesGanados,
  calcularDescuentoBytes,
  formatearBytes,
  guardarConfigBytes,
  normalizarConfigBytes,
} from '../../services/bytes';
import { formatearFechaMs, formatearUSD } from '../../utils/pedidos';

// ============================================================
//  GESTIÓN DE BYTES (PANEL DE GESTIÓN)
//  - Configuración del programa: % de ganancia, valor del Byte
//    y % máximo de canje por pedido.
//  - Saldos de clientes, Bytes pendientes de acreditar y ajustes
//    manuales con motivo registrado en la bitácora.
// ============================================================

const aTexto = (valor) => String(valor ?? '');

const formDesdeConfig = (config = {}) => {
  const cfg = normalizarConfigBytes(config);
  return {
    activo: cfg.activo,
    porcentajeGanancia: aTexto(cfg.porcentajeGanancia),
    valorByteUSD: aTexto(cfg.valorByteUSD),
    porcentajeMaximoCanje: aTexto(cfg.porcentajeMaximoCanje),
  };
};

const numero = (valor) => {
  const n = Number(String(valor ?? '').replace(',', '.'));
  return Number.isFinite(n) ? n : NaN;
};

const GestionBytes = ({ config, clientes = [], pedidos = [], adminEmail = '' }) => {
  const [form, setForm] = useState(() => formDesdeConfig(config));
  const [sucio, setSucio] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [exito, setExito] = useState('');
  const [error, setError] = useState('');

  const [busqueda, setBusqueda] = useState('');
  const [ajuste, setAjuste] = useState(null);
  const [delta, setDelta] = useState('');
  const [motivoAjuste, setMotivoAjuste] = useState('');
  const [errorAjuste, setErrorAjuste] = useState('');
  const [guardandoAjuste, setGuardandoAjuste] = useState(false);

  useEffect(() => {
    if (sucio) return;
    setForm(formDesdeConfig(config));
  }, [config, sucio]);

  const cfgVista = useMemo(
    () =>
      normalizarConfigBytes({
        activo: form.activo,
        porcentajeGanancia: numero(form.porcentajeGanancia),
        valorByteUSD: numero(form.valorByteUSD),
        porcentajeMaximoCanje: numero(form.porcentajeMaximoCanje),
        actualizadoISO: config?.actualizadoISO || '',
      }),
    [form, config?.actualizadoISO]
  );

  const ejemploGanados = useMemo(() => calcularBytesGanados(10, cfgVista), [cfgVista]);
  const ejemploCanje = useMemo(
    () =>
      calcularDescuentoBytes({
        baseUSD: 10,
        bytesDisponibles: 1000,
        config: cfgVista,
      }),
    [cfgVista]
  );

  const resumenClientes = useMemo(() => {
    const mapa = new Map();
    pedidos.forEach((pedido) => {
      if (!pedido?.uid) return;
      const ganados = Math.max(0, Math.floor(Number(pedido.bytesGanados) || 0));
      if (ganados <= 0) return;
      const actual = mapa.get(pedido.uid) || {
        pendientesBytes: 0,
        acreditadosBytes: 0,
        pendientesPedidos: [],
      };
      const estado = normalizarEstado(pedido.estado);
      if (pedido.bytesAcreditado) {
        actual.acreditadosBytes += ganados;
      } else if (estado !== 'reembolsado' && estado !== 'reembolso_en_proceso') {
        actual.pendientesBytes += ganados;
        actual.pendientesPedidos.push(pedido);
      }
      mapa.set(pedido.uid, actual);
    });
    return mapa;
  }, [pedidos]);

  const pedidosPendientes = useMemo(
    () =>
      pedidos.filter((pedido) => {
        const ganados = Math.max(0, Math.floor(Number(pedido.bytesGanados) || 0));
        const estado = normalizarEstado(pedido.estado);
        return (
          ganados > 0 &&
          !pedido.bytesAcreditado &&
          Boolean(pedido.uid) &&
          estado !== 'reembolsado' &&
          estado !== 'reembolso_en_proceso'
        );
      }),
    [pedidos]
  );

  const listaClientes = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();
    return (clientes || [])
      .map((cliente) => {
        const uid = cliente.uid || cliente.id;
        const resumen = resumenClientes.get(uid) || {
          pendientesBytes: 0,
          acreditadosBytes: 0,
          pendientesPedidos: [],
        };
        return {
          ...cliente,
          uid,
          saldoBytes: Math.max(0, Math.floor(Number(cliente.bytes) || 0)),
          ...resumen,
        };
      })
      .filter((cliente) => {
        if (!texto) return true;
        return [cliente.nombre, cliente.email, cliente.telefono, cliente.uid]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(texto);
      })
      .sort((a, b) => {
        if (b.saldoBytes !== a.saldoBytes) return b.saldoBytes - a.saldoBytes;
        if (b.pendientesBytes !== a.pendientesBytes) {
          return b.pendientesBytes - a.pendientesBytes;
        }
        return String(a.nombre || '').localeCompare(String(b.nombre || ''));
      });
  }, [clientes, busqueda, resumenClientes]);

  const totalSaldo = useMemo(
    () =>
      (clientes || []).reduce(
        (suma, cliente) => suma + Math.max(0, Math.floor(Number(cliente.bytes) || 0)),
        0
      ),
    [clientes]
  );

  const totalPendiente = useMemo(
    () =>
      Array.from(resumenClientes.values()).reduce(
        (suma, resumen) => suma + resumen.pendientesBytes,
        0
      ),
    [resumenClientes]
  );

  const actualizarCampo = (campo, valor) => {
    setForm((prev) => ({ ...prev, [campo]: valor }));
    setSucio(true);
    setExito('');
    setError('');
  };

  const descartar = () => {
    if (guardando) return;
    setForm(formDesdeConfig(config));
    setSucio(false);
    setError('');
    setExito('');
  };

  const guardarConfig = async (e) => {
    e.preventDefault();
    if (guardando) return;
    const porcentajeGanancia = numero(form.porcentajeGanancia);
    const valorByteUSD = numero(form.valorByteUSD);
    const porcentajeMaximoCanje = numero(form.porcentajeMaximoCanje);

    if (!Number.isFinite(porcentajeGanancia) || porcentajeGanancia < 0 || porcentajeGanancia > 100) {
      setError('El porcentaje de ganancia debe estar entre 0 y 100.');
      return;
    }
    if (!Number.isFinite(valorByteUSD) || valorByteUSD <= 0 || valorByteUSD > 100) {
      setError('El valor de 1 Byte en USD debe ser mayor que 0 y como máximo 100.');
      return;
    }
    if (
      !Number.isFinite(porcentajeMaximoCanje) ||
      porcentajeMaximoCanje < 0 ||
      porcentajeMaximoCanje > 100
    ) {
      setError('El porcentaje máximo de canje debe estar entre 0 y 100.');
      return;
    }

    setGuardando(true);
    setExito('');
    setError('');
    try {
      const resultado = await guardarConfigBytes(
        {
          activo: form.activo,
          porcentajeGanancia,
          valorByteUSD,
          porcentajeMaximoCanje,
        },
        adminEmail
      );
      setForm(formDesdeConfig(resultado));
      setSucio(false);
      setExito('Configuración de Bytes guardada y publicada en la tienda.');
    } catch (err) {
      setError(err?.message || 'No se pudo guardar la configuración de Bytes.');
    } finally {
      setGuardando(false);
    }
  };

  const abrirAjuste = (cliente) => {
    setAjuste(cliente);
    setDelta('');
    setMotivoAjuste('');
    setErrorAjuste('');
  };

  const cerrarAjuste = () => {
    if (guardandoAjuste) return;
    setAjuste(null);
    setErrorAjuste('');
  };

  const guardarAjuste = async (e) => {
    e.preventDefault();
    if (guardandoAjuste || !ajuste) return;
    const cantidad = Math.trunc(Number(delta));
    if (!Number.isFinite(cantidad) || cantidad === 0) {
      setErrorAjuste('Indica una cantidad de Bytes distinta de 0 (puede ser negativa).');
      return;
    }
    if (ajuste.saldoBytes + cantidad < 0) {
      setErrorAjuste(
        `El cliente solo tiene ${formatearBytes(ajuste.saldoBytes)} Bytes; el saldo no puede quedar negativo.`
      );
      return;
    }
    if (motivoAjuste.trim().length < 3) {
      setErrorAjuste('Indica el motivo del ajuste (mínimo 3 caracteres).');
      return;
    }
    setGuardandoAjuste(true);
    setErrorAjuste('');
    try {
      const resultado = await ajustarBytesCliente(ajuste.uid, {
        delta: cantidad,
        motivo: motivoAjuste,
        adminEmail,
      });
      setAjuste(null);
      setDelta('');
      setMotivoAjuste('');
      setExito(
        `Ajuste aplicado a ${ajuste.nombre || ajuste.email || 'cliente'}: nuevo saldo ${formatearBytes(
          resultado.saldoFinal
        )} Bytes.`
      );
    } catch (err) {
      setErrorAjuste(err?.message || 'No se pudo aplicar el ajuste de Bytes.');
    } finally {
      setGuardandoAjuste(false);
    }
  };

  const actualizadoMs = config?.actualizadoISO ? Date.parse(config.actualizadoISO) : 0;
  const nuevoSaldoAjuste =
    ajuste && Number.isFinite(Number(delta))
      ? ajuste.saldoBytes + Math.trunc(Number(delta) || 0)
      : ajuste?.saldoBytes || 0;

  return (
    <div className="pg-seccion pg-bytes">
      <div className="pg-seccion-cabecera">
        <div>
          <span className="pg-eyebrow">MONEDA DE RECOMPENSA</span>
          <h2>Bytes</h2>
          <p>
            Define cuántos Bytes gana el cliente por compra, su valor en USD y el tope de canje.
            Los Bytes se acreditan al perfil desde el detalle de cada pedido.
          </p>
        </div>
        <span className={`pg-bytes-estado ${cfgVista.activo ? 'pg-bytes-estado-activo' : ''}`}>
          {cfgVista.activo ? '● Programa activo' : '○ Programa desactivado'}
        </span>
      </div>

      {exito && (
        <div className="pg-modal-exito" role="status">
          ✅ {exito}
        </div>
      )}
      {error && (
        <div className="pg-modal-error" role="alert">
          ⚠️ {error}
        </div>
      )}

      <div className="pg-bytes-metricas">
        <div className="pg-bytes-metrica">
          <span>Saldo total de clientes</span>
          <strong>{formatearBytes(totalSaldo)} Bytes</strong>
          <small>≈ {formatearUSD(totalSaldo * cfgVista.valorByteUSD)} en descuentos</small>
        </div>
        <div className="pg-bytes-metrica">
          <span>Bytes pendientes de acreditar</span>
          <strong>{formatearBytes(totalPendiente)} Bytes</strong>
          <small>{pedidosPendientes.length} pedido(s) por acreditar</small>
        </div>
        <div className="pg-bytes-metrica">
          <span>Ganancia por compra</span>
          <strong>{cfgVista.porcentajeGanancia}%</strong>
          <small>del total pagado en USD</small>
        </div>
        <div className="pg-bytes-metrica">
          <span>Valor del Byte</span>
          <strong>{formatearUSD(cfgVista.valorByteUSD)}</strong>
          <small>100 Bytes = {formatearUSD(cfgVista.valorByteUSD * 100)}</small>
        </div>
      </div>

      <div className="pg-bytes-grid">
        <form className="pg-caja-bloque pg-bytes-config" onSubmit={guardarConfig}>
          <div className="pg-caja-bloque-cabecera">
            <div>
              <h3>Configuración del programa</h3>
              <p>Los cambios se aplican a los nuevos pedidos y al canje en el carrito.</p>
            </div>
            {sucio && <span className="pg-preguntas-pendiente">● Sin guardar</span>}
          </div>

          <label className="pg-check pg-bytes-activo-check">
            <input
              type="checkbox"
              checked={form.activo}
              onChange={(e) => actualizarCampo('activo', e.target.checked)}
              disabled={guardando}
            />
            <span>
              <strong>Activar el programa de Bytes</strong>
              <small>Si lo desactivas, no se generan ni se canjean Bytes en la tienda.</small>
            </span>
          </label>

          <div className="pg-form-fila">
            <label className="pg-campo">
              <span>% de ganancia por compra</span>
              <input
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={form.porcentajeGanancia}
                onChange={(e) => actualizarCampo('porcentajeGanancia', e.target.value)}
                disabled={guardando}
              />
              <small>Porcentaje del total pagado que se convierte en Bytes.</small>
            </label>
            <label className="pg-campo">
              <span>Valor de 1 Byte en USD</span>
              <input
                type="number"
                min="0.0001"
                max="100"
                step="0.0001"
                value={form.valorByteUSD}
                onChange={(e) => actualizarCampo('valorByteUSD', e.target.value)}
                disabled={guardando}
              />
              <small>Ej: 0.01 = 100 Bytes descuentan $1.00.</small>
            </label>
            <label className="pg-campo">
              <span>% máximo de canje por pedido</span>
              <input
                type="number"
                min="0"
                max="100"
                step="0.5"
                value={form.porcentajeMaximoCanje}
                onChange={(e) => actualizarCampo('porcentajeMaximoCanje', e.target.value)}
                disabled={guardando}
              />
              <small>Sobre el subtotal después de cupones.</small>
            </label>
          </div>

          <div className="pg-bytes-ejemplos">
            <div>
              <span>Ejemplo de ganancia</span>
              <strong>Compra de $10.00 → {formatearBytes(ejemploGanados)} Bytes</strong>
            </div>
            <div>
              <span>Ejemplo de canje</span>
              <strong>
                Con 1,000 Bytes en un pedido de $10.00 → ahorra{' '}
                {formatearUSD(ejemploCanje.descuentoUSD)}
              </strong>
              <small>
                Tope del {cfgVista.porcentajeMaximoCanje}% ={' '}
                {formatearUSD((10 * cfgVista.porcentajeMaximoCanje) / 100)} · usa{' '}
                {formatearBytes(ejemploCanje.bytesUsados)} Bytes.
              </small>
            </div>
          </div>

          <div className="pg-bytes-form-pie">
            <span className="pg-plantillas-meta">
              {actualizadoMs
                ? `Última actualización: ${formatearFechaMs(actualizadoMs)}${
                    config?.actualizadoPor ? ` · ${config.actualizadoPor}` : ''
                  }`
                : 'Aún no se ha guardado configuración personalizada; se usan los valores por defecto.'}
            </span>
            <div className="pg-bytes-form-botones">
              <button
                type="button"
                className="pg-btn pg-btn-ghost"
                onClick={descartar}
                disabled={!sucio || guardando}
              >
                Descartar
              </button>
              <button type="submit" className="pg-btn pg-btn-primario" disabled={guardando}>
                {guardando ? 'Guardando…' : '💾 Guardar configuración'}
              </button>
            </div>
          </div>
        </form>

        <section className="pg-caja-bloque pg-bytes-como">
          <div className="pg-caja-bloque-cabecera">
            <div>
              <h3>Cómo funcionan los Bytes</h3>
              <p>Resumen del flujo de recompensas y canje.</p>
            </div>
          </div>
          <ol className="pg-bytes-pasos">
            <li>
              <span>1</span>
              <div>
                <strong>El cliente compra</strong>
                <p>
                  Al confirmar un pedido se calculan los Bytes ganados según el total pagado y la
                  configuración vigente.
                </p>
              </div>
            </li>
            <li>
              <span>2</span>
              <div>
                <strong>El administrador acredita</strong>
                <p>
                  Desde <em>Pedidos y compras → detalle del pedido</em> se acreditan los Bytes al
                  perfil del cliente. Si el pedido se reembolsa, no se acreditan y se devuelven los
                  Bytes usados.
                </p>
              </div>
            </li>
            <li>
              <span>3</span>
              <div>
                <strong>El cliente decide si los usa</strong>
                <p>
                  En el carrito o checkout aparece la casilla “Usar mis Bytes”. Si la deja
                  desmarcada, conserva su saldo para una próxima compra.
                </p>
              </div>
            </li>
          </ol>
          <div className="pg-bytes-como-nota">
            <strong>Canje máximo actual:</strong> hasta el {cfgVista.porcentajeMaximoCanje}% del
            subtotal después de cupones, sin superar el saldo disponible del cliente.
          </div>
        </section>
      </div>

      <section className="pg-caja-bloque pg-bytes-clientes">
        <div className="pg-caja-bloque-cabecera">
          <div>
            <h3>Saldos de clientes</h3>
            <p>
              Consulta el saldo disponible, los Bytes pendientes por acreditar y realiza ajustes
              manuales con motivo.
            </p>
          </div>
          <span className="pg-contador-chip">
            <strong>{clientes.length}</strong> {clientes.length === 1 ? 'cliente' : 'clientes'}
          </span>
        </div>

        <div className="pg-filtros pg-bytes-filtros">
          <div className="pg-buscador">
            <span aria-hidden="true">🔎</span>
            <input
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar cliente por nombre, correo o teléfono…"
              aria-label="Buscar clientes por Bytes"
            />
          </div>
          {busqueda && (
            <button type="button" className="pg-btn pg-btn-ghost" onClick={() => setBusqueda('')}>
              Limpiar búsqueda
            </button>
          )}
        </div>

        {listaClientes.length === 0 ? (
          <div className="pg-vacio-mini">
            {clientes.length === 0
              ? 'Todavía no hay clientes registrados.'
              : 'No hay clientes que coincidan con la búsqueda.'}
          </div>
        ) : (
          <div className="pg-bytes-clientes-lista">
            {listaClientes.map((cliente) => (
              <article key={cliente.uid} className="pg-bytes-cliente">
                <div className="pg-bytes-cliente-identidad">
                  <span className="pg-avatar">
                    {(cliente.nombre || cliente.email || 'U').trim().charAt(0).toUpperCase()}
                  </span>
                  <div>
                    <strong>{cliente.nombre || 'Sin nombre'}</strong>
                    <span>{cliente.email || 'Sin correo'}</span>
                  </div>
                </div>
                <div className="pg-bytes-cliente-saldos">
                  <div>
                    <span>Saldo disponible</span>
                    <strong>{formatearBytes(cliente.saldoBytes)} Bytes</strong>
                    <small>
                      ≈ {formatearUSD(cliente.saldoBytes * cfgVista.valorByteUSD)}
                    </small>
                  </div>
                  <div>
                    <span>Pendientes de acreditar</span>
                    <strong
                      className={
                        cliente.pendientesBytes > 0 ? 'pg-texto-proceso' : 'pg-texto-tenue'
                      }
                    >
                      {formatearBytes(cliente.pendientesBytes)} Bytes
                    </strong>
                    <small>
                      {cliente.pendientesPedidos.length > 0
                        ? `${cliente.pendientesPedidos.length} pedido(s) por acreditar`
                        : 'Sin pedidos pendientes'}
                    </small>
                  </div>
                  <div>
                    <span>Total acreditado histórico</span>
                    <strong>{formatearBytes(cliente.acreditadosBytes)} Bytes</strong>
                    <small>Pedidos ya acreditados</small>
                  </div>
                </div>
                <button
                  type="button"
                  className="pg-btn pg-btn-ghost"
                  onClick={() => abrirAjuste(cliente)}
                >
                  ⚖️ Ajustar Bytes
                </button>
              </article>
            ))}
          </div>
        )}

        {pedidosPendientes.length > 0 && (
          <div className="pg-bytes-pendientes">
            <h4>Pedidos con Bytes pendientes de acreditar</h4>
            <p>
              Acredítalos desde la pestaña <strong>Pedidos y compras</strong>, abriendo el detalle de
              cada pedido.
            </p>
            <ul>
              {pedidosPendientes.slice(0, 12).map((pedido) => (
                <li key={pedido.id}>
                  <strong>{pedido.numero || `#${String(pedido.id).slice(0, 8).toUpperCase()}`}</strong>
                  <span>
                    {`${pedido.cliente?.nombre || ''} ${pedido.cliente?.apellido || ''}`.trim() ||
                      pedido.cliente?.correo ||
                      'Cliente'}{' '}
                    · {formatearBytes(pedido.bytesGanados)} Bytes
                  </span>
                </li>
              ))}
            </ul>
            {pedidosPendientes.length > 12 && (
              <small>Y {pedidosPendientes.length - 12} pedido(s) más.</small>
            )}
          </div>
        )}
      </section>

      {ajuste && (
        <div className="pg-modal-overlay" onClick={cerrarAjuste} role="presentation">
          <div
            className="pg-modal pg-modal-ajuste-bytes"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pg-ajuste-bytes-titulo"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="pg-modal-cabecera">
              <div>
                <span className="pg-eyebrow">AJUSTE MANUAL DE BYTES</span>
                <h2 id="pg-ajuste-bytes-titulo">
                  {ajuste.nombre || ajuste.email || 'Cliente'}
                </h2>
                <p>{ajuste.email || 'Sin correo'}</p>
              </div>
              <div className="pg-modal-cabecera-derecha">
                <button
                  type="button"
                  className="pg-modal-cerrar"
                  onClick={cerrarAjuste}
                  disabled={guardandoAjuste}
                  aria-label="Cerrar ajuste"
                >
                  ✕
                </button>
              </div>
            </header>
            <form className="pg-ajuste-bytes-form" onSubmit={guardarAjuste}>
              <div className="pg-ajuste-bytes-resumen">
                <div>
                  <span>Saldo actual</span>
                  <strong>{formatearBytes(ajuste.saldoBytes)} Bytes</strong>
                </div>
                <div>
                  <span>Nuevo saldo</span>
                  <strong className={nuevoSaldoAjuste < 0 ? 'pg-texto-peligro' : ''}>
                    {formatearBytes(Math.max(0, nuevoSaldoAjuste))} Bytes
                  </strong>
                </div>
              </div>
              <label className="pg-campo">
                <span>Cantidad a sumar o restar *</span>
                <input
                  type="number"
                  step="1"
                  value={delta}
                  onChange={(e) => {
                    setDelta(e.target.value);
                    setErrorAjuste('');
                  }}
                  placeholder="Ej: 50 (positivo) o -20 (negativo)"
                  disabled={guardandoAjuste}
                  autoFocus
                />
                <small>Usa números positivos para sumar y negativos para restar.</small>
              </label>
              <label className="pg-campo">
                <span>Motivo del ajuste *</span>
                <textarea
                  value={motivoAjuste}
                  onChange={(e) => {
                    setMotivoAjuste(e.target.value);
                    setErrorAjuste('');
                  }}
                  rows={3}
                  maxLength={240}
                  placeholder="Ej: Compensación por demora en la entrega…"
                  disabled={guardandoAjuste}
                />
              </label>
              {errorAjuste && (
                <div className="pg-modal-error" role="alert">
                  ⚠️ {errorAjuste}
                </div>
              )}
              <div className="pg-pregunta-editor-acciones">
                <button
                  type="button"
                  className="pg-btn pg-btn-ghost"
                  onClick={cerrarAjuste}
                  disabled={guardandoAjuste}
                >
                  Cancelar
                </button>
                <button type="submit" className="pg-btn pg-btn-primario" disabled={guardandoAjuste}>
                  {guardandoAjuste ? 'Aplicando…' : 'Aplicar ajuste'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GestionBytes;
