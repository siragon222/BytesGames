import React, { useEffect, useMemo, useState } from 'react';
import {
  PLANTILLAS_WHATSAPP_POR_DEFECTO,
  VARIABLES_PLANTILLAS,
  guardarPlantillas,
  normalizarPlantillas,
  renderizarPlantilla,
  variablesDePedido,
} from '../../services/plantillas';
import { formatearFechaMs } from '../../utils/pedidos';

// ============================================================
//  PLANTILLAS RÁPIDAS DE WHATSAPP (PANEL DE GESTIÓN)
//  Edita los mensajes que el gestor envía al cliente desde el
//  detalle del pedido. Se guardan en configuracion/plantillasWhatsApp
//  y se renderizan con variables del pedido en tiempo real.
// ============================================================

const PEDIDO_EJEMPLO = {
  numero: 'BG-2026-0001',
  estado: 'pago_confirmado',
  totalUSD: 24.5,
  moneda: { code: 'USD', symbol: '$ ', factor: 1 },
  metodoLabel: 'Pago Móvil',
  items: [
    { title: 'EA Sports FC 26', cantidad: 2 },
    { title: 'Minecraft', cantidad: 1 },
  ],
  cliente: {
    nombre: 'María',
    apellido: 'Gómez',
    correo: 'maria@ejemplo.com',
  },
};

const GestionPlantillas = ({ datos, adminEmail = '' }) => {
  const base = useMemo(() => {
    const normalizado = normalizarPlantillas(datos || {});
    return normalizado.plantillas;
  }, [datos]);

  const [lista, setLista] = useState(() => base.map((p) => ({ ...p })));
  const [sucio, setSucio] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');
  const [exito, setExito] = useState('');

  useEffect(() => {
    if (!sucio) setLista(base.map((p) => ({ ...p })));
  }, [base, sucio]);

  const variablesEjemplo = useMemo(() => variablesDePedido(PEDIDO_EJEMPLO), []);

  const cambiarTexto = (id, texto) => {
    setLista((prev) => prev.map((p) => (p.id === id ? { ...p, texto } : p)));
    setSucio(true);
    setError('');
    setExito('');
  };

  const restablecerUna = (id) => {
    const original = PLANTILLAS_WHATSAPP_POR_DEFECTO.find((p) => p.id === id);
    if (!original) return;
    setLista((prev) =>
      prev.map((p) => (p.id === id ? { ...p, texto: original.texto } : p))
    );
    setSucio(true);
    setError('');
    setExito('');
  };

  const restablecerTodas = () => {
    setLista(PLANTILLAS_WHATSAPP_POR_DEFECTO.map((p) => ({ ...p })));
    setSucio(true);
    setError('');
    setExito(
      'Textos restablecidos en pantalla. Pulsa “Guardar todas las plantillas” para aplicarlos en Firebase.'
    );
  };

  const guardar = async () => {
    if (guardando) return;
    setError('');
    setExito('');
    const invalida = lista.find((p) => String(p.texto || '').trim().length < 5);
    if (invalida) {
      setError(`La plantilla “${invalida.label}” debe tener al menos 5 caracteres.`);
      return;
    }
    setGuardando(true);
    try {
      await guardarPlantillas(lista, adminEmail);
      setSucio(false);
      setExito('Plantillas guardadas. El gestor ya las usará al abrir WhatsApp.');
    } catch (err) {
      setError(err?.message || 'No se pudieron guardar las plantillas.');
    } finally {
      setGuardando(false);
    }
  };

  const actualizadoMs = datos?.actualizadoISO ? Date.parse(datos.actualizadoISO) : 0;

  return (
    <div className="pg-seccion">
      <div className="pg-seccion-cabecera">
        <div>
          <span className="pg-eyebrow">MENSAJES RÁPIDOS</span>
          <h2>Plantillas de WhatsApp</h2>
          <p>
            Personaliza los mensajes que se abren desde el detalle de cada pedido. Usa las
            variables entre llaves para rellenar automáticamente los datos del cliente y del
            pedido.
          </p>
        </div>
        <div className="pg-pedidos-contadores">
          <span className={`pg-contador-chip ${datos?.existe ? 'pg-contador-exito' : 'pg-contador-proceso'}`}>
            {datos?.existe ? '✅ Guardadas en Firebase' : '⏳ Valores por defecto'}
          </span>
        </div>
      </div>

      <section className="pg-caja-bloque pg-plantillas-variables">
        <div className="pg-caja-bloque-cabecera">
          <h3>Variables disponibles</h3>
          <span>Se reemplazan al elegir la plantilla en un pedido</span>
        </div>
        <div className="pg-variables-lista">
          {VARIABLES_PLANTILLAS.map((variable) => (
            <span key={variable.clave} className="pg-variable-chip" title={variable.ayuda}>
              <code>{`{${variable.clave}}`}</code>
              <small>{variable.ayuda}</small>
            </span>
          ))}
        </div>
        <p className="pg-modal-tenue">
          Ejemplo con un pedido de prueba: cliente “{variablesEjemplo.cliente}”, pedido{' '}
          {variablesEjemplo.pedido}, estado “{variablesEjemplo.estado}”, total{' '}
          {variablesEjemplo.total}, productos {variablesEjemplo.productos}, método{' '}
          {variablesEjemplo.metodo}.
        </p>
      </section>

      {exito && (
        <div className="pg-modal-exito" role="status">
          ✅ {exito}
        </div>
      )}
      {error && (
        <div className="pg-modal-error" role="alert">
          ⚠️ {error}
        </div>
      )}

      <div className="pg-plantillas-lista">
        {lista.map((plantilla) => {
          const preview = renderizarPlantilla(plantilla.texto, variablesEjemplo);
          const original = PLANTILLAS_WHATSAPP_POR_DEFECTO.find((p) => p.id === plantilla.id);
          const modificada = original && original.texto !== plantilla.texto;
          return (
            <article key={plantilla.id} className="pg-caja-bloque pg-plantilla-card">
              <div className="pg-caja-bloque-cabecera">
                <div>
                  <h3>{plantilla.label}</h3>
                  <span>{plantilla.descripcion}</span>
                </div>
                <div className="pg-badges">
                  {modificada && <span className="pg-badge pg-badge-neutro">Personalizada</span>}
                  <span className="pg-badge pg-badge-proceso">{plantilla.texto.length} car.</span>
                </div>
              </div>

              <label className="pg-campo">
                <span>Texto de la plantilla</span>
                <textarea
                  value={plantilla.texto}
                  onChange={(e) => cambiarTexto(plantilla.id, e.target.value)}
                  rows={3}
                  maxLength={1200}
                  disabled={guardando}
                />
              </label>

              <div className="pg-plantilla-preview">
                <span>Vista previa con pedido de ejemplo</span>
                <p>{preview || 'Sin texto'}</p>
              </div>

              <div className="pg-plantilla-acciones">
                <button
                  type="button"
                  className="pg-btn-mini"
                  onClick={() => restablecerUna(plantilla.id)}
                  disabled={guardando || !modificada}
                >
                  ↺ Restablecer texto
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <div className="pg-plantillas-pie">
        <div className="pg-plantillas-meta">
          {actualizadoMs > 0 ? (
            <span>
              Última actualización: <strong>{formatearFechaMs(actualizadoMs)}</strong>
              {datos?.actualizadoPor ? ` · ${datos.actualizadoPor}` : ''}
            </span>
          ) : (
            <span>Todavía no se han guardado plantillas personalizadas.</span>
          )}
          {sucio && <span className="pg-plantillas-pendiente">Cambios sin guardar</span>}
        </div>
        <div className="pg-plantillas-botones">
          <button
            type="button"
            className="pg-btn pg-btn-ghost"
            onClick={restablecerTodas}
            disabled={guardando}
          >
            Restablecer todas por defecto
          </button>
          <button
            type="button"
            className="pg-btn pg-btn-primario"
            onClick={guardar}
            disabled={guardando || !sucio}
          >
            {guardando ? 'Guardando…' : 'Guardar todas las plantillas'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default GestionPlantillas;
