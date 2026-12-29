import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { TASAS_POR_DEFECTO } from '../../config/tasasDolar';
import { CurrencyContext } from '../../context/CurrencyContext';
import { mensajeErrorFirestore } from '../../services/pedidos';
import {
  PLANES_TARIFAS_PLUS,
  PRECIOS_PLUS_POR_DEFECTO,
  actualizarTarifasPlus,
  formatearPrecioUSD,
  normalizarConfigTarifasPlus,
  suscribirTarifasPlus,
} from '../../services/tarifasPlus';
import { formatearFechaMs } from '../../utils/pedidos';

// ============================================================
//  TARIFAS DE PLAYSTATION PLUS (PANEL DE GESTIÓN)
//  - El administrador define el precio base en USD de cada plan.
//  - Se guarda en Firestore (configuracion/tarifasPlus).
//  - La página pública de Plus y el carrito lo leen en tiempo real
//    y lo convierten a BS/COP con las tasas de Divisas.
// ============================================================

const formatearNumero = (valor, decimales = 2) => {
  const numero = Number(valor);
  if (!Number.isFinite(numero)) return '—';
  return numero.toLocaleString('es-VE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: decimales,
  });
};

const parsearNumero = (valor) => {
  if (valor === null || valor === undefined || valor === '') return NaN;
  const numero = Number(String(valor).trim().replace(',', '.'));
  return Number.isFinite(numero) ? numero : NaN;
};

const formDesdePrecios = (precios = PRECIOS_PLUS_POR_DEFECTO) => ({
  ps4: String(precios.ps4 ?? PRECIOS_PLUS_POR_DEFECTO.ps4),
  ps5: String(precios.ps5 ?? PRECIOS_PLUS_POR_DEFECTO.ps5),
  secundaria: String(precios.secundaria ?? PRECIOS_PLUS_POR_DEFECTO.secundaria),
});

const GestionTarifasPlus = ({ adminEmail = '', onIrADivisas }) => {
  const contextoDivisas = useContext(CurrencyContext);
  const tasas = contextoDivisas?.tasas || TASAS_POR_DEFECTO;

  const [config, setConfig] = useState(() => normalizarConfigTarifasPlus({}));
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState('');
  const [form, setForm] = useState(() => formDesdePrecios(PRECIOS_PLUS_POR_DEFECTO));
  const [guardando, setGuardando] = useState(false);
  const [errorGuardado, setErrorGuardado] = useState('');
  const [exito, setExito] = useState('');
  const inicializadoRef = useRef(false);

  // Sincroniza con Firestore en tiempo real
  useEffect(() => {
    let activo = true;
    const unsub = suscribirTarifasPlus(
      (datos) => {
        if (!activo) return;
        setConfig(datos);
        setCargando(false);
        setErrorCarga('');
        if (!inicializadoRef.current) {
          inicializadoRef.current = true;
          setForm(formDesdePrecios(datos.precios));
        }
      },
      (error) => {
        if (!activo) return;
        setCargando(false);
        setErrorCarga(mensajeErrorFirestore(error, 'carga de tarifas de PS Plus'));
      }
    );
    return () => {
      activo = false;
      if (typeof unsub === 'function') unsub();
    };
  }, []);

  const cambiosPendientes = useMemo(
    () =>
      PLANES_TARIFAS_PLUS.some((plan) => {
        const valor = parsearNumero(form[plan.id]);
        return (
          !Number.isFinite(valor) ||
          Math.abs(valor - config.precios[plan.id]) > 1e-9
        );
      }),
    [form, config.precios]
  );

  const guardar = async (e) => {
    e.preventDefault();
    if (guardando) return;
    setErrorGuardado('');
    setExito('');

    const precios = {};
    for (const plan of PLANES_TARIFAS_PLUS) {
      const valor = parsearNumero(form[plan.id]);
      if (!Number.isFinite(valor) || valor <= 0) {
        setErrorGuardado(`Ingresa un precio válido en USD para ${plan.nombre}.`);
        return;
      }
      if (valor > 100000) {
        setErrorGuardado(
          `El precio de ${plan.nombre} parece demasiado alto. Revisa el valor ingresado.`
        );
        return;
      }
      precios[plan.id] = valor;
    }

    setGuardando(true);
    try {
      const guardadas = await actualizarTarifasPlus(precios, adminEmail);
      setConfig(guardadas);
      setForm(formDesdePrecios(guardadas.precios));
      setExito(
        'Tarifas de PS Plus actualizadas en Firebase. Las tarjetas de la web y el carrito ya muestran los nuevos precios convertidos a la divisa seleccionada.'
      );
    } catch (error) {
      setErrorGuardado(mensajeErrorFirestore(error, 'actualización de tarifas de PS Plus'));
    } finally {
      setGuardando(false);
    }
  };

  const restaurarVigentes = () => {
    setForm(formDesdePrecios(config.precios));
    setErrorGuardado('');
    setExito('');
  };

  const usarPorDefecto = () => {
    setForm(formDesdePrecios(PRECIOS_PLUS_POR_DEFECTO));
    setErrorGuardado('');
    setExito('');
  };

  return (
    <div className="pg-seccion">
      <div className="pg-seccion-cabecera">
        <div>
          <span className="pg-eyebrow">TARIFAS DE PLAYSTATION PLUS</span>
          <h2>Precios base en dólares</h2>
          <p>
            Define el precio base en USD de cada membresía de PlayStation Plus. La página
            pública de Plus y el carrito toman estas tarifas en tiempo real y las convierten
            a bolívares (BS) y pesos colombianos (COP) con las tasas configuradas en Divisas.
          </p>
        </div>
        <div className="pg-pedidos-contadores">
          <span
            className={`pg-contador-chip ${
              config.existe ? 'pg-contador-exito' : 'pg-contador-proceso'
            }`}
          >
            {config.existe ? '✅ Tarifas en Firebase' : '⏳ Tarifas por defecto'}
          </span>
        </div>
      </div>

      {cargando && (
        <div className="pg-cargando">
          <span className="pg-spinner" aria-hidden="true" /> Cargando tarifas de PS Plus desde
          Firebase…
        </div>
      )}

      {errorCarga && (
        <div className="pg-alerta-error" role="alert">
          <strong>⚠️ No se pudieron leer las tarifas de PS Plus desde Firebase</strong>
          <span>{errorCarga}</span>
        </div>
      )}

      <div className="pg-divisas-grid">
        <form className="pg-caja-bloque pg-divisas-form" onSubmit={guardar}>
          <div className="pg-caja-bloque-cabecera">
            <h3>Tarifas por plan</h3>
            <span>
              1 USD = Bs {formatearNumero(tasas.BS)} · COP {formatearNumero(tasas.COP)}
            </span>
          </div>

          <div className="pg-plus-tarifas-grid">
            {PLANES_TARIFAS_PLUS.map((plan) => {
              const precioEscrito = parsearNumero(form[plan.id]);
              const convertible = Number.isFinite(precioEscrito) && precioEscrito > 0;
              return (
                <article
                  key={plan.id}
                  className={`pg-plus-tarifa ${
                    plan.id === 'ps5' ? 'pg-plus-tarifa-destacada' : ''
                  }`}
                >
                  <div className="pg-plus-tarifa-cabecera">
                    <div>
                      <span className="pg-plus-tarifa-etiqueta">{plan.etiqueta}</span>
                      <strong>{plan.nombre}</strong>
                      <small>
                        {plan.consola} · Licencia {plan.licencia.toLowerCase()}
                      </small>
                    </div>
                    <span className="pg-plus-tarifa-icono" aria-hidden="true">
                      {plan.id === 'ps5' ? '★' : '🎮'}
                    </span>
                  </div>

                  <div className="pg-divisas-campo">
                    <label htmlFor={`pg-plus-precio-${plan.id}`}>Precio base (USD)</label>
                    <div className="pg-divisas-input-wrap">
                      <span className="pg-divisas-prefijo">$</span>
                      <input
                        id={`pg-plus-precio-${plan.id}`}
                        type="number"
                        inputMode="decimal"
                        min="0.01"
                        step="0.01"
                        value={form[plan.id]}
                        onChange={(e) => {
                          const valor = e.target.value;
                          setForm((prev) => ({ ...prev, [plan.id]: valor }));
                          setErrorGuardado('');
                          setExito('');
                        }}
                        disabled={guardando}
                        placeholder={String(PRECIOS_PLUS_POR_DEFECTO[plan.id])}
                      />
                      <span className="pg-divisas-sufijo">USD</span>
                    </div>
                  </div>

                  <div className="pg-plus-tarifa-preview">
                    <span className="pg-plus-tarifa-preview-titulo">
                      Conversión con las tasas actuales
                    </span>
                    <div className="pg-plus-tarifa-preview-valores">
                      <span>
                        <b>Bs</b>{' '}
                        {convertible
                          ? formatearNumero(precioEscrito * (Number(tasas.BS) || 0))
                          : '—'}
                      </span>
                      <span>
                        <b>COP</b>{' '}
                        {convertible
                          ? formatearNumero(precioEscrito * (Number(tasas.COP) || 0))
                          : '—'}
                      </span>
                    </div>
                    <small>
                      Tarifa guardada: {formatearPrecioUSD(config.precios[plan.id])} USD
                    </small>
                  </div>
                </article>
              );
            })}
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
              {guardando ? 'Guardando en Firebase…' : 'Guardar y actualizar tarifas'}
            </button>
          </div>
        </form>

        <div className="pg-divisas-lateral">
          <section className="pg-caja-bloque">
            <div className="pg-caja-bloque-cabecera">
              <h3>Conversión vigente</h3>
              <span>Divisas</span>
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
                  <small>1 USD = Bs {formatearNumero(tasas.BS)}</small>
                </div>
                <b>{formatearNumero(tasas.BS)}</b>
              </li>
              <li>
                <span className="pg-divisas-moneda pg-divisas-moneda-cop">COP</span>
                <div>
                  <strong>Peso colombiano</strong>
                  <small>1 USD = COP {formatearNumero(tasas.COP)}</small>
                </div>
                <b>{formatearNumero(tasas.COP)}</b>
              </li>
            </ul>
            <p className="pg-divisas-nota">
              Las tarjetas de PlayStation Plus de la web convierten automáticamente estos
              precios en USD usando las tasas de Divisas que elija cada visitante.
            </p>
            {typeof onIrADivisas === 'function' && (
              <div className="pg-plus-tarifas-ir">
                <button type="button" className="pg-btn pg-btn-ghost" onClick={onIrADivisas}>
                  Actualizar tasas en Divisas →
                </button>
              </div>
            )}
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
                Aún no se han guardado tarifas en Firebase. La tienda está usando los valores
                por defecto (PS4 {formatearPrecioUSD(PRECIOS_PLUS_POR_DEFECTO.ps4)}, PS5{' '}
                {formatearPrecioUSD(PRECIOS_PLUS_POR_DEFECTO.ps5)}, Secundaria{' '}
                {formatearPrecioUSD(PRECIOS_PLUS_POR_DEFECTO.secundaria)}).
              </p>
            )}
            <p className="pg-divisas-nota">
              🔗 Documento: <code>configuracion/tarifasPlus</code>. Lectura pública para la
              tienda y escritura solo para administradores (recuerda publicar{' '}
              <code>firestore.rules</code>).
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default GestionTarifasPlus;
