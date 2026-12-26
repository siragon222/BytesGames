import React, { useEffect, useMemo, useRef, useState } from 'react';
import { TASAS_POR_DEFECTO } from '../../config/tasasDolar';
import {
  actualizarDivisas,
  normalizarConfigDivisas,
  suscribirDivisas,
} from '../../services/divisas';
import { mensajeErrorFirestore } from '../../services/pedidos';
import { formatearFechaMs } from '../../utils/pedidos';

// ============================================================
//  DIVISAS Y TASAS DE CAMBIO (PANEL DE GESTIÓN)
//  - Dólar (USD) es la moneda base.
//  - El administrador actualiza cuántos bolívares (BS) y pesos
//    colombianos (COP) equivalen a 1 USD.
//  - Se guarda en Firestore (configuracion/divisas) y toda la
//    tienda la recibe en tiempo real.
// ============================================================

const formatearNumero = (valor, decimales = 2) => {
  const numero = Number(valor);
  if (!Number.isFinite(numero)) return '—';
  return numero.toLocaleString('es-VE', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimales,
  });
};

const GestionDivisas = ({ adminEmail }) => {
  const [config, setConfig] = useState(() => normalizarConfigDivisas({}));
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState('');
  const [bs, setBs] = useState(String(TASAS_POR_DEFECTO.BS));
  const [cop, setCop] = useState(String(TASAS_POR_DEFECTO.COP));
  const [guardando, setGuardando] = useState(false);
  const [errorGuardado, setErrorGuardado] = useState('');
  const [exito, setExito] = useState('');
  const inicializadoRef = useRef(false);

  // Sincroniza con Firestore en tiempo real
  useEffect(() => {
    let activo = true;
    const unsub = suscribirDivisas(
      (datos) => {
        if (!activo) return;
        setConfig(datos);
        setCargando(false);
        setErrorCarga('');
        if (!inicializadoRef.current) {
          inicializadoRef.current = true;
          setBs(String(datos.tasas.BS));
          setCop(String(datos.tasas.COP));
        }
      },
      (error) => {
        if (!activo) return;
        setCargando(false);
        setErrorCarga(mensajeErrorFirestore(error, 'carga de divisas'));
      }
    );
    return () => {
      activo = false;
      if (typeof unsub === 'function') unsub();
    };
  }, []);

  const tasasVigentes = config.tasas;

  const cambiosPendientes = useMemo(() => {
    const bsNum = Number(bs);
    const copNum = Number(cop);
    if (!Number.isFinite(bsNum) || !Number.isFinite(copNum)) return true;
    return (
      Math.abs(bsNum - tasasVigentes.BS) > 1e-9 || Math.abs(copNum - tasasVigentes.COP) > 1e-9
    );
  }, [bs, cop, tasasVigentes]);

  const guardar = async (e) => {
    e.preventDefault();
    if (guardando) return;
    setErrorGuardado('');
    setExito('');

    const bsNum = Number(String(bs).replace(',', '.'));
    const copNum = Number(String(cop).replace(',', '.'));
    if (!Number.isFinite(bsNum) || bsNum <= 0) {
      setErrorGuardado('Ingresa una tasa válida de bolívares (BS) mayor que 0.');
      return;
    }
    if (!Number.isFinite(copNum) || copNum <= 0) {
      setErrorGuardado('Ingresa una tasa válida de pesos colombianos (COP) mayor que 0.');
      return;
    }

    setGuardando(true);
    try {
      const guardadas = await actualizarDivisas({ BS: bsNum, COP: copNum }, adminEmail);
      setBs(String(guardadas.BS));
      setCop(String(guardadas.COP));
      setConfig((prev) => ({
        ...prev,
        existe: true,
        tasas: guardadas,
        actualizadoPor: adminEmail || prev.actualizadoPor,
        fechaActualizacionMs: Date.now(),
        fechaActualizacionISO: new Date().toISOString(),
      }));
      setExito(
        'Divisas actualizadas en Firebase. La tienda ya muestra los precios con las nuevas tasas.'
      );
    } catch (error) {
      setErrorGuardado(mensajeErrorFirestore(error, 'actualización de divisas'));
    } finally {
      setGuardando(false);
    }
  };

  const restaurarVigentes = () => {
    setBs(String(tasasVigentes.BS));
    setCop(String(tasasVigentes.COP));
    setErrorGuardado('');
    setExito('');
  };

  const usarPorDefecto = () => {
    setBs(String(TASAS_POR_DEFECTO.BS));
    setCop(String(TASAS_POR_DEFECTO.COP));
    setErrorGuardado('');
    setExito('');
  };

  return (
    <div className="pg-seccion">
      <div className="pg-seccion-cabecera">
        <div>
          <span className="pg-eyebrow">DIVISAS Y TASAS DE CAMBIO</span>
          <h2>Moneda de la tienda</h2>
          <p>
            El dólar (USD) es la moneda base de los precios. Desde aquí puedes actualizar cuántos
            bolívares (BS) y pesos colombianos (COP) equivalen a 1 USD. Los cambios se guardan en
            Firebase y toda la tienda los aplica al instante.
          </p>
        </div>
        <div className="pg-pedidos-contadores">
          <span className={`pg-contador-chip ${config.existe ? 'pg-contador-exito' : 'pg-contador-proceso'}`}>
            {config.existe ? '✅ Tasas en Firebase' : '⏳ Tasas por defecto'}
          </span>
        </div>
      </div>

      {cargando && (
        <div className="pg-cargando">
          <span className="pg-spinner" aria-hidden="true" /> Cargando tasas desde Firebase…
        </div>
      )}

      {errorCarga && (
        <div className="pg-alerta-error" role="alert">
          <strong>⚠️ No se pudieron leer las divisas desde Firebase</strong>
          <span>{errorCarga}</span>
        </div>
      )}

      <div className="pg-divisas-grid">
        <form className="pg-caja-bloque pg-divisas-form" onSubmit={guardar}>
          <div className="pg-caja-bloque-cabecera">
            <h3>Actualizar tasas de cambio</h3>
            <span>1 USD = …</span>
          </div>

          <div className="pg-divisas-campo">
            <label htmlFor="pg-divisa-usd">Dólar estadounidense (USD) · moneda base</label>
            <div className="pg-divisas-input-wrap">
              <span className="pg-divisas-prefijo">$</span>
              <input id="pg-divisa-usd" type="text" value="1.00" readOnly disabled />
              <span className="pg-divisas-sufijo">USD</span>
            </div>
            <small className="pg-divisas-ayuda">
              Moneda fija de referencia: los precios se guardan en USD.
            </small>
          </div>

          <div className="pg-divisas-campo">
            <label htmlFor="pg-divisa-bs">Bolívares por 1 dólar (BS)</label>
            <div className="pg-divisas-input-wrap">
              <span className="pg-divisas-prefijo">Bs</span>
              <input
                id="pg-divisa-bs"
                type="number"
                inputMode="decimal"
                min="0.0001"
                step="any"
                value={bs}
                onChange={(e) => {
                  setBs(e.target.value);
                  setErrorGuardado('');
                  setExito('');
                }}
                disabled={guardando}
                placeholder="Ej: 1100"
              />
              <span className="pg-divisas-sufijo">BS</span>
            </div>
            <small className="pg-divisas-ayuda">
              Un producto de $10 se mostrará como Bs {formatearNumero(10 * (Number(bs) || 0))}.
            </small>
          </div>

          <div className="pg-divisas-campo">
            <label htmlFor="pg-divisa-cop">Pesos colombianos por 1 dólar (COP)</label>
            <div className="pg-divisas-input-wrap">
              <span className="pg-divisas-prefijo">$</span>
              <input
                id="pg-divisa-cop"
                type="number"
                inputMode="decimal"
                min="0.0001"
                step="any"
                value={cop}
                onChange={(e) => {
                  setCop(e.target.value);
                  setErrorGuardado('');
                  setExito('');
                }}
                disabled={guardando}
                placeholder="Ej: 3500"
              />
              <span className="pg-divisas-sufijo">COP</span>
            </div>
            <small className="pg-divisas-ayuda">
              Un producto de $10 se mostrará como COP {formatearNumero(10 * (Number(cop) || 0))}.
            </small>
          </div>

          {errorGuardado && (
            <p className="pg-modal-error pg-divisas-mensaje" role="alert">
              ⚠️ {errorGuardado}
            </p>
          )}
          {exito && (
            <p className="pg-modal-exito pg-divisas-mensaje" role="status">
              ✅ {exito}
            </p>
          )}

          <div className="pg-divisas-acciones">
            <button
              type="button"
              className="pg-btn pg-btn-ghost"
              onClick={restaurarVigentes}
              disabled={guardando || !cambiosPendientes}
            >
              Descartar cambios
            </button>
            <button
              type="button"
              className="pg-btn pg-btn-ghost"
              onClick={usarPorDefecto}
              disabled={guardando}
            >
              Valores por defecto
            </button>
            <button
              type="submit"
              className="pg-btn pg-btn-primario"
              disabled={guardando || !cambiosPendientes}
            >
              {guardando ? 'Guardando en Firebase…' : 'Guardar y actualizar divisas'}
            </button>
          </div>
        </form>

        <div className="pg-divisas-lateral">
          <section className="pg-caja-bloque">
            <div className="pg-caja-bloque-cabecera">
              <h3>Tasas vigentes en la tienda</h3>
              <span>{config.existe ? 'Firebase' : 'Por defecto'}</span>
            </div>
            <ul className="pg-divisas-lista">
              <li>
                <span className="pg-divisas-moneda pg-divisas-moneda-usd">USD</span>
                <div>
                  <strong>Dólar estadounidense</strong>
                  <small>Moneda base · $</small>
                </div>
                <b>1.00</b>
              </li>
              <li>
                <span className="pg-divisas-moneda pg-divisas-moneda-bs">BS</span>
                <div>
                  <strong>Bolívar venezolano</strong>
                  <small>1 USD = Bs {formatearNumero(tasasVigentes.BS)}</small>
                </div>
                <b>{formatearNumero(tasasVigentes.BS)}</b>
              </li>
              <li>
                <span className="pg-divisas-moneda pg-divisas-moneda-cop">COP</span>
                <div>
                  <strong>Peso colombiano</strong>
                  <small>1 USD = COP {formatearNumero(tasasVigentes.COP)}</small>
                </div>
                <b>{formatearNumero(tasasVigentes.COP)}</b>
              </li>
            </ul>
          </section>

          <section className="pg-caja-bloque pg-divisas-info">
            <h3>Última actualización</h3>
            {config.fechaActualizacionMs > 0 ? (
              <>
                <p>
                  <strong>{formatearFechaMs(config.fechaActualizacionMs)}</strong>
                </p>
                <p className="pg-modal-tenue">
                  Actualizado por: {config.actualizadoPor || 'Administrador'}
                </p>
              </>
            ) : (
              <p className="pg-modal-tenue">
                Aún no se han guardado tasas en Firebase. La tienda está usando los valores por
                defecto (1 USD = Bs {formatearNumero(TASAS_POR_DEFECTO.BS)} = COP{' '}
                {formatearNumero(TASAS_POR_DEFECTO.COP)}).
              </p>
            )}
            <p className="pg-divisas-nota">
              🔗 También puedes elegir la divisa directamente desde la URL de la tienda:
              <code>?divisa=USD</code>, <code>?divisa=BS</code> o <code>?divisa=COP</code>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default GestionDivisas;
