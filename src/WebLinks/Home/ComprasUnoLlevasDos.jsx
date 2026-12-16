import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ComprasUnoLlevasDos.css';

// ============================================================
//  APARTADO "COMPRAS 1 Y LLEVAS 2" (por 8$) en la landing.
//  Promociona el combo 903: Tomb Raider: Definitive Survivor
//  Trilogy + BioShock 2 Remastered.
// ============================================================

const TITULO_COMBO = 'COMPRAS 1 Y LLEVAS 2 (Tomb Raider + BioShock)';

const ComprasUnoLlevasDos = () => {
  const navigate = useNavigate();

  // Misma convención de URL que usa Card para abrir la ficha.
  const irAlCombo = () => {
    navigate(`/ver-detalles?q=${encodeURIComponent(TITULO_COMBO.replace(/\s+/g, '-'))}`);
  };

  return (
    <section className="compras-1-llevas-2">
      <div className="compras-fondo" aria-hidden="true">
        <span className="compras-forma f1">1</span>
        <span className="compras-forma f2">2</span>
        <span className="compras-forma f3">◆</span>
      </div>

      <div className="compras-contenido">
        <div className="compras-texto">
          <span className="compras-eyebrow">OFERTA EXCLUSIVA DE LA WEB</span>
          <h2>
            COMPRAS <em>1</em> Y LLEVAS <em>2</em>
          </h2>
          <div className="compras-precio">
            por <strong>8$</strong>
          </div>
          <p className="compras-descripcion">
            Tomb Raider: Definitive Survivor Trilogy <span className="compras-mas">+</span>{' '}
            BioShock 2 Remastered
          </p>
          <ul className="compras-lista">
            <li>
              <span aria-hidden="true">✓</span> La trilogía completa de Lara Croft (3 juegos con
              todos sus DLC)
            </li>
            <li>
              <span aria-hidden="true">✓</span> BioShock 2 Remastered en alta definición
            </li>
            <li>
              <span aria-hidden="true">✓</span> Licencia principal y secundaria para PS4 y PS5
            </li>
          </ul>
          <button type="button" className="compras-boton" onClick={irAlCombo}>
            VER EL COMBO →
          </button>
        </div>

        <div className="compras-artes" aria-hidden="true">
          <div className="compras-arte arte-tomb">
            <span className="arte-small">DEFINITIVE SURVIVOR TRILOGY</span>
            <strong>TOMB<br />RAIDER</strong>
            <span className="arte-tag">3 JUEGOS</span>
          </div>
          <div className="compras-union">+</div>
          <div className="compras-arte arte-bioshock">
            <span className="arte-small">REMASTERED</span>
            <strong>BioShock<br />2</strong>
            <span className="arte-tag">HD</span>
          </div>
          <div className="compras-sello">
            <strong>1</strong>
            <small>por 8$</small>
            <strong>2</strong>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComprasUnoLlevasDos;
