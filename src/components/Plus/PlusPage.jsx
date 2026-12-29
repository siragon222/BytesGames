import React from 'react';
import { useTarifasPlus } from '../../hooks/useTarifasPlus';
import { formatearPrecioUSD } from '../../services/tarifasPlus';
import PlusHero from './PlusHero';
import PlusPlans from './PlusPlans';
import PlusCatalog from './PlusCatalog';
import PreguntasFrecuentePlus from '../PreguntasFrecuentePlus/PreguntasFrecuentePlus';
import './PlusPage.css';

const PlusPage = () => {
  const { precios } = useTarifasPlus();

  const pasos = [
    {
      numero: '01',
      titulo: 'Elige tu plataforma',
      texto: `PS4 por ${formatearPrecioUSD(precios.ps4)}, PS5 por ${formatearPrecioUSD(
        precios.ps5
      )} o la licencia secundaria para PS4 y PS5 por ${formatearPrecioUSD(
        precios.secundaria
      )}.`,
    },
    {
      numero: '02',
      titulo: 'Añádela al carrito',
      texto: 'Usa el mismo carrito y checkout de BytesGames: datos, método de pago y factura por WhatsApp.',
    },
    {
      numero: '03',
      titulo: 'Activa y juega',
      texto: 'Entra al catálogo del Plus y descubre los juegos que van rotando mes a mes.',
    },
  ];

  const precioMinimo = Math.min(precios.ps4, precios.ps5, precios.secundaria);

  const bajarA = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="plus-page">
      <PlusHero />
      <PlusPlans precios={precios} />

      {/* ---------- Cómo funciona ---------- */}
      <section className="plus-pasos">
        <div className="plus-pasos-contenido">
          <header className="plus-seccion-cabecera">
            <span className="plus-eyebrow">ASÍ DE FÁCIL</span>
            <h2>Tu suscripción en 3 pasos</h2>
            <p>
              Sin formularios raros ni procesos nuevos: la membresía del Plus se compra
              exactamente igual que cualquier juego de la tienda.
            </p>
          </header>

          <div className="plus-pasos-grid">
            {pasos.map((paso) => (
              <article key={paso.numero} className="plus-paso">
                <span className="plus-paso-numero">{paso.numero}</span>
                <h3>{paso.titulo}</h3>
                <p>{paso.texto}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Comprar o suscribirse ---------- */}
      <section className="plus-elegir">
        <div className="plus-elegir-contenido">
          <header className="plus-seccion-cabecera">
            <span className="plus-eyebrow">¿QUÉ TE CONVIENE?</span>
            <h2>Comprar el juego o suscribirte al Plus</h2>
            <p>
              En BytesGames puedes hacer las dos cosas. Si un juego está en el catálogo del
              Plus y además lo tenemos en la tienda, tú decides cómo entrar a jugarlo.
            </p>
          </header>

          <div className="plus-elegir-grid">
            <article className="plus-elegir-card comprar">
              <h3>Comprar en BytesGames</h3>
              <ul>
                <li>Pagas una sola vez por la licencia del juego.</li>
                <li>Juegas sin depender de una suscripción activa.</li>
                <li>Precios de $0 a $14 según el título y la licencia.</li>
                <li>Mismo carrito, mismos métodos de pago y misma factura.</li>
              </ul>
              <button type="button" className="plus-elegir-boton" onClick={() => bajarA('catalogo-plus')}>
                Buscar mi juego
              </button>
            </article>

            <article className="plus-elegir-card suscribirse">
              <span className="plus-elegir-sello">640 JUEGOS</span>
              <h3>Suscribirte a PlayStation Plus</h3>
              <ul>
                <li>Acceso al catálogo oficial de 640 juegos de referencia.</li>
                <li>Los títulos rotan mes a mes: siempre hay algo nuevo.</li>
                <li>Incluye multijugador online, descuentos y nube.</li>
                <li>
                  Desde {formatearPrecioUSD(precioMinimo)} según el plan y la licencia que
                  elijas.
                </li>
              </ul>
              <button
                type="button"
                className="plus-elegir-boton"
                onClick={() => bajarA('membresias-plus')}
              >
                Elegir mi membresía
              </button>
            </article>
          </div>
        </div>
      </section>

      <PlusCatalog />

      <div className="plus-faq">
        <PreguntasFrecuentePlus />
      </div>
    </div>
  );
};

export default PlusPage;
