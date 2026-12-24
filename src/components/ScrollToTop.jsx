import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const STORAGE_KEY = 'bytesgames:scroll-positions';

const readScrollPositions = () => {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

const saveScrollPosition = (key, top) => {
  try {
    const positions = readScrollPositions();
    positions[key] = top;
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(positions));
  } catch {
    // sessionStorage puede no estar disponible en algunos navegadores.
  }
};

function ScrollToTop() {
  const { key, pathname } = useLocation();
  const keyRef = useRef(key);
  const previousPathnameRef = useRef(null);

  // Guardar la posición de desplazamiento de cada entrada del historial.
  useEffect(() => {
    const handleScroll = () => {
      saveScrollPosition(keyRef.current, window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useLayoutEffect(() => {
    const previousPathname = previousPathnameRef.current;
    previousPathnameRef.current = pathname;
    keyRef.current = key;

    const savedPosition = readScrollPositions()[key];
    if (typeof savedPosition === 'number') {
      // Al volver a esta entrada del historial (Atrás/Adelante), restaurar su posición.
      window.scrollTo(0, savedPosition);
    } else if (previousPathname !== pathname) {
      // Al cambiar de ruta se empieza arriba; al paginar o filtrar en la misma
      // ruta se deja que el catálogo controle el desplazamiento.
      window.scrollTo(0, 0);
    }
  }, [key, pathname]);

  return null;
}

export default ScrollToTop;
