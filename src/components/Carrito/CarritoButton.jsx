import React, { useContext, useState } from 'react';
import { createPortal } from 'react-dom';
import { CartContext } from '../../context/CartContext';
import CarritoModal from './CarritoModal';
import './Carrito.css';

// ============================================================
//  BOTON DEL CARRITO (icono + contador de productos)
//  Se coloca en el header. Al hacer clic abre la ventana
//  del carrito con todos los juegos y sus especificaciones.
//
//  NOTA: el panel se monta con createPortal en document.body
//  porque el header usa backdrop-filter, que crea un bloque
//  contenedor de posicion fixed y encogería el panel.
// ============================================================

const CarritoButton = () => {
  const { totalUnidades } = useContext(CartContext);
  const [abierto, setAbierto] = useState(false);

  return (
    <>
      <button
        className="carrito-icono"
        onClick={() => setAbierto(true)}
        aria-label="Abrir carrito"
        title="Carrito"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
        {totalUnidades > 0 && <span className="carrito-badge">{totalUnidades}</span>}
      </button>

      {abierto && createPortal(<CarritoModal onClose={() => setAbierto(false)} />, document.body)}
    </>
  );
};

export default CarritoButton;
