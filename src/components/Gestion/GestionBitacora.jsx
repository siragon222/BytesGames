import React, { useMemo, useState } from 'react';
import { ACCIONES_BITACORA, obtenerInfoAccion } from '../../services/bitacora';
import { descargarCSV } from '../../services/exportaciones';
import { formatearFechaMs } from '../../utils/pedidos';

// ============================================================
//  BITÁCORA DE ACCIONES (PANEL DE GESTIÓN)
//  Registro cronológico de lo que ocurre en el panel y en los
//  pedidos: quién cambió estados, aprobó reembolsos, editó el
//  catálogo, actualizó divisas, cerró caja, etc.
// ============================================================

const inicioDiaMs = (fecha) => {
  if (!fecha) return 0;
  const ms = new Date(`${fecha}T00:00:00`).getTime();
  return Number.isNaN(ms) ? 0 : ms;
};

const finDiaMs = (fecha) => {
  if (!fecha) return 0;
  const ms = new Date(`${fecha}T23:59:59.999`).getTime();
  return Number.isNaN(ms) ? 0 : ms;
};

const GestionBitacora = ({ entradas = [] }) => {
  const [busqueda, setBusqueda] = useState('');
  const [accionFiltro, setAccionFiltro] = useState('todas');
  const [fechaDesde, setFechaDesde] = useState('');
  const [fechaHasta, setFechaHasta] = useState('');
  const [visibles, setVisibles] = useState(80);
  const [errorExport, setErrorExport] = useState('');

  const accionesDisponibles = useMemo(() => {
    const mapa = new Map(Object.entries(ACCIONES_BITACORA));
    entradas.forEach((entrada) => {
      if (entrada.accion && !mapa.has(entrada.accion)) {
        mapa.set(entrada.accion, obtenerInfoAccion(entrada.accion));
      }
    });
    return Array.from(mapa.entries()).map(([id, info]) => ({ id, ...info }));
  }, [entradas]);

  const filtradas = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();
    const desde = inicioDiaMs(fechaDesde);
    const hasta = finDiaMs(fechaHasta);
    return [...entradas]
      .filter((entrada) => {
        if (accionFiltro !== 'todas' && entrada.accion !== accionFiltro) return false;
        const ms = Number(entrada.fechaMs) || Date.parse(entrada.fechaISO) || 0;
        if (desde && ms < desde) return false;
        if (hasta && ms > hasta) return false;
        if (!texto) return true;
        const info = obtenerInfoAccion(entrada.accion);
        const metaTexto =
          entrada.meta && typeof entrada.meta === 'object'
            ? Object.values(entrada.meta).filter((v) => v !== null && v !== undefined).join(' ')
            : '';
        return [
          info.label,
          entrada.accion,
          entrada.descripcion,
          entrada.adminEmail,
          entrada.uid,
          entrada.numero,
          entrada.entidad,
          entrada.entidadId,
          entrada.actorRol,
          metaTexto,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(texto);
      })
      .sort((a, b) => {
        const fa = Number(a.fechaMs) || Date.parse(a.fechaISO) || 0;
        const fb = Number(b.fechaMs) || Date.parse(b.fechaISO) || 0;
        return fb - fa;
      });
  }, [entradas, busqueda, accionFiltro, fechaDesde, fechaHasta]);

  const hayFiltros =
    Boolean(busqueda) || accionFiltro !== 'todas' || Boolean(fechaDesde) || Boolean(fechaHasta);

  const limpiarFiltros = () => {
    setBusqueda('');
    setAccionFiltro('todas');
    setFechaDesde('');
    setFechaHasta('');
    setVisibles(80);
  };

  const exportarCSV = () => {
    if (!filtradas.length) {
      setErrorExport('No hay registros para exportar con los filtros actuales.');
      return;
    }
    setErrorExport('');
    descargarCSV(
      `bitacora-bytesgames-${Date.now()}`,
      [
        { clave: 'fecha', titulo: 'Fecha' },
        { clave: 'accion', titulo: 'Acción' },
        { clave: 'descripcion', titulo: 'Descripción' },
        { clave: 'entidad', titulo: 'Entidad' },
        { clave: 'entidadId', titulo: 'ID entidad' },
        { clave: 'numero', titulo: 'Pedido' },
        { clave: 'actor', titulo: 'Responsable' },
        { clave: 'rol', titulo: 'Rol' },
      ],
      filtradas.map((entrada) => ({
        fecha: formatearFechaMs(Number(entrada.fechaMs) || entrada.fechaISO),
        accion: obtenerInfoAccion(entrada.accion).label,
        descripcion: entrada.descripcion || '',
        entidad: entrada.entidad || '',
        entidadId: entrada.entidadId || '',
        numero: entrada.numero || '',
        actor: entrada.adminEmail || entrada.uid || '',
        rol: entrada.actorRol || '',
      }))
    );
  };

  const mostradas = filtradas.slice(0, visibles);

  return (
    <div className="pg-seccion">
      <div className="pg-seccion-cabecera">
        <div>
          <span className="pg-eyebrow">AUDITORÍA INTERNA</span>
          <h2>Bitácora de acciones</h2>
          <p>
            Historial de lo que hacen los administradores y los clientes: cambios de estado,
            reembolsos, notas, asignaciones, divisas, catálogo, cupones, plantillas y cierres de
            caja.
          </p>
        </div>
        <div className="pg-pedidos-contadores">
          <span className="pg-contador-chip">
            <strong>{entradas.length}</strong> registros
          </span>
          <span className="pg-contador-chip pg-contador-proceso">
            <strong>{filtradas.length}</strong> mostrados
          </span>
        </div>
      </div>

      <div className="pg-filtros">
        <div className="pg-buscador">
          <span aria-hidden="true">🔎</span>
          <input
            type="search"
            value={busqueda}
            onChange={(e) => {
              setBusqueda(e.target.value);
              setVisibles(80);
            }}
            placeholder="Buscar por descripción, pedido, responsable, acción…"
            aria-label="Buscar en la bitácora"
          />
        </div>
        <select
          value={accionFiltro}
          onChange={(e) => {
            setAccionFiltro(e.target.value);
            setVisibles(80);
          }}
          className="pg-select"
          aria-label="Filtrar por acción"
        >
          <option value="todas">Todas las acciones</option>
          {accionesDisponibles.map((accion) => (
            <option key={accion.id} value={accion.id}>
              {accion.icono} {accion.label}
            </option>
          ))}
        </select>
      </div>

      <div className="pg-filtros pg-filtros-avanzados">
        <label className="pg-filtro-fecha">
          <span>Desde</span>
          <input
            type="date"
            value={fechaDesde}
            onChange={(e) => {
              setFechaDesde(e.target.value);
              setVisibles(80);
            }}
            aria-label="Fecha desde"
          />
        </label>
        <label className="pg-filtro-fecha">
          <span>Hasta</span>
          <input
            type="date"
            value={fechaHasta}
            onChange={(e) => {
              setFechaHasta(e.target.value);
              setVisibles(80);
            }}
            aria-label="Fecha hasta"
          />
        </label>
        <div className="pg-filtros-acciones">
          <button type="button" className="pg-btn pg-btn-ghost" onClick={exportarCSV}>
            ⬇️ Exportar CSV
          </button>
        </div>
      </div>

      {hayFiltros && (
        <div className="pg-filtro-activo">
          <span>
            Mostrando <strong>{filtradas.length}</strong> de {entradas.length} registros con filtros
            activos.
          </span>
          <button type="button" className="pg-btn pg-btn-ghost" onClick={limpiarFiltros}>
            Limpiar filtros
          </button>
        </div>
      )}

      {errorExport && (
        <div className="pg-modal-error" role="alert">
          ⚠️ {errorExport}
        </div>
      )}

      {mostradas.length === 0 ? (
        <div className="pg-vacio">
          <div className="pg-vacio-icono">📜</div>
          <h3>{entradas.length === 0 ? 'La bitácora está vacía' : 'Sin resultados'}</h3>
          <p>
            {entradas.length === 0
              ? 'Las acciones del panel y de los pedidos se registrarán aquí automáticamente.'
              : 'Prueba con otro texto o limpia los filtros aplicados.'}
          </p>
        </div>
      ) : (
        <>
          <ol className="pg-bitacora-lista">
            {mostradas.map((entrada) => {
              const info = obtenerInfoAccion(entrada.accion);
              const ms = Number(entrada.fechaMs) || Date.parse(entrada.fechaISO) || 0;
              const responsable = entrada.adminEmail || entrada.uid || 'Sistema';
              return (
                <li key={entrada.id} className={`pg-bitacora-item pg-bitacora-${info.tono}`}>
                  <span className="pg-bitacora-icono" aria-hidden="true">
                    {info.icono}
                  </span>
                  <div className="pg-bitacora-cuerpo">
                    <div className="pg-bitacora-cabecera">
                      <strong>{info.label}</strong>
                      <span>{formatearFechaMs(ms)}</span>
                    </div>
                    {entrada.descripcion && (
                      <p className="pg-bitacora-descripcion">{entrada.descripcion}</p>
                    )}
                    <div className="pg-bitacora-meta">
                      <span>
                        {entrada.actorRol === 'cliente' ? '👤 Cliente' : '🛡️ Admin'}:{' '}
                        <strong>{responsable}</strong>
                      </span>
                      {entrada.numero && (
                        <span className="pg-badge pg-badge-neutro">Pedido {entrada.numero}</span>
                      )}
                      {entrada.entidad && (
                        <span className="pg-badge pg-badge-neutro">
                          {entrada.entidad}
                          {entrada.entidadId ? `: ${entrada.entidadId}` : ''}
                        </span>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          {filtradas.length > mostradas.length && (
            <div className="pg-bitacora-mas">
              <button
                type="button"
                className="pg-btn pg-btn-ghost"
                onClick={() => setVisibles((v) => v + 80)}
              >
                Mostrar más ({filtradas.length - mostradas.length} restantes)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default GestionBitacora;
