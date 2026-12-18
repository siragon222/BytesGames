import React from 'react';
import { useNavigate } from 'react-router-dom';
import LazoRegalo from '../../assets/Moñoregalo.webp';
import './ComprasUnoLlevasDos.css';

// ============================================================
//  APARTADO DE REGALOS en la landing.
//  Copy de venta centrado en regalos/juegos de regalo (sin
//  lenguaje de 2x1 o 1x2, sin contar cuántos hay y sin hacer
//  hincapié en el precio). Diseño en dos columnas: info a la
//  izquierda y cajas de regalo flotando a la derecha. El botón
//  usa la estética del .hero-button y abre la tienda filtrada.
// ============================================================

const ComprasUnoLlevasDos = () => {
  const navigate = useNavigate();

  // Abre la tienda mostrando solo los productos de la promoción.
  const verRegalos = () => {
    navigate('/ResultSearch?tipo=combo&precio=8');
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
        {/* ---------- Columna izquierda: información ---------- */}
        <div className="compras-texto">
          <span className="compras-eyebrow">REGALOS EXCLUSIVOS · SOLO EN LA WEB</span>
          <h2>
            REGALOS QUE NO VAS A QUERER <em>REGALAR</em>
          </h2>
          <p className="compras-descripcion">
            Elige un juego, añádelo al carrito y{' '}
            <strong>escoge tú mismo tu regalo</strong> entre todos los
            disponibles: sagas completas, trilogías y mundos abiertos con{' '}
            <strong>todo su DLC</strong>, listos para estrenar en PS4 y PS5.{' '}
            <span className="compras-mas">
              Cuando se acaba el stock, se acabó.
            </span>
          </p>
          <ul className="compras-lista">
            <li>
              <span aria-hidden="true">✓</span> Tú seleccionas cada regalo
              individualmente antes de confirmar la compra
            </li>
            <li>
              <span aria-hidden="true">✓</span> Juegos 100% originales con
              todo su contenido descargable
            </li>
            <li>
              <span aria-hidden="true">✓</span> Licencia Principal para PS4 y
              PS5 · activación inmediata
            </li>
            <li>
              <span aria-hidden="true">✓</span> Los regalos rotan según el
              stock: nunca sabes cuáles te van a tocar
            </li>
          </ul>
          <button type="button" className="compras-boton" onClick={verRegalos}>
            VER LOS REGALOS →
          </button>
        </div>

        {/* ---------- Columna derecha: cajas de regalo flotando ---------- */}
        <div className="compras-regalos" aria-hidden="true">
          <div className="regalo-caja grande">
            <span className="regalo-tapa" />
            <span className="regalo-cinta cinta-v" />
            <span className="regalo-cinta cinta-h" />
            <img src={LazoRegalo} alt="" className="regalo-moño" />
          </div>
          <div className="regalo-caja mediana">
            <span className="regalo-tapa" />
            <span className="regalo-cinta cinta-v" />
            <span className="regalo-cinta cinta-h" />
            <img src={LazoRegalo} alt="" className="regalo-moño" />
          </div>
          <div className="regalo-caja pequena">
            <span className="regalo-tapa" />
            <span className="regalo-cinta cinta-v" />
            <span className="regalo-cinta cinta-h" />
            <img src={LazoRegalo} alt="" className="regalo-moño" />
          </div>
          <span className="regalo-destello d1">★</span>
          <span className="regalo-destello d2">✦</span>
          <span className="regalo-destello d3">★</span>
        </div>
      </div>
    </section>
  );
};

export default ComprasUnoLlevasDos;
