import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { games as juegosBase } from '../WebLinks/DataBaseGames/GameDatabase';
import { combos as combosBase } from '../WebLinks/DataBaseGames/CombosDatabase';
import {
  aplicarOverridesJuegos,
  suscribirCatalogoOverrides,
} from '../services/catalogo';

// ============================================================
//  CATÁLOGO EN TIEMPO REAL
//  Suscribe los overrides guardados en Firestore (catalogo/{id})
//  y los aplica sobre la base estática de juegos. Así el panel
//  puede ocultar/mostrar juegos, cambiar precios, stock o regalos
//  sin tocar código y la tienda lo refleja al instante.
// ============================================================

export const CatalogoContext = createContext({
  games: juegosBase,
  combos: combosBase,
  overrides: new Map(),
});

export const CatalogoProvider = ({ children }) => {
  const [overrides, setOverrides] = useState(() => new Map());

  useEffect(() => {
    let activo = true;
    let unsub = null;
    try {
      unsub = suscribirCatalogoOverrides(
        (mapa) => {
          if (activo) setOverrides(mapa);
        },
        () => {
          /* sin permisos o sin conexión: se mantiene el catálogo base */
        }
      );
    } catch {
      /* Firebase no configurado */
    }
    return () => {
      activo = false;
      if (typeof unsub === 'function') unsub();
    };
  }, []);

  const value = useMemo(
    () => ({
      games: aplicarOverridesJuegos(juegosBase, overrides),
      combos: combosBase,
      overrides,
    }),
    [overrides]
  );

  return <CatalogoContext.Provider value={value}>{children}</CatalogoContext.Provider>;
};

export const useCatalogo = () => useContext(CatalogoContext);

export default CatalogoContext;
