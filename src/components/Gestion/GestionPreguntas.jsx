import React, { useEffect, useMemo, useState } from 'react';
import {
  CATEGORIAS_EDITABLES,
  PREGUNTAS_GENERALES_POR_DEFECTO,
  PREGUNTAS_PLUS_POR_DEFECTO,
  guardarPreguntasFrecuentes,
  normalizarPreguntaGeneral,
  normalizarPreguntaPlus,
  palabrasClaveATexto,
  respuestaATexto,
  textoAPalabrasClave,
  textoARespuesta,
} from '../../services/preguntasFrecuentes';
import { formatearFechaMs } from '../../utils/pedidos';

// ============================================================
//  GESTIÓN DE PREGUNTAS FRECUENTES (PANEL DE GESTIÓN)
//  Edita las preguntas públicas de la tienda y las de PS Plus.
//  Se guardan en configuracion/preguntasFrecuentes.
// ============================================================

const CATEGORIA_LABEL = CATEGORIAS_EDITABLES.reduce((mapa, categoria) => {
  mapa[categoria.id] = categoria.label;
  return mapa;
}, {});

const nuevoId = (prefijo) =>
  `${prefijo}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

const copiarLista = (lista) => lista.map((item) => ({ ...item }));

const editorVacio = (tipo) => ({
  tipo,
  indice: null,
  id: nuevoId(tipo === 'plus' ? 'plus' : 'faq'),
  categoria: 'pedidos',
  question: '',
  keywordsTexto: '',
  answerTexto: '',
  activo: true,
});

const GestionPreguntas = ({ datos, adminEmail = '' }) => {
  const [general, setGeneral] = useState(() => copiarLista(datos?.general || []));
  const [plus, setPlus] = useState(() => copiarLista(datos?.plus || []));
  const [seccion, setSeccion] = useState('general');
  const [sucio, setSucio] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [exito, setExito] = useState('');
  const [error, setError] = useState('');
  const [editor, setEditor] = useState(null);
  const [errorEditor, setErrorEditor] = useState('');

  // Sincroniza con Firestore mientras no haya cambios locales sin guardar.
  useEffect(() => {
    if (sucio) return;
    setGeneral(copiarLista(datos?.general || []));
    setPlus(copiarLista(datos?.plus || []));
  }, [datos, sucio]);

  const listaActual = seccion === 'general' ? general : plus;
  const totalActivas =
    general.filter((item) => item.activo).length + plus.filter((item) => item.activo).length;

  const actualizadoMs = useMemo(() => {
    if (!datos?.actualizadoISO) return 0;
    const ms = Date.parse(datos.actualizadoISO);
    return Number.isNaN(ms) ? 0 : ms;
  }, [datos?.actualizadoISO]);

  const marcarCambio = () => {
    setSucio(true);
    setExito('');
    setError('');
  };

  const actualizarLista = (tipo, fn) => {
    if (tipo === 'general') setGeneral((prev) => fn(prev));
    else setPlus((prev) => fn(prev));
    marcarCambio();
  };

  const abrirNuevo = () => {
    setErrorEditor('');
    setEditor(editorVacio(seccion));
  };

  const abrirEditar = (indice) => {
    const item = listaActual[indice];
    if (!item) return;
    setErrorEditor('');
    setEditor({
      tipo: seccion,
      indice,
      id: item.id,
      categoria: item.categoria || 'pedidos',
      question: item.question || '',
      keywordsTexto: seccion === 'general' ? palabrasClaveATexto(item.keywords) : '',
      answerTexto: respuestaATexto(item),
      activo: item.activo !== false,
    });
  };

  const cerrarEditor = () => {
    if (guardando) return;
    setEditor(null);
    setErrorEditor('');
  };

  const guardarEditor = () => {
    if (!editor) return;
    const question = editor.question.trim();
    if (question.length < 3) {
      setErrorEditor('La pregunta debe tener al menos 3 caracteres.');
      return;
    }
    const parrafos = textoARespuesta(editor.answerTexto);
    if (parrafos.length === 0) {
      setErrorEditor('Escribe una respuesta para esta pregunta.');
      return;
    }

    const tipo = editor.tipo;
    const base = {
      id: editor.id || nuevoId(tipo === 'plus' ? 'plus' : 'faq'),
      question,
      answer: parrafos,
      activo: editor.activo !== false,
    };
    const item =
      tipo === 'general'
        ? normalizarPreguntaGeneral(
            {
              ...base,
              categoria: editor.categoria,
              keywords: textoAPalabrasClave(editor.keywordsTexto),
            },
            editor.indice === null ? general.length : editor.indice
          )
        : normalizarPreguntaPlus(
            base,
            editor.indice === null ? plus.length : editor.indice
          );

    actualizarLista(tipo, (prev) => {
      if (editor.indice === null) return [...prev, item];
      return prev.map((pregunta, indice) => (indice === editor.indice ? item : pregunta));
    });
    setEditor(null);
    setErrorEditor('');
  };

  const alternarActivo = (indice) => {
    actualizarLista(seccion, (prev) =>
      prev.map((item, i) => (i === indice ? { ...item, activo: item.activo === false } : item))
    );
  };

  const mover = (indice, delta) => {
    const destino = indice + delta;
    if (destino < 0 || destino >= listaActual.length) return;
    actualizarLista(seccion, (prev) => {
      const copia = [...prev];
      const [item] = copia.splice(indice, 1);
      copia.splice(destino, 0, item);
      return copia;
    });
  };

  const eliminar = (indice) => {
    const item = listaActual[indice];
    if (!item) return;
    const confirmar = window.confirm(
      `¿Eliminar la pregunta “${item.question}”? Esta acción se aplicará cuando pulses “Guardar cambios”.`
    );
    if (!confirmar) return;
    actualizarLista(seccion, (prev) => prev.filter((_, i) => i !== indice));
  };

  const restaurarPredeterminados = () => {
    const esGeneral = seccion === 'general';
    const confirmar = window.confirm(
      `¿Restaurar las preguntas predeterminadas de ${
        esGeneral ? 'Preguntas Frecuentes' : 'PlayStation Plus'
      }? Se reemplazarán las preguntas actuales de esta sección al guardar.`
    );
    if (!confirmar) return;
    if (esGeneral) {
      setGeneral(
        PREGUNTAS_GENERALES_POR_DEFECTO.map((item, indice) =>
          normalizarPreguntaGeneral(item, indice)
        )
      );
    } else {
      setPlus(
        PREGUNTAS_PLUS_POR_DEFECTO.map((item, indice) => normalizarPreguntaPlus(item, indice))
      );
    }
    marcarCambio();
  };

  const descartar = () => {
    if (guardando) return;
    setGeneral(copiarLista(datos?.general || []));
    setPlus(copiarLista(datos?.plus || []));
    setSucio(false);
    setExito('');
    setError('');
  };

  const guardar = async () => {
    if (guardando) return;
    setGuardando(true);
    setExito('');
    setError('');
    try {
      const resultado = await guardarPreguntasFrecuentes({ general, plus }, adminEmail);
      setGeneral(copiarLista(resultado.general));
      setPlus(copiarLista(resultado.plus));
      setSucio(false);
      setExito(
        `Cambios publicados: ${resultado.general.length} preguntas generales y ${resultado.plus.length} de PS Plus.`
      );
    } catch (err) {
      setError(err?.message || 'No se pudieron guardar las preguntas frecuentes.');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="pg-seccion pg-preguntas">
      <div className="pg-seccion-cabecera">
        <div>
          <span className="pg-eyebrow">CENTRO DE AYUDA</span>
          <h2>Preguntas frecuentes</h2>
          <p>
            Administra las preguntas y respuestas que ven los clientes en la tienda y en la página
            de PlayStation Plus. Los cambios se publican al guardar.
          </p>
        </div>
        <span className="pg-contador-chip">
          <strong>{totalActivas}</strong> activas de {general.length + plus.length}
        </span>
      </div>

      <div className="pg-preguntas-barra">
        <div className="pg-preguntas-tabs" role="tablist" aria-label="Secciones de preguntas">
          <button
            type="button"
            role="tab"
            aria-selected={seccion === 'general'}
            className={`pg-preguntas-tab ${seccion === 'general' ? 'pg-preguntas-tab-activa' : ''}`}
            onClick={() => setSeccion('general')}
          >
            <span aria-hidden="true">❓</span>
            Preguntas Frecuentes
            <em>{general.length}</em>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={seccion === 'plus'}
            className={`pg-preguntas-tab ${seccion === 'plus' ? 'pg-preguntas-tab-activa' : ''}`}
            onClick={() => setSeccion('plus')}
          >
            <span aria-hidden="true">🎮</span>
            PlayStation Plus
            <em>{plus.length}</em>
          </button>
        </div>
        <div className="pg-preguntas-acciones">
          {sucio && <span className="pg-preguntas-pendiente">● Cambios sin guardar</span>}
          <button
            type="button"
            className="pg-btn pg-btn-ghost"
            onClick={descartar}
            disabled={!sucio || guardando}
          >
            Descartar
          </button>
          <button
            type="button"
            className="pg-btn pg-btn-primario"
            onClick={guardar}
            disabled={!sucio || guardando}
          >
            {guardando ? 'Guardando…' : '💾 Guardar cambios'}
          </button>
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

      <div className="pg-preguntas-herramientas">
        <div className="pg-preguntas-info">
          <strong>
            {seccion === 'general'
              ? 'Preguntas visibles en la página pública de ayuda'
              : 'Preguntas visibles en la sección de PlayStation Plus'}
          </strong>
          <span>
            {actualizadoMs
              ? `Última publicación: ${formatearFechaMs(actualizadoMs)}${
                  datos?.actualizadoPor ? ` · ${datos.actualizadoPor}` : ''
                }`
              : 'Aún no se han publicado cambios desde el panel; se muestran las preguntas por defecto.'}
          </span>
        </div>
        <div className="pg-preguntas-botones">
          <button
            type="button"
            className="pg-btn pg-btn-ghost"
            onClick={restaurarPredeterminados}
            disabled={guardando}
          >
            ↺ Restaurar predeterminados
          </button>
          <button type="button" className="pg-btn pg-btn-primario" onClick={abrirNuevo} disabled={guardando}>
            ＋ Añadir pregunta
          </button>
        </div>
      </div>

      {listaActual.length === 0 ? (
        <div className="pg-vacio">
          <div className="pg-vacio-icono">❓</div>
          <h3>No hay preguntas en esta sección</h3>
          <p>Añade la primera pregunta o restaura las preguntas predeterminadas.</p>
          <button type="button" className="pg-btn pg-btn-primario" onClick={abrirNuevo}>
            ＋ Añadir pregunta
          </button>
        </div>
      ) : (
        <div className="pg-preguntas-lista">
          {listaActual.map((item, indice) => (
            <article
              key={`${item.id}-${indice}`}
              className={`pg-pregunta-card ${item.activo === false ? 'pg-pregunta-oculta' : ''}`}
            >
              <div className="pg-pregunta-orden">
                <button
                  type="button"
                  className="pg-pregunta-mover"
                  onClick={() => mover(indice, -1)}
                  disabled={indice === 0 || guardando}
                  aria-label={`Subir pregunta ${indice + 1}`}
                  title="Subir"
                >
                  ▲
                </button>
                <span>{indice + 1}</span>
                <button
                  type="button"
                  className="pg-pregunta-mover"
                  onClick={() => mover(indice, 1)}
                  disabled={indice === listaActual.length - 1 || guardando}
                  aria-label={`Bajar pregunta ${indice + 1}`}
                  title="Bajar"
                >
                  ▼
                </button>
              </div>

              <div className="pg-pregunta-cuerpo">
                <div className="pg-pregunta-meta">
                  <span className={`pg-badge ${item.activo === false ? 'pg-badge-neutro' : 'pg-badge-exito'}`}>
                    {item.activo === false ? 'Oculta' : 'Publicada'}
                  </span>
                  {seccion === 'general' && (
                    <span className="pg-badge pg-badge-neutro">
                      {CATEGORIA_LABEL[item.categoria] || item.categoria}
                    </span>
                  )}
                  {seccion === 'general' && item.keywords?.length > 0 && (
                    <span className="pg-pregunta-keywords">
                      🔎 {item.keywords.slice(0, 5).join(', ')}
                      {item.keywords.length > 5 ? ` +${item.keywords.length - 5}` : ''}
                    </span>
                  )}
                </div>
                <h3>{item.question}</h3>
                <p>{respuestaATexto(item)}</p>
              </div>

              <div className="pg-pregunta-acciones">
                <button
                  type="button"
                  className="pg-btn pg-btn-mini"
                  onClick={() => abrirEditar(indice)}
                  disabled={guardando}
                >
                  ✏️ Editar
                </button>
                <button
                  type="button"
                  className="pg-btn pg-btn-mini"
                  onClick={() => alternarActivo(indice)}
                  disabled={guardando}
                >
                  {item.activo === false ? '👁️ Publicar' : '🙈 Ocultar'}
                </button>
                <button
                  type="button"
                  className="pg-btn pg-btn-mini pg-btn-mini-peligro"
                  onClick={() => eliminar(indice)}
                  disabled={guardando}
                >
                  🗑️ Eliminar
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {editor && (
        <div
          className="pg-modal-overlay"
          onClick={cerrarEditor}
          role="presentation"
        >
          <div
            className="pg-modal pg-modal-pregunta"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pg-pregunta-editor-titulo"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="pg-modal-cabecera">
              <div>
                <span className="pg-eyebrow">
                  {editor.tipo === 'plus' ? 'PLAYSTATION PLUS' : 'PREGUNTAS FRECUENTES'}
                </span>
                <h2 id="pg-pregunta-editor-titulo">
                  {editor.indice === null ? 'Añadir pregunta' : 'Editar pregunta'}
                </h2>
                <p>Los cambios se reflejarán en la página pública al guardar.</p>
              </div>
              <div className="pg-modal-cabecera-derecha">
                <button
                  type="button"
                  className="pg-modal-cerrar"
                  onClick={cerrarEditor}
                  disabled={guardando}
                  aria-label="Cerrar editor"
                >
                  ✕
                </button>
              </div>
            </header>

            <div className="pg-pregunta-editor">
              <label className="pg-campo">
                <span>Pregunta *</span>
                <input
                  type="text"
                  value={editor.question}
                  onChange={(e) => {
                    setEditor((prev) => ({ ...prev, question: e.target.value }));
                    setErrorEditor('');
                  }}
                  placeholder="Ej: ¿Cómo aplico un cupón?"
                  maxLength={220}
                  autoFocus
                />
              </label>

              {editor.tipo === 'general' && (
                <div className="pg-form-fila">
                  <label className="pg-campo">
                    <span>Categoría</span>
                    <select
                      value={editor.categoria}
                      onChange={(e) =>
                        setEditor((prev) => ({ ...prev, categoria: e.target.value }))
                      }
                    >
                      {CATEGORIAS_EDITABLES.map((categoria) => (
                        <option key={categoria.id} value={categoria.id}>
                          {categoria.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="pg-campo">
                    <span>Palabras clave de búsqueda</span>
                    <input
                      type="text"
                      value={editor.keywordsTexto}
                      onChange={(e) =>
                        setEditor((prev) => ({ ...prev, keywordsTexto: e.target.value }))
                      }
                      placeholder="Ej: cupón, descuento, código"
                    />
                    <small>Sepáralas con comas. Ayudan a encontrar la pregunta en el buscador.</small>
                  </label>
                </div>
              )}

              <label className="pg-campo">
                <span>Respuesta *</span>
                <textarea
                  value={editor.answerTexto}
                  onChange={(e) => {
                    setEditor((prev) => ({ ...prev, answerTexto: e.target.value }));
                    setErrorEditor('');
                  }}
                  rows={7}
                  placeholder="Escribe la respuesta. Deja una línea en blanco entre párrafos."
                />
                <small>Separa los párrafos con una línea en blanco.</small>
              </label>

              <label className="pg-check">
                <input
                  type="checkbox"
                  checked={editor.activo !== false}
                  onChange={(e) => setEditor((prev) => ({ ...prev, activo: e.target.checked }))}
                />
                <span>Visible en la página pública</span>
              </label>

              {errorEditor && (
                <div className="pg-modal-error" role="alert">
                  ⚠️ {errorEditor}
                </div>
              )}

              <div className="pg-pregunta-editor-acciones">
                <button
                  type="button"
                  className="pg-btn pg-btn-ghost"
                  onClick={cerrarEditor}
                  disabled={guardando}
                >
                  Cancelar
                </button>
                <button type="button" className="pg-btn pg-btn-primario" onClick={guardarEditor}>
                  {editor.indice === null ? 'Añadir pregunta' : 'Guardar pregunta'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GestionPreguntas;
