import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { CurrencyContext } from '../../context/CurrencyContext';
import { useAuth } from '../../context/AuthContext';
import { obtenerPortadaRegalo, obtenerRegalosItem } from '../../utils/regalos';
import { etiquetaValorCupon } from '../../services/cupones';
import { formatearBytes } from '../../services/bytes';
import {
  formatearGB,
  resolverPesoItem,
  resolverPesoRegaloItem,
  resolverPesoUnitarioItem,
  pesoTotalItem,
} from '../../utils/peso';
import './Carrito.css';

// ============================================================
//  VENTANA DEL CARRITO
//  Muestra todos los juegos acumulados con sus especificaciones,
//  permite quitar productos, aplicar cupones y ver la sumatoria
//  en la moneda seleccionada. El boton "Realizar compra" lleva al
//  proceso en 3 partes: Carrito / Tus datos / Listo
// ============================================================

const CarritoModal = ({ onClose }) => {
  const {
    items,
    removeItem,
    updateCantidad,
    totalUSD,
    subtotalUSD,
    subtotalOriginalUSD,
    ahorroCatalogoUSD,
    descuentoUSD,
    cupon,
    aplicarCupon,
    quitarCupon,
    totalUnidades,
    totalGB,
    bytesConfig,
    bytesDisponibles,
    puedeUsarBytes,
    usarBytes,
    setUsarBytes,
    descuentoBytesUSD,
    bytesUsados,
    maxDescuentoBytesUSD,
    bytesGanadosEstimados,
  } = useContext(CartContext);
  const { selectedCurrency } = useContext(CurrencyContext);
  const { esGoogle } = useAuth();
  const navigate = useNavigate();

  const [codigoCupon, setCodigoCupon] = useState('');
  const [errorCupon, setErrorCupon] = useState('');
  const [validandoCupon, setValidandoCupon] = useState(false);

  const formatear = (usd) =>
    `${selectedCurrency.symbol}${(usd * selectedCurrency.factor).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const irACheckout = () => {
    onClose();
    navigate('/carrito');
  };

  const manejarAplicarCupon = async (e) => {
    e.preventDefault();
    if (validandoCupon) return;
    setErrorCupon('');
    const codigo = codigoCupon.trim();
    if (!codigo) {
      setErrorCupon('Escribe un código de cupón.');
      return;
    }
    setValidandoCupon(true);
    try {
      const resultado = await aplicarCupon(codigo);
      if (resultado.ok) {
        setCodigoCupon('');
      } else {
        setErrorCupon(resultado.error || 'No se pudo aplicar el cupón.');
      }
    } catch (err) {
      setErrorCupon(err?.message || 'No se pudo validar el cupón.');
    } finally {
      setValidandoCupon(false);
    }
  };

  const mostrarDesglose =
    ahorroCatalogoUSD > 0 || descuentoUSD > 0 || Boolean(cupon) || descuentoBytesUSD > 0;
  const mostrarBytes = esGoogle && bytesConfig.activo;

  return (
    <div className="carrito-overlay" onClick={onClose}>
      <div className="carrito-panel" onClick={(e) => e.stopPropagation()}>
        <div className="carrito-header">
          <h2>
            Tu Carrito{' '}
            <span className="carrito-contador">{totalUnidades}</span>
          </h2>
          <button className="carrito-cerrar" onClick={onClose} aria-label="Cerrar">
            ✕
          </button>
        </div>

        <div className="carrito-body">
          {items.length === 0 ? (
            <div className="carrito-vacio">
              <p>Tu carrito está vacío</p>
              <span>Agrega juegos con "Añadir al Carrito"</span>
            </div>
          ) : (
            items.map((item) => {
              const regalosItem = obtenerRegalosItem(item);
              const portadasRegalo = regalosItem.map((titulo) => ({
                titulo,
                portada: obtenerPortadaRegalo(titulo),
              }));
              const pesoJuego = resolverPesoItem(item);
              const pesoRegalo = resolverPesoRegaloItem(item);
              const pesoUnitario = resolverPesoUnitarioItem(item);
              const pesoLinea = pesoTotalItem(item);
              const tieneAhorro =
                Number(item.precioOriginalUSD) > Number(item.precioUSD);
              return (
                <div className="carrito-item" key={item.key}>
                  <div className="carrito-item-portadas">
                    <img src={item.image} alt={item.title} className="carrito-item-img" />
                    {portadasRegalo.map(({ titulo, portada }, index) => (
                      <div className="carrito-item-regalo" key={`${item.key}-regalo-${index}`}>
                        {portada && (
                          <img
                            src={portada}
                            alt={`Regalo: ${titulo}`}
                            className="carrito-item-img carrito-item-img-regalo"
                          />
                        )}
                        <span className="carrito-regalo-texto">REGALO</span>
                      </div>
                    ))}
                  </div>

                  <div className="carrito-item-info">
                    <h3>{item.title}</h3>
                    <ul className="carrito-item-specs">
                      {item.plataforma && <li>Plataforma: {item.plataforma}</li>}
                      {item.consola && <li>Consola/Launcher: {item.consola}</li>}
                      {item.tipo && <li>{item.tipo}: {item.opcion}</li>}
                      {item.idioma && <li>Idioma: {item.idioma}</li>}
                      {regalosItem.length > 0 && (
                        <li>
                          {regalosItem.length > 1 ? 'Regalos' : 'Regalo'}: {regalosItem.join(', ')}
                        </li>
                      )}
                      {Number.isFinite(pesoUnitario) && (
                        <li className="carrito-item-peso">
                          Peso: {formatearGB(pesoUnitario)}
                          {Number.isFinite(pesoRegalo) && Number.isFinite(pesoJuego) && (
                            <span className="carrito-item-peso-regalo">
                              {' '}(juego {formatearGB(pesoJuego)} +{' '}
                              {regalosItem.length > 1 ? 'regalos' : 'regalo'}{' '}
                              {formatearGB(pesoRegalo)})
                            </span>
                          )}
                          {item.cantidad > 1 && Number.isFinite(pesoLinea) && (
                            <span className="carrito-item-peso-cantidad">
                              {' '}× {item.cantidad} = <strong>{formatearGB(pesoLinea)}</strong>
                            </span>
                          )}
                        </li>
                      )}
                    </ul>
                    <p className="carrito-item-precio">
                      {tieneAhorro && (
                        <span className="carrito-item-precio-original">
                          {formatear(item.precioOriginalUSD)}
                        </span>
                      )}
                      {formatear(item.precioUSD)}
                    </p>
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
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="carrito-footer">
            <form className="carrito-cupon" onSubmit={manejarAplicarCupon}>
              {cupon ? (
                <div className="carrito-cupon-aplicado">
                  <div>
                    <strong>🏷️ Cupón {cupon.codigo}</strong>
                    <span>
                      {cupon.descripcion || etiquetaValorCupon(cupon)} · −{formatear(descuentoUSD)}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="carrito-cupon-quitar"
                    onClick={() => {
                      quitarCupon();
                      setErrorCupon('');
                    }}
                  >
                    Quitar
                  </button>
                </div>
              ) : (
                <>
                  <div className="carrito-cupon-fila">
                    <input
                      type="text"
                      value={codigoCupon}
                      onChange={(e) => {
                        setCodigoCupon(e.target.value.toUpperCase());
                        setErrorCupon('');
                      }}
                      placeholder="Código de cupón o promoción 2x1"
                      aria-label="Código de cupón"
                      disabled={validandoCupon}
                    />
                    <button type="submit" disabled={validandoCupon}>
                      {validandoCupon ? 'Validando…' : 'Aplicar'}
                    </button>
                  </div>
                  {errorCupon && (
                    <span className="carrito-cupon-error" role="alert">
                      ⚠️ {errorCupon}
                    </span>
                  )}
                </>
              )}
            </form>

            {mostrarBytes && (
              <div className={`carrito-bytes ${usarBytes ? 'carrito-bytes-activo' : ''}`}>
                <div className="carrito-bytes-cabecera">
                  <span className="carrito-bytes-titulo">🪙 Mis Bytes</span>
                  <span className="carrito-bytes-saldo">
                    Saldo: <strong>{formatearBytes(bytesDisponibles)}</strong>
                  </span>
                </div>
                {puedeUsarBytes ? (
                  <label className="carrito-bytes-check">
                    <input
                      type="checkbox"
                      checked={usarBytes}
                      onChange={(e) => setUsarBytes(e.target.checked)}
                    />
                    <span>
                      <strong>Usar mis Bytes en esta compra</strong>
                      <small>
                        {usarBytes
                          ? `Canjeas ${formatearBytes(bytesUsados)} Bytes y ahorras ${formatear(
                              descuentoBytesUSD
                            )}.`
                          : `Puedes ahorrar hasta ${formatear(
                              maxDescuentoBytesUSD
                            )} con tus Bytes.`}
                      </small>
                    </span>
                  </label>
                ) : (
                  <p className="carrito-bytes-aviso">
                    {bytesDisponibles > 0
                      ? 'Con este pedido no hay descuento canjeable por Bytes en este momento.'
                      : 'Aún no tienes Bytes acreditados. Gana Bytes con tus compras y el administrador los acreditará en tu perfil.'}
                  </p>
                )}
                {bytesGanadosEstimados > 0 && (
                  <p className="carrito-bytes-ganancia">
                    🎁 Con esta compra ganarás <strong>{formatearBytes(bytesGanadosEstimados)} Bytes</strong> al
                    verificarse el pago.
                  </p>
                )}
              </div>
            )}

            {mostrarDesglose && (
              <div className="carrito-desglose">
                {ahorroCatalogoUSD > 0 && (
                  <>
                    <div className="carrito-desglose-fila">
                      <span>Precio original</span>
                      <span>{formatear(subtotalOriginalUSD)}</span>
                    </div>
                    <div className="carrito-desglose-fila carrito-desglose-ahorro">
                      <span>Ahorro por promociones del catálogo</span>
                      <span>− {formatear(ahorroCatalogoUSD)}</span>
                    </div>
                  </>
                )}
                {descuentoUSD > 0 && (
                  <div className="carrito-desglose-fila carrito-desglose-ahorro">
                    <span>
                      Cupón {cupon?.codigo ? `(${cupon.codigo})` : ''}
                    </span>
                    <span>− {formatear(descuentoUSD)}</span>
                  </div>
                )}
                {descuentoBytesUSD > 0 && (
                  <div className="carrito-desglose-fila carrito-desglose-bytes">
                    <span>Bytes aplicados ({formatearBytes(bytesUsados)} Bytes)</span>
                    <span>− {formatear(descuentoBytesUSD)}</span>
                  </div>
                )}
              </div>
            )}

            <div className="carrito-total">
              <span>Total ({totalUnidades} {totalUnidades === 1 ? 'producto' : 'productos'}):</span>
              <div className="carrito-total-cifras">
                {mostrarDesglose && subtotalUSD !== totalUSD && (
                  <span className="carrito-total-subtotal">{formatear(subtotalUSD)}</span>
                )}
                <strong>{formatear(totalUSD)}</strong>
              </div>
            </div>
            <div className="carrito-peso-total">
              <span>Peso total en disco:</span>
              <strong>{formatearGB(totalGB)}</strong>
            </div>
            <button className="carrito-realizar" onClick={irACheckout}>
              Realizar compra
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CarritoModal;
