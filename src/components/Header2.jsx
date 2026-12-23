import React, { useState, useEffect, useRef } from 'react';
import Logo from '../assets/logo.svg';
import LogoMobil from '../assets/logoMobil.svg';
import SearchBar from './SearchBar';
import Divisas from './Divisas/Divisas';
import MenuUsuario from './MenuUsuario/MenuUsuario';
import './Header2.css';
import { Link } from 'react-router-dom';
import { WEB_STREAMING_URL } from '../config/enlaces';

const Header2 = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1200);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 1200);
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

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="header2">
      <div className="header2-container">
        {isMobile ? (
          <nav ref={menuRef}>
            <div className={`mobile-menu-icon ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
              <span></span>
              <span></span>
              <span></span>
            </div>
            <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
              <li>
                <Link to="/ResultSearch" onClick={closeMenu} className="nav-red-link">Juegos</Link>
              </li>
              <li><Link to="/preguntasfrecuentes" onClick={closeMenu} className="nav-red-link">Ayuda</Link></li>
              <li>
                <Link to="/playstation-plus" onClick={closeMenu} className="nav-plus-link">
                  PS PLUS
                </Link>
              </li>
              <li>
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
                  STREAMING
                </a>
              </li>
            </ul>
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
            <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
              <li>
                <Link to="/ResultSearch" onClick={closeMenu} className="nav-red-link">Juegos</Link>
              </li>
              <li><Link to="/preguntasfrecuentes" onClick={closeMenu} className="nav-red-link">Ayuda</Link></li>
              <li>
                <Link to="/playstation-plus" onClick={closeMenu} className="nav-plus-link">
                  PS PLUS
                </Link>
              </li>
              <li>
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
                  STREAMING
                </a>
              </li>
            </ul>
          </nav>
        )}

        <div className="header-actions">
          <SearchBar />
          <Divisas />
          <MenuUsuario />
        </div>
      </div>
    </header>
  );
};

export default Header2; 