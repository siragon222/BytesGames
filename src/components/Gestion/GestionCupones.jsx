import React, { useMemo, useState } from 'react';
import {
  TIPOS_CUPON,
  cuponExpirado,
  cuponVigente,
  descripcionCupon,
  eliminarCupon,
  etiquetaValorCupon,
  guardarCupon,
} from '../../services/cupones';
import { fechaPagoMsPedido } from '../../services/pedidos';
import {
  formatearFechaCortaMs,
  formatearFechaMs,
  formatearUSD,
} from '../../utils/pedidos';

// ============================================================
//  CUPONES Y PROMOCIONES (PANEL DE GESTIÓN)
//  Crea, edita, activa/desactiva y elimina cupones en Firestore:
//  porcentaje, monto fijo en USD o promoción 2x1.
//  Los usos se calculan a partir de los pedidos registrados.
// ============================================================

const FORM_VACIO = {
  codigo: '',
  tipo: 'porcentaje',
  valor: '10',
  minimoUSD: '',
  descripcion: '',
  fechaExpiracion: '',
  activo: true,
};

const isoADateInput = (iso) => {
  if (!iso) return '';
  const fecha = new Date(iso);
  if (Number.isNaN(fecha.getTime())) return '';
  const y = fecha.getFullYear();
  const m = String(fecha.getMonth() + 1).padStart(2, '0');
  const d = String(fecha.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const fechaAISO = (valor) => {
  if (!valor) return '';
  const fecha = new Date(`${valor}T23:59:59`);
  if (Number.isNaN(fecha.getTime())) return '';
  return fecha.toISOString();
};

const estadoCupon = (cupon) => {
  if (cuponExpirado(cupon)) return { label: 'Expirado', tono: 'rechazo' };
  if (cupon.activo === false) return { label: 'Inactivo', tono: 'neutro' };
  if (cuponVigente(cupon)) return { label: 'Vigente', tono: 'exito' };
  return { label: 'Inactivo', tono: 'neutro' };
};

const GestionCupones = ({ cupones = [], pedidos = [], adminEmail = '' }) => {
  const [form, setForm] = useState(FORM_VACIO);
  const [editando, setEditando] = useState('');
  const [guardando, setGuardando] = useState(false);
  const [ocupadoCodigo, setOcupadoCodigo] = useState('');
  const [error, setError] = useState('');
  const [exito, setExito] = useState('');
  const [busqueda, setBusqueda] = useState('');

  const usosPorCodigo = useMemo(() => {
    const mapa = new Map();
    pedidos.forEach((pedido) => {
      const codigo = String(pedido.cupon?.codigo || '').toUpperCase();
      if (!codigo) return;
      const actual = mapa.get(codigo) || { usos: 0, descuentoUSD: 0, ultimoMs: 0 };
      actual.usos += 1;
      actual.descuentoUSD += Number(pedido.descuentoUSD) || 0;
      actual.ultimoMs = Math.max(actual.ultimoMs || 0, fechaPagoMsPedido(pedido) || 0);
      mapa.set(codigo, actual);
    });
    return mapa;
  }, [pedidos]);

  const lista = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();
    return cupones
      .filter((cupon) => {
        if (!texto) return true;
        return [cupon.codigo, cupon.descripcion, cupon.tipo, etiquetaValorCupon(cupon)]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(texto);
      })
      .sort((a, b) => a.codigo.localeCompare(b.codigo));
  }, [cupones, busqueda]);

  const resumen = useMemo(() => {
    let vigentes = 0;
    let usos = 0;
    let descuentoUSD = 0;
    cupones.forEach((cupon) => {
      if (cuponVigente(cupon)) vigentes += 1;
      const uso = usosPorCodigo.get(cupon.codigo);
      if (uso) {
        usos += uso.usos;
        descuentoUSD += uso.descuentoUSD;
      }
    });
    return { total: cupones.length, vigentes, usos, descuentoUSD };
  }, [cupones, usosPorCodigo]);

  const cambiandoCampo = (campo, valor) => {
    setForm((prev) => ({ ...prev, [campo]: valor }));
    setError('');
    setExito('');
  };

  const limpiarFormulario = () => {
    setForm(FORM_VACIO);
    setEditando('');
    setError('');
  };

  const editarCupon = (cupon) => {
    setEditando(cupon.codigo);
    setForm({
      codigo: cupon.codigo,
      tipo: cupon.tipo,
      valor: cupon.tipo === '2x1' ? '' : String(cupon.valor),
      minimoUSD: cupon.minimoUSD > 0 ? String(cupon.minimoUSD) : '',
      descripcion: cupon.descripcion || '',
      fechaExpiracion: isoADateInput(cupon.fechaExpiracionISO),
      activo: cupon.activo !== false,
    });
    setError('');
    setExito('');
  };

  const guardar = async (e) => {
    e.preventDefault();
    if (guardando) return;
    setError('');
    setExito('');
    const codigo = String(form.codigo || '').trim().toUpperCase();
    if (codigo.length < 3) {
      setError('El código debe tener al menos 3 caracteres (A-Z, 0-9, guion o guion bajo).');
      return;
    }
    const valorNumero =
      form.tipo === '2x1' ? 0 : Number(String(form.valor || '').replace(',', '.'));
    if (form.tipo !== '2x1' && (!Number.isFinite(valorNumero) || valorNumero <= 0)) {
      setError('Indica un valor mayor que 0 para el descuento.');
      return;
    }
    const minimoNumero = Number(String(form.minimoUSD || '').replace(',', '.')) || 0;
    if (minimoNumero < 0) {
      setError('La compra mínima no puede ser negativa.');
      return;
    }
    const fechaISO = fechaAISO(form.fechaExpiracion);
    if (form.fechaExpiracion && !fechaISO) {
      setError('La fecha de expiración no es válida.');
      return;
    }
    if (fechaISO && Date.parse(fechaISO) < Date.now() && form.activo) {
      setError('La fecha de expiración ya pasó. El cupón quedaría vencido.');
      return;
    }

    setGuardando(true);
    try {
      await guardarCupon(
        codigo,
        {
          tipo: form.tipo,
          valor: valorNumero,
          minimoUSD: minimoNumero,
          descripcion: form.descripcion,
          activo: form.activo,
          fechaExpiracionISO: fechaISO,
        },
        adminEmail
      );
      setExito(
        editando
          ? `Cupón ${codigo} actualizado correctamente.`
          : `Cupón ${codigo} creado. Los clientes ya pueden aplicarlo en el carrito.`
      );
      setEditando('');
      setForm(FORM_VACIO);
    } catch (err) {
      setError(err?.message || 'No se pudo guardar el cupón.');
    } finally {
      setGuardando(false);
    }
  };

  const alternarActivo = async (cupon) => {
    if (ocupadoCodigo) return;
    setError('');
    setExito('');
    setOcupadoCodigo(cupon.codigo);
    try {
      const nuevoActivo = !(cupon.activo !== false);
      await guardarCupon(
        cupon.codigo,
        {
          tipo: cupon.tipo,
          valor: cupon.valor,
          minimoUSD: cupon.minimoUSD,
          descripcion: cupon.descripcion,
          activo: nuevoActivo,
          fechaExpiracionISO: cupon.fechaExpiracionISO,
        },
        adminEmail
      );
      setExito(`Cupón ${cupon.codigo} ${nuevoActivo ? 'activado' : 'desactivado'}.`);
      if (editando === cupon.codigo) {
        setForm((prev) => ({ ...prev, activo: nuevoActivo }));
      }
    } catch (err) {
      setError(err?.message || 'No se pudo actualizar el cupón.');
    } finally {
      setOcupadoCodigo('');
    }
  };

  const borrar = async (cupon) => {
    if (ocupadoCodigo) return;
    const confirmado =
      typeof window !== 'undefined' &&
      window.confirm(
        `¿Eliminar definitivamente el cupón ${cupon.codigo}? Los pedidos ya registrados conservan su descuento.`
      );
    if (!confirmado) return;
    setError('');
    setExito('');
    setOcupadoCodigo(cupon.codigo);
    try {
      await eliminarCupon(cupon.codigo, adminEmail);
      setExito(`Cupón ${cupon.codigo} eliminado.`);
      if (editando === cupon.codigo) {
        setEditando('');
        setForm(FORM_VACIO);
      }
    } catch (err) {
      setError(err?.message || 'No se pudo eliminar el cupón.');
    } finally {
      setOcupadoCodigo('');
    }
  };

  const tipoActual = TIPOS_CUPON.find((t) => t.id === form.tipo);

  return (
    <div className="pg-seccion">
      <div className="pg-seccion-cabecera">
        <div>
          <span className="pg-eyebrow">PROMOCIONES Y DESCUENTOS</span>
          <h2>Cupones y promociones 2x1</h2>
          <p>
            Crea cupones por porcentaje, monto fijo en USD o promoción 2x1. Los clientes los aplican
            desde el carrito y el descuento queda guardado en el pedido. Los usos se calculan con
            los pedidos registrados.
          </p>
        </div>
        <div className="pg-pedidos-contadores">
          <span className="pg-contador-chip">
            <strong>{resumen.total}</strong> cupones
          </span>
          <span className="pg-contador-chip pg-contador-exito">
            <strong>{resumen.vigentes}</strong> vigentes
          </span>
          <span className="pg-contador-chip pg-contador-proceso">
            <strong>{resumen.usos}</strong> usos
          </span>
        </div>
      </div>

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

      <div className="pg-cupones-grid">
        <form className="pg-caja-bloque pg-cupon-form" onSubmit={guardar}>
          <div className="pg-caja-bloque-cabecera">
            <h3>{editando ? `Editar cupón ${editando}` : 'Nuevo cupón'}</h3>
            <span>{editando ? 'Editando' : 'Crear'}</span>
          </div>

          <div className="pg-form-fila">
            <label className="pg-campo">
              <span>Código *</span>
              <input
                type="text"
                value={form.codigo}
                onChange={(e) =>
                  cambiandoCampo(
                    'codigo',
                    e.target.value
                      .toUpperCase()
                      .replace(/[^A-Z0-9_-]/g, '')
                      .slice(0, 24)
                  )
                }
                placeholder="Ej: BIENVENIDA10"
                disabled={guardando || Boolean(editando)}
                autoComplete="off"
              />
              <small>Se guarda en mayúsculas. Mínimo 3 caracteres.</small>
            </label>

            <label className="pg-campo">
              <span>Tipo de cupón *</span>
              <select
                value={form.tipo}
                onChange={(e) => {
                  const nuevoTipo = e.target.value;
                  setForm((prev) => ({
                    ...prev,
                    tipo: nuevoTipo,
                    valor: nuevoTipo === '2x1' ? '' : prev.valor || '10',
                  }));
                  setError('');
                  setExito('');
                }}
                disabled={guardando}
              >
                {TIPOS_CUPON.map((tipo) => (
                  <option key={tipo.id} value={tipo.id}>
                    {tipo.label}
                  </option>
                ))}
              </select>
              <small>{tipoActual?.ayuda}</small>
            </label>
          </div>

          <div className="pg-form-fila">
            {form.tipo !== '2x1' && (
              <label className="pg-campo">
                <span>{form.tipo === 'porcentaje' ? 'Porcentaje (%) *' : 'Monto fijo (USD) *'}</span>
                <input
                  type="number"
                  inputMode="decimal"
                  min="0.01"
                  max={form.tipo === 'porcentaje' ? 100 : undefined}
                  step="any"
                  value={form.valor}
                  onChange={(e) => cambiandoCampo('valor', e.target.value)}
                  placeholder={form.tipo === 'porcentaje' ? 'Ej: 10' : 'Ej: 5'}
                  disabled={guardando}
                />
              </label>
            )}

            <label className="pg-campo">
              <span>Compra mínima (USD)</span>
              <input
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                value={form.minimoUSD}
                onChange={(e) => cambiandoCampo('minimoUSD', e.target.value)}
                placeholder="0 = sin mínimo"
                disabled={guardando}
              />
            </label>

            <label className="pg-campo">
              <span>Expira el (opcional)</span>
              <input
                type="date"
                value={form.fechaExpiracion}
                onChange={(e) => cambiandoCampo('fechaExpiracion', e.target.value)}
                disabled={guardando}
              />
            </label>
          </div>

          <label className="pg-campo">
            <span>Descripción visible para el cliente</span>
            <input
              type="text"
              value={form.descripcion}
              onChange={(e) => cambiandoCampo('descripcion', e.target.value)}
              placeholder={
                form.tipo === '2x1'
                  ? 'Ej: 2x1 en todo el catálogo'
                  : 'Ej: 10% de descuento de bienvenida'
              }
              maxLength={120}
              disabled={guardando}
            />
          </label>

          <label className="pg-check">
            <input
              type="checkbox"
              checked={form.activo}
              onChange={(e) => cambiandoCampo('activo', e.target.checked)}
              disabled={guardando}
            />
            <span>Cupón activo (disponible para aplicarse en el carrito)</span>
          </label>

          <div className="pg-cupon-vista">
            <span>Vista previa:</span>
            <strong>{form.codigo || 'CODIGO'}</strong>
            <span>
              {form.tipo === 'porcentaje'
                ? `${form.valor || 0}% de descuento`
                : form.tipo === 'monto'
                  ? `$ ${form.valor || 0} USD de descuento`
                  : 'Promoción 2x1 (la unidad de menor precio es gratis en cada par)'}
              {Number(form.minimoUSD) > 0
                ? ` · mínimo $ ${Number(form.minimoUSD).toFixed(2)}`
                : ''}
            </span>
          </div>

          <div className="pg-modal-acciones">
            {editando && (
              <button
                type="button"
                className="pg-btn pg-btn-ghost"
                onClick={limpiarFormulario}
                disabled={guardando}
              >
                Cancelar edición
              </button>
            )}
            <button
              type="submit"
              className="pg-btn pg-btn-primario"
              disabled={guardando}
            >
              {guardando
                ? 'Guardando…'
                : editando
                  ? 'Guardar cambios'
                  : 'Crear cupón'}
            </button>
          </div>
        </form>

        <section className="pg-caja-bloque pg-cupones-lista-bloque">
          <div className="pg-caja-bloque-cabecera">
            <h3>Cupones registrados</h3>
            <span>{lista.length} de {cupones.length}</span>
          </div>

          <div className="pg-filtros pg-cupones-buscador">
            <div className="pg-buscador">
              <span aria-hidden="true">🔎</span>
              <input
                type="search"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar cupón por código o descripción…"
                aria-label="Buscar cupones"
              />
            </div>
          </div>

          {lista.length === 0 ? (
            <p className="pg-vacio-mini">
              {cupones.length === 0
                ? 'Aún no hay cupones. Crea el primero con el formulario.'
                : 'No hay cupones que coincidan con la búsqueda.'}
            </p>
          ) : (
            <ul className="pg-cupones-lista">
              {lista.map((cupon) => {
                const estado = estadoCupon(cupon);
                const uso = usosPorCodigo.get(cupon.codigo) || {
                  usos: 0,
                  descuentoUSD: 0,
                  ultimoMs: 0,
                };
                const ocupado = ocupadoCodigo === cupon.codigo;
                return (
                  <li
                    key={cupon.codigo}
                    className={`pg-cupon-card ${editando === cupon.codigo ? 'pg-cupon-card-activo' : ''}`}
                  >
                    <div className="pg-cupon-card-top">
                      <div>
                        <strong className="pg-cupon-codigo">{cupon.codigo}</strong>
                        <span className="pg-cupon-valor">{etiquetaValorCupon(cupon)}</span>
                      </div>
                      <span className={`pg-badge pg-badge-${estado.tono}`}>{estado.label}</span>
                    </div>
                    <p className="pg-cupon-descripcion">{descripcionCupon(cupon)}</p>
                    <div className="pg-cupon-meta">
                      <span>
                        Mínimo:{' '}
                        <strong>
                          {cupon.minimoUSD > 0 ? formatearUSD(cupon.minimoUSD) : 'Sin mínimo'}
                        </strong>
                      </span>
                      <span>
                        Expira:{' '}
                        <strong>
                          {cupon.fechaExpiracionISO
                            ? formatearFechaCortaMs(Date.parse(cupon.fechaExpiracionISO))
                            : 'Sin expiración'}
                        </strong>
                      </span>
                    </div>
                    <div className="pg-cupon-usos">
                      <span>
                        <strong>{uso.usos}</strong> {uso.usos === 1 ? 'uso' : 'usos'}
                      </span>
                      <span>Descuento otorgado: <strong>{formatearUSD(uso.descuentoUSD)}</strong></span>
                      {uso.ultimoMs > 0 && <span>Último: {formatearFechaMs(uso.ultimoMs)}</span>}
                    </div>
                    <div className="pg-cupon-acciones">
                      <button
                        type="button"
                        className="pg-btn-mini"
                        onClick={() => editarCupon(cupon)}
                        disabled={ocupado || guardando}
                      >
                        ✏️ Editar
                      </button>
                      <button
                        type="button"
                        className="pg-btn-mini"
                        onClick={() => alternarActivo(cupon)}
                        disabled={ocupado || guardando}
                      >
                        {cupon.activo !== false ? '⏸️ Desactivar' : '▶️ Activar'}
                      </button>
                      <button
                        type="button"
                        className="pg-btn-mini pg-btn-mini-peligro"
                        onClick={() => borrar(cupon)}
                        disabled={ocupado || guardando}
                      >
                        {ocupado ? 'Procesando…' : '🗑️ Eliminar'}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};

export default GestionCupones;
