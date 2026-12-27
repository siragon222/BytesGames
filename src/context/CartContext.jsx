import React, { createContext, useState, useEffect, useContext, useMemo } from 'react';
import { pesoTotalItem } from '../utils/peso';
import {
  calcularDescuentoCupon,
  normalizarCupon,
  validarCupon,
} from '../services/cupones';
import { registrarEventoAnalitica } from '../services/analitica';

// ============================================================
//  CONTEXTO DEL CARRITO DE COMPRAS
//  Acumula los productos con sus opciones de licencia.
//  Se guarda en localStorage para que no se pierda al recargar.
//  También administra el cupón aplicado y calcula el desglose:
//    precio original · ahorro de catálogo · cupón · total final
// ============================================================

export const CartContext = createContext();

const STORAGE_KEY = 'bytesgames_cart';
const CLAVE_CUPON = 'bytesgames_cupon';
const CLAVE_CARRITO_ID = 'bytesgames_carrito_id';

const loadCart = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const loadCupon = () => {
  try {
    const raw = localStorage.getItem(CLAVE_CUPON);
    if (!raw) return null;
    const datos = JSON.parse(raw);
    const cupon = normalizarCupon(datos?.codigo, datos);
    return cupon.codigo ? cupon : null;
  } catch {
    return null;
  }
};

export const crearIdCarrito = () =>
  `cart_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

const loadCarritoId = () => {
  try {
    const guardado = localStorage.getItem(CLAVE_CARRITO_ID);
    if (guardado) return guardado;
    const nuevo = crearIdCarrito();
    localStorage.setItem(CLAVE_CARRITO_ID, nuevo);
    return nuevo;
  } catch {
    return crearIdCarrito();
  }
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(loadCart);
  const [cupon, setCupon] = useState(loadCupon);
  const [carritoId, setCarritoId] = useState(loadCarritoId);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* modo privado: se ignora */
    }
  }, [items]);

  useEffect(() => {
    try {
      if (cupon) localStorage.setItem(CLAVE_CUPON, JSON.stringify(cupon));
      else localStorage.removeItem(CLAVE_CUPON);
    } catch {
      /* modo privado: se ignora */
    }
  }, [cupon]);

  // Agregar producto (si es identico, solo aumenta la cantidad)
  const addItem = (item) => {
    const eraVacio = items.length === 0;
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
    if (eraVacio) {
      registrarEventoAnalitica('carrito_creado', {
        carritoId,
        items: 1,
        totalUSD: Number(item.precioUSD) || 0,
      }).catch(() => {});
    }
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

  const clearCart = () => {
    setItems([]);
    setCupon(null);
    const nuevoId = crearIdCarrito();
    setCarritoId(nuevoId);
    try {
      localStorage.setItem(CLAVE_CARRITO_ID, nuevoId);
    } catch {
      /* modo privado: se ignora */
    }
  };

  // Valida el cupón contra Firestore y lo deja aplicado al carrito.
  const aplicarCupon = async (codigo) => {
    const subtotalBase = items.reduce(
      (sum, p) => sum + (Number(p.precioUSD) || 0) * (Number(p.cantidad) || 0),
      0
    );
    const resultado = await validarCupon(codigo, {
      subtotalUSD: subtotalBase,
      items: items.map((p) => ({ ...p, precioUSD: Number(p.precioUSD) || 0 })),
    });
    if (resultado.ok) {
      setCupon(resultado.cupon);
    }
    return resultado;
  };

  const quitarCupon = () => setCupon(null);

  // ---------- Totales en USD (base) ----------
  const subtotalUSD = useMemo(
    () => items.reduce((sum, p) => sum + (Number(p.precioUSD) || 0) * (p.cantidad || 0), 0),
    [items]
  );

  const subtotalOriginalUSD = useMemo(
    () =>
      items.reduce(
        (sum, p) =>
          sum +
          (Number(p.precioOriginalUSD) || Number(p.precioUSD) || 0) * (p.cantidad || 0),
        0
      ),
    [items]
  );

  const ahorroCatalogoUSD = useMemo(
    () => Math.max(0, subtotalOriginalUSD - subtotalUSD),
    [subtotalOriginalUSD, subtotalUSD]
  );

  const descuentoUSD = useMemo(() => {
    if (!cupon) return 0;
    return calcularDescuentoCupon(cupon, items, subtotalUSD);
  }, [cupon, items, subtotalUSD]);

  // Si el carrito cambia y el cupón deja de aplicar, se retira solo.
  useEffect(() => {
    if (!cupon) return;
    if (items.length === 0 || descuentoUSD <= 0) {
      setCupon(null);
    }
  }, [cupon, items.length, descuentoUSD]);

  const totalUSD = useMemo(
    () => Math.max(0, Math.round((subtotalUSD - descuentoUSD + Number.EPSILON) * 100) / 100),
    [subtotalUSD, descuentoUSD]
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
        subtotalUSD,
        subtotalOriginalUSD,
        ahorroCatalogoUSD,
        descuentoUSD,
        cupon,
        aplicarCupon,
        quitarCupon,
        totalUSD,
        totalUnidades,
        totalGB,
        carritoId,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
