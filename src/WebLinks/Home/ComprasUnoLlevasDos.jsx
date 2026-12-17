import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ComprasUnoLlevasDos.css';

// ============================================================
//  APARTADO DE REGALOS (8$) en la landing.
//  Copy de venta centrado en regalos/juegos de regalo (sin
//  lenguaje de 2x1 o 1x2) y sin contar cuántos hay (el stock
//  varía). El botón usa la misma estética que el .hero-button
//  de la web y abre la tienda filtrada por precio 8$.
// ============================================================

const ComprasUnoLlevasDos = () => {
  const navigate = useNavigate();

  // Abre la tienda mostrando solo los productos que cuestan 8$.
  const verRegalos8 = () => {
    navigate('/ResultSearch?tipo=combo&precio=8');
  };

  return (
    <section className="compras-1-llevas-2">
      <div className="compras-fondo" aria-hidden="true">
        <span className="compras-forma f1">★</span>
        <span className="compras-forma f2">◆</span>
        <span className="compras-forma f3">✦</span>
      </div>

      <div className="compras-contenido">
        <span className="compras-eyebrow">REGALOS EXCLUSIVOS · SOLO EN LA WEB</span>
        <h2>
          REGALOS QUE NO VAS A QUERER <em>REGALAR</em>
        </h2>
        <div className="compras-precio">
          por <strong>8$</strong>
        </div>
        <p className="compras-descripcion">
          Sagas completas, trilogías y mundos abiertos envueltos y listos para
          estrenar: cada regalo trae <strong>juegos enteros</strong> con todo su
          DLC para PS4 y PS5.{' '}
          <span className="compras-mas">Cuando se acaba el stock, se acabó.</span>
        </p>
        <ul className="compras-lista">
          <li>
            <span aria-hidden="true">✓</span> Los regalos rotan según el stock:
            nunca sabes cuáles te van a tocar
          </li>
          <li>
            <span aria-hidden="true">✓</span> Juegos 100% originales con todo su
            contenido descargable
          </li>
          <li>
            <span aria-hidden="true">✓</span> Licencia Principal para PS4 y PS5 ·
            activación inmediata
          </li>
        </ul>
        <button type="button" className="compras-boton" onClick={verRegalos8}>
          VER LOS REGALOS DE 8$ →
        </button>
      </div>
    </section>
  );
};

export default ComprasUnoLlevasDos;
