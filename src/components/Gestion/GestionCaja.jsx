import React, { useMemo, useState } from 'react';
import { normalizarEstado, obtenerInfoEstado } from '../../config/pedidos';
import {
  fechaPagoMsPedido,
  fechaReembolsoMsPedido,
  fechaVentaMsPedido,
} from '../../services/pedidos';
import {
  claveDia,
  claveMes,
  etiquetaDiaClave,
  formatearFechaMs,
  formatearUSD,
  mesActualClave,
  nombreClientePedido,
  nombreMesClave,
} from '../../utils/pedidos';

// ============================================================
//  SISTEMA DE CAJA (PANEL DE GESTIÓN)
//  - Ventas cobradas: pedidos finalizados con éxito (o con
//    reembolso en proceso / reembolsado), tomando como fecha de
//    ingreso la fecha en que el gestor los finalizó.
//  - Reembolsos pagados: pedidos con reembolso exitoso, tomando
//    como fecha de salida la fecha en que se aprobó el reembolso.
//  - Neto en caja = ventas cobradas − reembolsos pagados.
//  - Los pedidos "En proceso" se muestran aparte y NO suman a caja.
//  Todo se puede ver por mes y por día.
// ============================================================

const ESTADOS_VENTA = ['completado', 'reembolso_en_proceso', 'reembolsado'];

const sumaTotal = (items) =>
  items.reduce((total, item) => total + (Number(item.pedido.totalUSD) || 0), 0);

const calcularResumen = (ventas, reembolsos) => {
  const ventasUSD = sumaTotal(ventas);
  const reembolsosUSD = sumaTotal(reembolsos);
  const pedidos = ventas.length;
  return {
    ventasUSD,
    reembolsosUSD,
    netoUSD: ventasUSD - reembolsosUSD,
    pedidos,
    reembolsosCantidad: reembolsos.length,
    ticketUSD: pedidos > 0 ? ventasUSD / pedidos : 0,
  };
};

const numeroFactura = (pedido) =>
  pedido.numero || `#${String(pedido.id).slice(0, 8).toUpperCase()}`;

const GestionCaja = ({ pedidos }) => {
  const [mes, setMes] = useState(() => mesActualClave());
  const [dia, setDia] = useState('');

  const datosMes = useMemo(() => {
    const ventas = [];
    const reembolsos = [];
    const pendientes = [];
    const reembolsosEnProceso = [];

    pedidos.forEach((pedido) => {
      const estado = normalizarEstado(pedido.estado);

      if (ESTADOS_VENTA.includes(estado)) {
        const ms = fechaVentaMsPedido(pedido);
        if (claveMes(ms) === mes) ventas.push({ pedido, ms });
      }

      if (estado === 'reembolsado') {
        const ms = fechaReembolsoMsPedido(pedido) || fechaVentaMsPedido(pedido);
        if (claveMes(ms) === mes) reembolsos.push({ pedido, ms });
      }

      if (estado === 'en_proceso') {
        const ms = fechaPagoMsPedido(pedido);
        if (claveMes(ms) === mes) pendientes.push({ pedido, ms });
      }

      if (estado === 'reembolso_en_proceso') {
        const ms = fechaVentaMsPedido(pedido);
        if (claveMes(ms) === mes) reembolsosEnProceso.push({ pedido, ms });
      }
    });

    return { ventas, reembolsos, pendientes, reembolsosEnProceso };
  }, [pedidos, mes]);

  const porDia = useMemo(() => {
    const mapa = new Map();
    const obtener = (clave) => {
      if (!mapa.has(clave)) {
        mapa.set(clave, {
          clave,
          ventasUSD: 0,
          reembolsosUSD: 0,
          pedidos: 0,
          reembolsos: 0,
        });
      }
      return mapa.get(clave);
    };

    datosMes.ventas.forEach(({ pedido, ms }) => {
      const clave = claveDia(ms);
      if (!clave) return;
      const fila = obtener(clave);
      fila.ventasUSD += Number(pedido.totalUSD) || 0;
      fila.pedidos += 1;
    });

    datosMes.reembolsos.forEach(({ pedido, ms }) => {
      const clave = claveDia(ms);
      if (!clave) return;
      const fila = obtener(clave);
      fila.reembolsosUSD += Number(pedido.totalUSD) || 0;
      fila.reembolsos += 1;
    });

    return Array.from(mapa.values()).sort((a, b) => b.clave.localeCompare(a.clave));
  }, [datosMes]);

  const diasConDatos = Array.from(
    new Set(
      [
        ...datosMes.ventas.map((item) => claveDia(item.ms)),
        ...datosMes.reembolsos.map((item) => claveDia(item.ms)),
        ...datosMes.pendientes.map((item) => claveDia(item.ms)),
      ].filter(Boolean)
    )
  ).sort();

  const opcionesDia =
    dia && !diasConDatos.includes(dia) ? [...diasConDatos, dia].sort() : diasConDatos;

  const delPeriodo = (item) => !dia || claveDia(item.ms) === dia;
  const ventasPeriodo = datosMes.ventas.filter(delPeriodo);
  const reembolsosPeriodo = datosMes.reembolsos.filter(delPeriodo);
  const pendientesPeriodo = datosMes.pendientes.filter(delPeriodo);
  const reembolsosEnProcesoPeriodo = datosMes.reembolsosEnProceso.filter(delPeriodo);

  const resumenMes = calcularResumen(datosMes.ventas, datosMes.reembolsos);
  const resumenPeriodo = calcularResumen(ventasPeriodo, reembolsosPeriodo);
  const totalPendienteUSD = sumaTotal(pendientesPeriodo);
  const totalReembolsoEnProcesoUSD = sumaTotal(reembolsosEnProcesoPeriodo);

  const cambiarMes = (valor) => {
    if (!valor) return;
    setMes(valor);
    setDia('');
  };

  const irAHoy = () => {
    const ahora = Date.now();
    setMes(claveMes(ahora));
    setDia(claveDia(ahora));
  };

  return (
    <div className="pg-seccion">
      <div className="pg-seccion-cabecera">
        <div>
          <span className="pg-eyebrow">SISTEMA DE CAJA</span>
          <h2>Caja por mes y fecha</h2>
          <p>
            Consulta las ventas cobradas, los reembolsos pagados y el neto en caja de cualquier mes
            o día. Los pedidos en proceso no se suman hasta que los finalices.
          </p>
        </div>
      </div>

      <div className="pg-caja-filtros">
        <label className="pg-caja-campo">
          <span>Mes</span>
          <input type="month" value={mes} onChange={(e) => cambiarMes(e.target.value)} />
        </label>
        <label className="pg-caja-campo">
          <span>Día</span>
          <select value={dia} onChange={(e) => setDia(e.target.value)}>
            <option value="">Todo el mes</option>
            {opcionesDia.map((clave) => (
              <option key={clave} value={clave}>
                {etiquetaDiaClave(clave)}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="pg-btn pg-btn-ghost" onClick={irAHoy}>
          Ver hoy
        </button>
        {dia && (
          <button type="button" className="pg-btn pg-btn-ghost" onClick={() => setDia('')}>
            Ver todo el mes
          </button>
        )}
      </div>

      <div className="pg-caja-contexto">
        Mostrando: <strong>{dia ? etiquetaDiaClave(dia) : nombreMesClave(mes)}</strong>
        <span> · Montos normalizados a USD</span>
      </div>

      <div className="pg-caja-cards">
        <div className="pg-caja-card">
          <span>Ventas cobradas</span>
          <strong>{formatearUSD(resumenPeriodo.ventasUSD)}</strong>
          <small>
            {resumenPeriodo.pedidos} {resumenPeriodo.pedidos === 1 ? 'pedido' : 'pedidos'}{' '}
            confirmado{resumenPeriodo.pedidos === 1 ? '' : 's'}
          </small>
        </div>
        <div className="pg-caja-card pg-caja-card-reembolso">
          <span>Reembolsos pagados</span>
          <strong>{formatearUSD(resumenPeriodo.reembolsosUSD)}</strong>
          <small>
            {resumenPeriodo.reembolsosCantidad}{' '}
            {resumenPeriodo.reembolsosCantidad === 1 ? 'reembolso' : 'reembolsos'} aprobado
            {resumenPeriodo.reembolsosCantidad === 1 ? '' : 's'}
          </small>
        </div>
        <div className={`pg-caja-card pg-caja-card-neto ${resumenPeriodo.netoUSD < 0 ? 'pg-caja-card-negativo' : ''}`}>
          <span>Neto en caja</span>
          <strong>{formatearUSD(resumenPeriodo.netoUSD)}</strong>
          <small>Ventas cobradas − reembolsos pagados</small>
        </div>
        <div className="pg-caja-card">
          <span>Ticket promedio</span>
          <strong>{formatearUSD(resumenPeriodo.ticketUSD)}</strong>
          <small>Por pedido confirmado</small>
        </div>
        <div className="pg-caja-card pg-caja-card-proceso">
          <span>Por confirmar</span>
          <strong>{formatearUSD(totalPendienteUSD)}</strong>
          <small>
            {pendientesPeriodo.length}{' '}
            {pendientesPeriodo.length === 1 ? 'pedido en proceso' : 'pedidos en proceso'} · no suma a
            caja
          </small>
        </div>
      </div>

      {dia && (
        <div className="pg-caja-mes-resumen">
          <strong>{nombreMesClave(mes)}:</strong> ventas {formatearUSD(resumenMes.ventasUSD)} ·
          reembolsos {formatearUSD(resumenMes.reembolsosUSD)} · neto{' '}
          {formatearUSD(resumenMes.netoUSD)}
        </div>
      )}

      {reembolsosEnProcesoPeriodo.length > 0 && (
        <p className="pg-caja-nota">
          ⏳ Hay {reembolsosEnProcesoPeriodo.length}{' '}
          {reembolsosEnProcesoPeriodo.length === 1 ? 'reembolso en proceso' : 'reembolsos en proceso'}{' '}
          por {formatearUSD(totalReembolsoEnProcesoUSD)}. Se restará de caja cuando se apruebe.
        </p>
      )}

      <section className="pg-caja-bloque">
        <div className="pg-caja-bloque-cabecera">
          <h3>Movimientos por día · {nombreMesClave(mes)}</h3>
          <span>{porDia.length} {porDia.length === 1 ? 'día con movimiento' : 'días con movimiento'}</span>
        </div>
        <div className="pg-tabla-scroll">
          <table className="pg-tabla">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Pedidos</th>
                <th>Ventas</th>
                <th>Reembolsos</th>
                <th>Neto</th>
                <th aria-label="Acción" />
              </tr>
            </thead>
            <tbody>
              {porDia.length === 0 ? (
                <tr>
                  <td colSpan={6} className="pg-tabla-vacia">
                    Sin movimientos de caja en {nombreMesClave(mes)}.
                  </td>
                </tr>
              ) : (
                porDia.map((fila) => {
                  const neto = fila.ventasUSD - fila.reembolsosUSD;
                  return (
                    <tr key={fila.clave} className={dia === fila.clave ? 'pg-fila-activa' : ''}>
                      <td>{etiquetaDiaClave(fila.clave)}</td>
                      <td>{fila.pedidos}</td>
                      <td className="pg-monto-positivo">{formatearUSD(fila.ventasUSD)}</td>
                      <td className={fila.reembolsos > 0 ? 'pg-monto-negativo' : ''}>
                        {fila.reembolsos > 0 ? `− ${formatearUSD(fila.reembolsosUSD)}` : '—'}
                      </td>
                      <td>
                        <strong>{formatearUSD(neto)}</strong>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="pg-btn-mini"
                          onClick={() => setDia(fila.clave)}
                        >
                          {dia === fila.clave ? 'Viendo' : 'Ver día'}
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      <div className="pg-caja-dos-columnas">
        <section className="pg-caja-bloque">
          <div className="pg-caja-bloque-cabecera">
            <h3>Ventas del periodo</h3>
            <span>{ventasPeriodo.length}</span>
          </div>
          {ventasPeriodo.length === 0 ? (
            <p className="pg-vacio-mini">No hay ventas confirmadas en este periodo.</p>
          ) : (
            <ul className="pg-movimientos">
              {ventasPeriodo.map(({ pedido, ms }) => (
                <li key={pedido.id} className="pg-movimiento">
                  <div className="pg-movimiento-info">
                    <strong>{numeroFactura(pedido)}</strong>
                    <span>
                      {nombreClientePedido(pedido)} · {obtenerInfoEstado(pedido.estado).etiqueta}
                    </span>
                  </div>
                  <div className="pg-movimiento-cifras">
                    <strong>{formatearUSD(pedido.totalUSD)}</strong>
                    <span>{formatearFechaMs(ms)}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="pg-caja-bloque">
          <div className="pg-caja-bloque-cabecera">
            <h3>Reembolsos del periodo</h3>
            <span>{reembolsosPeriodo.length}</span>
          </div>
          {reembolsosPeriodo.length === 0 ? (
            <p className="pg-vacio-mini">No hay reembolsos pagados en este periodo.</p>
          ) : (
            <ul className="pg-movimientos">
              {reembolsosPeriodo.map(({ pedido, ms }) => (
                <li key={pedido.id} className="pg-movimiento">
                  <div className="pg-movimiento-info">
                    <strong>{numeroFactura(pedido)}</strong>
                    <span>
                      {nombreClientePedido(pedido)} ·{' '}
                      {pedido.reembolso?.motivoLabel || 'Reembolso aprobado'}
                    </span>
                  </div>
                  <div className="pg-movimiento-cifras">
                    <strong className="pg-monto-negativo">− {formatearUSD(pedido.totalUSD)}</strong>
                    <span>{formatearFechaMs(ms)}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {pendientesPeriodo.length > 0 && (
        <section className="pg-caja-bloque">
          <div className="pg-caja-bloque-cabecera">
            <h3>Pedidos en proceso (aún no suman a caja)</h3>
            <span>{formatearUSD(totalPendienteUSD)}</span>
          </div>
          <ul className="pg-movimientos">
            {pendientesPeriodo.map(({ pedido, ms }) => (
              <li key={pedido.id} className="pg-movimiento">
                <div className="pg-movimiento-info">
                  <strong>{numeroFactura(pedido)}</strong>
                  <span>
                    {nombreClientePedido(pedido)} · {pedido.metodoLabel || pedido.metodo || 'Pago'}
                  </span>
                </div>
                <div className="pg-movimiento-cifras">
                  <strong>{formatearUSD(pedido.totalUSD)}</strong>
                  <span>Pagado: {formatearFechaMs(ms)}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

export default GestionCaja;
