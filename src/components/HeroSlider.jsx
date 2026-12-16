import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import HeroSection from './HeroSection';
import heroImage3 from '../assets/hero-image-3.jpg';
import heroGta from '../assets/hero-gta6.webp'; // Imagen del hero de GTA VI
import gtavi from '../assets/gtavi.svg'; // Logo de GTA VI
import heroFc27 from '../assets/hero-fc27.webp'; // Imagen del hero de EA SPORTS FC 27
import fc27 from '../assets/fc27.svg'; // Logo de EA SPORTS FC 27
import playstationPlusLogo from '../assets/playstation-plus.svg'; // Import the SVG

const slides = [
  {
    id: 1,
    title: '¡Vice City te espera!',
    description: 'Roba, huye y domina las calles de Vice City. La nueva entrega de Rockstar ya está disponible en BytesGames para PS5.',
    buttonText: '¡VER EL JUEGO!',
    backgroundImage: heroGta,
    backgroundPositionMobile: '80% -10%', // El sujeto (los personajes) queda en el centro-derecha
    svgImage: gtavi, // Logo de GTA VI
    svgWidth: '210px', // Ancho del logo (es casi cuadrado, por eso mas bajo que el de FC26)
    svgHeight: 'auto', // Define height for the SVG
    overlayColor: 'rgba(22, 10, 45, 0.72)', // Morado oscuro a juego con el atardecer de la imagen
    titleColor: '#ffffff', // White color for title
    descriptionColor: '#ffffff', // White color for description
    path: '/ver-detalles?q=Grand-Theft-Auto-VI', // Ficha del juego dentro del sitio
  },
  {
    id: 2,
    title: '¡El fútbol nunca fue tan real!',
    description: 'EA SPORTS FC 27 llega a BytesGames con nueva física de balón, inteligencia artificial renovada, ligas y equipos oficiales y los modos Carrera y Ultimate Team. Disponible para PS4 y PS5.',
    buttonText: '¡VER EL JUEGO!',
    backgroundImage: heroFc27,
    backgroundPositionMobile: '70% center', // El jugador (Mbappé) queda visible en pantallas verticales
    svgImage: fc27, // Logo de EA SPORTS FC 27
    svgWidth: '300px', // Logo ancho y bajo (relación aprox. 4:1)
    svgHeight: 'auto', // Define height for the SVG
    overlayColor: 'rgba(5, 14, 34, 0.85)', // Azul oscuro a juego con la portada, garantiza contraste del texto
    titleColor: '#ffffff', // White color for title
    descriptionColor: '#ffffff', // White color for description
    path: '/ver-detalles?q=FIFA-27', // Ficha de EA SPORTS FC 27 (listado como FIFA 27)
  },
    {
    id: 3,
    title: 'Únete Ahora',
    description: 'Explora nuevas experiencias con los tres planes de PlayStation Plus, que ofrecen acceso a pruebas de juegos y a una amplia selección de juegos y clásicos.',
    buttonText: 'Explorar Catálogo',
    backgroundImage: heroImage3,
    backgroundPositionMobile: '80% -10%', // Example: adjust as needed, using previous mobile position
    svgImage: playstationPlusLogo, // Pass the SVG to this slide
    svgWidth: '350px', // Define width for the SVG
    svgHeight: 'auto', // Define height for the SVG
    overlayColor: 'rgba(197, 196, 204, 0.7)', // Slightly transparent black overlay
    titleColor: '#000000', // Black color for title
    descriptionColor: '#333333', // Dark grey for description
    textShadow: 'none', // Texto oscuro sobre fondo claro: sin sombra
    path: '/playstation-plus', // Página del catálogo y membresías de PS Plus
  },
  
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();
  const intervalRef = React.useRef(null); // Create a ref to store the interval ID

  const nextSlide = () => {
    // El cambio de slide se anima solo con el CSS (opacity + transform)
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const resetInterval = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(nextSlide, 4000);
  };

  // --------------------------------------------------------
  //  Desplazamiento por el CAMINO MAS CORTO.
  //  Sin esto, al pasar del ultimo slide al primero el nuevo
  //  entraria desde la izquierda (como si se retrocediera).
  //  Con esto siempre entra por la derecha y sale por la
  //  izquierda, igual que en el resto de transiciones, por lo
  //  que el ciclo se ve continuo.
  // --------------------------------------------------------
  const desplazamiento = (index) => {
    const total = slides.length;
    let d = index - currentSlide;
    if (d > total / 2) d -= total;
    if (d < -total / 2) d += total;
    return d;
  };

  useEffect(() => {
    resetInterval(); // Initial setup of the interval
    return () => clearInterval(intervalRef.current); // Cleanup on unmount
  }, []);

  return (
    <div style={{ position: 'relative', overflow: 'hidden', width: '100%', height: '90vh' }}>
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            opacity: currentSlide === index ? 1 : 0, // Control opacity directly
            transition: 'opacity 0.7s ease-in-out, transform 0.7s ease-in-out', // Smoother transition
            transform: `translateX(${desplazamiento(index) * 100}%)`, // Camino mas corto: la transicion nunca "regresa"
            pointerEvents: currentSlide === index ? 'auto' : 'none', // Enable/disable clicks
            zIndex: currentSlide === index ? 1 : 0, // Ensure active slide is on top
          }}
        >
          <HeroSection
            title={slide.title}
            description={slide.description}
            buttonText={slide.buttonText}
            backgroundImage={slide.backgroundImage}
            backgroundPositionMobile={slide.backgroundPositionMobile} // Pass the new prop
            svgImage={slide.svgImage} // Pass the SVG to HeroSection
            svgWidth={slide.svgWidth} // Pass svgWidth to HeroSection
            svgHeight={slide.svgHeight} // Pass svgHeight to HeroSection
            overlayColor={slide.overlayColor} // Pass overlayColor to HeroSection
            titleColor={slide.titleColor} // Pass titleColor to HeroSection
            descriptionColor={slide.descriptionColor} // Pass descriptionColor to HeroSection
            onButtonClick={slide.path ? () => navigate(slide.path) : undefined} // Use slide.path for navigation
          />
        </div>
      ))}

      {/* Puntos de navegación */}
      <div
        style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '6px',
          zIndex: 2, // Ensure navigation dots are on top
        }}
      >
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentSlide(index);
              resetInterval(); // Reset the interval on click
            }}
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: currentSlide === index ? '#fff' : 'rgba(255, 81, 81, 0.91)',
              border: 'none',
              cursor: 'pointer',
              transition: 'background-color 0.3s ease',
              padding: '0',
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;