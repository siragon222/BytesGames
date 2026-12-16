import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ComprasUnoLlevasDos.css';

// ============================================================
//  APARTADO "COMPRAS 1 Y LLEVAS 2" (8$) en la landing.
//  El título invita a ver los juegos que están a 8$ y el
//  botón abre la tienda filtrada por los combos de 8$.
// ============================================================

const ComprasUnoLlevasDos = () => {
  const navigate = useNavigate();

  // Abre la tienda mostrando solo los combos que cuestan 8$.
  const verCombos8 = () => {
    navigate('/ResultSearch?tipo=combo&precio=8');
  };

  return (
    <section className="compras-1-llevas-2">
      <div className="compras-fondo" aria-hidden="true">
        <span className="compras-forma f1">1</span>
        <span className="compras-forma f2">2</span>
        <span className="compras-forma f3">◆</span>
      </div>

      <div className="compras-contenido">
        <span className="compras-eyebrow">OFERTA EXCLUSIVA DE LA WEB</span>
        <h2>
          COMPRAS <em>1</em> Y LLEVAS <em>2</em>
        </h2>
        <div className="compras-precio">
          por <strong>8$</strong>
        </div>
        <p className="compras-descripcion">
          Mira <strong>todos los juegos</strong> que están a{' '}
          <span className="compras-mas">8$</span> ahora mismo: cada combo incluye{' '}
          <strong>2 juegos</strong> con licencia principal y secundaria para PS4 y PS5.
        </p>
        <ul className="compras-lista">
          <li>
            <span aria-hidden="true">✓</span> 4 combos disponibles · 8 juegos en total
          </li>
          <li>
            <span aria-hidden="true">✓</span> Compras 1 y llevas 2 en cada combo
          </li>
          <li>
            <span aria-hidden="true">✓</span> Licencia principal y secundaria para PS4 y PS5
          </li>
        </ul>
        <button type="button" className="compras-boton" onClick={verCombos8}>
          VER LOS COMBOS DE 8$ →
        </button>
      </div>
    </section>
  );
};

export default ComprasUnoLlevasDos;
