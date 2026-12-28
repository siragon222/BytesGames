import React, { useEffect, useRef, useState } from 'react';
import Card from '../Card'; // Import the Card component
import './OfertasSlider.css'; // Import the CSS file
import './OfertasGames.css'; // Import the OfertasGames CSS file
import Swiper from 'swiper'; // Import Swiper
import 'swiper/swiper-bundle.css'; // Import Swiper styles
import { useCatalogo } from '../../context/CatalogoContext';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import HeroButton from '../HeroButton/HeroButton'; // Import HeroButton
import { ofertaVigente } from '../../utils/discountDate';

const OfertasSlider = () => {
  const { games } = useCatalogo();
  // Filtra las ofertas con porcentaje o vigentes por fecha de finalización
  const gamesWithDiscount = games.filter(
    game => game.discount !== "" || ofertaVigente(game.discountDate)
  );

  // Parsea el descuento a un número y ordena de mayor a menor, luego toma los primeros 8
  const filteredGames = gamesWithDiscount.sort((a, b) => {
    const discountA = parseFloat((a.discount || "0").replace("%", "")) || 0;
    const discountB = parseFloat((b.discount || "0").replace("%", "")) || 0;
    return discountB - discountA; // Sort in descending order
  }).slice(0, 8);

  // Referencias para los botones y Swiper
  const swiperRef = useRef(null);
  const nextButtonRef = useRef(null);
  const prevButtonRef = useRef(null);
  const sectionRef = useRef(null); // Ref for the section to observe
  const [isVisible, setIsVisible] = useState(false); // State to control animation, set to false initially for scroll trigger
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate(); // Initialize useNavigate

  // Check if device is mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Observe visibility only on desktop
  useEffect(() => {
    if (isMobile) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [isMobile]);

  // Inicializa Swiper
  useEffect(() => {
    // Sin ofertas no se renderiza el slider, así que no hay nada que inicializar
    if (filteredGames.length === 0) return;

    const swiper = new Swiper(".ofertas-slide-content", {
      slidesPerView: 2,
      spaceBetween: 25,
      loop: true,
      speed: 1000,
      effect: 'slide',
      pagination: {
        el: ".ofertas-swiper-pagination",
        clickable: true,
        dynamicBullets: true,
      },
      navigation: {
        nextEl: ".ofertas-swiper-button-next",
        prevEl: ".ofertas-swiper-button-prev",
      },
      breakpoints: {
        0: {
          slidesPerView: 1,
        },
        520: {
          slidesPerView: 2,
        },
        950: {
          slidesPerView: 2,
        },
        1200: {
          slidesPerView: 2,
        },
      },
    });

    // Guarda la instancia de Swiper en la referencia
    swiperRef.current = swiper;

    // Configura un intervalo para cambiar los slides automáticamente
    const autoplayInterval = setInterval(() => {
      if (swiperRef.current) {
        swiperRef.current.slideNext();
      }
    }, 2000); // Cambia el slide cada 1 segundo

    // Limpia el intervalo y la instancia de Swiper al desmontar el componente
    return () => {
      clearInterval(autoplayInterval);
      swiper.destroy();
    };
  }, [filteredGames]); // Reinicializa Swiper cuando cambia la lista de juegos filtrados

  // Manejadores para los botones
  const handleNext = () => {
    if (swiperRef.current) {
      swiperRef.current.slideNext();
    }
  };

  const handlePrev = () => {
    if (swiperRef.current) {
      swiperRef.current.slidePrev();
    }
  };

  const handleMasOfertasClick = () => {
    navigate('/ResultSearch?sortBy=conDescuento');
  };

  // Si no hay ofertas activas no se muestra la sección
  if (filteredGames.length === 0) return null;

  return (
    <div className={`ofertas-slider-background ${isVisible ? 'animate-visible' : ''}`} ref={sectionRef}>
      <h2 className="slider-title">
        <span className="ultimas-text">Últimas</span>
        <strong>Ofertas</strong>
      </h2>
      <div className="slide-container ofertas-slide-container swiper">
        <div className="ofertas-slide-content">
          <div className="card-wrapper swiper-wrapper">
            {filteredGames.map((game) => (
              <div key={game.id} className="card swiper-slide">
                <Card
                  id={game.id}
                  image={game.image}
                  title={game.title}
                  platforms={game.platforms}
                  genre={game.genre}
                  price={game.price}
                  discount={game.discount}
                  nuevo={game.nuevo}
                  PlystationPlus={game.PlystationPlus}
                  stock={game.stock}
                  language={game.Lenguaje} /* Pass the language prop */
                  regalo={game.regalo}
                  cantidadRegalos={game.cantidadRegalos}
                  sizes={game.sizes}
                  comboObjects={game.comboObjects}
                  images={game.comboImages}
                  onButtonClick={() => console.log(`View details for ${game.title}`)}
                />
              </div>
            ))}
          </div>
        </div>

        <div
          className="ofertas-swiper-button-next swiper-navBtn"
          onClick={handleNext}
          ref={nextButtonRef}
        ></div>
        <div
          className="ofertas-swiper-button-prev swiper-navBtn"
          onClick={handlePrev}
          ref={prevButtonRef}
        ></div>
        <div className="ofertas-swiper-pagination"></div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
        <HeroButton buttonText="MAS OFERTAS" onClick={handleMasOfertasClick} />
      </div>
    </div>
  );
};

export default OfertasSlider;
