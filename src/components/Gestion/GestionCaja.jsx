import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ESTADOS_PENDIENTES,
  ESTADOS_VENTA,
  normalizarEstado,
  obtenerInfoEstado,
} from '../../config/pedidos';
import {
  fechaPagoMsPedido,
  fechaReembolsoMsPedido,
  fechaVentaMsPedido,
  mensajeErrorFirestore,
} from '../../services/pedidos';
import { cerrarCaja, suscribirCierresCaja } from '../../services/caja';
import { descargarCSV, descargarPDF } from '../../services/exportaciones';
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
//  - Ventas cobradas: pedidos en estado de venta (entregado,
//    completado o con reembolso en gestión/procesado).
//  - Reembolsos pagados: pedidos con reembolso exitoso.
//  - Neto en caja = ventas cobradas − reembolsos pagados.
//  - Los pedidos pendientes se muestran aparte y NO suman a caja.
//  - Cierres de caja guardados para auditoría y exportación.
// ============================================================

const ESTADOS_VENTA_SET = new Set(ESTADOS_VENTA);
const ESTADOS_PENDIENTES_CAJA = ESTADOS_PENDIENTES.filter(
  (estado) => estado !== 'reembolso_en_proceso'
);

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

const GestionCaja = ({ pedidos = [], adminEmail = '' }) => {
  const [mes, setMes] = useState(() => mesActualClave());
  const [dia, setDia] = useState('');
  const [cierres, setCierres] = useState([]);
  const [errorCierres, setErrorCierres] = useState('');
  const [modalCierre, setModalCierre] = useState(false);
  const [observaciones, setObservaciones] = useState('');
  const [guardandoCierre, setGuardandoCierre] = useState(false);
  const [errorCierre, setErrorCierre] = useState('');
  const [exitoCierre, setExitoCierre] = useState('');
  const [errorExport, setErrorExport] = useState('');
  const [exportando, setExportando] = useState(false);

  useEffect(() => {
    let activo = true;
    let off = null;
    try {
      off = suscribirCierresCaja(
        (lista) => {
          if (!activo) return;
          setCierres(lista);
          setErrorCierres('');
        },
        (error) => {
          if (!activo) return;
          setErrorCierres(mensajeErrorFirestore(error, 'carga de cierres de caja'));
        }
      );
    } catch (error) {
      setErrorCierres(mensajeErrorFirestore(error, 'conexión con cierres de caja'));
    }
    return () => {
      activo = false;
      if (typeof off === 'function') off();
    };
  }, []);

  useEffect(() => {
    if (!modalCierre) return undefined;
    const alPulsar = (e) => {
      if (e.key === 'Escape' && !guardandoCierre) setModalCierre(false);
    };
    document.addEventListener('keydown', alPulsar);
    return () => document.removeEventListener('keydown', alPulsar);
  }, [modalCierre, guardandoCierre]);

  const datosMes = useMemo(() => {
    const ventas = [];
    const reembolsos = [];
    const pendientes = [];
    const reembolsosEnProceso = [];

    pedidos.forEach((pedido) => {
      const estado = normalizarEstado(pedido.estado);

      if (ESTADOS_VENTA_SET.has(estado)) {
        const ms = fechaVentaMsPedido(pedido);
        if (claveMes(ms) === mes) ventas.push({ pedido, ms });
      }

      if (estado === 'reembolsado') {
        const ms = fechaReembolsoMsPedido(pedido) || fechaVentaMsPedido(pedido);
        if (claveMes(ms) === mes) reembolsos.push({ pedido, ms });
      }

      if (ESTADOS_PENDIENTES_CAJA.includes(estado)) {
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

  const tipoPeriodo = dia ? 'dia' : 'mes';
  const clavePeriodo = dia || mes;

  const cierreActual = useMemo(
    () =>
      cierres.find((cierre) => cierre.tipo === tipoPeriodo && cierre.clave === clavePeriodo) ||
      null,
    [cierres, tipoPeriodo, clavePeriodo]
  );

  const diferenciaCierre = cierreActual
    ? resumenPeriodo.netoUSD - (Number(cierreActual.netoUSD) || 0)
    : 0;

  const filasExportacion = useMemo(() => {
    const filas = [
      ...ventasPeriodo.map(({ pedido, ms }) => ({
        tipo: 'Venta',
        factura: numeroFactura(pedido),
        fecha: formatearFechaMs(ms),
        cliente: nombreClientePedido(pedido),
        metodo: pedido.metodoLabel || pedido.metodo || 'Pago',
        estado: obtenerInfoEstado(pedido.estado).etiqueta,
        totalUSD: (Number(pedido.totalUSD) || 0).toFixed(2),
        ms,
      })),
      ...reembolsosPeriodo.map(({ pedido, ms }) => ({
        tipo: 'Reembolso',
        factura: numeroFactura(pedido),
        fecha: formatearFechaMs(ms),
        cliente: nombreClientePedido(pedido),
        metodo: pedido.metodoLabel || pedido.metodo || 'Pago',
        estado: obtenerInfoEstado(pedido.estado).etiqueta,
        totalUSD: `−${(Number(pedido.totalUSD) || 0).toFixed(2)}`,
        ms,
      })),
      ...pendientesPeriodo.map(({ pedido, ms }) => ({
        tipo: 'Pendiente (no suma a caja)',
        factura: numeroFactura(pedido),
        fecha: formatearFechaMs(ms),
        cliente: nombreClientePedido(pedido),
        metodo: pedido.metodoLabel || pedido.metodo || 'Pago',
        estado: obtenerInfoEstado(pedido.estado).etiqueta,
        totalUSD: (Number(pedido.totalUSD) || 0).toFixed(2),
        ms,
      })),
    ];
    return filas.sort((a, b) => (b.ms || 0) - (a.ms || 0));
  }, [ventasPeriodo, reembolsosPeriodo, pendientesPeriodo]);

  const columnasExport = [
    { clave: 'tipo', titulo: 'Tipo', peso: 1.6 },
    { clave: 'factura', titulo: 'Factura', peso: 1.2 },
    { clave: 'fecha', titulo: 'Fecha', peso: 1.5 },
    { clave: 'cliente', titulo: 'Cliente', peso: 1.8 },
    { clave: 'metodo', titulo: 'Método', peso: 1.1 },
    { clave: 'estado', titulo: 'Estado', peso: 1.2 },
    { clave: 'totalUSD', titulo: 'Total USD', peso: 0.9 },
  ];

  const etiquetaPeriodo = dia ? etiquetaDiaClave(dia) : nombreMesClave(mes);

  const exportarCSV = () => {
    if (!filasExportacion.length) {
      setErrorExport('No hay movimientos para exportar en este periodo.');
      return;
    }
    setErrorExport('');
    descargarCSV(
      `caja-bytesgames-${clavePeriodo}`,
      columnasExport,
      filasExportacion
    );
  };

  const exportarPDF = async () => {
    if (exportando) return;
    if (!filasExportacion.length) {
      setErrorExport('No hay movimientos para exportar en este periodo.');
      return;
    }
    setErrorExport('');
    setExportando(true);
    try {
      await descargarPDF({
        nombreArchivo: `caja-bytesgames-${clavePeriodo}`,
        titulo: 'Reporte de caja',
        subtitulo: `Periodo: ${etiquetaPeriodo} · Montos normalizados a USD`,
        columnas: columnasExport,
        filas: filasExportacion.map((fila) => {
          const copia = { ...fila };
          delete copia.ms;
          return copia;
        }),
        resumen: [
          { etiqueta: 'Ventas cobradas', valor: formatearUSD(resumenPeriodo.ventasUSD) },
          { etiqueta: 'Reembolsos pagados', valor: formatearUSD(resumenPeriodo.reembolsosUSD) },
          { etiqueta: 'Neto en caja', valor: formatearUSD(resumenPeriodo.netoUSD) },
          { etiqueta: 'Por confirmar', valor: formatearUSD(totalPendienteUSD) },
        ],
      });
    } catch (err) {
      setErrorExport(err?.message || 'No se pudo generar el PDF de caja.');
    } finally {
      setExportando(false);
    }
  };

  const abrirCierre = () => {
    setErrorCierre('');
    setExitoCierre('');
    setObservaciones('');
    setModalCierre(true);
  };

  const confirmarCierre = async () => {
    if (guardandoCierre) return;
    setErrorCierre('');
    setGuardandoCierre(true);
    try {
      await cerrarCaja(
        {
          tipo: tipoPeriodo,
          clave: clavePeriodo,
          mes,
          dia: dia || '',
          ventasUSD: resumenPeriodo.ventasUSD,
          reembolsosUSD: resumenPeriodo.reembolsosUSD,
          netoUSD: resumenPeriodo.netoUSD,
          pedidos: resumenPeriodo.pedidos,
          reembolsosCantidad: resumenPeriodo.reembolsosCantidad,
          ticketUSD: resumenPeriodo.ticketUSD,
          pendientesUSD: totalPendienteUSD,
          observaciones,
        },
        adminEmail
      );
      setModalCierre(false);
      setObservaciones('');
      setExitoCierre(
        `Cierre ${tipoPeriodo === 'dia' ? 'del día' : 'del mes'} ${etiquetaPeriodo} guardado correctamente.`
      );
    } catch (err) {
      setErrorCierre(mensajeErrorFirestore(err, 'cierre de caja'));
    } finally {
      setGuardandoCierre(false);
    }
  };

  const cambiarMes = (valor) => {
    if (!valor) return;
    setMes(valor);
    setDia('');
    setExitoCierre('');
    setErrorExport('');
  };

  const irAHoy = () => {
    const ahora = Date.now();
    setMes(claveMes(ahora));
    setDia(claveDia(ahora));
    setExitoCierre('');
    setErrorExport('');
  };

  return (
    <div className="pg-seccion">
      <div className="pg-seccion-cabecera">
        <div>
          <span className="pg-eyebrow">SISTEMA DE CAJA</span>
          <h2>Caja por mes y fecha</h2>
          <p>
            Consulta las ventas cobradas, los reembolsos pagados y el neto en caja de cualquier mes
            o día. Los pedidos pendientes no se suman hasta que los finalices. Puedes exportar el
            periodo y guardar un cierre de caja para auditoría.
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

      <div className="pg-caja-acciones">
        <button type="button" className="pg-btn pg-btn-ghost" onClick={exportarCSV}>
          ⬇️ Exportar CSV
        </button>
        <button
          type="button"
          className="pg-btn pg-btn-ghost"
          onClick={exportarPDF}
          disabled={exportando}
        >
          {exportando ? 'Generando PDF…' : '📄 Exportar PDF'}
        </button>
        <button type="button" className="pg-btn pg-btn-primario" onClick={abrirCierre}>
          🔒 {cierreActual ? 'Volver a cerrar caja' : 'Cerrar caja'} · {etiquetaPeriodo}
        </button>
      </div>

      {exitoCierre && (
        <div className="pg-modal-exito" role="status">
          ✅ {exitoCierre}
        </div>
      )}
      {errorCierres && (
        <div className="pg-modal-error" role="alert">
          ⚠️ {errorCierres}
        </div>
      )}
      {errorExport && (
        <div className="pg-modal-error" role="alert">
          ⚠️ {errorExport}
        </div>
      )}

      {cierreActual && (
        <div className="pg-caja-cierre-actual">
          <div>
            <strong>🔒 Este periodo ya tiene un cierre guardado</strong>
            <span>
              Cerrado el {formatearFechaMs(cierreActual.fechaMs)} por{' '}
              {cierreActual.cerradoPor || 'Administrador'} · Neto registrado:{' '}
              {formatearUSD(cierreActual.netoUSD)}
            </span>
            {cierreActual.observaciones && (
              <span className="pg-caja-cierre-observacion">
                Observaciones: {cierreActual.observaciones}
              </span>
            )}
          </div>
          <span
            className={`pg-badge ${
              Math.abs(diferenciaCierre) < 0.01 ? 'pg-badge-exito' : 'pg-badge-proceso'
            }`}
          >
            {Math.abs(diferenciaCierre) < 0.01
              ? 'Sin diferencias'
              : `Diferencia actual: ${formatearUSD(diferenciaCierre)}`}
          </span>
        </div>
      )}

      <div className="pg-caja-contexto">
        Mostrando: <strong>{etiquetaPeriodo}</strong>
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
        <div
          className={`pg-caja-card pg-caja-card-neto ${
            resumenPeriodo.netoUSD < 0 ? 'pg-caja-card-negativo' : ''
          }`}
        >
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
            {pendientesPeriodo.length === 1 ? 'pedido pendiente' : 'pedidos pendientes'} · no suma
            a caja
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
          {reembolsosEnProcesoPeriodo.length === 1
            ? 'reembolso en proceso'
            : 'reembolsos en proceso'}{' '}
          por {formatearUSD(totalReembolsoEnProcesoUSD)}. Se restará de caja cuando se apruebe.
        </p>
      )}

      <section className="pg-caja-bloque">
        <div className="pg-caja-bloque-cabecera">
          <h3>Movimientos por día · {nombreMesClave(mes)}</h3>
          <span>
            {porDia.length} {porDia.length === 1 ? 'día con movimiento' : 'días con movimiento'}
          </span>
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
                    <strong className="pg-monto-negativo">
                      − {formatearUSD(pedido.totalUSD)}
                    </strong>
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
            <h3>Pedidos pendientes (aún no suman a caja)</h3>
            <span>{formatearUSD(totalPendienteUSD)}</span>
          </div>
          <ul className="pg-movimientos">
            {pendientesPeriodo.map(({ pedido, ms }) => (
              <li key={pedido.id} className="pg-movimiento">
                <div className="pg-movimiento-info">
                  <strong>{numeroFactura(pedido)}</strong>
                  <span>
                    {nombreClientePedido(pedido)} ·{' '}
                    {pedido.metodoLabel || pedido.metodo || 'Pago'} ·{' '}
                    {obtenerInfoEstado(pedido.estado).etiqueta}
                  </span>
                </div>
                <div className="pg-movimiento-cifras">
                  <strong>{formatearUSD(pedido.totalUSD)}</strong>
                  <span>Registrado: {formatearFechaMs(ms)}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="pg-caja-bloque">
        <div className="pg-caja-bloque-cabecera">
          <h3>Cierres de caja guardados</h3>
          <span>{cierres.length} cierres</span>
        </div>
        {cierres.length === 0 ? (
          <p className="pg-vacio-mini">
            Aún no hay cierres de caja guardados. Usa “Cerrar caja” para registrar una foto de los
            totales del día o mes seleccionado.
          </p>
        ) : (
          <div className="pg-tabla-scroll">
            <table className="pg-tabla">
              <thead>
                <tr>
                  <th>Cierre</th>
                  <th>Fecha del cierre</th>
                  <th>Pedidos</th>
                  <th>Ventas</th>
                  <th>Reembolsos</th>
                  <th>Neto</th>
                  <th>Cerrado por</th>
                  <th>Observaciones</th>
                </tr>
              </thead>
              <tbody>
                {cierres.slice(0, 20).map((cierre) => (
                  <tr
                    key={cierre.id}
                    className={
                      cierre.tipo === tipoPeriodo && cierre.clave === clavePeriodo
                        ? 'pg-fila-activa'
                        : ''
                    }
                  >
                    <td>
                      <strong>{cierre.tipo === 'dia' ? 'Día' : 'Mes'}</strong>
                      <div className="pg-caja-cierre-clave">
                        {cierre.tipo === 'dia'
                          ? etiquetaDiaClave(cierre.clave)
                          : nombreMesClave(cierre.clave)}
                      </div>
                    </td>
                    <td>{formatearFechaMs(cierre.fechaMs)}</td>
                    <td>{cierre.pedidos}</td>
                    <td className="pg-monto-positivo">{formatearUSD(cierre.ventasUSD)}</td>
                    <td className={cierre.reembolsosUSD > 0 ? 'pg-monto-negativo' : ''}>
                      {cierre.reembolsosUSD > 0
                        ? `− ${formatearUSD(cierre.reembolsosUSD)}`
                        : '—'}
                    </td>
                    <td>
                      <strong>{formatearUSD(cierre.netoUSD)}</strong>
                    </td>
                    <td>{cierre.cerradoPor || 'Administrador'}</td>
                    <td>{cierre.observaciones || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {modalCierre &&
        createPortal(
          <div
            className="pg-modal-overlay"
            onClick={() => !guardandoCierre && setModalCierre(false)}
            role="presentation"
          >
            <div
              className="pg-modal pg-modal-cierre-caja"
              role="dialog"
              aria-modal="true"
              aria-labelledby="pg-cierre-titulo"
              onClick={(e) => e.stopPropagation()}
            >
              <header className="pg-modal-cabecera">
                <div>
                  <span className="pg-eyebrow">CIERRE DE CAJA</span>
                  <h2 id="pg-cierre-titulo">
                    Cerrar caja {tipoPeriodo === 'dia' ? 'del día' : 'del mes'} · {etiquetaPeriodo}
                  </h2>
                  <p>
                    Se guardará una foto de los totales actuales para comparar y auditar
                    diferencias más adelante.
                  </p>
                </div>
                <button
                  type="button"
                  className="pg-modal-cerrar"
                  onClick={() => !guardandoCierre && setModalCierre(false)}
                  disabled={guardandoCierre}
                  aria-label="Cerrar"
                >
                  ✕
                </button>
              </header>

              <div className="pg-caja-cierre-resumen">
                <div>
                  <span>Ventas cobradas</span>
                  <strong>{formatearUSD(resumenPeriodo.ventasUSD)}</strong>
                </div>
                <div>
                  <span>Reembolsos pagados</span>
                  <strong>{formatearUSD(resumenPeriodo.reembolsosUSD)}</strong>
                </div>
                <div>
                  <span>Neto en caja</span>
                  <strong>{formatearUSD(resumenPeriodo.netoUSD)}</strong>
                </div>
                <div>
                  <span>Pedidos pendientes</span>
                  <strong>{formatearUSD(totalPendienteUSD)}</strong>
                </div>
              </div>

              {cierreActual && (
                <p className="pg-modal-aviso">
                  Ya existe un cierre para este periodo del{' '}
                  {formatearFechaMs(cierreActual.fechaMs)}. Al guardar se añadirá un nuevo cierre
                  con los totales actuales.
                </p>
              )}

              <label className="pg-campo">
                <span>Observaciones del cierre (opcional)</span>
                <textarea
                  value={observaciones}
                  onChange={(e) => setObservaciones(e.target.value)}
                  rows={3}
                  maxLength={500}
                  placeholder="Ej: Cuadre conforme, sin diferencias. / Pendiente confirmar 2 transferencias."
                  disabled={guardandoCierre}
                />
              </label>

              {errorCierre && (
                <div className="pg-modal-error" role="alert">
                  ⚠️ {errorCierre}
                </div>
              )}

              <div className="pg-modal-acciones">
                <button
                  type="button"
                  className="pg-btn pg-btn-ghost"
                  onClick={() => setModalCierre(false)}
                  disabled={guardandoCierre}
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  className="pg-btn pg-btn-primario"
                  onClick={confirmarCierre}
                  disabled={guardandoCierre}
                >
                  {guardandoCierre ? 'Guardando cierre…' : 'Confirmar cierre de caja'}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default GestionCaja;
