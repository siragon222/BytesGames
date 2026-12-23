import React, { useState, useContext } from 'react';
import './Card.css'; // Importar el archivo CSS
import { useNavigate } from 'react-router-dom';
import { GameContext } from '../context/GameContext'; // Importar el contexto
import { CurrencyContext } from '../context/CurrencyContext'; // Import the CurrencyContext
import { tarjetaAgotada } from '../utils/stock';
import { textoPesosCard } from '../utils/pesoCard';

// Importar los SVG de las plataformas
import PC from '../assets/ConsolaCards/PC_Clasi.svg';
import PS5 from '../assets/ConsolaCards/PS5_Clasi.svg';
import PS4 from '../assets/ConsolaCards/PS4_Clasi.svg';
import PS3 from '../assets/ConsolaCards/PS3_clasi.svg';
import XBOX from '../assets/ConsolaCards/XBOX_Clasif.svg';
import PlaystationPlusLogo from '../assets/playstation-plus-logo.svg';
import IdiomaIngles from '../assets/idioma-ingles.svg';
import LazoRegalo from '../assets/Moñoregalo.webp';

// Mapeo de plataformas a SVG
const platformIcons = {
  'PC': PC,
  'PS5': PS5,
  'PS4': PS4,
  'PS3': PS3,
  'Xbox': XBOX,
};

const Card = ({ id, image, images, title, platforms, price, discount, nuevo, badge, PlystationPlus, stock, onButtonClick, language, regalo, enCombo = false, sizes, comboObjects }) => {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate(); // Hook para la navegación
  const { setSelectedGame } = useContext(GameContext); // Obtener setSelectedGame del contexto
  const { selectedCurrency } = useContext(CurrencyContext); // Get selectedCurrency from context

  // Convertir la cadena de plataformas en un array
  const platformList = (platforms || '').replace("Plataformas: ", "").split(', ').filter(Boolean);

  // Portadas que se muestran en la card. Los combos pasan varias
  // imágenes y se dibujan divididas en partes iguales.
  const coverImages = Array.isArray(images) && images.length > 0 ? images : (image ? [image] : []);
  const isCombo = coverImages.length > 1;

  // Peso de instalación (juego: sizes; combo: suma de sus juegos)
  const pesoTexto = textoPesosCard(sizes, comboObjects);

  // Calcular el precio con descuento
  const originalPrice = 0; // Price will be 0 as it's not being passed anymore
  const discountValue = discount ? parseFloat(discount.replace("%", "")) / 100 : 0;
  const discountedPrice = originalPrice * (1 - discountValue);

  // Función para manejar el clic en el botón
  const handleClick = () => {
    const encodedGameName = encodeURIComponent(title.replace(/\s+/g, '-')); // Codificar el título para la URL
    navigate(`/ver-detalles?q=${encodedGameName}`); // Navegar a la URL con el nombre del juego
  };

  return (
    <div 
      className="game-card-wrapper"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {language && language.includes('Ingles') && (
        <div className="ing-label">ING <img src={IdiomaIngles} alt="ING icon" className="ing-icon" /></div>
      )}
      <div 
        className={`game-card ${isHovered ? 'hovered' : ''}`}
      >
        {nuevo === 'si' && !badge && <div className="new-label">Nuevo</div>}
        {badge && <div className="new-label combo-label">{badge}</div>}
        {discount && <div className="discount-label">{discount}</div>}
        <div className={`image-container${isCombo ? ' combo-cover' : ''}`}>
          {isCombo ? (
            coverImages.map((cover, index) => (
              <img
                key={index}
                src={cover}
                alt={`${title} - portada ${index + 1}`}
                className="combo-cover-img"
              />
            ))
          ) : (
            <img src={image} alt={title} />
          )}
          {regalo === 'si' && (
            <>
              <img src={LazoRegalo} alt="" className="card-gift-ribbon" aria-hidden="true" />
              <div className="card-gift-label">
                {isCombo ? 'Incluye juego de regalo' : 'lléva uno de regalo'}
              </div>
            </>
          )}
          {PlystationPlus === 'si' && (
            <div className="square-overlay">
              <img src={PlaystationPlusLogo} alt="Playstation Plus" className="plus-logo" />
            </div>
          )}
          {tarjetaAgotada(stock, price) && !enCombo && (
            <div className="middle-square-overlay">AGOTADO</div>
          )}
        </div>
        <div className="card-details">
          <h3>{title}</h3>
          <p className="card-price-section">
            <span className="platform-icons">
              {platformList.map((platform, index) => (
                <img 
                  key={index} 
                  src={platformIcons[platform.trim()]} 
                  alt={platform} 
                  className="platform-icon"
                />
              ))}
            </span>
          </p>
          {(pesoTexto || isCombo || regalo === 'si') && (
            <p className="card-peso-line" title="Peso de instalación por consola">
              {pesoTexto || 'Peso no disponible'}
            </p>
          )}
        </div>
        <button 
          className="card-button"
          onClick={handleClick}
        >
          VER DETALLES
        </button>
      </div>
    </div>
  );
};

export default Card; 