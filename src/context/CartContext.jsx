import React, { createContext, useState, useEffect, useContext, useMemo } from 'react';
import { pesoTotalItem } from '../utils/peso';

// ============================================================
//  CONTEXTO DEL CARRITO DE COMPRAS
//  Acumula los productos con sus opciones de licencia.
//  Se guarda en localStorage para que no se pierda al recargar.
// ============================================================

export const CartContext = createContext();

const STORAGE_KEY = 'bytesgames_cart';

const loadCart = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(loadCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  // Agregar producto (si es identico, solo aumenta la cantidad)
  const addItem = (item) => {
    setItems((prev) => {
      const index = prev.findIndex((p) => p.key === item.key);
      if (index !== -1) {
        const updated = [...prev];
        updated[index] = {
          ...updated[index],
          ...item,
          cantidad: updated[index].cantidad + 1,
        };
        return updated;
      }
      return [...prev, { ...item, cantidad: 1 }];
    });
  };

  const removeItem = (key) => {
    setItems((prev) => prev.filter((p) => p.key !== key));
  };

  const updateCantidad = (key, cantidad) => {
    if (cantidad < 1) {
      removeItem(key);
      return;
    }
    setItems((prev) => prev.map((p) => (p.key === key ? { ...p, cantidad } : p)));
  };

  const clearCart = () => setItems([]);

  // Totales calculados en USD (base) — se multiplican por el factor de moneda al mostrar
  const totalUSD = useMemo(
    () => items.reduce((sum, p) => sum + p.precioUSD * p.cantidad, 0),
    [items]
  );

  const totalUnidades = useMemo(
    () => items.reduce((sum, p) => sum + p.cantidad, 0),
    [items]
  );

  // Peso total de instalación (GB): suma de peso unitario × cantidad
  const totalGB = useMemo(
    () =>
      items.reduce((sum, p) => {
        const peso = pesoTotalItem(p);
        return sum + (peso || 0);
      }, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateCantidad,
        clearCart,
        totalUSD,
        totalUnidades,
        totalGB,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
