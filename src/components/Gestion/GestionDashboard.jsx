import React, { useMemo } from 'react';
import {
  ESTADOS_PEDIDO,
  ESTADOS_PENDIENTES,
  ESTADOS_VENTA,
  normalizarEstado,
  obtenerInfoEstado,
} from '../../config/pedidos';
import { fechaPagoMsPedido } from '../../services/pedidos';
import {
  formatearFechaMs,
  formatearMontoPedido,
  formatearUSD,
  nombreClientePedido,
  resumenItemsPedido,
} from '../../utils/pedidos';

// ============================================================
//  DASHBOARD DEL PANEL DE GESTIÓN
//  Métricas de ventas y pedidos + embudo de conversión y
//  carritos abandonados por paso (eventos de analitica).
// ============================================================

const ESTADOS_CON_VENTA = ESTADOS_VENTA;
const ESTADOS_ABIERTOS = ESTADOS_PENDIENTES.filter((e) => e !== 'reembolso_en_proceso');

const ETAPAS_EMBUDO = [
  { clave: 'carrito', etiqueta: 'Carrito creado', icono: '🛒' },
  { clave: 'checkout', etiqueta: 'Checkout iniciado', icono: '1️⃣' },
  { clave: 'datos', etiqueta: 'Datos completados', icono: '2️⃣' },
  { clave: 'pago', etiqueta: 'Paso de pago', icono: '3️⃣' },
  { clave: 'pedido', etiqueta: 'Pedido confirmado', icono: '🧾' },
  { clave: 'comprobante', etiqueta: 'Comprobante enviado', icono: '📎' },
];

const porcentaje = (parte, total) => {
  if (!total || total <= 0) return 0;
  return Math.min(100, Math.round((parte / total) * 100));
};

const GestionDashboard = ({ pedidos = [], clientes = [], analitica = [], onIrATab, onVerPedido }) => {
  const resumen = useMemo(() => {
    let ventasUSD = 0;
    let reembolsosUSD = 0;
    let porGestionar = 0;
    let reembolsoEnProceso = 0;
    let exitosos = 0;
    let ventasExitosasUSD = 0;
    let pendientesUSD = 0;

    pedidos.forEach((pedido) => {
      const estado = normalizarEstado(pedido.estado);
      const total = Number(pedido.totalUSD) || 0;
      if (ESTADOS_CON_VENTA.includes(estado)) ventasUSD += total;
      if (estado === 'reembolsado') reembolsosUSD += total;
      if (ESTADOS_PENDIENTES.includes(estado)) {
        porGestionar += 1;
        pendientesUSD += total;
      }
      if (estado === 'reembolso_en_proceso') reembolsoEnProceso += 1;
      if (estado === 'entregado' || estado === 'completado') {
        exitosos += 1;
        ventasExitosasUSD += total;
      }
    });

    const netoUSD = ventasUSD - reembolsosUSD;
    return {
      ventasUSD,
      reembolsosUSD,
      netoUSD,
      porGestionar,
      reembolsoEnProceso,
      exitosos,
      ticketUSD: exitosos > 0 ? ventasExitosasUSD / exitosos : 0,
      pendientesUSD,
      totalPedidos: pedidos.length,
      totalClientes: clientes.length,
    };
  }, [pedidos, clientes]);

  const embudo = useMemo(() => {
    const carritos = new Set();
    const pasoMaximo = new Map();
    const conPedido = new Set();
    const conComprobante = new Set();

    const registrarPaso = (id, numero) => {
      const actual = pasoMaximo.get(id) || 0;
      if (numero > actual) pasoMaximo.set(id, numero);
    };
    const idEvento = (ev) =>
      String(ev?.carritoId || ev?.pedidoId || ev?.id || '').trim();

    (Array.isArray(analitica) ? analitica : []).forEach((ev) => {
      const id = idEvento(ev);
      if (!id) return;
      if (ev.tipo === 'carrito_creado') {
        carritos.add(id);
      } else if (ev.tipo === 'checkout_paso') {
        const numero = Number(ev.pasoNumero) || 0;
        if (numero >= 1 && numero <= 3) registrarPaso(id, numero);
      } else if (ev.tipo === 'pedido_creado') {
        conPedido.add(id);
      } else if (ev.tipo === 'pago_comprobante') {
        conComprobante.add(id);
      }
    });

    const todos = new Set([
      ...carritos,
      ...pasoMaximo.keys(),
      ...conPedido,
      ...conComprobante,
    ]);

    const llegoCheckout = new Set();
    const llegoDatos = new Set();
    const llegoPago = new Set();
    const abandonoCarrito = [];
    const abandonoCheckout = [];
    const abandonoDatos = [];
    const abandonoPago = [];

    todos.forEach((id) => {
      const maxPaso = pasoMaximo.get(id) || 0;
      const pidio = conPedido.has(id);
      const comprobante = conComprobante.has(id);
      if (maxPaso >= 1 || pidio || comprobante) llegoCheckout.add(id);
      if (maxPaso >= 2 || pidio || comprobante) llegoDatos.add(id);
      if (maxPaso >= 3 || pidio || comprobante) llegoPago.add(id);

      if (!pidio && !comprobante) {
        if (maxPaso === 0) abandonoCarrito.push(id);
        else if (maxPaso === 1) abandonoCheckout.push(id);
        else if (maxPaso === 2) abandonoDatos.push(id);
        else if (maxPaso === 3) abandonoPago.push(id);
      }
    });

    const conteos = {
      carrito: todos.size,
      checkout: llegoCheckout.size,
      datos: llegoDatos.size,
      pago: llegoPago.size,
      pedido: conPedido.size,
      comprobante: conComprobante.size,
    };
    const abandonos = {
      carrito: abandonoCarrito.length,
      checkout: abandonoCheckout.length,
      datos: abandonoDatos.length,
      pago: abandonoPago.length,
    };

    return {
      conteos,
      abandonos,
      abandonadosTotal: Math.max(0, todos.size - conPedido.size),
      conversion: porcentaje(conPedido.size, todos.size),
      etapas: ETAPAS_EMBUDO.map((etapa) => ({
        ...etapa,
        cantidad: conteos[etapa.clave] || 0,
        porcentaje: porcentaje(conteos[etapa.clave] || 0, todos.size),
      })),
      hayDatos: todos.size > 0,
    };
  }, [analitica]);

  const distribucionEstados = useMemo(() => {
    const conteo = {};
    pedidos.forEach((pedido) => {
      const estado = normalizarEstado(pedido.estado);
      conteo[estado] = (conteo[estado] || 0) + 1;
    });
    return Object.values(ESTADOS_PEDIDO)
      .map((estado) => ({
        ...estado,
        cantidad: conteo[estado.id] || 0,
        porcentaje: porcentaje(conteo[estado.id] || 0, pedidos.length),
      }))
      .filter((e) => e.cantidad > 0);
  }, [pedidos]);

  const ultimosPedidos = useMemo(
    () =>
      [...pedidos]
        .sort((a, b) => fechaPagoMsPedido(b) - fechaPagoMsPedido(a))
        .slice(0, 6),
    [pedidos]
  );

  const abiertosCantidad = pedidos.filter((pedido) =>
    ESTADOS_ABIERTOS.includes(normalizarEstado(pedido.estado))
  ).length;

  return (
    <div className="pg-seccion pg-dashboard">
      <div className="pg-seccion-cabecera">
        <div>
          <span className="pg-eyebrow">RESUMEN GENERAL</span>
          <h2>Dashboard</h2>
          <p>
            Vista rápida de ventas, pedidos por gestionar, reembolsos y conversión de la tienda.
            Los datos se actualizan en tiempo real.
          </p>
        </div>
        <div className="pg-pedidos-contadores">
          <span className="pg-contador-chip pg-contador-proceso">
            <strong>{resumen.porGestionar}</strong> por gestionar
          </span>
          <span className="pg-contador-chip pg-contador-reembolso">
            <strong>{resumen.reembolsoEnProceso}</strong> reembolsos por revisar
          </span>
        </div>
      </div>

      <div className="pg-kpi-grid">
        <article className="pg-kpi pg-kpi-dinero">
          <span>Ingresos netos</span>
          <strong>{formatearUSD(resumen.netoUSD)}</strong>
          <small>
            Ventas {formatearUSD(resumen.ventasUSD)} · Reembolsos{' '}
            {formatearUSD(resumen.reembolsosUSD)}
          </small>
        </article>
        <article className="pg-kpi">
          <span>Pedidos totales</span>
          <strong>{resumen.totalPedidos}</strong>
          <small>{resumen.exitosos} entregados con éxito</small>
        </article>
        <article className="pg-kpi pg-kpi-proceso">
          <span>Por gestionar</span>
          <strong>{resumen.porGestionar}</strong>
          <small>{formatearUSD(resumen.pendientesUSD)} en pedidos activos</small>
        </article>
        <article className="pg-kpi pg-kpi-reembolso">
          <span>Reembolsos en proceso</span>
          <strong>{resumen.reembolsoEnProceso}</strong>
          <small>{formatearUSD(resumen.reembolsosUSD)} reembolsados</small>
        </article>
        <article className="pg-kpi">
          <span>Ticket promedio</span>
          <strong>{formatearUSD(resumen.ticketUSD)}</strong>
          <small>Por compra entregada</small>
        </article>
        <article className="pg-kpi">
          <span>Clientes registrados</span>
          <strong>{resumen.totalClientes}</strong>
          <small>{abiertosCantidad} pedidos en flujo activo</small>
        </article>
        <article className="pg-kpi pg-kpi-exito">
          <span>Conversión de carritos</span>
          <strong>{embudo.conversion}%</strong>
          <small>{embudo.conteos.pedido} pedidos de {embudo.conteos.carrito} carritos</small>
        </article>
        <article className="pg-kpi pg-kpi-proceso">
          <span>Carritos abandonados</span>
          <strong>{embudo.abandonadosTotal}</strong>
          <small>Sin pedido confirmado</small>
        </article>
      </div>

      <div className="pg-dashboard-columnas">
        <section className="pg-caja-bloque pg-embudo">
          <div className="pg-caja-bloque-cabecera">
            <h3>Embudo de conversión</h3>
            <span>{analitica.length} eventos registrados</span>
          </div>
          {!embudo.hayDatos ? (
            <p className="pg-vacio-mini">
              Aún no hay eventos de analítica. Se registran automáticamente cuando los clientes
              agregan productos al carrito y avanzan por el checkout.
            </p>
          ) : (
            <>
              <ul className="pg-embudo-lista">
                {embudo.etapas.map((etapa, indice) => {
                  const anterior = indice > 0 ? embudo.etapas[indice - 1].cantidad : etapa.cantidad;
                  const caida = anterior > 0 ? Math.max(0, anterior - etapa.cantidad) : 0;
                  return (
                    <li key={etapa.clave} className="pg-embudo-fila">
                      <div className="pg-embudo-cabecera">
                        <span className="pg-embudo-nombre">
                          <span aria-hidden="true">{etapa.icono}</span> {etapa.etiqueta}
                        </span>
                        <strong>{etapa.cantidad}</strong>
                      </div>
                      <div className="pg-embudo-barra">
                        <span style={{ width: `${etapa.porcentaje}%` }} />
                      </div>
                      <div className="pg-embudo-pie">
                        <span>{etapa.porcentaje}% de los carritos</span>
                        {indice > 0 && caida > 0 && (
                          <span className="pg-embudo-caida">−{caida} abandonaron</span>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="pg-abandono-grid">
                <div className="pg-abandono-card">
                  <span>Solo carrito</span>
                  <strong>{embudo.abandonos.carrito}</strong>
                  <small>No iniciaron checkout</small>
                </div>
                <div className="pg-abandono-card">
                  <span>Paso 1 · Carrito</span>
                  <strong>{embudo.abandonos.checkout}</strong>
                  <small>Abandonaron al revisar el carrito</small>
                </div>
                <div className="pg-abandono-card">
                  <span>Paso 2 · Datos</span>
                  <strong>{embudo.abandonos.datos}</strong>
                  <small>Abandonaron al llenar sus datos</small>
                </div>
                <div className="pg-abandono-card">
                  <span>Paso 3 · Pago</span>
                  <strong>{embudo.abandonos.pago}</strong>
                  <small>No confirmaron el pedido</small>
                </div>
              </div>
            </>
          )}
        </section>

        <section className="pg-caja-bloque">
          <div className="pg-caja-bloque-cabecera">
            <h3>Pedidos por estado</h3>
            <span>{pedidos.length} pedidos</span>
          </div>
          {distribucionEstados.length === 0 ? (
            <p className="pg-vacio-mini">Todavía no hay pedidos registrados.</p>
          ) : (
            <ul className="pg-estados-lista">
              {distribucionEstados.map((estado) => (
                <li key={estado.id}>
                  <div className="pg-estado-fila">
                    <span className={`pg-badge pg-badge-${estado.tono}`}>{estado.etiqueta}</span>
                    <strong>{estado.cantidad}</strong>
                  </div>
                  <div className="pg-estado-barra">
                    <span
                      className={`pg-estado-barra-${estado.tono}`}
                      style={{ width: `${estado.porcentaje}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="pg-caja-bloque">
        <div className="pg-caja-bloque-cabecera">
          <h3>Últimos pedidos</h3>
          {onIrATab && (
            <button
              type="button"
              className="pg-btn-mini"
              onClick={() => onIrATab('pedidos')}
            >
              Ver todos →
            </button>
          )}
        </div>
        {ultimosPedidos.length === 0 ? (
          <p className="pg-vacio-mini">Los pedidos nuevos aparecerán aquí en tiempo real.</p>
        ) : (
          <ul className="pg-dashboard-pedidos">
            {ultimosPedidos.map((pedido) => {
              const info = obtenerInfoEstado(pedido.estado);
              return (
                <li key={pedido.id} className="pg-dashboard-pedido">
                  <div className="pg-dashboard-pedido-info">
                    <strong>
                      {pedido.numero || `#${String(pedido.id).slice(0, 8).toUpperCase()}`}
                    </strong>
                    <span>
                      {nombreClientePedido(pedido)} · {resumenItemsPedido(pedido)}
                    </span>
                    <small>{formatearFechaMs(fechaPagoMsPedido(pedido))}</small>
                  </div>
                  <div className="pg-dashboard-pedido-der">
                    <span className={`pg-badge pg-badge-${info.tono}`}>{info.etiqueta}</span>
                    <strong>{formatearMontoPedido(pedido)}</strong>
                    {onVerPedido && (
                      <button
                        type="button"
                        className="pg-btn-mini"
                        onClick={() => onVerPedido(pedido)}
                      >
                        Ver pedido
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
};

export default GestionDashboard;
