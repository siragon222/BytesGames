import React, { useEffect, useMemo, useState } from 'react';
import {
  normalizarPreguntasFrecuentes,
  suscribirPreguntasFrecuentes,
} from '../../services/preguntasFrecuentes';
import './PreguntasFrecuentePlus.css';

// ============================================================
//  PREGUNTAS FRECUENTES DE PLAYSTATION PLUS
//  Se leen en tiempo real desde configuracion/preguntasFrecuentes
//  (array "plus") y se pueden editar desde el panel de gestión.
// ============================================================

const parrafosDe = (answer) => {
  if (Array.isArray(answer)) return answer.filter(Boolean);
  return String(answer || '')
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
};

const PreguntasFrecuentePlus = () => {
  const [datos, setDatos] = useState(() => normalizarPreguntasFrecuentes({}));
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    let activo = true;
    const baja = suscribirPreguntasFrecuentes(
      (nuevos) => {
        if (activo) setDatos(nuevos);
      },
      () => {
        /* Si falla la lectura pública se mantienen las preguntas por defecto */
      }
    );
    return () => {
      activo = false;
      if (typeof baja === 'function') baja();
    };
  }, []);

  const faqs = useMemo(
    () => (datos.plus || []).filter((item) => item.activo !== false),
    [datos]
  );

  const handleToggle = (id) => {
    setActiveId((actual) => (actual === id ? null : id));
  };

  return (
    <div className="faq-plus-container">
      <div className="faq-plus-encabezado">
        <span className="faq-plus-eyebrow">
          <span aria-hidden="true">🎮</span> Ayuda PlayStation Plus
        </span>
        <h1>Preguntas Frecuentes sobre PlayStation Plus</h1>
        <p className="faq-plus-intro">
          Resolvemos tus dudas sobre planes, licencias, catálogo y compras del servicio
          PlayStation Plus en BytesGames.
        </p>
      </div>

      {faqs.length === 0 ? (
        <div className="faq-plus-vacio">
          <span aria-hidden="true">💬</span>
          <p>
            Por ahora no hay preguntas publicadas. Escríbenos por WhatsApp y con gusto te ayudamos.
          </p>
        </div>
      ) : (
        <div className="faq-plus-list">
          {faqs.map((faq, index) => {
            const abierta = activeId === faq.id;
            const parrafos = parrafosDe(faq.answer);
            return (
              <div
                key={faq.id || index}
                className={`faq-plus-item ${abierta ? 'faq-plus-item-abierta' : ''}`}
              >
                <button
                  type="button"
                  className="faq-plus-question"
                  onClick={() => handleToggle(faq.id)}
                  aria-expanded={abierta}
                  aria-controls={`${faq.id}-respuesta-plus`}
                >
                  <span className="faq-plus-numero" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="question-plus-text">{faq.question}</span>
                  <span className={`arrow-plus ${abierta ? 'up' : 'down'}`} aria-hidden="true" />
                </button>
                {abierta && (
                  <div className="faq-plus-answer" id={`${faq.id}-respuesta-plus`}>
                    {parrafos.map((parrafo, i) => (
                      <p key={i}>{parrafo}</p>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default PreguntasFrecuentePlus;
