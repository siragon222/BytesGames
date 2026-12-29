import React, { createContext, useState, useEffect, useContext, useMemo } from 'react';
import { pesoTotalItem } from '../utils/peso';
import {
  calcularDescuentoCupon,
  normalizarCupon,
  validarCupon,
} from '../services/cupones';
import { registrarEventoAnalitica } from '../services/analitica';
import { useAuth } from './AuthContext';
import { suscribirUsuario } from '../services/baseDatos';
import {
  calcularBytesGanados,
  calcularDescuentoBytes,
  normalizarConfigBytes,
  suscribirConfigBytes,
} from '../services/bytes';
import { suscribirTarifasPlus } from '../services/tarifasPlus';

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
  const { usuario, esGoogle } = useAuth();
  const [items, setItems] = useState(loadCart);
  const [cupon, setCupon] = useState(loadCupon);
  const [carritoId, setCarritoId] = useState(loadCarritoId);
  const [bytesConfig, setBytesConfig] = useState(() => normalizarConfigBytes({}));
  const [bytesPerfil, setBytesPerfil] = useState(null);
  const [usarBytes, setUsarBytes] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* modo privado: se ignora */
    }
  }, [items]);

  // Configuración de Bytes en tiempo real (pública).
  useEffect(() => {
    const off = suscribirConfigBytes((config) => setBytesConfig(config));
    return () => {
      if (typeof off === 'function') off();
    };
  }, []);

  // Tarifas de PS Plus en tiempo real: si el admin cambia el precio base
  // en USD, las membresías que ya estén en el carrito se actualizan solas.
  useEffect(() => {
    const off = suscribirTarifasPlus((config) => {
      if (!config.existe) return;
      setItems((prev) => {
        let huboCambios = false;
        const actualizados = prev.map((item) => {
          const gameId = String(item?.gameId || '');
          const planId = gameId.startsWith('plus-') ? gameId.slice(5) : '';
          if (!planId || !Object.prototype.hasOwnProperty.call(config.precios, planId)) {
            return item;
          }
          const precio = config.precios[planId];
          if (
            Number(item.precioUSD) === precio &&
            Number(item.precioOriginalUSD) === precio
          ) {
            return item;
          }
          huboCambios = true;
          return { ...item, precioUSD: precio, precioOriginalUSD: precio };
        });
        return huboCambios ? actualizados : prev;
      });
    });
    return () => {
      if (typeof off === 'function') off();
    };
  }, []);

  // Saldo de Bytes del cliente autenticado con Google.
  useEffect(() => {
    if (!esGoogle || !usuario?.uid) {
      setBytesPerfil(null);
      setUsarBytes(false);
      return undefined;
    }
    const off = suscribirUsuario(usuario.uid, (perfil) => setBytesPerfil(perfil));
    return () => {
      if (typeof off === 'function') off();
    };
  }, [esGoogle, usuario?.uid]);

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
    setUsarBytes(false);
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

  // ---------- Bytes: saldo disponible, canje opcional y ganancia estimada ----------
  const bytesDisponibles = useMemo(
    () => Math.max(0, Math.floor(Number(bytesPerfil?.bytes) || 0)),
    [bytesPerfil]
  );

  const baseTrasCuponUSD = useMemo(
    () =>
      Math.max(
        0,
        Math.round((subtotalUSD - descuentoUSD + Number.EPSILON) * 100) / 100
      ),
    [subtotalUSD, descuentoUSD]
  );

  const calculoBytes = useMemo(
    () =>
      calcularDescuentoBytes({
        baseUSD: baseTrasCuponUSD,
        bytesDisponibles,
        config: bytesConfig,
      }),
    [baseTrasCuponUSD, bytesDisponibles, bytesConfig]
  );

  const puedeUsarBytes = Boolean(
    esGoogle &&
      usuario?.uid &&
      bytesConfig.activo &&
      bytesDisponibles > 0 &&
      calculoBytes.descuentoUSD > 0
  );

  // Si el saldo/configuración/carrito deja de permitir el canje, se desmarca.
  useEffect(() => {
    if (usarBytes && !puedeUsarBytes) setUsarBytes(false);
  }, [usarBytes, puedeUsarBytes]);

  const descuentoBytesUSD =
    usarBytes && puedeUsarBytes ? calculoBytes.descuentoUSD : 0;
  const bytesUsados = usarBytes && puedeUsarBytes ? calculoBytes.bytesUsados : 0;

  const totalUSD = useMemo(
    () =>
      Math.max(
        0,
        Math.round((baseTrasCuponUSD - descuentoBytesUSD + Number.EPSILON) * 100) / 100
      ),
    [baseTrasCuponUSD, descuentoBytesUSD]
  );

  const bytesGanadosEstimados = useMemo(
    () => calcularBytesGanados(totalUSD, bytesConfig),
    [totalUSD, bytesConfig]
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
        bytesConfig,
        bytesCliente: bytesPerfil,
        bytesDisponibles,
        puedeUsarBytes,
        usarBytes,
        setUsarBytes,
        descuentoBytesUSD,
        bytesUsados,
        maxDescuentoBytesUSD: calculoBytes.maxDescuentoUSD,
        maxBytesUsables: calculoBytes.maxBytesUsables,
        bytesGanadosEstimados,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
