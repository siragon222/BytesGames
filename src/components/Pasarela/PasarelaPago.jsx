import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CurrencyContext } from '../../context/CurrencyContext';
import { obtenerBancoPasarela } from '../../config/pagos';
import {
  actualizarOrdenPendiente,
  guardarResultadoPago,
  generarReferencia,
  leerOrdenPendiente,
  leerResultadoPago,
  limpiarOrdenPendiente,
} from '../../services/pasarelaPago';
import './PasarelaPago.css';

// ============================================================
//  PASARELA DE PAGO (DEMO LOCAL)
//  Simula la salida de BytesGames a un servicio de pago externo:
//    1. Resumen de la transferencia (datos autocompletados)
//    2. Inicio de sesión bancario simulado (sin credenciales reales)
//    3. Confirmación de la transferencia
//  Al finalizar guarda el resultado en localStorage y vuelve a
//  BytesGames (/pago-exitoso o /pago-resultado), donde la tienda
//  detecta si el pago fue exitoso.
// ============================================================

const PASOS = ['Datos de pago', 'Iniciar sesión', 'Confirmar pago'];

const formatearUSD = (usd) =>
  `$ ${(Number(usd) || 0).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const formatearMonto = (usd, moneda) => {
  const simbolo = moneda?.symbol ?? '$ ';
  const factor = Number(moneda?.factor) || 1;
  return `${simbolo}${((Number(usd) || 0) * factor).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

const formatearBs = (usd, tasa = 1) =>
  `Bs ${((Number(usd) || 0) * (Number(tasa) || 1)).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const formatearCop = (usd, tasa = 1) =>
  `COP ${((Number(usd) || 0) * (Number(tasa) || 1)).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const montosReferencia = (orden, tasas = {}) => {
  const lista = [];
  const codigo = orden?.moneda?.code;
  const metodo = orden?.metodoPago;

  if (codigo !== 'USD') lista.push(formatearUSD(orden.totalUSD));
  if (metodo === 'pagomovil' && codigo !== 'BS') {
    lista.push(formatearBs(orden.totalUSD, tasas.BS));
  }
  if (metodo === 'bancolombia' && codigo !== 'COP') {
    lista.push(formatearCop(orden.totalUSD, tasas.COP));
  }

  return lista;
};

const PasarelaPago = () => {
  const navigate = useNavigate();
  const { tasas } = useContext(CurrencyContext);
  const [orden] = useState(() => leerOrdenPendiente());
  const banco = useMemo(() => (orden ? obtenerBancoPasarela(orden.metodoPago) : null), [orden]);

  const [paso, setPaso] = useState(0);
  const [concepto, setConcepto] = useState(() => (orden ? `Pago pedido ${orden.id}` : ''));
  const [acepta, setAcepta] = useState(false);
  const [copiado, setCopiado] = useState('');
  const [cargandoLogin, setCargandoLogin] = useState(false);
  const [procesando, setProcesando] = useState(false);
  const [textoProceso, setTextoProceso] = useState('');

  const timersRef = useRef([]);
  const copiadoTimerRef = useRef(null);

  // Bloquea el scroll de la tienda mientras la pasarela está abierta
  // y limpia los temporizadores si el usuario sale de la página.
  useEffect(() => {
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflowAnterior;
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
      if (copiadoTimerRef.current) clearTimeout(copiadoTimerRef.current);
    };
  }, []);

  const programar = (fn, ms) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  };

  // ---------- Orden no encontrada ----------
  if (!orden || !banco) {
    const resultado = leerResultadoPago();
    return (
      <div className="pasarela-shell">
        <header className="pasarela-topbar">
          <div className="pasarela-brand">
            <span className="pasarela-logo" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <div>
              <strong>PagoSeguro</strong>
              <span>Pasarela de pago · Demo</span>
            </div>
          </div>
          <span className="pasarela-demo-badge">MODO DEMO</span>
        </header>

        <div className="pasarela-vacia">
          <div className="pasarela-vacia-icono">🧾</div>
          <h1>No hay una orden pendiente</h1>
          <p>
            Para usar la pasarela primero debes iniciar el pago desde el checkout de BytesGames.
          </p>
          <div className="pasarela-vacia-acciones">
            {resultado?.estado === 'exitosa' && (
              <button
                type="button"
                className="pasarela-btn pasarela-btn-primary"
                onClick={() => navigate('/pago-exitoso')}
              >
                Ver mi factura
              </button>
            )}
            <button
              type="button"
              className="pasarela-btn pasarela-btn-ghost"
              onClick={() => navigate('/carrito')}
            >
              Ir al checkout
            </button>
            <button
              type="button"
              className="pasarela-btn pasarela-btn-ghost"
              onClick={() => navigate('/')}
            >
              Volver a la tienda
            </button>
          </div>
        </div>
      </div>
    );
  }

  const referencias = montosReferencia(orden, tasas);
  const montoPrincipal = formatearMonto(orden.totalUSD, orden.moneda);
  const usuarioDemo = banco.usuarioValor
    ? banco.usuarioValor(orden.cliente)
    : orden.cliente.correo;

  // ---------- Copiar dato de cuenta ----------
  const copiar = async (texto, campo) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(texto);
      } else {
        const area = document.createElement('textarea');
        area.value = texto;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }
      setCopiado(campo);
      if (copiadoTimerRef.current) clearTimeout(copiadoTimerRef.current);
      copiadoTimerRef.current = setTimeout(() => setCopiado(''), 1800);
    } catch {
      setCopiado('');
    }
  };

  // ---------- Paso 2: inicio de sesión simulado ----------
  const iniciarSesion = () => {
    if (cargandoLogin) return;
    setCargandoLogin(true);
    programar(() => {
      setCargandoLogin(false);
      setPaso(2);
    }, 900);
  };

  // ---------- Paso 3: confirmar / rechazar transferencia ----------
  const finalizarPago = (exitosa) => {
    const fecha = new Date().toISOString();
    const referencia = generarReferencia(banco.iniciales || 'BG');
    const ordenFinal = { ...orden, estado: exitosa ? 'pagada' : 'rechazada' };

    const pago = {
      estado: exitosa ? 'exitosa' : 'rechazada',
      referencia,
      fecha,
      concepto: concepto.trim() || `Pago pedido ${orden.id}`,
      banco: banco.nombre,
      entidad: banco.entidad,
      titular: banco.titular,
      cuenta: banco.cuenta,
      tipoCuenta: banco.tipoCuenta,
      motivo: exitosa ? '' : 'Fondos insuficientes (simulación de demostración)',
    };

    const resultado = {
      estado: exitosa ? 'exitosa' : 'rechazada',
      orden: ordenFinal,
      pago,
      carritoVaciado: false,
      compraRegistrada: false,
    };

    guardarResultadoPago(resultado);

    if (exitosa) {
      limpiarOrdenPendiente();
    } else {
      actualizarOrdenPendiente({ estado: 'rechazada', ultimoIntento: fecha });
    }

    setProcesando(false);
    navigate(exitosa ? '/pago-exitoso' : '/pago-resultado', { replace: true });
  };

  const confirmarTransferencia = () => {
    if (!acepta || procesando) return;
    setProcesando(true);
    setTextoProceso(`Conectando con ${banco.entidad}…`);
    programar(() => setTextoProceso('Verificando fondos disponibles…'), 700);
    programar(() => setTextoProceso('Procesando transferencia…'), 1400);
    programar(() => setTextoProceso('Confirmando el pago con BytesGames…'), 2100);
    programar(() => finalizarPago(true), 2700);
  };

  const simularRechazo = () => {
    if (procesando) return;
    setProcesando(true);
    setTextoProceso('Procesando transferencia…');
    programar(() => finalizarPago(false), 1500);
  };

  return (
    <div className="pasarela-shell">
      {/* Barra superior del servicio de pago externo */}
      <header className="pasarela-topbar">
        <div className="pasarela-brand">
          <span className="pasarela-logo" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </span>
          <div>
            <strong>PagoSeguro</strong>
            <span>Pasarela de pago · Demo</span>
          </div>
        </div>
        <div className="pasarela-topbar-right">
          <span className="pasarela-demo-badge">MODO DEMO</span>
          <span className="pasarela-seguro">🔒 Entorno simulado</span>
        </div>
      </header>

      {/* Indicador de pasos */}
      <div className="pasarela-stepper">
        {PASOS.map((nombre, i) => (
          <div
            key={nombre}
            className={`pasarela-paso ${i === paso ? 'activo' : ''} ${i < paso ? 'completado' : ''}`}
          >
            <span className="pasarela-paso-num">{i < paso ? '✓' : i + 1}</span>
            <span>{nombre}</span>
          </div>
        ))}
      </div>

      <main className="pasarela-main">
        <section className="pasarela-card" key={paso}>
          {/* ---------- PASO 1: DATOS DE PAGO ---------- */}
          {paso === 0 && (
            <>
              <div className="pasarela-card-head">
                <span className="pasarela-eyebrow">PASO 1 DE 3</span>
                <h1>Revisa y confirma tu pago</h1>
                <p>
                  Estos son los datos de la transferencia. Se completaron automáticamente desde
                  BytesGames.
                </p>
              </div>

              <div className="pasarela-destino">
                <div className="pasarela-entidad">
                  <div className="pasarela-entidad-logo" style={{ background: banco.color }}>
                    {banco.iniciales}
                  </div>
                  <div>
                    <span className="pasarela-etiqueta">DESTINO DEL PAGO</span>
                    <h2>{banco.nombre}</h2>
                    <p>{banco.entidad}</p>
                  </div>
                </div>

                <dl className="pasarela-datos">
                  <div className="pasarela-dato">
                    <dt>{banco.tipoCuenta}</dt>
                    <dd>
                      <span className="pasarela-dato-valor">{banco.cuenta}</span>
                      <button
                        type="button"
                        className="pasarela-copiar"
                        onClick={() => copiar(banco.cuenta, 'cuenta')}
                      >
                        {copiado === 'cuenta' ? 'Copiado ✓' : 'Copiar'}
                      </button>
                    </dd>
                  </div>
                  <div className="pasarela-dato">
                    <dt>Titular</dt>
                    <dd>{banco.titular}</dd>
                  </div>
                  {banco.extra.map((campo) => (
                    <div className="pasarela-dato" key={campo.etiqueta}>
                      <dt>{campo.etiqueta}</dt>
                      <dd>{campo.valor}</dd>
                    </div>
                  ))}
                </dl>

                {banco.notaDemo && <p className="pasarela-nota">ℹ️ {banco.notaDemo}</p>}
              </div>

              <div className="pasarela-grid-2">
                <div className="pasarela-bloque">
                  <h3>Datos del cliente</h3>
                  <dl className="pasarela-datos compacto">
                    <div className="pasarela-dato">
                      <dt>Nombre</dt>
                      <dd>
                        {orden.cliente.nombre} {orden.cliente.apellido}
                      </dd>
                    </div>
                    <div className="pasarela-dato">
                      <dt>Correo</dt>
                      <dd>{orden.cliente.correo}</dd>
                    </div>
                    <div className="pasarela-dato">
                      <dt>Teléfono</dt>
                      <dd>{orden.cliente.telefono}</dd>
                    </div>
                    <div className="pasarela-dato">
                      <dt>País</dt>
                      <dd>{orden.cliente.pais}</dd>
                    </div>
                  </dl>
                </div>

                <div className="pasarela-bloque pasarela-monto-bloque">
                  <h3>Monto a transferir</h3>
                  <p className="pasarela-monto">{montoPrincipal}</p>
                  {referencias.length > 0 && (
                    <p className="pasarela-monto-ref">
                      Equivalente de referencia: {referencias.join(' · ')}
                    </p>
                  )}
                  <p className="pasarela-monto-detalle">
                    {orden.totalUnidades} {orden.totalUnidades === 1 ? 'producto' : 'productos'} ·
                    Método: {orden.metodoLabel}
                  </p>
                </div>
              </div>

              <div className="pasarela-aviso">
                <span aria-hidden="true">🔒</span>
                <span>
                  <strong>Simulación local:</strong> esta pasarela es una demostración. No se
                  realizará ningún cargo real ni se pedirán claves bancarias reales.
                </span>
              </div>

              <div className="pasarela-acciones">
                <button
                  type="button"
                  className="pasarela-btn pasarela-btn-ghost"
                  onClick={() => navigate('/carrito')}
                >
                  ← Volver a la tienda
                </button>
                <button
                  type="button"
                  className="pasarela-btn pasarela-btn-primary"
                  onClick={() => setPaso(1)}
                >
                  Continuar con el pago →
                </button>
              </div>
            </>
          )}

          {/* ---------- PASO 2: INICIAR SESIÓN ---------- */}
          {paso === 1 && (
            <>
              <div className="pasarela-card-head">
                <span className="pasarela-eyebrow">PASO 2 DE 3</span>
                <h1>Inicia sesión en tu cuenta</h1>
                <p>
                  Accede a <strong>{banco.entidad}</strong> para autorizar la transferencia de{' '}
                  <strong>{montoPrincipal}</strong>.
                </p>
              </div>

              <div className="pasarela-login-card">
                <div className="pasarela-login-entidad">
                  <div className="pasarela-entidad-logo" style={{ background: banco.color }}>
                    {banco.iniciales}
                  </div>
                  <div>
                    <strong>{banco.nombre}</strong>
                    <span>{banco.descripcion}</span>
                  </div>
                </div>

                <div className="pasarela-campo">
                  <label htmlFor="pasarela-usuario">{banco.usuarioEtiqueta}</label>
                  <input
                    id="pasarela-usuario"
                    type="text"
                    value={usuarioDemo}
                    readOnly
                    autoComplete="off"
                  />
                </div>

                <div className="pasarela-campo">
                  <label htmlFor="pasarela-clave">Clave de acceso (simulada)</label>
                  <input
                    id="pasarela-clave"
                    type="password"
                    value="demo1234"
                    readOnly
                    autoComplete="off"
                  />
                </div>

                <p className="pasarela-login-nota">
                  🔐 Entorno de prueba: los campos ya vienen completados. No escribas ni compartas
                  claves reales; no se guarda ni se envía ningún dato.
                </p>
              </div>

              <div className="pasarela-acciones">
                <button
                  type="button"
                  className="pasarela-btn pasarela-btn-ghost"
                  onClick={() => setPaso(0)}
                  disabled={cargandoLogin}
                >
                  ← Atrás
                </button>
                <button
                  type="button"
                  className="pasarela-btn pasarela-btn-primary"
                  onClick={iniciarSesion}
                  disabled={cargandoLogin}
                >
                  {cargandoLogin ? (
                    <>
                      <span className="pasarela-spinner chico" aria-hidden="true" /> Verificando…
                    </>
                  ) : (
                    'Iniciar sesión →'
                  )}
                </button>
              </div>
            </>
          )}

          {/* ---------- PASO 3: CONFIRMAR TRANSFERENCIA ---------- */}
          {paso === 2 && (
            <>
              <div className="pasarela-card-head">
                <span className="pasarela-eyebrow">PASO 3 DE 3</span>
                <h1>Confirma la transferencia</h1>
                <p>Todo está listo. Revisa el resumen y autoriza el pago de prueba.</p>
              </div>

              <div className="pasarela-transferencia">
                <div className="pasarela-transfer-fila">
                  <span>Desde</span>
                  <strong>
                    Cuenta demo · {orden.cliente.nombre} {orden.cliente.apellido}
                  </strong>
                </div>
                <div className="pasarela-transfer-fila">
                  <span>Para</span>
                  <strong>{banco.titular}</strong>
                </div>
                <div className="pasarela-transfer-fila">
                  <span>{banco.tipoCuenta}</span>
                  <strong>{banco.cuenta}</strong>
                </div>
                <div className="pasarela-transfer-fila">
                  <span>Entidad</span>
                  <strong>{banco.entidad}</strong>
                </div>
                <div className="pasarela-transfer-fila monto">
                  <span>Monto a transferir</span>
                  <strong>{montoPrincipal}</strong>
                </div>
                {referencias.length > 0 && (
                  <p className="pasarela-transfer-ref">
                    Equivalente de referencia: {referencias.join(' · ')}
                  </p>
                )}
              </div>

              <div className="pasarela-campo">
                <label htmlFor="pasarela-concepto">Concepto de la transferencia</label>
                <input
                  id="pasarela-concepto"
                  type="text"
                  value={concepto}
                  onChange={(e) => setConcepto(e.target.value)}
                  maxLength={60}
                />
              </div>

              <label className="pasarela-check">
                <input
                  type="checkbox"
                  checked={acepta}
                  onChange={(e) => setAcepta(e.target.checked)}
                  disabled={procesando}
                />
                <span>
                  Confirmo que deseo <strong>simular</strong> esta transferencia por{' '}
                  <strong>{montoPrincipal}</strong>. Entiendo que es un entorno de prueba y no se
                  realizará ningún cargo real.
                </span>
              </label>

              <div className="pasarela-acciones">
                <button
                  type="button"
                  className="pasarela-btn pasarela-btn-ghost"
                  onClick={() => setPaso(1)}
                  disabled={procesando}
                >
                  ← Atrás
                </button>
                <button
                  type="button"
                  className="pasarela-btn pasarela-btn-primary"
                  onClick={confirmarTransferencia}
                  disabled={!acepta || procesando}
                >
                  🔒 Transferir {montoPrincipal}
                </button>
              </div>

              <div className="pasarela-rechazo-fila">
                <button
                  type="button"
                  className="pasarela-link"
                  onClick={simularRechazo}
                  disabled={procesando}
                >
                  Simular transferencia rechazada
                </button>
              </div>
            </>
          )}
        </section>

        {/* Resumen lateral del pedido */}
        <aside className="pasarela-resumen">
          <div className="pasarela-resumen-merchant">
            <span className="pasarela-resumen-logo">BG</span>
            <div>
              <strong>BytesGames</strong>
              <span>Pedido {orden.id}</span>
            </div>
          </div>

          <div className="pasarela-resumen-cliente">
            <span>Cliente</span>
            <strong>
              {orden.cliente.nombre} {orden.cliente.apellido}
            </strong>
            <small>{orden.cliente.correo}</small>
          </div>

          <ul className="pasarela-resumen-items">
            {orden.items.slice(0, 4).map((item) => (
              <li key={item.key}>
                <span>
                  {item.cantidad}× {item.title}
                </span>
                <strong>{formatearMonto(item.precioUSD * item.cantidad, orden.moneda)}</strong>
              </li>
            ))}
            {orden.items.length > 4 && (
              <li className="mas">+{orden.items.length - 4} producto(s) más</li>
            )}
          </ul>

          <div className="pasarela-resumen-metodo">
            <span className="pasarela-punto" style={{ background: banco.color }} />
            {orden.metodoLabel}
          </div>

          <div className="pasarela-resumen-total">
            <span>Total a pagar</span>
            <strong>{montoPrincipal}</strong>
            {orden.moneda?.code !== 'USD' && <small>≈ {formatearUSD(orden.totalUSD)}</small>}
          </div>

          <p className="pasarela-resumen-nota">🔒 Pago protegido · Entorno de demostración</p>
        </aside>
      </main>

      <footer className="pasarela-footer">
        PagoSeguro · Pasarela de demostración de BytesGames. Ningún movimiento bancario es real.
      </footer>

      {/* Overlay de procesamiento */}
      {procesando && (
        <div
          className="pasarela-overlay-proceso"
          role="alertdialog"
          aria-modal="true"
          aria-busy="true"
          aria-label="Procesando transferencia"
        >
          <div className="pasarela-proceso-caja">
            <span className="pasarela-spinner" aria-hidden="true" />
            <h2>Procesando transferencia</h2>
            <p>{textoProceso}</p>
            <span className="pasarela-proceso-nota">No cierres esta ventana</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default PasarelaPago;
