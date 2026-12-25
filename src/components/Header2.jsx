import React, { useState, useEffect, useRef } from 'react';
import Logo from '../assets/logo.svg';
import LogoMobil from '../assets/logoMobil.svg';
import SearchBar from './SearchBar';
import Divisas from './Divisas/Divisas';
import MenuUsuario from './MenuUsuario/MenuUsuario';
import './Header2.css';
import { Link } from 'react-router-dom';
import { WEB_STREAMING_URL } from '../config/enlaces';

const navIcons = {
  games: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="6" y1="12" x2="10" y2="12"></line>
      <line x1="8" y1="10" x2="8" y2="14"></line>
      <line x1="15" y1="13" x2="15.01" y2="13"></line>
      <line x1="18" y1="11" x2="18.01" y2="11"></line>
      <path d="M17.32 5H6.68a4 4 0 0 0-3.98 3.58L2.1 15.5a3 3 0 0 0 5.2 2.13L9 16h6l1.7 1.63a3 3 0 0 0 5.2-2.13l-.6-6.92A4 4 0 0 0 17.32 5Z"></path>
    </svg>
  ),
  help: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9"></circle>
      <path d="M9.5 9a2.5 2.5 0 1 1 4 2c-.9.7-1.5 1.2-1.5 2.2"></path>
      <circle cx="12" cy="17" r="0.7" fill="currentColor" stroke="none"></circle>
    </svg>
  ),
  plus: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9"></circle>
      <line x1="12" y1="8" x2="12" y2="16"></line>
      <line x1="8" y1="12" x2="16" y2="12"></line>
    </svg>
  ),
  streaming: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="14" rx="3"></rect>
      <polygon points="10 8 15 11 10 14 10 8" fill="currentColor" stroke="none"></polygon>
      <line x1="8" y1="21" x2="16" y2="21"></line>
    </svg>
  ),
};

const Header2 = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1200);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 1200;
      setIsMobile(mobile);
      if (!mobile) setIsMenuOpen(false);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuRef]);

  // Cerrar con Escape y bloquear el scroll de fondo mientras el menú móvil está abierto.
  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const renderNavLinks = () => (
    <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
      <li className="nav-menu-heading" aria-hidden="true">Menú</li>

      <li className="nav-item nav-item-games">
        <Link to="/ResultSearch" onClick={closeMenu} className="nav-red-link">
          <span className="nav-link-icon">{navIcons.games}</span>
          <span className="nav-link-text">
            <span className="nav-link-label">Juegos</span>
            <span className="nav-link-subtitle">Catálogo completo</span>
          </span>
          <span className="nav-link-arrow" aria-hidden="true">→</span>
        </Link>
      </li>

      <li className="nav-item nav-item-help">
        <Link to="/preguntasfrecuentes" onClick={closeMenu} className="nav-red-link">
          <span className="nav-link-icon">{navIcons.help}</span>
          <span className="nav-link-text">
            <span className="nav-link-label">Ayuda</span>
            <span className="nav-link-subtitle">Preguntas frecuentes</span>
          </span>
        </Link>
      </li>

      <li className="nav-item nav-item-plus">
        <Link to="/playstation-plus" onClick={closeMenu} className="nav-plus-link">
          <span className="nav-link-icon">{navIcons.plus}</span>
          <span className="nav-link-text">
            <span className="nav-link-label">PS PLUS</span>
            <span className="nav-link-subtitle">Membresías y juegos</span>
          </span>
        </Link>
      </li>

      <li className="nav-item nav-item-streaming">
        <a
          href={WEB_STREAMING_URL || '#'}
          className="nav-streaming-link"
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            closeMenu();
            if (!WEB_STREAMING_URL) e.preventDefault();
          }}
        >
          <span className="nav-link-icon">{navIcons.streaming}</span>
          <span className="nav-link-text">
            <span className="nav-link-label">STREAMING</span>
            <span className="nav-link-subtitle">Contenido en streaming</span>
          </span>
          <span className="nav-link-arrow" aria-hidden="true">↗</span>
        </a>
      </li>
    </ul>
  );

  return (
    <>
      <header className="header2">
        <div className="header2-container">
          {isMobile ? (
            <nav ref={menuRef}>
              <div className={`mobile-menu-icon ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
                <span></span>
                <span></span>
                <span></span>
              </div>
              {renderNavLinks()}
            </nav>
          ) : (
            <div className="logo-container">
              <Link to="/">
                <img src={Logo} alt="BytesGames" className="logo-desktop" />
              </Link>
            </div>
          )}

          {isMobile ? (
            <div className="logo-container">
              <Link to="/">
                <img src={LogoMobil} alt="BytesGames" className="logo-mobil" />
              </Link>
            </div>
          ) : (
            <nav ref={menuRef}>
              <div className={`mobile-menu-icon ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
                <span></span>
                <span></span>
                <span></span>
              </div>
              {renderNavLinks()}
            </nav>
          )}

          <div className="header-actions">
            <SearchBar />
            <Divisas />
            <MenuUsuario />
          </div>
        </div>
      </header>

      <div
        className={`mobile-nav-overlay ${isMobile && isMenuOpen ? 'active' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />
    </>
  );
};

export default Header2;
