import React, { createContext, useState, useEffect } from 'react';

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
        factor = 195; // Placeholder: You need to set your actual conversion factor for BS
        break;
      case 'COP':
        symbol = 'COP ';
        factor = 4000; // Placeholder: You need to set your actual conversion factor for COP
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