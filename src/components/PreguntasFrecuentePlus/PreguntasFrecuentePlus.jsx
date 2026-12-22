import React, { useState } from 'react';
import './PreguntasFrecuentePlus.css';

const PreguntasFrecuentePlus = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: '¿Qué es PlayStation Plus?',
      answer:
        'PlayStation Plus es el servicio de suscripción de PlayStation: te da acceso a un catálogo de juegos que rota mes a mes, multijugador online, descuentos exclusivos y almacenamiento en la nube para tus partidas guardadas.',
    },
    {
      question: '¿Cuánto cuesta PlayStation Plus en BytesGames?',
      answer:
        'Tenemos tres precios: PS4 por $9, PS5 por $14 y la licencia secundaria para PS4 y PS5 por $7. Los precios están en dólares y se convierten a la moneda que elijas en el header de la web.',
    },
    {
      question: '¿Cuál es la diferencia entre licencia principal y secundaria?',
      answer:
        'La licencia principal se activa en tu consola y tu cuenta como cuenta principal. La licencia secundaria está pensada para una segunda consola o para compartir con otra cuenta: es la opción más económica y también funciona en PS4 y PS5.',
    },
    {
      question: '¿Cómo compro mi membresía del Plus?',
      answer:
        'Elige el plan en esta página y pulsa «Añadir al carrito». La membresía entra al mismo carrito de BytesGames: completas tus datos, eliges el método de pago y envías la factura por WhatsApp, igual que con cualquier juego.',
    },
    {
      question: '¿Los 640 juegos del catálogo son para siempre?',
      answer:
        'No. El catálogo de PlayStation Plus rota mes a mes: unos juegos entran y otros salen. La lista de esta página es la lista oficial de 640 títulos del catálogo y puede cambiar sin previo aviso.',
    },
    {
      question: '¿Puedo jugar online sin PlayStation Plus?',
      answer:
        'Para la mayoría de los juegos multijugador online en consolas PlayStation se necesita una suscripción activa a PlayStation Plus. Los juegos free-to-play son la excepción más común.',
    },
    {
      question: '¿Qué pasa si un juego está en el Plus y también en la tienda?',
      answer:
        'Lo marcamos con «EN BYTESGAMES + PLUS». Puedes comprarlo en la tienda para tener acceso a su licencia sin depender de la suscripción, o jugarlo con tu membresía del Plus mientras esté en el catálogo.',
    },
    {
      question: '¿Qué sucede con los juegos si cancelo mi suscripción?',
      answer:
        'Si cancelas la suscripción pierdes el acceso a los juegos descargados desde los catálogos del Plus (Extra y Premium). Los juegos que hayas comprado por separado en BytesGames siguen siendo tuyos.',
    },
  ];

  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq-plus-container">
      <h1>Preguntas Frecuentes sobre PlayStation Plus</h1>
      <div className="faq-plus-list">
        {faqs.map((faq, index) => (
          <div key={index} className="faq-plus-item">
            <div className="faq-plus-question" onClick={() => handleToggle(index)}>
              <span className="question-plus-text">{faq.question}</span>
              <span className={`arrow-plus ${activeIndex === index ? 'up' : 'down'}`}></span>
            </div>
            {activeIndex === index && (
              <div className="faq-plus-answer">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PreguntasFrecuentePlus; 