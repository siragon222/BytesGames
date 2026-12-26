import React, { useContext, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import CarritoModal from './CarritoModal';
import './Carrito.css';

// ============================================================
//  BOTON DEL CARRITO FLOTANTE (esquina inferior derecha)
//  Se monta con createPortal en document.body para que su
//  posicion fixed no quede encerrada por el header (que usa
//  backdrop-filter y crea un bloque contenedor).
//  Al hacer clic abre la ventana del carrito con todos los
//  juegos y sus especificaciones.
// ============================================================

const CarritoButton = () => {
  const { totalUnidades } = useContext(CartContext);
  const { usuario } = useAuth();
  const { pathname } = useLocation();
  const [abierto, setAbierto] = useState(false);

  // No se muestra en la pantalla de acceso, en el checkout ni en la pasarela/factura
  const rutasOcultas = ['/carrito', '/pasarela-pago', '/pago-exitoso', '/pago-resultado'];
  if (!usuario || rutasOcultas.includes(pathname)) return null;

  return createPortal(
    <>
      <button
        className="carrito-flotante"
        onClick={() => setAbierto(true)}
        aria-label="Abrir carrito"
        title="Carrito"
      >
        <svg
          width="26"
          height="26"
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

      {abierto && <CarritoModal onClose={() => setAbierto(false)} />}
    </>,
    document.body
  );
};

export default CarritoButton;
