import React, { useMemo } from 'react';
import { games } from '../../WebLinks/DataBaseGames/GameDatabase';
import { plusCatalog } from '../../WebLinks/DataBaseGames/PlusCatalog';
import { construirCatalogo, rutaDetalles } from './plusUtils';
import { useNavigate } from 'react-router-dom';
import plusLogo from '../../assets/playstation-plus.svg';
import './PlusHero.css';

const PlusHero = () => {
  const navigate = useNavigate();
  const catalogo = useMemo(() => construirCatalogo(games, plusCatalog), []);

  // Portadas reales para el collage: juegos del Plus que además
  // están a la venta en BytesGames.
  const portadas = useMemo(
    () =>
      catalogo
        .filter((juego) => juego.enTienda)
        .sort((a, b) => a.ordenDestacado - b.ordenDestacado)
        .slice(0, 6),
    [catalogo]
  );

  const ticker = useMemo(
    () =>
      [...catalogo]
        .sort((a, b) => a.ordenDestacado - b.ordenDestacado)
        .slice(0, 26)
        .map((juego) => juego.title),
    [catalogo]
  );

  const bajarA = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="plus-hero">
      <div className="plus-hero-fondo" aria-hidden="true">
        <span className="plus-forma forma-triangulo">△</span>
        <span className="plus-forma forma-circulo">○</span>
        <span className="plus-forma forma-equis">×</span>
        <span className="plus-forma forma-cuadrado">□</span>
      </div>

      <div className="plus-hero-contenido">
        <div className="plus-hero-texto">
          <span className="plus-eyebrow">PLAYSTATION PLUS · BYTESGAMES</span>
          <img src={plusLogo} alt="PlayStation Plus" className="plus-hero-logo" />
          <h1>
            <span>640 juegos</span>.
            <br />
            Una sola suscripción.
          </h1>
          <p>
            El catálogo oficial del Plus en un mismo lugar: juegos que rotan mes a mes,
            multijugador online, descuentos exclusivos y partidas guardadas en la nube.
            Si un juego está en el Plus <strong>y</strong> en nuestra tienda, lo verás marcado.
          </p>

          <div className="plus-hero-acciones">
            <button type="button" className="plus-boton-primario" onClick={() => bajarA('catalogo-plus')}>
              Ver los 640 juegos
            </button>
            <button type="button" className="plus-boton-secundario" onClick={() => bajarA('membresias-plus')}>
              Elegir mi membresía
            </button>
          </div>

          <ul className="plus-hero-datos">
            <li>
              <strong>{plusCatalog.length}</strong>
              <span>juegos de referencia</span>
            </li>
            <li>
              <strong>12</strong>
              <span>rotaciones al año</span>
            </li>
            <li>
              <strong>PS4 · PS5</strong>
              <span>en una sola cuenta</span>
            </li>
          </ul>
        </div>

        <div className="plus-hero-collage" aria-label="Juegos destacados del catálogo">
          {portadas.map((juego, i) => (
            <button
              key={juego.id}
              type="button"
              className={`plus-collage-item item-${i + 1}`}
              onClick={() => navigate(rutaDetalles(juego.enTienda.title))}
              title={juego.title}
            >
              <img src={juego.enTienda.image} alt={juego.title} />
              <span>{juego.title}</span>
            </button>
          ))}
          <div className="plus-collage-sello">
            <span>640</span>
            <small>juegos</small>
          </div>
        </div>
      </div>

      <div className="plus-ticker" aria-hidden="true">
        <div className="plus-ticker-pista">
          {[...ticker, ...ticker].map((titulo, i) => (
            <span key={`${titulo}-${i}`}>
              {titulo}
              <i>◆</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlusHero;
