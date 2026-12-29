import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation, useNavigate } from 'react-router-dom';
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
//  - Cada pregunta abre una ventana flotante con la respuesta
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
  const navigate = useNavigate();
  const [datos, setDatos] = useState(() => normalizarPreguntasFrecuentes({}));
  const [activeId, setActiveId] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState('todas');
  const ultimoObjetivo = useRef('');
  const cerrarRef = useRef(null);
  const focoAnteriorRef = useRef(null);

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
    return undefined;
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

  const faqActiva = useMemo(
    () => faqs.find((faq) => faq.id === activeId) || null,
    [faqs, activeId]
  );
  const faqActivaId = faqActiva?.id || null;

  const cerrarModal = useCallback(() => {
    setActiveId(null);
    ultimoObjetivo.current = '';
    const params = new URLSearchParams(location.search || '');
    const teniaQueryFaq = params.has('faq');
    if (location.hash || teniaQueryFaq) {
      params.delete('faq');
      const query = params.toString();
      navigate(`${location.pathname}${query ? `?${query}` : ''}`, { replace: true });
    }
  }, [location.hash, location.search, location.pathname, navigate]);

  // Bloquea el scroll del fondo, cierra con Escape y gestiona el foco
  // mientras la ventana flotante de respuesta está abierta.
  useEffect(() => {
    if (!faqActivaId) return undefined;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const temporizador = setTimeout(() => {
      cerrarRef.current?.focus();
    }, 40);
    const alPulsarTecla = (e) => {
      if (e.key === 'Escape') cerrarModal();
    };
    document.addEventListener('keydown', alPulsarTecla);
    return () => {
      document.body.style.overflow = overflowAnterior;
      clearTimeout(temporizador);
      document.removeEventListener('keydown', alPulsarTecla);
      const anterior = focoAnteriorRef.current;
      focoAnteriorRef.current = null;
      if (anterior && document.body.contains(anterior)) {
        anterior.focus?.();
      }
    };
  }, [faqActivaId, cerrarModal]);

  const hayFiltros = Boolean(busqueda.trim()) || categoria !== 'todas';

  const limpiarFiltros = () => {
    setBusqueda('');
    setCategoria('todas');
  };

  const abrirModal = (id) => {
    focoAnteriorRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setActiveId(id);
  };

  const abrirBytes = () => {
    setCategoria('todas');
    setBusqueda('');
    abrirModal('bytes');
  };

  const urlSoporte = `https://wa.me/${String(WHATSAPP_EMPRESA).replace(/\D/g, '')}`;

  const modalFaq =
    faqActiva &&
    createPortal(
      <div
        className="faq-modal-fondo"
        role="presentation"
        onClick={(e) => {
          if (e.target === e.currentTarget) cerrarModal();
        }}
      >
        <div
          className="faq-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`faq-modal-titulo-${faqActiva.id}`}
        >
          <button
            ref={cerrarRef}
            type="button"
            className="faq-modal-cerrar"
            onClick={cerrarModal}
            aria-label="Cerrar respuesta"
          >
            ✕
          </button>

          <header className="faq-modal-cabecera">
            <span className="faq-modal-etiqueta">
              <span aria-hidden="true">
                {CATEGORIA_ICONO[faqActiva.categoria] || '📌'}
              </span>
              {CATEGORIA_LABEL[faqActiva.categoria] || 'Ayuda'}
            </span>
            <h2 id={`faq-modal-titulo-${faqActiva.id}`}>{faqActiva.question}</h2>
          </header>

          <div className="faq-modal-cuerpo">
            {parrafosDe(faqActiva).map((parrafo, i) => (
              <p key={i}>{parrafo}</p>
            ))}
          </div>

          <footer className="faq-modal-pie">
            <a
              className="faq-modal-whatsapp"
              href={urlSoporte}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span aria-hidden="true">💬</span> ¿Aún tienes dudas? Escríbenos por WhatsApp
            </a>
            <button type="button" className="faq-modal-cerrar-btn" onClick={cerrarModal}>
              Cerrar
            </button>
          </footer>
        </div>
      </div>,
      document.body
    );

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
              {lista.map((faq) => (
                <article key={faq.id} id={faq.id} className="faq-item">
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => abrirModal(faq.id)}
                    aria-haspopup="dialog"
                  >
                    <span className="faq-item-icono" aria-hidden="true">
                      {CATEGORIA_ICONO[faq.categoria] || '📌'}
                    </span>
                    <span className="faq-question-texto">
                      <span className="faq-etiqueta">
                        {CATEGORIA_LABEL[faq.categoria] || 'Ayuda'}
                      </span>
                      <span className="question-text">{faq.question}</span>
                    </span>
                    <span className="faq-flecha" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                        <path
                          d="M7 17L17 7M17 7H9M17 7V15"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>
                </article>
              ))}
            </div>
          )}
        </main>

        <div className="faq-inferior">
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
                <button type="button" className="faq-lateral-enlace" onClick={abrirBytes}>
                  Saber más sobre los Bytes →
                </button>
              )}
            </div>
          </section>
        </div>
      </div>

      {modalFaq}
    </div>
  );
};

export default PreguntasFrecuentes;
