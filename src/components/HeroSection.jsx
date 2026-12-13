import React from 'react';
import './HeroSection.css';
import HeroButton from './HeroButton/HeroButton'; // Import the new HeroButton component

const HeroSection = ({ title, description, buttonText, backgroundImage, backgroundPositionMobile, svgImage, svgWidth, svgHeight, overlayColor, titleColor, descriptionColor, textShadow, onButtonClick }) => {
  return (
    <section 
      className="hero-section"
      style={{
        '--bg-image': `url(${backgroundImage})`,
        '--bg-position-mobile': backgroundPositionMobile || 'center center', // Default to center if not provided
        '--overlay-color': overlayColor || 'rgba(0, 0, 0, 1)', // Default to black if not provided
        // Sombra suave bajo el texto: hace que se lea aunque el arte
        // detras tenga zonas claras (fotos de personas, cielo, etc.)
        '--hero-text-shadow': textShadow || '0 2px 14px rgba(0, 0, 0, 0.55)',
      }}
    >
      <div className="hero-text-content">
        {svgImage && <img src={svgImage} alt="Hero SVG" className="hero-svg" style={{ width: svgWidth, height: svgHeight }} />}
        <h1 className="hero-title" style={{ color: titleColor }}>{title}</h1>
        <p className="hero-description" style={{ color: descriptionColor }}>{description}</p>
      </div>
      <HeroButton buttonText={buttonText} onClick={onButtonClick} /> {/* Use the new HeroButton component */}
    </section>
  );
};

export default HeroSection;