import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ComprasUnoLlevasDos.css';

// ============================================================
//  APARTADO "COMPRAS 1 Y LLEVAS 2" (8$) en la landing.
//  Copy de venta: sin contar cuántos combos hay (el stock
//  varía) y con curiosidad para entrar. El botón usa la
//  misma estética que el .hero-button de la web.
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
        <span className="compras-eyebrow">OFERTA EXCLUSIVA · SOLO EN LA WEB</span>
        <h2>
          PAGA <em>1</em>, LLÉVATE <em>2</em>
        </h2>
        <div className="compras-precio">
          por <strong>8$</strong>
        </div>
        <p className="compras-descripcion">
          Sagas completas, trilogías y mundos abiertos a un precio que no verás
          en ningún otro sitio: cada combo junta <strong>2 juegos enteros</strong>{' '}
          con todos sus DLC bajo una sola licencia para PS4 y PS5.{' '}
          <span className="compras-mas">Cuando se acaba el stock, se acabó.</span>
        </p>
        <ul className="compras-lista">
          <li>
            <span aria-hidden="true">✓</span> Los combos rotan según el stock:
            nunca sabes cuáles te van a tocar
          </li>
          <li>
            <span aria-hidden="true">✓</span> Cada combo: 2 juegos completos con
            todo su contenido descargable
          </li>
          <li>
            <span aria-hidden="true">✓</span> Licencia Principal para PS4 y PS5 ·
            activación inmediata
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
