import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { WHATSAPP_EMPRESA } from '../../config/pagos';
import {
  CATEGORIAS_FAQ,
  normalizarPreguntasFrecuentes,
  suscribirPreguntasFrecuentes,
} from '../../services/preguntasFrecuentes';
import './PreguntasFrecuentes.css';

// ============================================================
//  PREGUNTAS FRECUENTES (CENTRO DE AYUDA)
//  - Contenido dinámico desde configuracion/preguntasFrecuentes
//  - Búsqueda por texto (sin distinguir acentos/mayúsculas)
//  - Filtros por categoría
//  - Deep-links: #/PreguntasFrecuentes#<id> o ?faq=<id>
// ============================================================

const CATEGORIA_ICONO = {
  todas: '✨',
  licencias: '🎮',
  descargas: '⬇️',
  pedidos: '🧾',
  pagos: '💳',
  reembolsos: '↩️',
  playstation: '🟦',
};

const CATEGORIA_LABEL = CATEGORIAS_FAQ.reduce((mapa, categoria) => {
  mapa[categoria.id] = categoria.label;
  return mapa;
}, {});

const normalizarTexto = (texto) =>
  String(texto || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

const parrafosDe = (faq) => {
  if (Array.isArray(faq?.answer)) return faq.answer.filter(Boolean);
  return String(faq?.answer || '')
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
};

const PreguntasFrecuentes = () => {
  const location = useLocation();
  const [datos, setDatos] = useState(() => normalizarPreguntasFrecuentes({}));
  const [activeId, setActiveId] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState('todas');
  const ultimoObjetivo = useRef('');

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
    () => (datos.general || []).filter((item) => item.activo !== false),
    [datos]
  );

  const categoriasDisponibles = useMemo(() => {
    const presentes = new Set(faqs.map((faq) => faq.categoria));
    return CATEGORIAS_FAQ.filter(
      (item) => item.id === 'todas' || presentes.has(item.id)
    );
  }, [faqs]);

  const conteoPorCategoria = useMemo(() => {
    const conteo = {};
    faqs.forEach((faq) => {
      conteo[faq.categoria] = (conteo[faq.categoria] || 0) + 1;
    });
    return conteo;
  }, [faqs]);

  // Deep-link por hash (#id) o por query (?faq=id)
  useEffect(() => {
    const hashId = decodeURIComponent((location.hash || '').replace(/^#/, '')).trim();
    const queryId = String(new URLSearchParams(location.search || '').get('faq') || '').trim();
    const objetivo = hashId || queryId;
    if (!objetivo) {
      ultimoObjetivo.current = '';
      return undefined;
    }
    if (ultimoObjetivo.current === objetivo) return undefined;
    const faq = faqs.find((item) => item.id === objetivo);
    if (!faq) return undefined;
    ultimoObjetivo.current = objetivo;
    setCategoria('todas');
    setBusqueda('');
    setActiveId(faq.id);
    const temporizador = setTimeout(() => {
      const elemento = document.getElementById(faq.id);
      if (elemento) {
        elemento.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 160);
    return () => clearTimeout(temporizador);
  }, [location.hash, location.search, faqs]);

  const lista = useMemo(() => {
    const tokens = normalizarTexto(busqueda).split(/\s+/).filter(Boolean);
    return faqs.filter((faq) => {
      if (categoria !== 'todas' && faq.categoria !== categoria) return false;
      if (!tokens.length) return true;
      const texto = normalizarTexto(
        [
          faq.question,
          ...parrafosDe(faq),
          ...(faq.keywords || []),
          CATEGORIA_LABEL[faq.categoria] || '',
        ].join(' ')
      );
      return tokens.every((token) => texto.includes(token));
    });
  }, [faqs, busqueda, categoria]);

  const hayFiltros = Boolean(busqueda.trim()) || categoria !== 'todas';

  const limpiarFiltros = () => {
    setBusqueda('');
    setCategoria('todas');
  };

  const alternar = (id) => {
    setActiveId((actual) => (actual === id ? null : id));
  };

  const urlSoporte = `https://wa.me/${String(WHATSAPP_EMPRESA).replace(/\D/g, '')}`;

  return (
    <div className="faq-pagina">
      <div className="faq-container">
        <header className="faq-hero">
          <div className="faq-hero-texto">
            <span className="faq-eyebrow">
              <span aria-hidden="true">💬</span> Centro de ayuda BytesGames
            </span>
            <h1>
              ¿En qué podemos <span>ayudarte</span>?
            </h1>
            <p className="faq-intro">
              Todo lo que necesitas saber sobre cuentas, licencias, descargas, pagos, cupones,
              Bytes, entregas y reembolsos. Encuentra tu respuesta en segundos.
            </p>
          </div>

          <div className="faq-buscador">
            <span className="faq-buscador-icono" aria-hidden="true">
              🔎
            </span>
            <input
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Busca tu duda: cómo pagar, cupones, reembolsos, PS4, PC…"
              aria-label="Buscar en preguntas frecuentes"
            />
            {busqueda && (
              <button
                type="button"
                className="faq-buscador-limpiar"
                onClick={() => setBusqueda('')}
                aria-label="Limpiar búsqueda"
              >
                ✕
              </button>
            )}
          </div>

          <div className="faq-hero-datos">
            <div className="faq-hero-dato">
              <strong>{faqs.length}</strong>
              <span>respuestas publicadas</span>
            </div>
            <div className="faq-hero-dato">
              <strong>{categoriasDisponibles.length - 1}</strong>
              <span>categorías de ayuda</span>
            </div>
            <div className="faq-hero-dato">
              <strong>Soporte</strong>
              <span>atención por WhatsApp</span>
            </div>
          </div>
        </header>

        <div className="faq-categorias" role="tablist" aria-label="Categorías de ayuda">
          {categoriasDisponibles.map((item) => {
            const activa = categoria === item.id;
            const cantidad =
              item.id === 'todas' ? faqs.length : conteoPorCategoria[item.id] || 0;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activa}
                className={`faq-categoria ${activa ? 'faq-categoria-activa' : ''}`}
                onClick={() => setCategoria(item.id)}
              >
                <span className="faq-categoria-icono" aria-hidden="true">
                  {CATEGORIA_ICONO[item.id] || '📌'}
                </span>
                <span className="faq-categoria-texto">{item.label}</span>
                <span className="faq-categoria-conteo">{cantidad}</span>
              </button>
            );
          })}
        </div>

        <div className="faq-layout">
          <main className="faq-principal">
            <div className="faq-resultados">
              <span>
                {hayFiltros ? 'Resultados' : 'Todas las preguntas'}:{' '}
                <strong>{lista.length}</strong>{' '}
                {lista.length === 1 ? 'pregunta' : 'preguntas'}
                {hayFiltros ? ` de ${faqs.length}` : ''}
              </span>
              {hayFiltros && (
                <button type="button" className="faq-limpiar" onClick={limpiarFiltros}>
                  ✕ Limpiar filtros
                </button>
              )}
            </div>

            {lista.length === 0 ? (
              <div className="faq-vacio">
                <span className="faq-vacio-icono" aria-hidden="true">
                  🔎
                </span>
                <h3>No encontramos preguntas con esa búsqueda</h3>
                <p>Prueba con otras palabras, cambia de categoría o escríbenos por WhatsApp.</p>
                <button
                  type="button"
                  className="faq-limpiar faq-limpiar-grande"
                  onClick={limpiarFiltros}
                >
                  Ver todas las preguntas
                </button>
              </div>
            ) : (
              <div className="faq-list">
                {lista.map((faq, indice) => {
                  const abierta = activeId === faq.id;
                  const parrafos = parrafosDe(faq);
                  return (
                    <article
                      key={faq.id}
                      id={faq.id}
                      className={`faq-item ${abierta ? 'faq-item-abierta' : ''}`}
                    >
                      <button
                        type="button"
                        className="faq-question"
                        onClick={() => alternar(faq.id)}
                        aria-expanded={abierta}
                        aria-controls={`${faq.id}-respuesta`}
                      >
                        <span className="faq-numero" aria-hidden="true">
                          {String(indice + 1).padStart(2, '0')}
                        </span>
                        <span className="faq-question-texto">
                          <span className="faq-etiqueta">
                            {CATEGORIA_ICONO[faq.categoria] || '📌'}{' '}
                            {CATEGORIA_LABEL[faq.categoria] || 'Ayuda'}
                          </span>
                          <span className="question-text">{faq.question}</span>
                        </span>
                        <span className={`faq-flecha ${abierta ? 'faq-flecha-abierta' : ''}`} aria-hidden="true">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                            <path
                              d="M6 9l6 6 6-6"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </button>
                      {abierta && (
                        <div className="faq-answer" id={`${faq.id}-respuesta`}>
                          {parrafos.map((parrafo, i) => (
                            <p key={i}>{parrafo}</p>
                          ))}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </main>

          <aside className="faq-lateral">
            <section className="faq-ayuda">
              <span className="faq-ayuda-icono" aria-hidden="true">
                💬
              </span>
              <strong>¿No encontraste lo que buscabas?</strong>
              <p>
                Escríbenos por WhatsApp con tu número de pedido o tu consulta y te atenderemos lo
                antes posible.
              </p>
              <a
                className="faq-ayuda-btn"
                href={urlSoporte}
                target="_blank"
                rel="noopener noreferrer"
              >
                Escribir por WhatsApp
              </a>
            </section>

            <section className="faq-lateral-bloque">
              <h3>Explora por tema</h3>
              <ul className="faq-lateral-lista">
                {categoriasDisponibles
                  .filter((item) => item.id !== 'todas')
                  .map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        className={categoria === item.id ? 'faq-lateral-activo' : ''}
                        onClick={() => {
                          setCategoria(item.id);
                          setBusqueda('');
                          setActiveId(null);
                        }}
                      >
                        <span>
                          {CATEGORIA_ICONO[item.id] || '📌'} {item.label}
                        </span>
                        <em>{conteoPorCategoria[item.id] || 0}</em>
                      </button>
                    </li>
                  ))}
              </ul>
            </section>

            <section className="faq-lateral-bloque faq-lateral-bytes">
              <span className="faq-lateral-bytes-icono" aria-hidden="true">
                🪙
              </span>
              <div>
                <strong>Gana Bytes con tus compras</strong>
                <p>
                  Cada pedido suma Bytes a tu perfil. Úsalos cuando quieras o acumúlalos para tu
                  próxima compra.
                </p>
                {faqs.some((faq) => faq.id === 'bytes') && (
                  <button
                    type="button"
                    className="faq-lateral-enlace"
                    onClick={() => {
                      setCategoria('todas');
                      setBusqueda('');
                      setActiveId('bytes');
                      setTimeout(() => {
                        const el = document.getElementById('bytes');
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }, 80);
                    }}
                  >
                    Saber más sobre los Bytes →
                  </button>
                )}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default PreguntasFrecuentes;
