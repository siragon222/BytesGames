import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { crearPedido, mensajeErrorFirestore } from '../../services/pedidos';
import { useFirebaseAuthUsuario } from '../../hooks/useFirebaseAuth';
import {
  actualizarResultadoPago,
  leerResultadoPago,
} from '../../services/pasarelaPago';
import { WHATSAPP_EMPRESA } from '../../config/pagos';
import { obtenerPortadaRegalo } from '../../utils/regalos';
import {
  formatearGB,
  resolverPesoItem,
  resolverPesoRegaloItem,
  resolverPesoUnitarioItem,
  pesoTotalItem,
} from '../../utils/peso';
import './ResultadoPago.css';

// ============================================================
//  RESULTADO DEL PAGO + FACTURA
//  BytesGames detecta el resultado que dejó la pasarela en
//  localStorage:
//   - exitosa  → confirma el pago, vacía el carrito, registra
//                la compra y muestra la factura con WhatsApp.
//   - rechazada → informa el fallo sin tocar el carrito.
// ============================================================

const formatearMonto = (usd, moneda) => {
  const simbolo = moneda?.symbol ?? '$ ';
  const factor = Number(moneda?.factor) || 1;
  return `${simbolo}${((Number(usd) || 0) * factor).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

const formatearUSD = (usd) =>
  `$ ${(Number(usd) || 0).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const formatearFecha = (iso) => {
  try {
    return new Date(iso).toLocaleString('es-VE', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso || '';
  }
};

// ---------- Mensaje de la factura para WhatsApp ----------
const construirMensajeFactura = (resultado) => {
  const { orden, pago } = resultado;
  const cliente = orden.cliente;
  const formatear = (usd) => formatearMonto(usd, orden.moneda);
  const fechaTexto = formatearFecha(pago.fecha);

  let msg = '🧾 *FACTURA DE PAGO - BytesGames*\n';
  msg += '━━━━━━━━━━━━━━━━━\n\n';
  msg += '✅ *TRANSFERENCIA EXITOSA / PAGO CONFIRMADO*\n';
  msg += `Factura N.º: ${orden.id}\n`;
  msg += `Referencia: ${pago.referencia}\n`;
  msg += `Fecha: ${fechaTexto}\n`;
  msg += `Estado: PAGADO\n`;
  msg += `Método de pago: ${orden.metodoLabel}\n`;
  msg += `Concepto: ${pago.concepto}\n\n`;

  msg += '👤 *DATOS DEL CLIENTE*\n';
  msg += `Nombre: ${cliente.nombre} ${cliente.apellido}\n`;
  msg += `Correo: ${cliente.correo}\n`;
  msg += `Teléfono: ${cliente.telefono}\n`;
  msg += `País: ${cliente.pais}\n\n`;

  msg += '🏦 *DATOS DEL PAGO*\n';
  msg += `Entidad: ${pago.entidad}\n`;
  msg += `Destinatario: ${pago.titular}\n`;
  msg += `${pago.tipoCuenta}: ${pago.cuenta}\n`;
  msg += `Monto transferido: ${formatear(orden.totalUSD)}\n`;
  if (orden.moneda?.code !== 'USD') {
    msg += `Equivalente: ${formatearUSD(orden.totalUSD)} USD\n`;
  }
  msg += '\n🎮 *PRODUCTOS*\n';

  orden.items.forEach((item, i) => {
    msg += `\n${i + 1}. ${item.title}\n`;
    if (item.plataforma) msg += `   • Plataforma: ${item.plataforma}\n`;
    if (item.consola) msg += `   • Consola/Launcher: ${item.consola}\n`;
    if (item.tipo) msg += `   • ${item.tipo}: ${item.opcion}\n`;
    if (item.idioma) msg += `   • Idioma: ${item.idioma}\n`;
    if (item.regalo) msg += `   • Regalo: ${item.regalo}\n`;

    const pesoJuego = resolverPesoItem(item);
    const pesoRegalo = resolverPesoRegaloItem(item);
    const pesoUnitario = resolverPesoUnitarioItem(item);
    const pesoLinea = pesoTotalItem(item);
    if (Number.isFinite(pesoUnitario)) {
      msg += `   • Peso: ${formatearGB(pesoUnitario)}`;
      if (Number.isFinite(pesoRegalo) && Number.isFinite(pesoJuego)) {
        msg += ` (juego ${formatearGB(pesoJuego)} + regalo ${formatearGB(pesoRegalo)})`;
      }
      if (item.cantidad > 1 && Number.isFinite(pesoLinea)) {
        msg += ` x ${item.cantidad} = ${formatearGB(pesoLinea)}`;
      }
      msg += '\n';
    }

    msg += `   • Cantidad: ${item.cantidad}\n`;
    msg += `   • Precio unitario: ${formatear(item.precioUSD)}\n`;
    msg += `   • Subtotal: ${formatear(item.precioUSD * item.cantidad)}\n`;
  });

  msg += '\n━━━━━━━━━━━━━━━━━\n';
  msg += `💰 *TOTAL PAGADO: ${formatear(orden.totalUSD)}* (${orden.totalUnidades} ${
    orden.totalUnidades === 1 ? 'producto' : 'productos'
  })\n`;
  if (orden.totalGB > 0) msg += `💾 *PESO TOTAL EN DISCO: ${formatearGB(orden.totalGB)}*\n`;
  msg += `Moneda: ${orden.moneda?.code || 'USD'}\n\n`;
  msg += '¡Gracias por tu compra!';

  return msg;
};

const ResultadoPago = () => {
  const navigate = useNavigate();
  const { clearCart } = useContext(CartContext);
  const { usuario, esGoogle, configurado } = useAuth();
  const { listo: fbListo, usuario: fbUsuario } = useFirebaseAuthUsuario();

  const [resultado, setResultado] = useState(() => leerResultadoPago());
  const [registrando, setRegistrando] = useState(false);
  const [errorRegistro, setErrorRegistro] = useState('');
  const registrandoRef = useRef(false);

  // Registra el pedido en Firestore (colección "pedidos") para que llegue
  // al panel de gestión y aparezca en el perfil como "En proceso".
  const registrarPedido = useCallback(async () => {
    const ultimo = leerResultadoPago();
    if (!ultimo || ultimo.estado !== 'exitosa') return;
    if (ultimo.compraRegistrada) {
      setResultado(ultimo);
      setErrorRegistro('');
      return;
    }
    if (!configurado) {
      setErrorRegistro(
        'Firebase no está configurado. Revisa src/config/firebase.js para guardar el pedido.'
      );
      return;
    }
    // Espera a que Firebase Auth restaure la sesión antes de decidir
    if (!fbListo) return;
    const uidReal = fbUsuario?.uid || '';
    if (!esGoogle || !uidReal || uidReal !== usuario?.uid) {
      setErrorRegistro(
        'Inicia sesión con Google para guardar el pedido en tu historial y enviarlo al gestor.'
      );
      return;
    }
    if (registrandoRef.current) return;
    registrandoRef.current = true;
    setRegistrando(true);
    setErrorRegistro('');

    try {
      const { orden, pago } = ultimo;
      const creado = await crearPedido(uidReal, {
        numero: orden.id,
        cliente: { ...orden.cliente },
        items: orden.items,
        totalUSD: orden.totalUSD,
        totalTexto: formatearMonto(orden.totalUSD, orden.moneda),
        moneda: orden.moneda,
        unidades: orden.totalUnidades,
        totalGB: orden.totalGB,
        metodo: orden.metodoLabel,
        metodoId: orden.metodoPago,
        referencia: pago?.referencia || '',
        concepto: pago?.concepto || '',
        pago: {
          entidad: pago?.entidad || '',
          titular: pago?.titular || '',
          cuenta: pago?.cuenta || '',
          tipoCuenta: pago?.tipoCuenta || '',
          banco: pago?.banco || '',
          referencia: pago?.referencia || '',
          concepto: pago?.concepto || '',
          fecha: pago?.fecha || '',
        },
        fechaPagoISO: pago?.fecha || new Date().toISOString(),
        origen: 'pasarela_demo',
      });
      const actualizado = actualizarResultadoPago({
        compraRegistrada: true,
        pedidoId: creado.id,
      });
      setResultado(actualizado || { ...ultimo, compraRegistrada: true, pedidoId: creado.id });
    } catch (e) {
      setErrorRegistro(mensajeErrorFirestore(e, 'registro del pedido'));
    } finally {
      registrandoRef.current = false;
      setRegistrando(false);
    }
  }, [esGoogle, configurado, usuario, fbListo, fbUsuario]);

  const reintentarRegistro = () => {
    setErrorRegistro('');
    registrarPedido();
  };

  // Al regresar de la pasarela con pago exitoso:
  //  - se vacía el carrito (una sola vez)
  //  - se registra el pedido en Firestore automáticamente (una sola vez);
  //    si falla, se muestra el error con el botón "Reintentar".
  useEffect(() => {
    if (!resultado || resultado.estado !== 'exitosa') return;

    const actual = leerResultadoPago();
    if (!actual || actual.estado !== 'exitosa') return;

    if (!actual.carritoVaciado) {
      clearCart();
      actualizarResultadoPago({ carritoVaciado: true });
    }

    if (resultado.compraRegistrada || errorRegistro) return;
    registrarPedido();
  }, [resultado, errorRegistro, clearCart, registrarPedido]);

  // ---------- Sin resultado ----------
  if (!resultado || !resultado.orden) {
    return (
      <div className="resultado-pago">
        <div className="resultado-vacio">
          <div className="resultado-vacio-icono">🧾</div>
          <h1>No encontramos un pago reciente</h1>
          <p>
            Cuando completes una transferencia en la pasarela, aquí verás la confirmación y tu
            factura.
          </p>
          <div className="resultado-acciones">
            <button
              type="button"
              className="resultado-boton resultado-boton-primario"
              onClick={() => navigate('/carrito')}
            >
              Ir al carrito
            </button>
            <button
              type="button"
              className="resultado-boton resultado-boton-secundario"
              onClick={() => navigate('/')}
            >
              Volver a la tienda
            </button>
          </div>
        </div>
      </div>
    );
  }

  const { orden, pago } = resultado;
  const cliente = orden.cliente;
  const fechaTexto = formatearFecha(pago?.fecha);
  const montoPrincipal = formatearMonto(orden.totalUSD, orden.moneda);

  // ---------- Pago rechazado ----------
  if (resultado.estado !== 'exitosa') {
    return (
      <div className="resultado-pago">
        <section className="resultado-fallo">
          <div className="resultado-fallo-icono">✕</div>
          <span className="resultado-eyebrow resultado-eyebrow-error">PAGO NO COMPLETADO</span>
          <h1>La transferencia no se realizó</h1>
          <p className="resultado-fallo-texto">
            {pago?.motivo || 'La entidad bancaria rechazó la operación de prueba.'}
          </p>

          <div className="resultado-fallo-resumen">
            <div>
              <span>Pedido</span>
              <strong>{orden.id}</strong>
            </div>
            <div>
              <span>Referencia del intento</span>
              <strong>{pago?.referencia || '—'}</strong>
            </div>
            <div>
              <span>Método</span>
              <strong>{orden.metodoLabel}</strong>
            </div>
            <div>
              <span>Monto</span>
              <strong>{montoPrincipal}</strong>
            </div>
          </div>

          <p className="resultado-fallo-nota">
            Tu carrito sigue intacto. Puedes intentar el pago nuevamente con la misma orden.
          </p>

          <div className="resultado-acciones">
            <button
              type="button"
              className="resultado-boton resultado-boton-primario"
              onClick={() => navigate('/pasarela-pago')}
            >
              Intentar pagar de nuevo
            </button>
            <button
              type="button"
              className="resultado-boton resultado-boton-secundario"
              onClick={() => navigate('/carrito')}
            >
              Volver al carrito
            </button>
          </div>
        </section>
      </div>
    );
  }

  // ---------- Pago exitoso + factura ----------
  const enviarPorWhatsApp = () => {
    const msg = construirMensajeFactura(resultado);
    const url = `https://wa.me/${WHATSAPP_EMPRESA.replace(/\D/g, '')}?text=${encodeURIComponent(
      msg
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="resultado-pago">
      <section className="resultado-hero">
        <div className="resultado-check" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <span className="resultado-eyebrow">PAGO CONFIRMADO</span>
        <h1>¡Transferencia exitosa!</h1>
        <p>
          BytesGames detectó tu pago y confirmó tu pedido. Ya puedes enviar tu factura por
          WhatsApp.
        </p>
        <div className="resultado-hero-chips">
          <span>🔖 {pago?.referencia}</span>
          <span>📅 {fechaTexto}</span>
          <span>✅ {orden.metodoLabel}</span>
        </div>
      </section>

      <div
        className={`factura-sync ${errorRegistro ? 'factura-sync-error' : ''}`}
        role="status"
      >
        {errorRegistro ? (
          <>
            <span className="factura-sync-icono" aria-hidden="true">⚠️</span>
            <span>
              {errorRegistro}{' '}
              <button
                type="button"
                className="factura-sync-btn"
                onClick={reintentarRegistro}
                disabled={registrando}
              >
                {registrando ? 'Reintentando…' : 'Reintentar'}
              </button>
            </span>
          </>
        ) : registrando || !resultado.compraRegistrada ? (
          <>
            <span className="factura-sync-icono" aria-hidden="true">⏳</span>
            <span>Guardando tu pedido y enviándolo al gestor de compras…</span>
          </>
        ) : (
          <>
            <span className="factura-sync-icono" aria-hidden="true">📋</span>
            <span>
              Pedido <strong>{orden.id}</strong> enviado al gestor de compras. Estado actual:{' '}
              <strong className="factura-sync-estado">En proceso</strong> hasta que se verifique y
              finalice. Podrás ver la actualización y solicitar un reembolso desde tu perfil.{' '}
              <button
                type="button"
                className="factura-sync-btn"
                onClick={() => navigate('/perfil')}
              >
                Ver mi perfil
              </button>
            </span>
          </>
        )}
      </div>

      <article className="factura" aria-label="Factura de pago">
        <header className="factura-header">
          <div className="factura-marca">
            <span className="factura-logo">BG</span>
            <div>
              <strong>BytesGames</strong>
              <span>Tienda de videojuegos digitales</span>
            </div>
          </div>
          <div className="factura-titulo">
            <span className="factura-estado">PAGADO</span>
            <h2>Factura de pago</h2>
            <p>N.º {orden.id}</p>
          </div>
        </header>

        <div className="factura-meta">
          <div>
            <span>Fecha de pago</span>
            <strong>{fechaTexto}</strong>
          </div>
          <div>
            <span>Referencia</span>
            <strong>{pago?.referencia || '—'}</strong>
          </div>
          <div>
            <span>Método</span>
            <strong>{orden.metodoLabel}</strong>
          </div>
          <div>
            <span>Moneda</span>
            <strong>{orden.moneda?.code || 'USD'}</strong>
          </div>
        </div>

        <div className="factura-grid">
          <div className="factura-bloque">
            <h3>Cliente</h3>
            <p className="factura-nombre">
              {cliente.nombre} {cliente.apellido}
            </p>
            <p>{cliente.correo}</p>
            <p>Tel: {cliente.telefono}</p>
            <p>{cliente.pais}</p>
          </div>
          <div className="factura-bloque">
            <h3>Pago recibido</h3>
            <p className="factura-nombre">{pago?.titular}</p>
            <p>{pago?.entidad}</p>
            <p>
              {pago?.tipoCuenta}: {pago?.cuenta}
            </p>
            <p>Concepto: {pago?.concepto}</p>
          </div>
        </div>

        <div className="factura-items">
          <h3>Juegos y productos</h3>
          <ul>
            {orden.items.map((item, index) => {
              const portadaRegalo = item.regalo ? obtenerPortadaRegalo(item.regalo) : '';
              const pesoJuego = resolverPesoItem(item);
              const pesoRegalo = resolverPesoRegaloItem(item);
              const pesoUnitario = resolverPesoUnitarioItem(item);
              const pesoLinea = pesoTotalItem(item);

              return (
                <li className="factura-item" key={item.key || `${item.title}-${index}`}>
                  <div className="factura-item-portada">
                    <img src={item.image} alt={item.title} className="factura-item-img" />
                    {item.regalo && portadaRegalo && (
                      <img
                        src={portadaRegalo}
                        alt={`Regalo: ${item.regalo}`}
                        className="factura-item-img factura-item-img-regalo"
                      />
                    )}
                  </div>

                  <div className="factura-item-info">
                    <strong className="factura-item-titulo">{item.title}</strong>
                    <ul className="factura-item-specs">
                      {item.plataforma && <li>Plataforma: {item.plataforma}</li>}
                      {item.consola && <li>Consola/Launcher: {item.consola}</li>}
                      {item.tipo && (
                        <li>
                          {item.tipo}: {item.opcion}
                        </li>
                      )}
                      {item.idioma && <li>Idioma: {item.idioma}</li>}
                      {item.regalo && <li>Regalo: {item.regalo}</li>}
                      {Number.isFinite(pesoUnitario) && (
                        <li>
                          Peso: {formatearGB(pesoUnitario)}
                          {Number.isFinite(pesoRegalo) && Number.isFinite(pesoJuego) && (
                            <> (juego {formatearGB(pesoJuego)} + regalo {formatearGB(pesoRegalo)})</>
                          )}
                          {item.cantidad > 1 && Number.isFinite(pesoLinea) && (
                            <> × {item.cantidad} = {formatearGB(pesoLinea)}</>
                          )}
                        </li>
                      )}
                    </ul>
                  </div>

                  <div className="factura-item-cant">×{item.cantidad}</div>

                  <div className="factura-item-precios">
                    <span>{formatearMonto(item.precioUSD, orden.moneda)} c/u</span>
                    <strong>{formatearMonto(item.precioUSD * item.cantidad, orden.moneda)}</strong>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="factura-totales">
          <div className="factura-total-fila">
            <span>Productos</span>
            <strong>
              {orden.totalUnidades} {orden.totalUnidades === 1 ? 'unidad' : 'unidades'}
            </strong>
          </div>
          {orden.totalGB > 0 && (
            <div className="factura-total-fila">
              <span>Peso total en disco</span>
              <strong>{formatearGB(orden.totalGB)}</strong>
            </div>
          )}
          <div className="factura-total-principal">
            <span>Total pagado</span>
            <strong>{montoPrincipal}</strong>
            {orden.moneda?.code !== 'USD' && (
              <small>≈ {formatearUSD(orden.totalUSD)} USD</small>
            )}
          </div>
        </div>

        <footer className="factura-pie">
          <span>✅ Pago verificado por BytesGames</span>
          <p>
            Factura generada automáticamente · Pago simulado en entorno de demostración. No se
            realizó ningún cargo bancario real.
          </p>
        </footer>
      </article>

      <div className="resultado-acciones resultado-acciones-final">
        <button
          type="button"
          className="resultado-boton-whatsapp"
          onClick={enviarPorWhatsApp}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
          </svg>
          Enviar factura por WhatsApp
        </button>
        <button
          type="button"
          className="resultado-boton resultado-boton-secundario"
          onClick={() => navigate('/')}
        >
          Volver a la tienda
        </button>
      </div>
    </div>
  );
};

export default ResultadoPago;
