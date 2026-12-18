import React from 'react';
import { useNavigate } from 'react-router-dom';
import LazoRegalo from '../../assets/Moñoregalo.webp';
import './ComprasUnoLlevasDos.css';

// ============================================================
//  APARTADO DE REGALOS en la landing.
//  Copy compacto centrado en regalos/juegos de regalo (sin
//  lenguaje de 2x1 o 1x2, sin contar cuántos hay y sin hacer
//  hincapié en el precio). Diseño en tres columnas: cajas de
//  regalo flotando en los laterales e info resumida en el
//  centro. El botón usa la estética del .hero-button y abre la
//  tienda filtrada por precio.
// ============================================================

const CajaRegalo = ({ clase }) => (
  <div className={`regalo-caja ${clase}`}>
    <span className="regalo-tapa" />
    <span className="regalo-cinta cinta-v" />
    <span className="regalo-cinta cinta-h" />
    <img src={LazoRegalo} alt="" className="regalo-moño" />
  </div>
);

const ComprasUnoLlevasDos = () => {
  const navigate = useNavigate();

  // Abre la tienda mostrando solo los productos de la promoción.
  const verRegalos = () => {
    navigate('/ResultSearch?precio=8');
  };

  return (
    <section className="compras-1-llevas-2">
      <div className="compras-fondo" aria-hidden="true">
        <span className="compras-chispa c1">✦</span>
        <span className="compras-chispa c2">✦</span>
        <span className="compras-chispa c3">✦</span>
        <span className="compras-chispa c4">✧</span>
        <span className="compras-chispa c5">✧</span>
      </div>

      <div className="compras-contenido">
        {/* ---------- Lateral izquierdo: cajas de regalo ---------- */}
        <div className="compras-lado izquierda" aria-hidden="true">
          <CajaRegalo clase="grande" />
          <CajaRegalo clase="pequena" />
          <span className="regalo-destello d1">★</span>
          <span className="regalo-destello d2">✦</span>
        </div>

        {/* ---------- Centro: información resumida ---------- */}
        <div className="compras-texto">
          <span className="compras-eyebrow">REGALOS EXCLUSIVOS · SOLO EN LA WEB</span>
          <h2>
            REGALOS QUE NO VAS A QUERER <em>REGALAR</em>
          </h2>
          <p className="compras-descripcion">
            Elige un juego, añádelo al carrito y{' '}
            <strong>escoge tú mismo tu regalo</strong> entre los disponibles:
            sagas completas y mundos abiertos con <strong>todo su DLC</strong>{' '}
            para PS4 y PS5.
          </p>
          <ul className="compras-lista">
            <li>
              <span aria-hidden="true">✓</span> Tú eliges cada regalo
            </li>
            <li>
              <span aria-hidden="true">✓</span> 100% originales con todo su DLC
            </li>
            <li>
              <span aria-hidden="true">✓</span> Licencia Principal PS4 y PS5
            </li>
          </ul>
          <button type="button" className="compras-boton" onClick={verRegalos}>
            VER CATALOGO DE REGALOS
          </button>
          <span className="compras-nota">Stock limitado · cuando se acaba, se acaba</span>
        </div>

        {/* ---------- Lateral derecho: cajas de regalo ---------- */}
        <div className="compras-lado derecha" aria-hidden="true">
          <CajaRegalo clase="mediana" />
          <CajaRegalo clase="mini" />
          <span className="regalo-destello d3">★</span>
          <span className="regalo-destello d4">✦</span>
        </div>
      </div>
    </section>
  );
};

export default ComprasUnoLlevasDos;
