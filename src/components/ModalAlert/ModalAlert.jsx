import React from 'react';
import { createPortal } from 'react-dom';
import './ModalAlert.css';

// La alerta se dibuja en un portal sobre document.body para que siempre
// sea una ventana flotante por encima de toda la página (aunque el
// componente que la invoca esté dentro de contenedores con transform).
const ModalAlert = ({ message, onClose }) => {
  return createPortal(
    <div
      className="modal-overlay"
      role="alertdialog"
      aria-modal="true"
      aria-live="polite"
      onClick={(e) => {
        if (e.target === e.currentTarget && onClose) onClose();
      }}
    >
      <div className="modal-content">
        <p>{message}</p>
        <button type="button" onClick={onClose}>Cerrar</button>
      </div>
    </div>,
    document.body
  );
};

export default ModalAlert;
