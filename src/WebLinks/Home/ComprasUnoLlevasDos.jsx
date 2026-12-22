import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ComprasUnoLlevasDos.css';

// ============================================================
//  APARTADO DE REGALOS en la landing.
//  Copy compacto centrado en regalos/juegos de regalo (sin
//  lenguaje de 2x1 o 1x2, sin contar cuántos hay y sin hacer
//  hincapié en el precio). Diseño en tres columnas: una
//  ilustración de regalo estática en los laterales e info
//  resumida en el centro. El botón usa la estética del
//  .hero-button y abre la tienda filtrada por precio.
// ============================================================

const IlustracionRegalo = ({ className, idPrefijo }) => (
  <svg
    className={className}
    viewBox="0 0 240 270"
    role="presentation"
    focusable="false"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id={`${idPrefijo}-caja`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ff3b3b" />
        <stop offset="55%" stopColor="#e50914" />
        <stop offset="100%" stopColor="#8f0007" />
      </linearGradient>
      <linearGradient id={`${idPrefijo}-tapa`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ff5a5a" />
        <stop offset="100%" stopColor="#c40009" />
      </linearGradient>
      <linearGradient id={`${idPrefijo}-cinta`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="50%" stopColor="#f3f3f3" />
        <stop offset="100%" stopColor="#ffffff" />
      </linearGradient>
    </defs>

    {/* Sombra */}
    <ellipse cx="120" cy="246" rx="88" ry="13" fill="rgba(0, 0, 0, 0.5)" />

    {/* Caja */}
    <rect x="36" y="112" width="168" height="128" rx="10" fill={`url(#${idPrefijo}-caja)`} />
    <rect x="48" y="118" width="18" height="116" rx="9" fill="rgba(255, 255, 255, 0.12)" />

    {/* Tapa */}
    <rect x="28" y="92" width="184" height="34" rx="8" fill={`url(#${idPrefijo}-tapa)`} />
    <rect x="36" y="98" width="168" height="5" rx="2.5" fill="rgba(255, 255, 255, 0.28)" />

    {/* Cintas */}
    <rect x="108" y="92" width="24" height="148" fill={`url(#${idPrefijo}-cinta)`} />
    <rect x="36" y="156" width="168" height="22" fill={`url(#${idPrefijo}-cinta)`} />

    {/* Moño */}
    <path
      d="M120 94 C90 94 60 80 62 56 C64 36 94 36 110 56 C116 64 119 78 120 94 Z"
      fill="#ffffff"
    />
    <path
      d="M120 94 C150 94 180 80 178 56 C176 36 146 36 130 56 C124 64 121 78 120 94 Z"
      fill="#f4f4f4"
    />
    <path
      d="M119 92 C106 74 88 52 72 54 C64 55 64 66 76 72 C90 79 106 86 119 92 Z"
      fill="#ffdada"
      opacity="0.65"
    />
    <path
      d="M121 92 C134 74 152 52 168 54 C176 55 176 66 164 72 C150 79 134 86 121 92 Z"
      fill="#ffdada"
      opacity="0.65"
    />
    <rect x="108" y="84" width="24" height="20" rx="7" fill="#e50914" />
    <rect x="112" y="88" width="7" height="12" rx="3.5" fill="rgba(255, 255, 255, 0.45)" />
  </svg>
);

const ComprasUnoLlevasDos = () => {
  const navigate = useNavigate();

  // Abre la tienda mostrando solo los productos de la promoción.
  const verRegalos = () => {
    navigate('/ResultSearch?precio=8');
  };

  return (
    <section className="compras-1-llevas-2">
      <div className="compras-contenido">
        {/* ---------- Lateral izquierdo: regalo ---------- */}
        <div className="compras-lado izquierda" aria-hidden="true">
          <IlustracionRegalo className="regalo-ilustracion" idPrefijo="regalo-izq" />
        </div>

        {/* ---------- Centro: información resumida ---------- */}
        <div className="compras-texto">
          <span className="compras-eyebrow">REGALOS EXCLUSIVOS · SOLO EN LA WEB</span>
          <h2>
            ELIGE TU JUEGO Y LLÉVATE UN <em>REGALO</em>
          </h2>
          <p className="compras-descripcion">
            Elige un juego, añádelo al carrito y{' '}
            <strong>escoge tú mismo tu regalo</strong> entre los disponibles:
            sagas completas y mundos abiertos para tu consola.
          </p>
          <ul className="compras-lista">
            <li>
              <span aria-hidden="true">✓</span> Tú eliges cada regalo
            </li>
            <li>
              <span aria-hidden="true">✓</span> 100% originales
            </li>
            <li>
              <span aria-hidden="true">✓</span> Licencia para tu consola
            </li>
          </ul>
          <button type="button" className="compras-boton" onClick={verRegalos}>
            VER CATALOGO DE REGALOS
          </button>
        </div>

        {/* ---------- Lateral derecho: regalo ---------- */}
        <div className="compras-lado derecha" aria-hidden="true">
          <IlustracionRegalo
            className="regalo-ilustracion regalo-ilustracion--derecha"
            idPrefijo="regalo-der"
          />
        </div>
      </div>
    </section>
  );
};

export default ComprasUnoLlevasDos;
