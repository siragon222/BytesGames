import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { CurrencyContext } from '../../context/CurrencyContext';
import { obtenerPortadaRegalo } from '../../utils/regalos';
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
//  permite quitar productos y ver la sumatoria en la moneda
//  seleccionada. El boton "Realizar compra" lleva al proceso
//  en 3 partes: Carrito / Tus datos / Listo
// ============================================================

const CarritoModal = ({ onClose }) => {
  const { items, removeItem, updateCantidad, totalUSD, totalUnidades, totalGB } = useContext(CartContext);
  const { selectedCurrency } = useContext(CurrencyContext);
  const navigate = useNavigate();

  const formatear = (usd) =>
    `${selectedCurrency.symbol}${(usd * selectedCurrency.factor).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const irACheckout = () => {
    onClose();
    navigate('/carrito');
  };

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
              const portadaRegalo = item.regalo ? obtenerPortadaRegalo(item.regalo) : '';
              const pesoJuego = resolverPesoItem(item);
              const pesoRegalo = resolverPesoRegaloItem(item);
              const pesoUnitario = resolverPesoUnitarioItem(item);
              const pesoLinea = pesoTotalItem(item);
              return (
              <div className="carrito-item" key={item.key}>
                <div className="carrito-item-portadas">
                  <img src={item.image} alt={item.title} className="carrito-item-img" />
                  {item.regalo && (
                    <div className="carrito-item-regalo">
                      {portadaRegalo && (
                        <img
                          src={portadaRegalo}
                          alt={`Regalo: ${item.regalo}`}
                          className="carrito-item-img carrito-item-img-regalo"
                        />
                      )}
                      <span className="carrito-regalo-texto">REGALO</span>
                    </div>
                  )}
                </div>

                <div className="carrito-item-info">
                  <h3>{item.title}</h3>
                  <ul className="carrito-item-specs">
                    {item.plataforma && <li>Plataforma: {item.plataforma}</li>}
                    {item.consola && <li>Consola/Launcher: {item.consola}</li>}
                    {item.tipo && <li>{item.tipo}: {item.opcion}</li>}
                    {item.idioma && <li>Idioma: {item.idioma}</li>}
                    {item.regalo && <li>Regalo: {item.regalo}</li>}
                    {Number.isFinite(pesoUnitario) && (
                      <li className="carrito-item-peso">
                        Peso: {formatearGB(pesoUnitario)}
                        {Number.isFinite(pesoRegalo) && Number.isFinite(pesoJuego) && (
                          <span className="carrito-item-peso-regalo">
                            {' '}(juego {formatearGB(pesoJuego)} + regalo {formatearGB(pesoRegalo)})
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
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="carrito-footer">
            <div className="carrito-total">
              <span>Total ({totalUnidades} {totalUnidades === 1 ? 'producto' : 'productos'}):</span>
              <strong>{formatear(totalUSD)}</strong>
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
