import React, { useMemo, useState } from 'react';
import { ESTADOS_PENDIENTES, normalizarEstado } from '../../config/pedidos';
import { convertirMs, fechaPagoMsPedido } from '../../services/pedidos';
import { formatearBytes } from '../../services/bytes';
import {
  formatearFechaCortaMs,
  formatearFechaMs,
  formatearUSD,
  resumenItemsPedido,
} from '../../utils/pedidos';

// ============================================================
//  CLIENTES REGISTRADOS (PANEL DE GESTIÓN)
//  Lista de usuarios de Firestore con su actividad de compras:
//  pedidos, pedidos pendientes, total neto y último pedido.
// ============================================================

const ESTADOS_PENDIENTES_SET = new Set(ESTADOS_PENDIENTES);

const GestionClientes = ({ clientes, pedidos, onVerPedidos }) => {
  const [busqueda, setBusqueda] = useState('');

  const resumenPorUid = useMemo(() => {
    const mapa = new Map();
    pedidos.forEach((pedido) => {
      if (!pedido.uid) return;
      const actual = mapa.get(pedido.uid) || {
        totalPedidos: 0,
        enProceso: 0,
        completados: 0,
        reembolsados: 0,
        totalNetoUSD: 0,
        bytesPendientes: 0,
        bytesAcreditados: 0,
        ultimoMs: 0,
        ultimoPedido: null,
      };
      const estado = normalizarEstado(pedido.estado);
      actual.totalPedidos += 1;
      if (ESTADOS_PENDIENTES_SET.has(estado)) actual.enProceso += 1;
      if (estado === 'entregado' || estado === 'completado') actual.completados += 1;
      if (estado === 'reembolsado') actual.reembolsados += 1;
      if (estado !== 'reembolsado') actual.totalNetoUSD += Number(pedido.totalUSD) || 0;
      const bytesGanados = Math.max(0, Math.floor(Number(pedido.bytesGanados) || 0));
      if (bytesGanados > 0) {
        if (pedido.bytesAcreditado) {
          actual.bytesAcreditados += bytesGanados;
        } else if (estado !== 'reembolsado' && estado !== 'reembolso_en_proceso') {
          actual.bytesPendientes += bytesGanados;
        }
      }
      const fecha = fechaPagoMsPedido(pedido);
      if (fecha > actual.ultimoMs) {
        actual.ultimoMs = fecha;
        actual.ultimoPedido = pedido;
      }
      mapa.set(pedido.uid, actual);
    });
    return mapa;
  }, [pedidos]);

  const lista = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();
    return clientes
      .filter((cliente) => {
        if (!texto) return true;
        return [
          cliente.nombre,
          cliente.email,
          cliente.telefono,
          cliente.pais,
          cliente.documento,
          cliente.datosCompra?.documento,
          cliente.datosCompra?.telefono,
          cliente.uid,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(texto);
      })
      .sort((a, b) => {
        const ra = resumenPorUid.get(a.uid);
        const rb = resumenPorUid.get(b.uid);
        const fa = ra?.ultimoMs || 0;
        const fb = rb?.ultimoMs || 0;
        if (fb !== fa) return fb - fa;
        return String(a.nombre || '').localeCompare(String(b.nombre || ''));
      });
  }, [clientes, busqueda, resumenPorUid]);

  const totalClientes = clientes.length;

  return (
    <div className="pg-seccion">
      <div className="pg-seccion-cabecera">
        <div>
          <span className="pg-eyebrow">LISTA DE CLIENTES</span>
          <h2>Clientes registrados</h2>
          <p>
            Personas que han iniciado sesión con Google en BytesGames. Desde aquí puedes revisar
            sus datos, su actividad y abrir sus pedidos.
          </p>
        </div>
        <span className="pg-contador-chip">
          <strong>{totalClientes}</strong> {totalClientes === 1 ? 'cliente' : 'clientes'}
        </span>
      </div>

      <div className="pg-filtros">
        <div className="pg-buscador">
          <span aria-hidden="true">🔎</span>
          <input
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar cliente por nombre, correo, teléfono, documento o país…"
            aria-label="Buscar clientes"
          />
        </div>
        {busqueda && (
          <button type="button" className="pg-btn pg-btn-ghost" onClick={() => setBusqueda('')}>
            Limpiar búsqueda
          </button>
        )}
      </div>

      {lista.length === 0 ? (
        <div className="pg-vacio">
          <div className="pg-vacio-icono">👥</div>
          <h3>{clientes.length === 0 ? 'Todavía no hay clientes registrados' : 'Sin resultados'}</h3>
          <p>
            {clientes.length === 0
              ? 'Los usuarios aparecerán aquí cuando inicien sesión con su cuenta de Google.'
              : 'Prueba con otro nombre, correo, documento o teléfono.'}
          </p>
        </div>
      ) : (
        <div className="pg-clientes-grid">
          {lista.map((cliente) => {
            const resumen = resumenPorUid.get(cliente.uid) || {
              totalPedidos: 0,
              enProceso: 0,
              completados: 0,
              reembolsados: 0,
              totalNetoUSD: 0,
              bytesPendientes: 0,
              bytesAcreditados: 0,
              ultimoMs: 0,
              ultimoPedido: null,
            };
            const saldoBytes = Math.max(0, Math.floor(Number(cliente.bytes) || 0));
            const inicial = (cliente.nombre || cliente.email || 'U').trim().charAt(0).toUpperCase();
            const registroMs =
              convertirMs(cliente.fechaRegistro) || convertirMs(cliente.fechaRegistroISO);
            const documento = cliente.documento || cliente.datosCompra?.documento || '';
            const telefono = cliente.telefono || cliente.datosCompra?.telefono || '';
            return (
              <article key={cliente.uid || cliente.id} className="pg-cliente">
                <div className="pg-cliente-cabecera">
                  {cliente.foto ? (
                    <img
                      src={cliente.foto}
                      alt={cliente.nombre || 'Cliente'}
                      className="pg-avatar-img"
                    />
                  ) : (
                    <span className="pg-avatar">{inicial}</span>
                  )}
                  <div className="pg-cliente-identidad">
                    <strong>{cliente.nombre || 'Sin nombre'}</strong>
                    <span>{cliente.email || 'Sin correo'}</span>
                    <small className="pg-cliente-google">Cuenta de Google</small>
                  </div>
                </div>

                <dl className="pg-cliente-datos">
                  <div>
                    <dt>Teléfono</dt>
                    <dd>{telefono || '—'}</dd>
                  </div>
                  <div>
                    <dt>Documento</dt>
                    <dd>{documento || '—'}</dd>
                  </div>
                  <div>
                    <dt>País</dt>
                    <dd>{cliente.pais || '—'}</dd>
                  </div>
                  <div>
                    <dt>Registro</dt>
                    <dd>{registroMs ? formatearFechaCortaMs(registroMs) : '—'}</dd>
                  </div>
                  <div>
                    <dt>Último pedido</dt>
                    <dd>{resumen.ultimoMs ? formatearFechaCortaMs(resumen.ultimoMs) : '—'}</dd>
                  </div>
                </dl>

                <div className="pg-cliente-metricas">
                  <div>
                    <span>Pedidos</span>
                    <strong>{resumen.totalPedidos}</strong>
                  </div>
                  <div>
                    <span>Pendientes</span>
                    <strong className={resumen.enProceso > 0 ? 'pg-texto-proceso' : ''}>
                      {resumen.enProceso}
                    </strong>
                  </div>
                  <div>
                    <span>Compras exitosas</span>
                    <strong className="pg-texto-exito">{resumen.completados}</strong>
                  </div>
                  <div>
                    <span>Neto comprado</span>
                    <strong className="pg-texto-dinero">
                      {formatearUSD(resumen.totalNetoUSD)}
                    </strong>
                  </div>
                </div>

                <div className="pg-cliente-bytes">
                  <div>
                    <span>🪙 Saldo Bytes</span>
                    <strong>{formatearBytes(saldoBytes)} Bytes</strong>
                  </div>
                  <div>
                    <span>Pendientes</span>
                    <strong className={resumen.bytesPendientes > 0 ? 'pg-texto-proceso' : 'pg-texto-tenue'}>
                      {formatearBytes(resumen.bytesPendientes)} Bytes
                    </strong>
                  </div>
                  <div>
                    <span>Acreditados</span>
                    <strong>{formatearBytes(resumen.bytesAcreditados)} Bytes</strong>
                  </div>
                </div>

                {resumen.ultimoPedido && (
                  <p className="pg-cliente-ultimo">
                    Último pedido: <strong>{resumenItemsPedido(resumen.ultimoPedido)}</strong> ·{' '}
                    {formatearFechaMs(fechaPagoMsPedido(resumen.ultimoPedido))}
                  </p>
                )}

                <button
                  type="button"
                  className="pg-btn pg-btn-ghost pg-btn-bloque"
                  onClick={() => onVerPedidos(cliente)}
                  disabled={resumen.totalPedidos === 0}
                >
                  {resumen.totalPedidos > 0
                    ? 'Ver pedidos de este cliente →'
                    : 'Sin pedidos todavía'}
                </button>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default GestionClientes;
