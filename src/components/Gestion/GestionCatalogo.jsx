import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useCatalogo } from '../../context/CatalogoContext';
import { games as juegosBase } from '../../WebLinks/DataBaseGames/GameDatabase';
import {
  guardarOverrideCatalogo,
  overrideTieneCambios,
  restablecerOverrideCatalogo,
} from '../../services/catalogo';
import { mensajeErrorFirestore } from '../../services/pedidos';
import { formatearFechaMs } from '../../utils/pedidos';

// ============================================================
//  GESTIÓN DEL CATÁLOGO SIN TOCAR CÓDIGO
//  Panel para ocultar/mostrar juegos, cambiar stock, precio o
//  si incluye regalo. Los overrides se guardan en Firestore
//  (catalogo/{gameId}) y CatalogoContext los aplica al instante.
// ============================================================

const FILTROS = [
  { id: 'todos', label: 'Todos los juegos' },
  { id: 'personalizados', label: 'Con cambios' },
  { id: 'ocultos', label: 'Ocultos' },
  { id: 'visibles', label: 'Visibles' },
  { id: 'sin-stock', label: 'Sin stock' },
  { id: 'con-regalo', label: 'Con regalo' },
];

const precioBaseTexto = (game) => {
  const base = String(game?.price || '').replace(/[^0-9.,]/g, '').replace(',', '.');
  const numero = Number(base);
  return Number.isFinite(numero) ? numero : '';
};

const GestionCatalogo = ({ adminEmail = '' }) => {
  const { games = [], overrides = new Map() } = useCatalogo();
  const [busqueda, setBusqueda] = useState('');
  const [filtro, setFiltro] = useState('todos');
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState({
    oculto: 'original',
    stock: 'original',
    regalo: 'original',
    precio: '',
  });
  const [guardando, setGuardando] = useState(false);
  const [errorModal, setErrorModal] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [errorLista, setErrorLista] = useState('');
  const [ocupadoId, setOcupadoId] = useState('');

  const basePorId = useMemo(() => {
    const mapa = new Map();
    (juegosBase || []).forEach((game) => mapa.set(String(game.id), game));
    return mapa;
  }, []);

  useEffect(() => {
    if (!editando) return undefined;
    const anterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const alPulsar = (e) => {
      if (e.key === 'Escape' && !guardando) setEditando(null);
    };
    document.addEventListener('keydown', alPulsar);
    return () => {
      document.body.style.overflow = anterior;
      document.removeEventListener('keydown', alPulsar);
    };
  }, [editando, guardando]);

  const resumen = useMemo(() => {
    let ocultos = 0;
    let sinStock = 0;
    let conRegalo = 0;
    let personalizados = 0;
    games.forEach((game) => {
      const ov = overrides.get(String(game.id));
      const tiene = overrideTieneCambios(ov);
      if (tiene) personalizados += 1;
      const oculto = tiene && ov.oculto !== null ? Boolean(ov.oculto) : game.Oculto === 'si';
      const stock = tiene && ov.stock ? ov.stock : game.stock;
      const regalo = tiene && ov.regalo ? ov.regalo : game.regalo;
      if (oculto) ocultos += 1;
      if (stock === 'no') sinStock += 1;
      if (regalo === 'si') conRegalo += 1;
    });
    return { total: games.length, ocultos, sinStock, conRegalo, personalizados };
  }, [games, overrides]);

  const lista = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();
    return games
      .map((game) => {
        const original = basePorId.get(String(game.id)) || game;
        const ov = overrides.get(String(game.id));
        const tieneOverride = overrideTieneCambios(ov);
        const oculto = tieneOverride && ov.oculto !== null ? Boolean(ov.oculto) : game.Oculto === 'si';
        const stock = tieneOverride && ov.stock ? ov.stock : game.stock;
        const regalo = tieneOverride && ov.regalo ? ov.regalo : game.regalo;
        return { game, original, ov, tieneOverride, oculto, stock, regalo };
      })
      .filter((item) => {
        const { game, tieneOverride, oculto, stock, regalo } = item;
        const coincide = !texto ||
          [game.title, game.id, game.platforms, game.genre]
            .filter(Boolean)
            .join(' ')
            .toLowerCase()
            .includes(texto);
        if (!coincide) return false;
        if (filtro === 'personalizados' && !tieneOverride) return false;
        if (filtro === 'ocultos' && !oculto) return false;
        if (filtro === 'visibles' && oculto) return false;
        if (filtro === 'sin-stock' && stock !== 'no') return false;
        if (filtro === 'con-regalo' && regalo !== 'si') return false;
        return true;
      })
      .sort((a, b) =>
        String(a.game.title || '').localeCompare(String(b.game.title || ''), 'es')
      );
  }, [games, overrides, basePorId, busqueda, filtro]);

  const abrirEditor = (item) => {
    const { game, ov, tieneOverride } = item;
    setEditando({ game, original: item.original });
    setForm({
      oculto:
        tieneOverride && ov.oculto !== null ? (ov.oculto ? 'oculto' : 'visible') : 'original',
      stock: tieneOverride && ov.stock ? ov.stock : 'original',
      regalo: tieneOverride && ov.regalo ? ov.regalo : 'original',
      precio: tieneOverride && ov.precio !== null ? String(ov.precio) : '',
    });
    setErrorModal('');
    setMensaje('');
  };

  const cerrarEditor = () => {
    if (guardando) return;
    setEditando(null);
    setErrorModal('');
  };

  const guardarOverride = async (e) => {
    e.preventDefault();
    if (!editando || guardando) return;
    setErrorModal('');
    const precioLimpio = String(form.precio || '').trim().replace(',', '.');
    const precioNumero = precioLimpio === '' ? null : Number(precioLimpio);
    if (precioNumero !== null && (!Number.isFinite(precioNumero) || precioNumero <= 0)) {
      setErrorModal('El precio debe ser un número mayor que 0 (o déjalo vacío para el original).');
      return;
    }
    const datos = {
      oculto: form.oculto === 'original' ? null : form.oculto === 'oculto',
      stock: form.stock === 'original' ? null : form.stock,
      regalo: form.regalo === 'original' ? null : form.regalo,
      precio: precioNumero,
      titulo: editando.game.title || '',
    };
    const hayCambios = Object.entries(datos).some(
      ([clave, valor]) => clave !== 'titulo' && valor !== null
    );
    if (!hayCambios) {
      setErrorModal(
        'No seleccionaste cambios. Elige al menos una opción o usa “Restablecer” para quitar la personalización.'
      );
      return;
    }
    setGuardando(true);
    try {
      await guardarOverrideCatalogo(editando.game.id, datos, adminEmail);
      setMensaje(
        `Catálogo actualizado: “${editando.game.title}”. La tienda ya refleja los cambios.`
      );
      setEditando(null);
    } catch (err) {
      setErrorModal(mensajeErrorFirestore(err, 'guardado del catálogo'));
    } finally {
      setGuardando(false);
    }
  };

  const restablecer = async (item) => {
    const { game, tieneOverride } = item;
    if (ocupadoId) return;
    if (!tieneOverride) return;
    const confirmado =
      typeof window !== 'undefined' &&
      window.confirm(
        `¿Restablecer “${game.title}” a sus valores originales del catálogo? Se quitarán todos los cambios guardados.`
      );
    if (!confirmado) return;
    setOcupadoId(String(game.id));
    setErrorLista('');
    setMensaje('');
    try {
      await restablecerOverrideCatalogo(game.id, adminEmail, game.title || '');
      setMensaje(`“${game.title}” volvió a sus valores originales.`);
      if (editando && String(editando.game.id) === String(game.id)) setEditando(null);
    } catch (err) {
      setErrorLista(mensajeErrorFirestore(err, 'restablecimiento del catálogo'));
    } finally {
      setOcupadoId('');
    }
  };

  const restablecerDesdeModal = async () => {
    if (!editando) return;
    const item = {
      game: editando.game,
      tieneOverride: overrideTieneCambios(overrides.get(String(editando.game.id))),
    };
    await restablecer(item);
  };

  return (
    <div className="pg-seccion">
      <div className="pg-seccion-cabecera">
        <div>
          <span className="pg-eyebrow">CATÁLOGO EN TIEMPO REAL</span>
          <h2>Gestión del catálogo</h2>
          <p>
            Oculta o muestra juegos, cambia su stock, precio o si incluye regalo sin tocar código.
            Los cambios se guardan en Firebase y la tienda los aplica al instante.
          </p>
        </div>
        <div className="pg-pedidos-contadores">
          <span className="pg-contador-chip">
            <strong>{resumen.total}</strong> juegos
          </span>
          <span className="pg-contador-chip pg-contador-proceso">
            <strong>{resumen.personalizados}</strong> con cambios
          </span>
          <span className="pg-contador-chip pg-contador-reembolso">
            <strong>{resumen.ocultos}</strong> ocultos
          </span>
        </div>
      </div>

      <div className="pg-filtros">
        <div className="pg-buscador">
          <span aria-hidden="true">🔎</span>
          <input
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar juego por nombre, plataforma, género o ID…"
            aria-label="Buscar juegos en el catálogo"
          />
        </div>
        <select
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          className="pg-select"
          aria-label="Filtrar catálogo"
        >
          {FILTROS.map((opcion) => (
            <option key={opcion.id} value={opcion.id}>
              {opcion.label}
            </option>
          ))}
        </select>
      </div>

      {mensaje && (
        <div className="pg-modal-exito" role="status">
          ✅ {mensaje}
        </div>
      )}
      {errorLista && (
        <div className="pg-modal-error" role="alert">
          ⚠️ {errorLista}
        </div>
      )}

      <div className="pg-catalogo-resumen">
        <span>Visibles: <strong>{resumen.total - resumen.ocultos}</strong></span>
        <span>Sin stock: <strong>{resumen.sinStock}</strong></span>
        <span>Con regalo: <strong>{resumen.conRegalo}</strong></span>
        <span>Mostrando: <strong>{lista.length}</strong></span>
      </div>

      {lista.length === 0 ? (
        <div className="pg-vacio">
          <div className="pg-vacio-icono">🎮</div>
          <h3>Sin resultados</h3>
          <p>Prueba con otro nombre o cambia el filtro del catálogo.</p>
        </div>
      ) : (
        <div className="pg-catalogo-grid">
          {lista.map((item) => {
            const { game, original, ov, tieneOverride, oculto, stock, regalo } = item;
            const precioEfectivo = tieneOverride && ov.precio !== null ? ov.precio : null;
            const precioOriginal = precioBaseTexto(original);
            return (
              <article
                key={game.id}
                className={`pg-catalogo-card ${oculto ? 'pg-catalogo-card-oculto' : ''}`}
              >
                <div className="pg-catalogo-card-top">
                  <span className="pg-catalogo-id">#{game.id}</span>
                  <div className="pg-badges">
                    {tieneOverride && <span className="pg-badge pg-badge-neutro">Personalizado</span>}
                    <span
                      className={`pg-badge ${oculto ? 'pg-badge-rechazo' : 'pg-badge-exito'}`}
                    >
                      {oculto ? 'Oculto' : 'Visible'}
                    </span>
                  </div>
                </div>
                <h3>{game.title || 'Juego sin título'}</h3>
                <p className="pg-catalogo-plataformas">{game.platforms || 'Sin plataformas'}</p>
                <div className="pg-catalogo-datos">
                  <span>
                    Precio:{' '}
                    <strong>
                      {precioEfectivo !== null
                        ? `$ ${Number(precioEfectivo).toFixed(2)}`
                        : game.price || '—'}
                    </strong>
                    {precioEfectivo !== null && precioOriginal !== '' && (
                      <small> (antes {original.price})</small>
                    )}
                  </span>
                  <span>
                    Stock: <strong className={stock === 'no' ? 'pg-texto-proceso' : ''}>{stock === 'no' ? 'No' : 'Sí'}</strong>
                  </span>
                  <span>
                    Regalo: <strong>{regalo === 'si' ? 'Sí' : 'No'}</strong>
                  </span>
                </div>
                {tieneOverride && ov.fechaActualizacionISO && (
                  <small className="pg-catalogo-fecha">
                    Editado: {formatearFechaMs(Date.parse(ov.fechaActualizacionISO))}
                  </small>
                )}
                <div className="pg-catalogo-acciones">
                  <button
                    type="button"
                    className="pg-btn pg-btn-primario"
                    onClick={() => abrirEditor(item)}
                  >
                    ✏️ Editar
                  </button>
                  {tieneOverride && (
                    <button
                      type="button"
                      className="pg-btn pg-btn-ghost"
                      onClick={() => restablecer(item)}
                      disabled={Boolean(ocupadoId)}
                    >
                      {ocupadoId === String(game.id) ? 'Restableciendo…' : '♻️ Restablecer'}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {editando &&
        createPortal(
          <div className="pg-modal-overlay" onClick={cerrarEditor} role="presentation">
            <div
              className="pg-modal pg-modal-catalogo"
              role="dialog"
              aria-modal="true"
              aria-labelledby="pg-catalogo-modal-titulo"
              onClick={(e) => e.stopPropagation()}
            >
              <header className="pg-modal-cabecera">
                <div>
                  <span className="pg-eyebrow">PERSONALIZAR JUEGO</span>
                  <h2 id="pg-catalogo-modal-titulo">{editando.game.title}</h2>
                  <p>
                    Valores originales: precio {editando.original.price || '—'} ·{' '}
                    {editando.original.Oculto === 'si' ? 'oculto' : 'visible'} · stock{' '}
                    {editando.original.stock === 'no' ? 'no' : 'sí'} · regalo{' '}
                    {editando.original.regalo === 'si' ? 'sí' : 'no'}
                  </p>
                </div>
                <button
                  type="button"
                  className="pg-modal-cerrar"
                  onClick={cerrarEditor}
                  disabled={guardando}
                  aria-label="Cerrar"
                >
                  ✕
                </button>
              </header>

              <form className="pg-modal-form" onSubmit={guardarOverride}>
                <p className="pg-modal-aviso">
                  Selecciona qué quieres cambiar. Las opciones en “Valor original” usan el valor de
                  código del juego; las demás guardan una personalización en Firebase.
                </p>

                <div className="pg-modal-grid">
                  <label className="pg-catalogo-campo">
                    <span>Visibilidad en la tienda</span>
                    <select
                      value={form.oculto}
                      onChange={(e) => setForm((p) => ({ ...p, oculto: e.target.value }))}
                      disabled={guardando}
                    >
                      <option value="original">Valor original ({editando.original.Oculto === 'si' ? 'Oculto' : 'Visible'})</option>
                      <option value="visible">Visible</option>
                      <option value="oculto">Oculto</option>
                    </select>
                  </label>

                  <label className="pg-catalogo-campo">
                    <span>Stock</span>
                    <select
                      value={form.stock}
                      onChange={(e) => setForm((p) => ({ ...p, stock: e.target.value }))}
                      disabled={guardando}
                    >
                      <option value="original">Valor original ({editando.original.stock === 'no' ? 'No' : 'Sí'})</option>
                      <option value="si">Con stock</option>
                      <option value="no">Sin stock</option>
                    </select>
                  </label>

                  <label className="pg-catalogo-campo">
                    <span>Regalo incluido</span>
                    <select
                      value={form.regalo}
                      onChange={(e) => setForm((p) => ({ ...p, regalo: e.target.value }))}
                      disabled={guardando}
                    >
                      <option value="original">Valor original ({editando.original.regalo === 'si' ? 'Sí' : 'No'})</option>
                      <option value="si">Con regalo</option>
                      <option value="no">Sin regalo</option>
                    </select>
                  </label>

                  <label className="pg-catalogo-campo">
                    <span>Precio en USD</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0.01"
                      step="any"
                      value={form.precio}
                      onChange={(e) => setForm((p) => ({ ...p, precio: e.target.value }))}
                      placeholder={`Original: ${editando.original.price || '—'} (vacío = original)`}
                      disabled={guardando}
                    />
                  </label>
                </div>

                <p className="pg-modal-aviso">
                  El precio personalizado reemplaza el precio del juego en todas sus licencias y
                  ediciones. Vacío mantiene el precio original.
                </p>

                {errorModal && (
                  <div className="pg-modal-error" role="alert">
                    ⚠️ {errorModal}
                  </div>
                )}

                <div className="pg-modal-acciones">
                  {overrideTieneCambios(overrides.get(String(editando.game.id))) && (
                    <button
                      type="button"
                      className="pg-btn pg-btn-peligro"
                      onClick={restablecerDesdeModal}
                      disabled={guardando || Boolean(ocupadoId)}
                    >
                      ♻️ Restablecer
                    </button>
                  )}
                  <button
                    type="button"
                    className="pg-btn pg-btn-ghost"
                    onClick={cerrarEditor}
                    disabled={guardando}
                  >
                    Cancelar
                  </button>
                  <button type="submit" className="pg-btn pg-btn-primario" disabled={guardando}>
                    {guardando ? 'Guardando…' : 'Guardar cambios'}
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default GestionCatalogo;
