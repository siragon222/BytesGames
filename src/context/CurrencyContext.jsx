import React, { createContext, useState, useEffect } from 'react';
import { TASAS_DOLAR } from '../config/tasasDolar';

export const CurrencyContext = createContext();

export const CurrencyProvider = ({ children }) => {
  const [selectedCurrency, setSelectedCurrency] = useState(() => {
    // Initialize from localStorage or default to Venezuela (USD as base)
    const savedCurrency = localStorage.getItem('selectedCurrency');
    const parsed = savedCurrency ? JSON.parse(savedCurrency) : null;
    // Monedas eliminadas (Chile CLP y Peru PEN): se resetea a USD
    const monedasEliminadas = ['CLP', 'PEN'];
    if (parsed && monedasEliminadas.includes(parsed.code)) {
      return { name: 'United States Dollar', code: 'USD', symbol: '$ ', factor: 1 };
    }
    // Si la moneda guardada tiene una tasa configurada, se usa la tasa
    // actual aunque el usuario ya la hubiera elegido antes.
    if (parsed && TASAS_DOLAR[parsed.code]) {
      return { ...parsed, factor: TASAS_DOLAR[parsed.code] };
    }
    return parsed || { name: 'United States Dollar', code: 'USD', symbol: '$ ', factor: 1 };
  });

  useEffect(() => {
    localStorage.setItem('selectedCurrency', JSON.stringify(selectedCurrency));
  }, [selectedCurrency]);

  const updateCurrency = (currency) => {
    let symbol;
    let factor;
    switch (currency.code) {
      case 'BS':
        symbol = 'Bs ';
        factor = TASAS_DOLAR.BS;
        break;
      case 'COP':
        symbol = 'COP ';
        factor = TASAS_DOLAR.COP;
        break;
      case 'USD':
        symbol = '$ ';
        factor = 1; // USD is the base currency
        break;
      default:
        symbol = '';
        factor = 1; // Default to 1 if currency code is unknown
    }
    setSelectedCurrency({ ...currency, symbol, factor });
  };

  return (
    <CurrencyContext.Provider value={{ selectedCurrency, updateCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}; 