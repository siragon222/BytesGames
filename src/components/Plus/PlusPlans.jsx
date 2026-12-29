import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { CurrencyContext } from '../../context/CurrencyContext';
import { PRECIOS_PLUS_POR_DEFECTO } from '../../services/tarifasPlus';
import plusLogo from '../../assets/playstation-plus-logo2.svg';
import './PlusPlans.css';

const PLANES = [
  {
    id: 'ps4',
    nombre: 'PlayStation Plus PS4',
    consola: 'PS4',
    plataforma: 'PS4',
    licencia: 'Principal',
    etiqueta: 'Para tu PS4',
    ventajas: [
      'Acceso al catálogo de juegos del Plus',
      'Multijugador online en PS4',
      'Juegos mensuales y descuentos exclusivos',
      'Partidas guardadas en la nube',
    ],
  },
  {
    id: 'ps5',
    nombre: 'PlayStation Plus PS5',
    consola: 'PS5',
    plataforma: 'PS5',
    licencia: 'Principal',
    etiqueta: 'La más elegida',
    recomendado: true,
    ventajas: [
      'Acceso al catálogo de juegos del Plus',
      'Multijugador online en PS5',
      'Juegos mensuales y descuentos exclusivos',
      'Partidas guardadas en la nube',
    ],
  },
  {
    id: 'secundaria',
    nombre: 'PlayStation Plus Secundaria',
    consola: 'PS4 y PS5',
    plataforma: 'PS4, PS5',
    licencia: 'Secundaria',
    etiqueta: 'Ahorra compartiendo',
    ventajas: [
      'Licencia secundaria para PS4 y PS5',
      'Perfecta para una segunda consola',
      'Compatible con el catálogo del Plus',
      'Se activa junto a una cuenta principal',
    ],
  },
];

const precioVigente = (plan, precios) => {
  const valor = Number(precios?.[plan.id]);
  return Number.isFinite(valor) && valor > 0
    ? valor
    : PRECIOS_PLUS_POR_DEFECTO[plan.id];
};

const PlusPlans = ({ precios } = {}) => {
  const { addItem } = useContext(CartContext);
  const { selectedCurrency } = useContext(CurrencyContext);
  const [anadido, setAnadido] = useState(null);

  const planes = PLANES.map((plan) => ({
    ...plan,
    precio: precioVigente(plan, precios),
  }));

  const formatear = (usd) =>
    `${selectedCurrency.symbol}${(usd * selectedCurrency.factor).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const agregarAlCarrito = (plan) => {
    addItem({
      key: `plus|${plan.consola}|${plan.licencia}`,
      gameId: `plus-${plan.id}`,
      title: `PlayStation Plus (${plan.consola})`,
      image: plusLogo,
      plataforma: plan.plataforma,
      consola: plan.consola,
      tipo: 'Licencia',
      opcion: plan.licencia,
      idioma: '',
      regalo: '',
      precioUSD: plan.precio,
      precioOriginalUSD: plan.precio,
    });
    setAnadido(plan.id);
  };

  return (
    <section className="plus-planes" id="membresias-plus">
      <div className="plus-planes-contenido">
        <header className="plus-seccion-cabecera">
          <span className="plus-eyebrow">MEMBRESÍAS</span>
          <h2>Elige cómo quieres jugar</h2>
          <p>
            Tres formas de entrar al catálogo del Plus. Tu compra se agrega al carrito de
            BytesGames con el mismo proceso de siempre: datos, método de pago y factura por
            WhatsApp.
          </p>
        </header>

        <div className="plus-planes-grid">
          {planes.map((plan) => (
            <article
              key={plan.id}
              className={`plus-plan ${plan.recomendado ? 'recomendado' : ''}`}
            >
              {plan.recomendado && <span className="plus-plan-cinta">RECOMENDADA</span>}

              <div className="plus-plan-top">
                <span className="plus-plan-etiqueta">{plan.etiqueta}</span>
                <h3>{plan.nombre}</h3>
                <div className="plus-plan-precio">
                  <strong>{formatear(plan.precio)}</strong>
                  {selectedCurrency.code !== 'USD' && (
                    <small>{plan.precio} USD</small>
                  )}
                </div>
                <div className="plus-plan-chips">
                  <span>{plan.consola}</span>
                  <span>Licencia {plan.licencia.toLowerCase()}</span>
                </div>
              </div>

              <ul className="plus-plan-ventajas">
                {plan.ventajas.map((ventaja) => (
                  <li key={ventaja}>
                    <span aria-hidden="true">✓</span>
                    {ventaja}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="plus-plan-boton"
                onClick={() => agregarAlCarrito(plan)}
              >
                Añadir al carrito
              </button>

              {anadido === plan.id && (
                <div className="plus-plan-confirmacion" role="status">
                  <span>✓ Añadido al carrito</span>
                  <Link to="/carrito">Ir al carrito →</Link>
                </div>
              )}
            </article>
          ))}
        </div>

        <p className="plus-planes-nota">
          Precios en dólares (USD) y se convierten a la moneda que elijas en el header.
          ¿Dudas con tu licencia? Escríbenos por WhatsApp antes de comprar.
        </p>
      </div>
    </section>
  );
};

export default PlusPlans;
