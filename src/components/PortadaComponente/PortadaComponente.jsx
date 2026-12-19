import React from 'react';
import './PortadaComponente.css'; // Asegúrate de crear este archivo para los estilos

const PortadaComponente = ({ imagenUrl, agotado = false }) => {
  if (!imagenUrl) {
    return <div className="portada-container portada-loading"></div>; // Or a loading spinner
  }

  return (
    <div className="portada-container">
      <img src={imagenUrl} alt="Portada" className="portada-imagen" />
      {agotado && (
        <div className="portada-agotado-overlay">
          <span>AGOTADO</span>
        </div>
      )}
    </div>
  );
};

export default PortadaComponente;
