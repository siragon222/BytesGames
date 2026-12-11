import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import './TrailerModal.css';

// ============================================================
//  MODAL FLOTANTE DEL TRAILER
//  Reproduce el video de YouTube dentro de la propia página
//  (iframe) sin salir de la web. Se monta en document.body
//  con createPortal para evitar problemas de contenedores
//  con backdrop-filter (como el header).
//
//  - Clic fuera del video o botón ✕ para cerrar
//  - Tecla ESC para cerrar
//  - Scroll de la página bloqueado mientras está abierto
// ============================================================

const TrailerModal = ({ titulo, videoId, searchUrl, onClose }) => {
  // Bloquear scroll del body mientras el modal está abierto
  useEffect(() => {
    const scrollOriginal = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const manejarTecla = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', manejarTecla);

    return () => {
      document.body.style.overflow = scrollOriginal;
      document.removeEventListener('keydown', manejarTecla);
    };
  }, [onClose]);

  // URL de embed: prioriza el ID del video; si no hay, usa la búsqueda
  // (la búsqueda no se puede incrustar, así que se abre en nueva pestaña)
  const embedUrl = videoId
    ? `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`
    : null;

  return createPortal(
    <div className="trailer-overlay" onClick={onClose}>
      <div
        className="trailer-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`Trailer: ${titulo}`}
      >
        <div className="trailer-modal-header">
          <h3 className="trailer-modal-titulo">🎬 {titulo}</h3>
          <button className="trailer-modal-cerrar" onClick={onClose} aria-label="Cerrar trailer">
            ✕
          </button>
        </div>

        <div className="trailer-modal-video">
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title={`Trailer de ${titulo}`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          ) : (
            <div className="trailer-sin-video">
              <p>No se pudo cargar el video dentro de la página.</p>
              <a href={searchUrl} target="_blank" rel="noopener noreferrer">
                Ver en YouTube ↗
              </a>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default TrailerModal;
