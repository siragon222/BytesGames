import { useEffect, useState } from 'react';
import {
  normalizarConfigTarifasPlus,
  suscribirTarifasPlus,
} from '../services/tarifasPlus';

// Mantiene las tarifas de PS Plus sincronizadas en tiempo real con
// configuracion/tarifasPlus. Mientras carga (o si no hay documento)
// devuelve los precios por defecto.
export const useTarifasPlus = () => {
  const [config, setConfig] = useState(() => normalizarConfigTarifasPlus({}));

  useEffect(() => {
    let activo = true;
    const baja = suscribirTarifasPlus(
      (datos) => {
        if (activo) setConfig(datos);
      },
      () => {
        /* sin permisos o sin conexión: se mantienen los precios por defecto */
      }
    );
    return () => {
      activo = false;
      if (typeof baja === 'function') baja();
    };
  }, []);

  return config;
};
