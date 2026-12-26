import React, { createContext, useState, useEffect, useCallback } from 'react';
import {
  MONEDAS,
  TASAS_POR_DEFECTO,
  normalizarCodigoMoneda,
} from '../config/tasasDolar';
import { normalizarTasas, suscribirDivisas } from '../services/divisas';

export const CurrencyContext = createContext();

const CLAVE_MONEDA = 'selectedCurrency';
const CLAVE_TASAS = 'bytesgames_tasas_divisas';
const PARAMETROS_URL = ['divisa', 'moneda', 'currency'];

// Lee la divisa desde la URL. Acepta:
//   ?divisa=COP  |  ?moneda=BS  |  ?currency=USD
//   #/ruta?divisa=COP   (query dentro del hash de React Router)
export const leerDivisaDesdeUrl = () => {
  try {
    const search = new URLSearchParams(window.location.search);
    for (const clave of PARAMETROS_URL) {
      const valor = search.get(clave);
      if (valor) {
        const codigo = normalizarCodigoMoneda(valor);
        if (codigo) return codigo;
      }
    }

    const hash = window.location.hash || '';
    const indiceQuery = hash.indexOf('?');
    if (indiceQuery >= 0) {
      const hashQuery = new URLSearchParams(hash.slice(indiceQuery + 1));
      for (const clave of PARAMETROS_URL) {
        const valor = hashQuery.get(clave);
        if (valor) {
          const codigo = normalizarCodigoMoneda(valor);
          if (codigo) return codigo;
        }
      }
    }
  } catch {
    /* URL inválida: se ignora */
  }
  return null;
};

// Mantiene la URL sincronizada con la divisa elegida (sin recargar ni
// romper la ruta del HashRouter). Ej: /?divisa=COP#/carrito
const actualizarUrlDivisa = (codigo) => {
  try {
    const url = new URL(window.location.href);
    PARAMETROS_URL.forEach((clave) => url.searchParams.delete(clave));

    const hash = url.hash || '';
    const indiceQuery = hash.indexOf('?');
    if (indiceQuery >= 0) {
      const rutaHash = hash.slice(0, indiceQuery);
      const hashQuery = new URLSearchParams(hash.slice(indiceQuery + 1));
      PARAMETROS_URL.forEach((clave) => hashQuery.delete(clave));
      hashQuery.set('divisa', codigo);
      url.hash = `${rutaHash}?${hashQuery.toString()}`;
    } else {
      url.searchParams.set('divisa', codigo);
    }

    window.history.replaceState(window.history.state, '', url.toString());
  } catch {
    /* si el navegador bloquea history, solo se guarda en localStorage */
  }
};

const leerTasasGuardadas = () => {
  try {
    const raw = localStorage.getItem(CLAVE_TASAS);
    if (!raw) return { ...TASAS_POR_DEFECTO };
    return normalizarTasas(JSON.parse(raw));
  } catch {
    return { ...TASAS_POR_DEFECTO };
  }
};

const leerMonedaGuardada = () => {
  try {
    const raw = localStorage.getItem(CLAVE_MONEDA);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const construirMoneda = (codigo, tasas) => {
  const codigoNormalizado = normalizarCodigoMoneda(codigo) || 'USD';
  const base = MONEDAS[codigoNormalizado] || MONEDAS.USD;
  const factor =
    codigoNormalizado === 'USD'
      ? 1
      : Number(tasas?.[codigoNormalizado]) || base.factor || 1;
  return {
    name: base.nombre,
    code: base.code,
    symbol: base.symbol,
    factor,
  };
};

// Prioridad inicial: URL (?divisa=...) > localStorage > USD
const seleccionInicial = (tasas) => {
  const codigoUrl = leerDivisaDesdeUrl();
  const guardada = leerMonedaGuardada();
  const codigoGuardado = normalizarCodigoMoneda(guardada?.code);
  const codigo = codigoUrl || codigoGuardado || 'USD';
  return construirMoneda(codigo, tasas);
};

export const CurrencyProvider = ({ children }) => {
  const [tasas, setTasas] = useState(leerTasasGuardadas);
  const [selectedCurrency, setSelectedCurrency] = useState(() => seleccionInicial(tasas));

  // Si la URL trae una divisa válida, se aplica y se refleja en la URL
  // con el formato estándar (?divisa=COP).
  useEffect(() => {
    const codigoUrl = leerDivisaDesdeUrl();
    if (codigoUrl) actualizarUrlDivisa(codigoUrl);
  }, []);

  // Tasas en tiempo real desde Firebase (configuracion/divisas)
  useEffect(() => {
    let activo = true;
    const unsub = suscribirDivisas(
      (config) => {
        if (!activo) return;
        const nuevas = config.tasas;
        setTasas((previas) => {
          if (previas.BS === nuevas.BS && previas.COP === nuevas.COP) return previas;
          return nuevas;
        });
      },
      () => {
        /* sin permisos o sin conexión: se mantienen las tasas locales */
      }
    );
    return () => {
      activo = false;
      if (typeof unsub === 'function') unsub();
    };
  }, []);

  // Guarda las tasas en caché local para evitar saltos al recargar
  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_TASAS, JSON.stringify(tasas));
    } catch {
      /* modo privado: se ignora */
    }
  }, [tasas]);

  // Cuando cambian las tasas en Firebase, se actualiza el factor de la
  // moneda seleccionada y todos los precios de la tienda al instante.
  useEffect(() => {
    setSelectedCurrency((prev) => {
      const actualizada = construirMoneda(prev.code, tasas);
      if (
        prev.symbol === actualizada.symbol &&
        prev.factor === actualizada.factor &&
        prev.name === actualizada.name
      ) {
        return prev;
      }
      return actualizada;
    });
  }, [tasas]);

  // Persiste la moneda elegida en localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_MONEDA, JSON.stringify(selectedCurrency));
    } catch {
      /* modo privado: se ignora */
    }
  }, [selectedCurrency]);

  const updateCurrency = useCallback(
    (currency) => {
      const codigo = normalizarCodigoMoneda(currency?.code) || 'USD';
      setSelectedCurrency(construirMoneda(codigo, tasas));
      actualizarUrlDivisa(codigo);
    },
    [tasas]
  );

  return (
    <CurrencyContext.Provider value={{ selectedCurrency, updateCurrency, tasas }}>
      {children}
    </CurrencyContext.Provider>
  );
};
