import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { CurrencyContext } from '../../context/CurrencyContext';
import './Carrito.css';

// ============================================================
//  PROCESO DE COMPRA EN 3 PARTES
//    1. Carrito    → revisa y modifica el pedido
//    2. Tus datos  → nombre, apellido, correo, telefono,
//                    pais y metodo de pago
//    3. Listo      → boton "Enviar factura al WhatsApp"
// ============================================================

const WHATSAPP_EMPRESA = '+584140757350';

const METODOS_PAGO = [
  { id: 'zelle', label: 'Zelle' },
  { id: 'zinli', label: 'Zinli' },
  { id: 'binance', label: 'Binance ID' },
  { id: 'pagomovil', label: 'Pago Móvil Venezuela' },
];

const PASOS = ['Carrito', 'Tus datos', 'Listo'];

const CarritoCheckout = () => {
  const { items, removeItem, updateCantidad, clearCart, totalUSD, totalUnidades } =
    useContext(CartContext);
  const { selectedCurrency } = useContext(CurrencyContext);
  const navigate = useNavigate();

  const [paso, setPaso] = useState(0);
  const [datos, setDatos] = useState({
    nombre: '',
    apellido: '',
    correo: '',
    telefono: '',
    pais: '',
    metodoPago: 'zelle',
  });
  const [errores, setErrores] = useState({});

  const formatear = (usd) =>
    `${selectedCurrency.symbol}${(usd * selectedCurrency.factor).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const cambiarDato = (campo, valor) => {
    setDatos((prev) => ({ ...prev, [campo]: valor }));
    setErrores((prev) => ({ ...prev, [campo]: undefined }));
  };

  const validarDatos = () => {
    const errs = {};
    if (!datos.nombre.trim()) errs.nombre = 'Obligatorio';
    if (!datos.apellido.trim()) errs.apellido = 'Obligatorio';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo)) errs.correo = 'Correo inválido';
    if (!datos.telefono.trim()) errs.telefono = 'Obligatorio';
    if (!datos.pais.trim()) errs.pais = 'Obligatorio';
    setErrores(errs);
    return Object.keys(errs).length === 0;
  };

  const siguiente = () => {
    if (paso === 0) {
      if (items.length === 0) return;
      setPaso(1);
    } else if (paso === 1) {
      if (validarDatos()) setPaso(2);
    }
  };

  const anterior = () => setPaso((p) => Math.max(0, p - 1));

  // ---------- Mensaje de factura para WhatsApp ----------
  const enviarFactura = () => {
    const metodo = METODOS_PAGO.find((m) => m.id === datos.metodoPago)?.label || datos.metodoPago;

    let msg = '🧾 *FACTURA / PEDIDO - BytesGames*\n';
    msg += '━━━━━━━━━━━━━━━━━\n\n';
    msg += '👤 *DATOS DEL CLIENTE*\n';
    msg += `Nombre: ${datos.nombre} ${datos.apellido}\n`;
    msg += `Correo: ${datos.correo}\n`;
    msg += `Teléfono: ${datos.telefono}\n`;
    msg += `País: ${datos.pais}\n`;
    msg += `Método de pago: ${metodo}\n\n`;
    msg += '🎮 *PRODUCTOS*\n';

    items.forEach((item, i) => {
      msg += `\n${i + 1}. ${item.title}\n`;
      if (item.plataforma) msg += `   • Plataforma: ${item.plataforma}\n`;
      if (item.consola) msg += `   • Consola/Launcher: ${item.consola}\n`;
      if (item.tipo) msg += `   • ${item.tipo}: ${item.opcion}\n`;
      if (item.idioma) msg += `   • Idioma: ${item.idioma}\n`;
      if (item.regalo) msg += `   • Regalo: ${item.regalo}\n`;
      msg += `   • Cantidad: ${item.cantidad}\n`;
      msg += `   • Precio unitario: ${formatear(item.precioUSD)}\n`;
      msg += `   • Subtotal: ${formatear(item.precioUSD * item.cantidad)}\n`;
    });

    msg += `\n━━━━━━━━━━━━━━━━━\n`;
    msg += `💰 *TOTAL: ${formatear(totalUSD)}* (${totalUnidades} ${
      totalUnidades === 1 ? 'producto' : 'productos'
    })\n`;
    msg += `Moneda: ${selectedCurrency.code}\n\n`;
    msg += '¡Gracias por tu compra!';

    const url = `https://wa.me/${WHATSAPP_EMPRESA.replace(/\D/g, '')}?text=${encodeURIComponent(
      msg
    )}`;
    window.open(url, '_blank');
  };

  const vaciarYSalir = () => {
    clearCart();
    navigate('/');
  };

  // ---------- Render ----------
  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <h1 className="checkout-titulo">Finalizar compra</h1>

        {/* Indicador de pasos */}
        <div className="checkout-pasos">
          {PASOS.map((nombre, i) => (
            <div
              key={nombre}
              className={`checkout-paso ${i === paso ? 'activo' : ''} ${i < paso ? 'completado' : ''}`}
            >
              <span className="checkout-paso-num">{i < paso ? '✓' : i + 1}</span>
              <span className="checkout-paso-nombre">{nombre}</span>
            </div>
          ))}
        </div>

        {/* ---------- PASO 1: CARRITO ---------- */}
        {paso === 0 && (
          <div className="checkout-seccion">
            {items.length === 0 ? (
              <div className="carrito-vacio">
                <p>Tu carrito está vacío</p>
                <button className="checkout-boton-secundario" onClick={() => navigate('/')}>
                  Volver a la tienda
                </button>
              </div>
            ) : (
              <>
                <div className="checkout-lista">
                  {items.map((item) => (
                    <div className="carrito-item" key={item.key}>
                      <img src={item.image} alt={item.title} className="carrito-item-img" />
                      <div className="carrito-item-info">
                        <h3>{item.title}</h3>
                        <ul className="carrito-item-specs">
                          {item.plataforma && <li>Plataforma: {item.plataforma}</li>}
                          {item.consola && <li>Consola/Launcher: {item.consola}</li>}
                          {item.tipo && (
                            <li>
                              {item.tipo}: {item.opcion}
                            </li>
                          )}
                          {item.idioma && <li>Idioma: {item.idioma}</li>}
                          {item.regalo && <li>Regalo: {item.regalo}</li>}
                        </ul>
                        <p className="carrito-item-precio">{formatear(item.precioUSD)}</p>
                      </div>
                      <div className="carrito-item-controles">
                        <div className="carrito-cantidad">
                          <button onClick={() => updateCantidad(item.key, item.cantidad - 1)}>−</button>
                          <span>{item.cantidad}</span>
                          <button onClick={() => updateCantidad(item.key, item.cantidad + 1)}>+</button>
                        </div>
                        <button className="carrito-quitar" onClick={() => removeItem(item.key)}>
                          Quitar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="carrito-total checkout-total">
                  <span>
                    Total ({totalUnidades} {totalUnidades === 1 ? 'producto' : 'productos'}):
                  </span>
                  <strong>{formatear(totalUSD)}</strong>
                </div>

                <div className="checkout-acciones">
                  <button className="checkout-boton-secundario" onClick={() => navigate('/')}>
                    Seguir comprando
                  </button>
                  <button className="checkout-boton-principal" onClick={siguiente}>
                    Continuar →
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* ---------- PASO 2: TUS DATOS ---------- */}
        {paso === 1 && (
          <div className="checkout-seccion">
            <form
              className="checkout-form"
              onSubmit={(e) => {
                e.preventDefault();
                if (validarDatos()) setPaso(2);
              }}
            >
              <div className="checkout-campo-row">
                <div className="checkout-campo">
                  <label>Nombre *</label>
                  <input
                    type="text"
                    value={datos.nombre}
                    onChange={(e) => cambiarDato('nombre', e.target.value)}
                    placeholder="Tu nombre"
                  />
                  {errores.nombre && <span className="checkout-error">{errores.nombre}</span>}
                </div>
                <div className="checkout-campo">
                  <label>Apellido *</label>
                  <input
                    type="text"
                    value={datos.apellido}
                    onChange={(e) => cambiarDato('apellido', e.target.value)}
                    placeholder="Tu apellido"
                  />
                  {errores.apellido && <span className="checkout-error">{errores.apellido}</span>}
                </div>
              </div>

              <div className="checkout-campo-row">
                <div className="checkout-campo">
                  <label>Correo *</label>
                  <input
                    type="email"
                    value={datos.correo}
                    onChange={(e) => cambiarDato('correo', e.target.value)}
                    placeholder="tucorreo@email.com"
                  />
                  {errores.correo && <span className="checkout-error">{errores.correo}</span>}
                </div>
                <div className="checkout-campo">
                  <label>Teléfono *</label>
                  <input
                    type="tel"
                    value={datos.telefono}
                    onChange={(e) => cambiarDato('telefono', e.target.value)}
                    placeholder="+58 414 000 0000"
                  />
                  {errores.telefono && <span className="checkout-error">{errores.telefono}</span>}
                </div>
              </div>

              <div className="checkout-campo">
                <label>País *</label>
                <input
                  type="text"
                  value={datos.pais}
                  onChange={(e) => cambiarDato('pais', e.target.value)}
                  placeholder="Ej: Venezuela"
                />
                {errores.pais && <span className="checkout-error">{errores.pais}</span>}
              </div>

              <div className="checkout-campo">
                <label>Método de pago *</label>
                <div className="checkout-metodos">
                  {METODOS_PAGO.map((m) => (
                    <label
                      key={m.id}
                      className={`checkout-metodo ${datos.metodoPago === m.id ? 'activo' : ''}`}
                    >
                      <input
                        type="radio"
                        name="metodoPago"
                        value={m.id}
                        checked={datos.metodoPago === m.id}
                        onChange={(e) => cambiarDato('metodoPago', e.target.value)}
                      />
                      {m.label}
                    </label>
                  ))}
                </div>
              </div>

              <div className="checkout-resumen-mini">
                <span>
                  {totalUnidades} {totalUnidades === 1 ? 'producto' : 'productos'}
                </span>
                <strong>{formatear(totalUSD)}</strong>
              </div>

              <div className="checkout-acciones">
                <button type="button" className="checkout-boton-secundario" onClick={anterior}>
                  ← Volver
                </button>
                <button type="submit" className="checkout-boton-principal">
                  Continuar →
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ---------- PASO 3: LISTO ---------- */}
        {paso === 2 && (
          <div className="checkout-seccion checkout-listo">
            <div className="checkout-check">✓</div>
            <h2>¡Todo listo, {datos.nombre}!</h2>
            <p className="checkout-listo-texto">
              Revisa tu pedido y envía la factura directo al WhatsApp de la empresa con toda la
              información de tu compra.
            </p>

            <div className="checkout-resumen-final">
              <h3>Resumen del pedido</h3>
              <ul>
                <li>
                  <span>Cliente:</span> {datos.nombre} {datos.apellido}
                </li>
                <li>
                  <span>Correo:</span> {datos.correo}
                </li>
                <li>
                  <span>Teléfono:</span> {datos.telefono}
                </li>
                <li>
                  <span>País:</span> {datos.pais}
                </li>
                <li>
                  <span>Método de pago:</span>{' '}
                  {METODOS_PAGO.find((m) => m.id === datos.metodoPago)?.label}
                </li>
                <li>
                  <span>Productos:</span> {totalUnidades}
                </li>
              </ul>
              <div className="carrito-total">
                <span>Total:</span>
                <strong>{formatear(totalUSD)}</strong>
              </div>
            </div>

            <button className="checkout-boton-whatsapp" onClick={enviarFactura}>
              📲 Enviar factura al WhatsApp
            </button>

            <button className="checkout-boton-secundario checkout-finalizar" onClick={vaciarYSalir}>
              Finalizar y vaciar carrito
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CarritoCheckout;
