import React, { useState, useContext, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './SeleccionaComponente.css'; // Importar el archivo CSS para estilos
import PlayStationIcon from '../../assets/playstation.svg';
import XboxIcon from '../../assets/xbox.svg';
import PcIcon from '../../assets/pc.svg';
import PlayStationPlusIcon from '../../assets/playstation-plus-logo2.svg';
import MandoFailSearch from '../../assets/mando_fail_seach.svg'; // Import the new SVG
import BuyIcon from '../../assets/buy.svg'; // Import the buy SVG
import { CurrencyContext } from '../../context/CurrencyContext';
import Countdown from '../Countdown'; // Import the new Countdown component
import { useNavigate } from 'react-router-dom';
import { useCatalogo } from '../../context/CatalogoContext';
import ModalAlert from '../ModalAlert/ModalAlert'; // Import the new ModalAlert component
import { useCart } from '../../context/CartContext'; // Carrito de compras
import TrailerModal from '../TrailerModal/TrailerModal'; // Reproductor flotante de trailers
import ValoracionEstrellas from '../ValoracionEstrellas/ValoracionEstrellas'; // Valoración con estrellas
import { MOSTRAR_VALORACIONES } from '../../config/valoraciones'; // Interruptor de valoraciones
import { detalleAgotado, bloqueAgotado, productoAgotado } from '../../utils/stock';
import { ofertaVigente } from '../../utils/discountDate';
import { obtenerPesoGB, obtenerPesosProducto, formatearGB } from '../../utils/peso';

const SeleccionaComponente = ({ game, onConsoleSelect, onGiftGameSelect }) => { // Recibir game como prop y add onConsoleSelect prop
  const { games, combos } = useCatalogo();
  const [selectedPlatform, setSelectedPlatform] = useState(null);
  const [selectedPlayStationConsole, setSelectedPlayStationConsole] = useState(null); // New state for specific PlayStation consoles
  const [selectedXboxConsole, setSelectedXboxConsole] = useState(null); // New state for specific Xbox consoles
  const [selectedPcLauncher, setSelectedPcLauncher] = useState(null); // New state for specific PC launchers
  const [selectedEdition, setSelectedEdition] = useState('');
  const [selectedLicense, setSelectedLicense] = useState('');
  const { selectedCurrency } = useContext(CurrencyContext);
  const [selectedGiftGames, setSelectedGiftGames] = useState([]); // IDs de los juegos de regalo seleccionados
  const [giftAlertMessage, setGiftAlertMessage] = useState(''); // Mensaje del modal de alerta de regalo
  // Promoción de regalos de 8$: lista de candidatos desbloqueada al
  // pulsar "Añadir al Carrito". Sin selección predeterminada: el
  // usuario elige cada regalo individualmente antes de confirmar.
  const [showGiftPicker, setShowGiftPicker] = useState(false);
  const [giftElegido, setGiftElegido] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState(null); // New state for selected language

  // Derived state to check if any specific console is selected
  const isSubConsoleSelected = selectedPlayStationConsole || selectedXboxConsole || selectedPcLauncher;

  // Cierra el selector flotante con Escape y bloquea el scroll de fondo
  useEffect(() => {
    if (!showGiftPicker) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setShowGiftPicker(false);
        setGiftElegido(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [showGiftPicker]);

  // Reset selected gift game and other selections when the game prop changes
  React.useEffect(() => {
    setSelectedGiftGames([]);
    setGiftAlertMessage('');
    setShowGiftPicker(false);
    setGiftElegido(null);
    setSelectedLanguage(null); // Reset selected language when game changes
    setSelectedPlatform(null); // Reset selected platform
    setSelectedPlayStationConsole(null); // Reset selected PlayStation console
    setSelectedXboxConsole(null); // Reset selected Xbox console
    setSelectedPcLauncher(null); // Reset selected PC launcher
    setSelectedEdition(''); // Reset selected edition
    setSelectedLicense(''); // Reset selected license
  }, [game]);

  // Reset selected gift game when the selected console changes
  React.useEffect(() => {
    setSelectedGiftGames([]);
    setGiftAlertMessage('');
    setSelectedLanguage(null); // Reset selected language when console changes
  }, [selectedPlayStationConsole, selectedXboxConsole, selectedPcLauncher]);

  // Refs for scrolling
  const playStationConsoleRef = useRef(null);
  const xboxConsoleRef = useRef(null);
  const pcLauncherRef = useRef(null);
  const licenseSectionRef = useRef(null);
  const buttonRef = useRef(null); // New ref for the button

  // Add new state for tracking offer end
  const [hasOfferEnded, setHasOfferEnded] = useState(false);

  // Get discount and discountDate from game prop
  const gameDiscount = game.discount ? parseFloat(game.discount.replace("%", "")) / 100 : 0;
  const gameDiscountDate = game.discountDate;

  // Helper function to calculate discounted price
  const calculatePrice = (originalPrice, itemDiscountAllowed) => {
    if (hasOfferEnded) {
      // If the offer has ended, no discount applies, show original price
      return { original: originalPrice, discounted: originalPrice, hasDiscount: false };
    }

    // If the offer has not ended, apply discount if conditions are met
    if (gameDiscount > 0 && itemDiscountAllowed === 'si' && ofertaVigente(gameDiscountDate)) {
      const discounted = originalPrice * (1 - gameDiscount);
      return { original: originalPrice, discounted: discounted, hasDiscount: true };
    }
    
    // No discount applies
    return { original: originalPrice, discounted: originalPrice, hasDiscount: false };
  };

  useEffect(() => {
    if (selectedPlatform === 'PlayStation' && playStationConsoleRef.current) {
      playStationConsoleRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (selectedPlatform === 'Xbox' && xboxConsoleRef.current) {
      xboxConsoleRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (selectedPlatform === 'PC' && pcLauncherRef.current) {
      pcLauncherRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [selectedPlatform]);

  useEffect(() => {
    if ((selectedPlayStationConsole || selectedXboxConsole || selectedPcLauncher) && licenseSectionRef.current) {
      licenseSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [selectedPlayStationConsole, selectedXboxConsole, selectedPcLauncher]);

  useEffect(() => {
    if ((selectedLicense || selectedEdition) && buttonRef.current) {
      buttonRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [selectedLicense, selectedEdition]);

  const handlePlatformSelect = (platform) => {
    setSelectedPlatform(platform);
    setSelectedEdition(''); // Resetear la edición seleccionada al cambiar de plataforma
    setSelectedLicense(''); // Resetear la licencia seleccionada al cambiar de plataforma
    setSelectedPlayStationConsole(null); // Unconditionally reset PS console selection
    setSelectedXboxConsole(null); // Unconditionally reset Xbox console selection
    setSelectedPcLauncher(null); // Unconditionally reset PC launcher selection
  };

  const handlePlayStationConsoleSelect = (consoleType) => {
    setSelectedPlayStationConsole(consoleType);
    setSelectedEdition('');
    setSelectedLicense('');
    setSelectedPlatform('PlayStation'); // Set selectedPlatform here
    onConsoleSelect(consoleType); // Notify parent of console selection
  };

  const handleXboxConsoleSelect = (consoleType) => {
    setSelectedXboxConsole(consoleType);
    setSelectedEdition('');
    setSelectedLicense('');
    setSelectedPlatform('Xbox'); // Set selectedPlatform here
    onConsoleSelect(consoleType); // Notify parent of console selection
  };

  const handlePcLauncherSelect = (launcher) => {
    setSelectedPcLauncher(launcher);
    setSelectedEdition('');
    setSelectedLicense('');
    setSelectedPlatform('PC'); // Set selectedPlatform here
    onConsoleSelect(launcher); // Notify parent of launcher selection
  };

  const handleEditionChange = (event) => {
    setSelectedEdition(event.target.value);
    setSelectedLicense(''); // Ensure only one is selected
  };

  const handleLicenseSelect = (license) => {
    setSelectedLicense(license);
    setSelectedEdition(''); // Ensure only one is selected
  };

  // Lista de juegos de regalo de la consola seleccionada (PS4/PS5)
  const listaRegalosConsola =
    selectedPlayStationConsole === 'PS4'
      ? game?.JuegosdeRegaloPs4List || ''
      : selectedPlayStationConsole === 'PS5'
        ? game?.JuegosdeRegaloPs5List || ''
        : '';

  const opcionesRegalosLista = React.useMemo(() => {
    if (!listaRegalosConsola) return [];
    const vistos = new Set();
    return listaRegalosConsola
      .split(',')
      .map((idOrTitle) => idOrTitle.trim())
      .map((idOrTitle) =>
        games.find((g) => String(g.id) === idOrTitle || g.title === idOrTitle)
      )
      .filter((foundGame) => {
        if (!foundGame || vistos.has(foundGame.id)) return false;
        vistos.add(foundGame.id);
        return true;
      });
  }, [listaRegalosConsola, games]);

  const tieneListaRegalo = opcionesRegalosLista.length > 0;
  const regalosRequeridos = tieneListaRegalo
    ? Math.min(
        Math.max(1, parseInt(game?.cantidadRegalos, 10) || 1),
        opcionesRegalosLista.length
      )
    : 0;

  const handleGiftGameSelect = (giftGame) => {
    const giftId = String(giftGame.id);
    const yaSeleccionado = selectedGiftGames.includes(giftId);
    let siguienteSeleccion;

    if (yaSeleccionado) {
      siguienteSeleccion = selectedGiftGames.filter((id) => id !== giftId);
    } else {
      if (selectedGiftGames.length >= regalosRequeridos) {
        setGiftAlertMessage(
          `Solo puedes seleccionar ${regalosRequeridos} ${
            regalosRequeridos === 1 ? 'juego de regalo' : 'juegos de regalo'
          }.`
        );
        return;
      }
      siguienteSeleccion = [...selectedGiftGames, giftId];
    }

    setSelectedGiftGames(siguienteSeleccion);
    if (onGiftGameSelect) {
      const objetosSeleccionados = siguienteSeleccion
        .map((id) => games.find((g) => String(g.id) === id))
        .filter(Boolean);
      onGiftGameSelect(objetosSeleccionados);
    }
  };

  // Precios y descripciones de ediciones por plataforma (usar los datos del juego)
  const currentPlatformKey = selectedPlayStationConsole || selectedXboxConsole || selectedPcLauncher;

  const editionPrices = (selectedPlatform === 'PC' && selectedPcLauncher)
    ? (game.editions.PC && game.editions.PC[selectedPcLauncher])
    : game.editions[currentPlatformKey];

  // Licencias disponibles por plataforma (usar los datos del juego)
  const licensePricesData = (selectedPlatform === 'PC' && selectedPcLauncher)
    ? (game.licensePrices.PC && game.licensePrices.PC[selectedPcLauncher])
    : game.licensePrices[currentPlatformKey];

  const platformLicenses = currentPlatformKey ? Object.keys(licensePricesData || {}) : [];

  const getEditionDescription = () => {
    if (currentPlatformKey && selectedEdition) {
      const edition = editionPrices[selectedEdition];
      const prices = calculatePrice(edition.price, edition.discount);
      return `${edition.description} Precio: ${selectedCurrency.symbol}${prices.hasDiscount ? `<span style="text-decoration: line-through; margin-right: 10px; font-weight: medium; color: #888;">${(prices.original * selectedCurrency.factor).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span> ` : ''}${selectedCurrency.symbol}${(prices.discounted * selectedCurrency.factor).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    }
    return '';
  };

  const navigate = useNavigate();

  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language);
  };

  // Helper to get languages for the selected console
  const getConsoleLanguages = () => {
    if (!game) return [];
    let languageList = '';

    if (selectedPlayStationConsole === "PS3") {
      languageList = game.LenguajePs3 || '';
    } else if (selectedPlayStationConsole === "PS4") {
      languageList = game.LenguajePs4 || '';
    } else if (selectedPlayStationConsole === "PS5") {
      languageList = game.LenguajePs5 || '';
    } else if (selectedXboxConsole === "Xbox 360") {
      languageList = game.LenguajeXbox360 || '';
    } else if (selectedXboxConsole === "Xbox One") {
      languageList = game.LenguajeXboxOne || '';
    } else if (selectedXboxConsole === "Xbox Series X") {
      languageList = game.LenguajeXboxSeriesX || '';
    } else if (selectedPcLauncher) {
      languageList = game.LenguajePC || ''; // Assuming a generic PC language field
    }

    return languageList.split(',').map(lang => lang.trim()).filter(Boolean);
  };

  // ============================================================
  //  AÑADIR AL CARRITO
  //  Guarda el juego con todas sus opciones seleccionadas
  //  (plataforma, consola, licencia/edición, idioma y regalo).
  //  Si el mismo producto con las mismas opciones ya está en el
  //  carrito, solo incrementa la cantidad.
  // ============================================================
  const { addItem } = useCart();
  const [showCartAlert, setShowCartAlert] = useState(false);
  const [trailerAbierto, setTrailerAbierto] = useState(false); // Modal del trailer

  // ============================================================
  //  PROMOCIÓN DE REGALOS DE 8$
  //  Los productos marcados como regalo solo pueden canjearse
  //  entre sí: la lista de candidatos son los productos que
  //  cuestan exactamente 8$ y están en stock (excluye el propio
  //  producto que se está comprando).
  // ============================================================
  const esRegalo8 = Boolean(game && game.regalo === 'si');

  const candidatosRegalo8 = React.useMemo(() => {
    if (!esRegalo8) return [];
    return [...games, ...combos].filter(
      (p) =>
        p.Oculto !== 'si' &&
        p.price === '$8' &&
        p.stock === 'si' &&
        p.id !== game.id &&
        p.excluirDeRegalos !== 'si'
    );
  }, [esRegalo8, game, games, combos]);

  // Añade el producto al carrito con el regalo indicado (si lo hay)
  const agregarAlCarrito = (regaloTitulo) => {
    // Determinar si es licencia o edición y su precio
    let tipo = '';
    let opcion = '';
    let precioUSD = 0;
    let precioOriginalUSD = 0;

    if (selectedLicense) {
      const licenseDetail = licensePricesData[selectedLicense];
      if (!licenseDetail) return;
      const prices = calculatePrice(licenseDetail.price, licenseDetail.discount);
      tipo = 'Licencia';
      opcion = selectedLicense;
      precioUSD = prices.discounted;
      precioOriginalUSD = prices.original;
    } else if (selectedEdition) {
      const editionDetail = editionPrices[selectedEdition];
      if (!editionDetail) return;
      const prices = calculatePrice(editionDetail.price, editionDetail.discount);
      tipo = 'Edición';
      opcion = selectedEdition;
      precioUSD = prices.discounted;
      precioOriginalUSD = prices.original;
    } else {
      return;
    }

    // Licencia/edición en $0 = agotada: no se puede añadir al carrito
    if (precioUSD <= 0) return;

    // Juegos de regalo seleccionados (puede ser uno o varios)
    let titulosRegalo = [];
    if (Array.isArray(regaloTitulo)) {
      titulosRegalo = regaloTitulo;
    } else if (regaloTitulo) {
      titulosRegalo = [regaloTitulo];
    } else if (selectedGiftGames.length > 0) {
      titulosRegalo = selectedGiftGames
        .map((id) => games.find((g) => String(g.id) === String(id)))
        .filter(Boolean)
        .map((g) => g.title);
    }
    titulosRegalo = [
      ...new Set(titulosRegalo.map((titulo) => String(titulo || '').trim()).filter(Boolean)),
    ];
    const regalo = titulosRegalo.join(', ');

    const consola = selectedPlayStationConsole || selectedXboxConsole || selectedPcLauncher || '';
    const pesoGB = obtenerPesoGB(game, consola);

    // Clave única: mismo juego + mismas opciones = mismo producto (acumula cantidad)
    const key = [
      game.id,
      selectedPlatform,
      consola,
      tipo,
      opcion,
      selectedLanguage || '',
      regalo,
    ].join('|');

    addItem({
      key,
      gameId: game.id,
      title: game.title,
      image: game.image,
      plataforma: selectedPlatform || '',
      consola,
      tipo,
      opcion,
      idioma: selectedLanguage || '',
      regalo,
      regalos: titulosRegalo,
      precioUSD,
      precioOriginalUSD: Math.max(precioOriginalUSD, precioUSD),
      pesoGB: pesoGB ?? null,
    });

    setShowCartAlert(true);
  };

  const handleAddToCart = () => {
    // Productos con lista de regalos (ej. Borderlands 3: 2 de 3)
    if (tieneListaRegalo) {
      const regalosSeleccionados = selectedGiftGames
        .map((id) => games.find((g) => String(g.id) === String(id)))
        .filter(Boolean)
        .map((g) => g.title);
      if (regalosSeleccionados.length < regalosRequeridos) {
        setGiftAlertMessage(
          regalosRequeridos > 1
            ? `¡Por favor, selecciona tus ${regalosRequeridos} juegos de regalo para completar tu compra!`
            : '¡Por favor, selecciona un juego de regalo para completar tu compra!'
        );
        return;
      }
      if (!selectedLicense && !selectedEdition) return;
      agregarAlCarrito(regalosSeleccionados);
      return;
    }

    if (!selectedLicense && !selectedEdition) return;

    // Regalos de 8$: al pulsar "Añadir al Carrito" se desbloquea la
    // lista de juegos de 8$ para elegir el regalo (sin predeterminado).
    if (esRegalo8) {
      if (!giftElegido) {
        setShowGiftPicker(true);
        return;
      }
      agregarAlCarrito(giftElegido.title);
      setShowGiftPicker(false);
      setGiftElegido(null);
      return;
    }

    agregarAlCarrito('');
  };

  // Pesos de instalación por consola (GB)
  const pesosProducto = game ? obtenerPesosProducto(game) : [];
  const pesoConsolaSeleccionada = selectedPlayStationConsole
    ? obtenerPesoGB(game, selectedPlayStationConsole)
    : null;

  // Producto agotado: por stock manual o porque todas sus licencias están en $0
  const agotado = productoAgotado(game);
  const avisoDisponibilidadUrl = `https://wa.me/584140757350?text=${encodeURIComponent(
    `Hola, quiero saber cuándo estará disponible nuevamente: ${game ? game.title : ''}`
  )}`;

  return (
    <div className="selecciona-componente">
      <h1 className="game-title">{game ? game.title : 'Cargando...'}</h1> {/* Usar el título del juego */}

      {/* Botón Ver trailer: abre el reproductor flotante dentro de la página.
          Los combos no tienen trailer propio (solo muestran sus juegos). */}
      {game && game.trailerId && (
        <button
          type="button"
          className="ver-trailer-button"
          onClick={() => setTrailerAbierto(true)}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
            <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
          </svg>
          Ver trailer
        </button>
      )}

      {/* Modal flotante con el trailer de YouTube (sin salir de la web) */}
      {trailerAbierto && game && (
        <TrailerModal
          titulo={game.title}
          videoId={game.trailerId}
          searchUrl={
            game.trailer ||
            `https://www.youtube.com/results?search_query=${encodeURIComponent(`${game.title} trailer`)}`
          }
          onClose={() => setTrailerAbierto(false)}
        />
      )}

      {/* Valoración en estrellas del juego (oculta por el momento) */}
      {game && MOSTRAR_VALORACIONES && <ValoracionEstrellas juegoId={game.id} titulo={game.title} />}

      {game && game.PlystationPlus === 'si' && (
        <button
          className="playstation-plus-button"
          onClick={() => {
            navigate('/playstation-plus');
          }}
        >
          <img src={PlayStationPlusIcon} alt="PlayStation Plus" />
        </button>
      )}

      <hr className="divider" />

      {game && game.releaseDate && game.releaseDate.trim() !== '' && (
        <div className="offer-countdown-section">
          <Countdown 
            discountDate={game.discountDate}
            onOfferEnd={() => setHasOfferEnded(true)} // Callback to set hasOfferEnded to true
          />
        </div>
      )}

      {agotado ? (
        <div className="out-of-stock-container">
          <img src={MandoFailSearch} alt="Producto Agotado" className="out-of-stock-image" />
          <p className="out-of-stock-message">¡Atención! Este producto está agotado. Revisa más tarde o contacta con SOPORTE para RESERVACIONES.</p>
          <a
            className="out-of-stock-aviso-button"
            href={avisoDisponibilidadUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Saber cuándo estará disponible nuevamente
          </a>
        </div>
      ) : (
        <>
          {/* <h2 className="section-title">Selecciona tu Plataforma</h2> */}
          <div className="platform-buttons">
            {/* {game.editions.PlayStation && (
              <button 
                className={`platform-button ${selectedPlatform === 'PlayStation' ? 'active' : ''}`}
                onClick={() => handlePlatformSelect('PlayStation')}
              >
                <img src={PlayStationIcon} alt="PlayStation" />
                <span>PlayStation</span>
              </button>
            )} */}
            {game.editions.Xbox && (
              <button 
                className={`platform-button ${selectedPlatform === 'Xbox' ? 'active' : ''} ${isSubConsoleSelected ? 'sub-console-active' : ''}`}
                onClick={() => handlePlatformSelect('Xbox')}
              >
                <img src={XboxIcon} alt="Xbox" />
                <span>Xbox</span>
              </button>
            )}
            {game.editions.PC && (
              <button 
                className={`platform-button ${selectedPlatform === 'PC' ? 'active' : ''} ${isSubConsoleSelected ? 'sub-console-active' : ''}`}
                onClick={() => handlePlatformSelect('PC')}
              >
                <img src={PcIcon} alt="PC" />
                <span>PC</span>
              </button>
            )}
          </div>
        </>
      )}

      {game.editions.PlayStation && (
        <div className="playstation-console-buttons" ref={playStationConsoleRef}>
          <h3 className="section-title">Selecciona tu Consola PlayStation</h3>
          {game && ['PS3', 'PS4', 'PS5'].filter(consoleType => game.editions[consoleType]).map((consoleType) => {
            const consolaAgotada = bloqueAgotado(game.licensePrices[consoleType]);
            return (
              <button
                key={consoleType}
                className={`platform-button ${selectedPlayStationConsole === consoleType ? 'active' : ''} ${isSubConsoleSelected ? 'sub-console-active' : ''} ${consolaAgotada ? 'agotado' : ''}`}
                onClick={() => handlePlayStationConsoleSelect(consoleType)}
                disabled={consolaAgotada}
              >
                <span>{consoleType}</span>
                {consolaAgotada && <small className="console-stock-tag">AGOTADO</small>}
              </button>
            );
          })}
        </div>
      )}

      {selectedPlatform === 'Xbox' && (
        <div className="xbox-console-buttons" ref={xboxConsoleRef}>
          <h3 className="section-title">Selecciona tu Consola Xbox</h3>
          {game && ['Xbox 360', 'xbox One', 'xbox Series X'].filter(consoleType => game.editions[consoleType]).map((consoleType) => {
            const consolaAgotada = bloqueAgotado(game.licensePrices[consoleType]);
            return (
              <button
                key={consoleType}
                className={`platform-button ${selectedXboxConsole === consoleType ? 'active' : ''} ${isSubConsoleSelected ? 'sub-console-active' : ''} ${consolaAgotada ? 'agotado' : ''}`}
                onClick={() => handleXboxConsoleSelect(consoleType)}
                disabled={consolaAgotada}
              >
                <span>{consoleType.replace('Xbox ', '')}</span>
                {consolaAgotada && <small className="console-stock-tag">AGOTADO</small>}
              </button>
            );
          })}
        </div>
      )}

      {selectedPlatform === 'PC' && (
        <div className="pc-launcher-buttons" ref={pcLauncherRef}>
          <h3 className="section-title">Selecciona tu Launcher de PC</h3>
          {game && ['Steam', 'Origin', 'Epic Games'].filter(launcher => game.editions.PC && game.editions.PC[launcher]).map((launcher) => {
            const launcherAgotado = bloqueAgotado(game.licensePrices.PC && game.licensePrices.PC[launcher]);
            return (
              <button
                key={launcher}
                className={`platform-button ${selectedPcLauncher === launcher ? 'active' : ''} ${isSubConsoleSelected ? 'sub-console-active' : ''} ${launcherAgotado ? 'agotado' : ''}`}
                onClick={() => handlePcLauncherSelect(launcher)}
                disabled={launcherAgotado}
              >
                <span>{launcher}</span>
                {launcherAgotado && <small className="console-stock-tag">AGOTADO</small>}
              </button>
            );
          })}
        </div>
      )}

      {(selectedPlayStationConsole || selectedXboxConsole || selectedPcLauncher) && pesosProducto.length > 0 && (
        <div className="peso-instalacion">
          <h3 className="section-title">Peso de instalación</h3>
          <div className="peso-badges">
            {pesosProducto.map(({ consola, gb }) => (
              <div
                key={consola}
                className={`peso-badge ${selectedPlayStationConsole === consola ? 'activo' : ''}`}
              >
                <span className="peso-consola">{consola}</span>
                <strong className="peso-valor">{formatearGB(gb)}</strong>
              </div>
            ))}
          </div>
          <p className="peso-nota">
            {selectedPlayStationConsole && Number.isFinite(pesoConsolaSeleccionada)
              ? `Peso seleccionado (${selectedPlayStationConsole}): ${formatearGB(pesoConsolaSeleccionada)} de espacio en disco.`
              : 'Elige una consola para ver el espacio que ocupará en tu disco.'}
          </p>
        </div>
      )}

      {(selectedPlayStationConsole || selectedXboxConsole || selectedPcLauncher) && (
        <div className="license-section" ref={licenseSectionRef}>
          <h3 className="section-title">Selecciona tu licencia</h3>
          <div className="license-buttons">
            {platformLicenses.map((license) => {
              const isSecondary = license === 'Secundaria';
              const licenseDetail = licensePricesData[license];
              
              if (!licenseDetail) return null; // Handle cases where licenseDetail might be undefined

              const prices = calculatePrice(licenseDetail.price, licenseDetail.discount);
              const licenseAgotada = detalleAgotado(licenseDetail) || prices.discounted <= 0;
              return (
                <button 
                  key={license}
                  className={`license-button ${selectedLicense === license ? 'active' : ''} ${licenseAgotada ? 'agotado' : ''}`}
                  onClick={() => handleLicenseSelect(license)}
                  disabled={licenseAgotada}
                >
                  <div className="license-text">{license}</div>
                  {licenseAgotada ? (
                    <span className="price-text license-agotado-text">AGOTADO</span>
                  ) : (
                    <span className="price-text">
                      {prices.hasDiscount && 
                        <span style={{ textDecoration: 'line-through', marginRight: '10px', fontWeight: 'medium', color: '#888' }}>
                          {selectedCurrency.symbol}{(prices.original * selectedCurrency.factor).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                        </span>
                      }
                      {selectedCurrency.symbol}{(prices.discounted * selectedCurrency.factor).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                    </span>
                  )}
                  {selectedLicense === license && !licenseAgotada && (
                    <p 
                      className="license-description-in-button"
                      dangerouslySetInnerHTML={{ __html: licenseDetail.description }}
                      onClick={(e) => {
                        if (e.target.tagName === 'A' && e.target.getAttribute('href') === '/PreguntasFrecuentes') {
                          e.preventDefault(); // Prevent default link navigation
                          let faqAnchor = '';
                          if (license === 'Principal') {
                            faqAnchor = '#cuenta-principal';
                          } else if (license === 'Secundaria') {
                            faqAnchor = '#cuenta-secundaria';
                          }
                          navigate(`/PreguntasFrecuentes${faqAnchor}`);
                        }
                      }}
                    ></p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {(selectedPlayStationConsole || selectedXboxConsole || selectedPcLauncher) && 
        // Check if the current platform has Ocultar set to "si"
        (currentPlatformKey && game.editions[currentPlatformKey] && game.editions[currentPlatformKey].Ocultar !== "si") && (
        <div className="edition-section" >
          <h3 className="section-title">Selecciona tu edición</h3>
          <div className="license-buttons">
            {Object.entries(editionPrices || {}).map(([edition, details]) => {
              const prices = calculatePrice(details.price, details.discount);
              const editionAgotada = detalleAgotado(details) || prices.discounted <= 0;
              return (
                <button 
                  key={edition}
                  className={`license-button ${selectedEdition === edition ? 'active' : ''} ${editionAgotada ? 'agotado' : ''}`}
                  onClick={() => handleEditionChange({ target: { value: edition } })}
                  disabled={editionAgotada}
                >
                  <div className="edition-text">{edition}</div>
                  {editionAgotada ? (
                    <span className="price-text license-agotado-text">AGOTADO</span>
                  ) : (
                    <span className="price-text">
                      {prices.hasDiscount && 
                        <span style={{ textDecoration: 'line-through', marginRight: '10px', fontWeight: 'medium', color: '#888' }}>
                          {selectedCurrency.symbol}{(prices.original * selectedCurrency.factor).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                        </span>
                      }
                      {selectedCurrency.symbol}{(prices.discounted * selectedCurrency.factor).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                    </span>
                  )}
                  {selectedEdition === edition && !editionAgotada && (
                    <p className="edition-description-in-button">{details.description}</p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Language Selection Buttons */}
      {getConsoleLanguages().length > 1 && ( // Only show if more than one language is available
        <div className="language-selection-section">
          <h3 className="section-title">Selecciona tu Idioma:</h3>
          <div className="language-buttons">
            {getConsoleLanguages().map((lang) => (
              <button
                key={lang}
                className={`language-button ${selectedLanguage === lang ? 'active' : ''}`}
                onClick={() => handleLanguageSelect(lang)}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
      )}

      {(selectedLicense || selectedEdition) && (
        <button className="hace-compra-button" onClick={handleAddToCart} ref={buttonRef}>
          <img src={BuyIcon} alt="Cart" className="button-icon" />
          Añadir al Carrito
        </button>
      )}

      {/* ============================================================
          PROMOCIÓN DE REGALOS DE 8$: lista desbloqueada al pulsar
          "Añadir al Carrito". Sin selección predeterminada: el
          usuario elige cada regalo individualmente y confirma.
          Solo se pueden canjear juegos de 8$ entre sí.
          ============================================================ */}
      {esRegalo8 && showGiftPicker && createPortal(
        <div
          className="gift8-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowGiftPicker(false);
              setGiftElegido(null);
            }
          }}
        >
          <div
            className="gift8-picker"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gift8-picker-title"
          >
            <div className="gift8-picker-header">
              <div>
                <h3 id="gift8-picker-title" className="section-title">Elige tu regalo</h3>
                <p className="gift8-picker-info">
                  Este producto incluye un regalo: elige uno de los juegos
                  disponibles. Los regalos de esta promoción solo se pueden
                  canjear entre sí.
                </p>
              </div>
            </div>

            <div className="gift8-picker-list">
              {candidatosRegalo8.map((candidato) => {
                const comboImages = Array.isArray(candidato.comboImages) ? candidato.comboImages : [];
                const comboObjects = Array.isArray(candidato.comboObjects) ? candidato.comboObjects : [];
                const comboCoverCount = comboObjects.length || comboImages.length;
                const isSplitCombo = candidato.type === 'combo' && comboCoverCount > 1;
                const coverImages = isSplitCombo
                  ? Array.from({ length: comboCoverCount }, (_, index) => comboImages[index])
                  : [candidato.image];
                const pesosCandidato = obtenerPesosProducto(candidato);

                return (
                  <button
                    key={candidato.id}
                    type="button"
                    className={`gift8-option ${giftElegido && giftElegido.id === candidato.id ? 'selected' : ''}`}
                    onClick={() => setGiftElegido(candidato)}
                    aria-pressed={Boolean(giftElegido && giftElegido.id === candidato.id)}
                  >
                    <div className={`gift8-option-cover${isSplitCombo ? ' gift8-option-cover-split' : ''}`}>
                      {coverImages.map((cover, index) => (
                        <span className="gift8-option-cover-segment" key={`${candidato.id}-cover-${index}`}>
                          {typeof cover === 'string' && cover.trim() && (
                            <img
                              src={cover}
                              alt=""
                              className="gift8-option-image"
                              onError={(event) => {
                                event.currentTarget.style.display = 'none';
                              }}
                            />
                          )}
                        </span>
                      ))}
                    </div>
                    <span className="gift8-option-title">{candidato.title}</span>
                    {pesosCandidato.length > 0 && (
                      <span className="gift8-option-peso">
                        {pesosCandidato
                          .map(({ consola, gb }) => `${consola}: ${formatearGB(gb)}`)
                          .join(' · ')}
                      </span>
                    )}
                    <span className="gift8-option-check" aria-hidden="true">
                      {giftElegido && giftElegido.id === candidato.id ? '✓' : ''}
                    </span>
                  </button>
                );
              })}
              {candidatosRegalo8.length === 0 && (
                <p className="gift8-picker-empty">No hay juegos de regalo disponibles ahora mismo.</p>
              )}
            </div>

            <div className="gift8-picker-actions">
              <button
                type="button"
                className="gift8-confirm-button"
                disabled={!giftElegido}
                onClick={() => {
                  agregarAlCarrito(giftElegido.title);
                  setShowGiftPicker(false);
                  setGiftElegido(null);
                }}
              >
                Confirmar regalo y añadir al carrito
              </button>
              <button
                type="button"
                className="gift8-cancel-button"
                onClick={() => {
                  setShowGiftPicker(false);
                  setGiftElegido(null);
                }}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Lista de juegos de regalo de la consola seleccionada */}
      {tieneListaRegalo && (
        <div className="gift-game-selection">
          <label>
            {regalosRequeridos > 1
              ? `Selecciona tus ${regalosRequeridos} regalos:`
              : 'Selecciona tu regalo:'}
          </label>
          {regalosRequeridos > 1 && (
            <p className="gift-game-help">
              Elige {regalosRequeridos} de {opcionesRegalosLista.length} juegos disponibles.
              {' '}Seleccionados: {selectedGiftGames.length}/{regalosRequeridos}
            </p>
          )}
          <div className="gift-game-options">
            {opcionesRegalosLista.map((foundGame) => {
              const pesosRegalo = obtenerPesosProducto(foundGame);
              const seleccionado = selectedGiftGames.includes(String(foundGame.id));
              return (
                <div key={foundGame.id} className="gift-game-option">
                  <input
                    type={regalosRequeridos > 1 ? 'checkbox' : 'radio'}
                    id={`gift-${foundGame.id}`}
                    name="giftGame"
                    value={foundGame.id}
                    checked={seleccionado}
                    onChange={() => handleGiftGameSelect(foundGame)}
                    className="circular-checkbox"
                  />
                  <label htmlFor={`gift-${foundGame.id}`}>{foundGame.title}</label>
                  {pesosRegalo.length > 0 && (
                    <span className="gift-game-peso">
                      {pesosRegalo
                        .map(({ consola, gb }) => `${consola}: ${formatearGB(gb)}`)
                        .join(' · ')}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Modal Alert for gift selection */}
      {giftAlertMessage && (
        <ModalAlert
          message={giftAlertMessage}
          onClose={() => setGiftAlertMessage('')}
        />
      )}

      {/* Modal Alert: producto añadido al carrito */}
      {showCartAlert && (
        <ModalAlert
          message="Añadido al carrito"
          onClose={() => setShowCartAlert(false)}
        />
      )}

      <div className="game-details">
        {pesosProducto.map(({ consola, gb }) => (
          <p key={consola}>
            <span className="detail-title">Peso ({consola}):</span>{' '}
            <span className="detail-info">{formatearGB(gb)}</span>
          </p>
        ))}
        <p><span className="detail-title">Idioma:</span> <span className="detail-info">{game.Lenguaje || 'N/A'}</span></p>
        <p><span className="detail-title">Puntuación:</span> <span className="detail-info">{game.pegiRating || 'N/A'}</span></p>
        <p><span className="detail-title">Desarrollador:</span> <span className="detail-info">{game.developer || 'N/A'}</span></p>
        <p><span className="detail-title">Distribuidor:</span> <span className="detail-info">{game.publisher || 'N/A'}</span></p>
        <p><span className="detail-title">Fecha de lanzamiento:</span> <span className="detail-info">{game.releaseDate || 'N/A'}</span></p>
        <p><span className="detail-title">Género:</span> <span className="detail-info">{game.genre || 'N/A'}</span></p>
      </div>
    </div>
  );
};

export default SeleccionaComponente;