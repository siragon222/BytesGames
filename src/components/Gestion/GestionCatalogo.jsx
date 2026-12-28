import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useCatalogo } from '../../context/CatalogoContext';
import { games as juegosBase } from '../../WebLinks/DataBaseGames/GameDatabase';
import {
  guardarOverrideCatalogo,
  normalizarOverrideCatalogo,
  overrideTieneCambios,
  restablecerOverrideCatalogo,
} from '../../services/catalogo';
import { esDuenoCatalogo } from '../../config/admin';
import { mensajeErrorFirestore } from '../../services/pedidos';
import { formatearFechaMs } from '../../utils/pedidos';
import { detalleAgotado } from '../../utils/stock';

// ============================================================
//  GESTIÓN DEL CATÁLOGO SIN TOCAR CÓDIGO
//  Panel exclusivo del propietario del catálogo. Permite activar
//  y desactivar juegos, stock, regalo, PS Plus y consolas; editar
//  descuento/fecha de cierre; y precios/agotado por licencia o
//  edición de cada consola. Los overrides se guardan en Firestore
//  (catalogo/{gameId}) y CatalogoContext los aplica al instante.
// ============================================================

const CONSOLAS_ORDEN = ['PS3', 'PS4', 'PS5'];

const FILTROS = [
  { id: 'todos', label: 'Todos los juegos' },
  { id: 'personalizados', label: 'Con cambios' },
  { id: 'ocultos', label: 'Ocultos' },
  { id: 'visibles', label: 'Visibles' },
  { id: 'sin-stock', label: 'Sin stock' },
  { id: 'con-regalo', label: 'Con regalo' },
  { id: 'con-descuento', label: 'Con descuento' },
];

const esObjeto = (valor) =>
  Boolean(valor) && typeof valor === 'object' && !Array.isArray(valor);

const parseNumero = (valor) => {
  if (valor === null || valor === undefined || valor === '') return null;
  const numero = Number(String(valor).replace(',', '.'));
  return Number.isFinite(numero) ? numero : null;
};

const parsePorcentaje = (valor) => {
  const numero = parseFloat(String(valor || '').replace('%', '').replace(',', '.'));
  return Number.isFinite(numero) && numero > 0 ? Math.min(100, numero) : 0;
};

const precioBaseTexto = (game) => {
  const base = String(game?.price || '').replace(/[^0-9.,]/g, '').replace(',', '.');
  const numero = Number(base);
  return Number.isFinite(numero) ? numero : '';
};

const esDetallePrecio = (detalle) =>
  esObjeto(detalle) &&
  typeof detalle.price === 'number' &&
  Number.isFinite(detalle.price);

const precioDetalle = (detalle) => (esDetallePrecio(detalle) ? detalle.price : null);

const opcionesDeConsola = (game, consola) => {
  const opciones = [];
  const bloqueLicencias = game?.licensePrices?.[consola];
  if (esObjeto(bloqueLicencias)) {
    Object.entries(bloqueLicencias).forEach(([nombre, detalle]) => {
      if (esDetallePrecio(detalle)) {
        opciones.push({ tipo: 'licencia', nombre, original: detalle });
      }
    });
  }
  const bloqueEdiciones = game?.editions?.[consola];
  if (esObjeto(bloqueEdiciones)) {
    Object.entries(bloqueEdiciones).forEach(([nombre, detalle]) => {
      if (nombre !== 'Ocultar' && esDetallePrecio(detalle)) {
        opciones.push({ tipo: 'edicion', nombre, original: detalle });
      }
    });
  }
  return opciones;
};

const consolasDeJuego = (game) => {
  const presentes = new Set();
  CONSOLAS_ORDEN.forEach((consola) => {
    const tieneEdicion =
      esObjeto(game?.editions) &&
      Object.prototype.hasOwnProperty.call(game.editions, consola) &&
      Boolean(game.editions[consola]);
    const tieneLicencias =
      esObjeto(game?.licensePrices?.[consola]) &&
      Object.values(game.licensePrices[consola]).some(esDetallePrecio);
    if (tieneEdicion || tieneLicencias) presentes.add(consola);
  });
  return [...CONSOLAS_ORDEN.filter((consola) => presentes.has(consola))];
};

const crearFormInicial = (original, ov) => {
  const tieneOverride = overrideTieneCambios(ov);
  const consolas = {};
  consolasDeJuego(original).forEach((consola) => {
    const baseActiva = Boolean(esObjeto(original.editions) && original.editions[consola]);
    const cfgOverride = (tieneOverride && ov.consolas?.[consola]) || {};
    const opciones = {};
    opcionesDeConsola(original, consola).forEach((opcion) => {
      const clave = `${opcion.tipo}:${opcion.nombre}`;
      const mapaOverride =
        opcion.tipo === 'licencia'
          ? cfgOverride.licencias
          : cfgOverride.ediciones;
      const ovOpcion = mapaOverride?.[opcion.nombre] || {};
      const precioOriginal = precioDetalle(opcion.original);
      const precio =
        ovOpcion.precio !== null && ovOpcion.precio !== undefined
          ? ovOpcion.precio
          : precioOriginal;
      const agotado =
        typeof ovOpcion.agotado === 'boolean'
          ? ovOpcion.agotado
          : precioOriginal !== null && precioOriginal <= 0;
      opciones[clave] = {
        precio: precio === null || precio === undefined ? '' : String(precio),
        agotado,
      };
    });
    consolas[consola] = {
      activa: typeof cfgOverride.activa === 'boolean' ? cfgOverride.activa : baseActiva,
      opciones,
    };
  });

  const baseDescuentoPct = parsePorcentaje(original.discount);
  const descuentoValor =
    tieneOverride && ov.descuento !== null ? ov.descuento : baseDescuentoPct;
  const discountDate =
    tieneOverride && ov.discountDate !== null
      ? ov.discountDate
      : original.discountDate || '';
  const baseRegalo = original.regalo === 'si' ? 'si' : 'no';
  const baseExcluir = original.excluirDeRegalos === 'si' ? 'si' : 'no';
  const basePlus = original.PlystationPlus === 'si' ? 'si' : 'no';
  const baseOculto = original.Oculto === 'si';
  const baseStock = original.stock === 'no' ? 'no' : 'si';

  return {
    visible: !(tieneOverride && ov.oculto !== null ? ov.oculto : baseOculto),
    stock: tieneOverride && ov.stock !== null ? ov.stock : baseStock,
    regalo: tieneOverride && ov.regalo !== null ? ov.regalo : baseRegalo,
    cantidadRegalos:
      tieneOverride && ov.cantidadRegalos !== null
        ? ov.cantidadRegalos
        : original.cantidadRegalos
          ? String(original.cantidadRegalos)
          : '',
    excluirDeRegalos:
      tieneOverride && ov.excluirDeRegalos !== null
        ? ov.excluirDeRegalos
        : baseExcluir,
    plus: tieneOverride && ov.PlystationPlus !== null ? ov.PlystationPlus : basePlus,
    precioGlobal:
      tieneOverride && ov.precio !== null ? String(ov.precio) : '',
    descuentoActivo: descuentoValor > 0,
    descuentoPorcentaje: descuentoValor > 0 ? String(descuentoValor) : '',
    discountDate: discountDate || '',
    consolas,
  };
};

const construirDatosDesdeFormulario = (form, original) => {
  const baseOculto = original.Oculto === 'si';
  const baseStock = original.stock === 'no' ? 'no' : 'si';
  const baseRegalo = original.regalo === 'si' ? 'si' : 'no';
  const baseExcluir = original.excluirDeRegalos === 'si' ? 'si' : 'no';
  const basePlus = original.PlystationPlus === 'si' ? 'si' : 'no';
  const baseCantidad = String(original.cantidadRegalos || '').trim();
  const cantidadTexto = String(form.cantidadRegalos || '').trim();

  const datos = {
    oculto: !form.visible === baseOculto ? null : !form.visible,
    stock: form.stock === baseStock ? null : form.stock,
    regalo: form.regalo === baseRegalo ? null : form.regalo,
    cantidadRegalos: cantidadTexto === baseCantidad ? null : cantidadTexto,
    excluirDeRegalos: form.excluirDeRegalos === baseExcluir ? null : form.excluirDeRegalos,
    PlystationPlus: form.plus === basePlus ? null : form.plus,
    precio: null,
    descuento: null,
    discountDate: null,
    consolas: {},
    titulo: original.title || '',
  };

  if (cantidadTexto !== '') {
    const cantidad = Number(cantidadTexto);
    if (!Number.isInteger(cantidad) || cantidad < 1) {
      return {
        error: 'La cantidad de regalos debe ser un número entero mayor o igual a 1.',
      };
    }
  }

  const precioTexto = String(form.precioGlobal || '').trim().replace(',', '.');
  if (precioTexto !== '') {
    const numero = Number(precioTexto);
    if (!Number.isFinite(numero) || numero <= 0) {
      return { error: 'El precio general debe ser un número mayor que 0.' };
    }
    const baseNum = precioBaseTexto(original);
    datos.precio = baseNum !== '' && numero === baseNum ? null : numero;
  }

  const baseDescuentoPct = parsePorcentaje(original.discount);

  if (!form.descuentoActivo) {
    // Solo se envía 0 para apagar un descuento numérico original. Los
    // descuentos legacy (discount: "si") se dejan intactos al guardar
    // cambios ajenos al descuento.
    datos.descuento = baseDescuentoPct > 0 ? 0 : null;
    datos.discountDate = null;
  } else {
    const pctTexto = String(form.descuentoPorcentaje || '').trim().replace(',', '.');
    const pct = Number(pctTexto);
    if (!Number.isFinite(pct) || pct <= 0 || pct > 100) {
      return {
        error: 'El porcentaje de descuento debe ser un número mayor que 0 y menor o igual a 100.',
      };
    }
    const fecha = String(form.discountDate || '').trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
      return {
        error: 'Indica una fecha de cierre válida para el descuento (formato AAAA-MM-DD).',
      };
    }
    datos.descuento = pct === baseDescuentoPct ? null : pct;
    datos.discountDate =
      fecha === String(original.discountDate || '').trim() ? null : fecha;
  }

  for (const consola of consolasDeJuego(original)) {
    const formConsola = form.consolas?.[consola];
    if (!formConsola) continue;
    const baseActiva = Boolean(esObjeto(original.editions) && original.editions[consola]);
    const salidaConsola = {
      activa: Boolean(formConsola.activa) === baseActiva ? null : Boolean(formConsola.activa),
      licencias: {},
      ediciones: {},
    };

    for (const opcion of opcionesDeConsola(original, consola)) {
      const clave = `${opcion.tipo}:${opcion.nombre}`;
      const formOpcion = formConsola.opciones?.[clave];
      if (!formOpcion) continue;
      const precioOriginal = precioDetalle(opcion.original);
      const texto = String(formOpcion.precio ?? '').trim().replace(',', '.');
      let precioOverride = null;
      if (texto !== '') {
        const numero = Number(texto);
        if (!Number.isFinite(numero) || numero < 0) {
          return {
            error: `El precio de "${opcion.nombre}" (${consola}) debe ser un número mayor o igual a 0.`,
          };
        }
        if (precioOriginal === null || numero !== precioOriginal) {
          precioOverride = numero;
        }
      }
      const precioEfectivo = precioOverride !== null ? precioOverride : precioOriginal;
      const deseaAgotado = Boolean(formOpcion.agotado);
      let agotadoOverride = null;

      if (deseaAgotado) {
        if (precioEfectivo !== null && precioEfectivo > 0) agotadoOverride = true;
      } else {
        if (!(precioEfectivo > 0)) {
          return {
            error: `La opción "${opcion.nombre}" (${consola}) está disponible pero su precio es ${
              precioEfectivo ?? 0
            }. Asigna un precio mayor que 0 o márcala como agotada.`,
          };
        }
        if (opcion.original && opcion.original.agotado === true) {
          agotadoOverride = false;
        }
      }

      if (precioOverride !== null || agotadoOverride !== null) {
        const destino =
          opcion.tipo === 'licencia' ? salidaConsola.licencias : salidaConsola.ediciones;
        destino[opcion.nombre] = {
          precio: precioOverride,
          agotado: agotadoOverride,
        };
      }
    }

    if (
      salidaConsola.activa !== null ||
      Object.keys(salidaConsola.licencias).length > 0 ||
      Object.keys(salidaConsola.ediciones).length > 0
    ) {
      datos.consolas[consola] = salidaConsola;
    }
  }

  return { datos };
};

const resumenOpcionesConsola = (game, consola) => {
  const partes = [];
  const agregarBloque = (bloque) => {
    if (!esObjeto(bloque)) return;
    Object.entries(bloque).forEach(([nombre, detalle]) => {
      if (nombre === 'Ocultar' || !esDetallePrecio(detalle)) return;
      partes.push(
        `${nombre}: $${Number(detalle.price).toLocaleString('en-US', {
          maximumFractionDigits: 2,
        })}${detalleAgotado(detalle) ? ' (agotado)' : ''}`
      );
    });
  };
  agregarBloque(game?.licensePrices?.[consola]);
  agregarBloque(game?.editions?.[consola]);
  return partes;
};

const GestionCatalogo = ({ adminEmail = '' }) => {
  const { games = [], overrides = new Map() } = useCatalogo();
  const [busqueda, setBusqueda] = useState('');
  const [filtro, setFiltro] = useState('todos');
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState(() => crearFormInicial({}, undefined));
  const [guardando, setGuardando] = useState(false);
  const [errorModal, setErrorModal] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [errorLista, setErrorLista] = useState('');
  const [ocupadoId, setOcupadoId] = useState('');
  const autorizadoCatalogo = esDuenoCatalogo(adminEmail);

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
    let conDescuento = 0;
    let personalizados = 0;
    games.forEach((game) => {
      const original = basePorId.get(String(game.id)) || game;
      const ov = overrides.get(String(game.id));
      const tiene = overrideTieneCambios(ov);
      if (tiene) personalizados += 1;
      const oculto = tiene && ov.oculto !== null ? Boolean(ov.oculto) : original.Oculto === 'si';
      const stock = tiene && ov.stock !== null ? ov.stock : original.stock;
      const regalo = tiene && ov.regalo !== null ? ov.regalo : original.regalo;
      const descuento =
        tiene && ov.descuento !== null ? ov.descuento : parsePorcentaje(original.discount);
      if (oculto) ocultos += 1;
      if (stock === 'no') sinStock += 1;
      if (regalo === 'si') conRegalo += 1;
      if (descuento > 0) conDescuento += 1;
    });
    return { total: games.length, ocultos, sinStock, conRegalo, conDescuento, personalizados };
  }, [games, overrides, basePorId]);

  const lista = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();
    return games
      .map((game) => {
        const original = basePorId.get(String(game.id)) || game;
        const ov = overrides.get(String(game.id));
        const tieneOverride = overrideTieneCambios(ov);
        const oculto =
          tieneOverride && ov.oculto !== null ? Boolean(ov.oculto) : original.Oculto === 'si';
        const stock =
          tieneOverride && ov.stock !== null
            ? ov.stock
            : original.stock === 'no'
              ? 'no'
              : 'si';
        const regalo =
          tieneOverride && ov.regalo !== null
            ? ov.regalo
            : original.regalo === 'si'
              ? 'si'
              : 'no';
        const plus =
          tieneOverride && ov.PlystationPlus !== null
            ? ov.PlystationPlus
            : original.PlystationPlus === 'si'
              ? 'si'
              : 'no';
        const descuentoPct =
          tieneOverride && ov.descuento !== null
            ? ov.descuento
            : parsePorcentaje(original.discount);
        const discountDate =
          tieneOverride && ov.discountDate !== null
            ? ov.discountDate
            : original.discountDate || '';
        return {
          game,
          original,
          ov,
          tieneOverride,
          oculto,
          stock,
          regalo,
          plus,
          descuentoPct,
          discountDate,
        };
      })
      .filter((item) => {
        const { game, tieneOverride, oculto, stock, regalo, descuentoPct } = item;
        const coincide =
          !texto ||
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
        if (filtro === 'con-descuento' && !(descuentoPct > 0)) return false;
        return true;
      })
      .sort((a, b) =>
        String(a.game.title || '').localeCompare(String(b.game.title || ''), 'es')
      );
  }, [games, overrides, basePorId, busqueda, filtro]);

  const abrirEditor = (item) => {
    const { game, original, ov } = item;
    setEditando({ game, original });
    setForm(crearFormInicial(original, ov));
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
    const { datos, error } = construirDatosDesdeFormulario(form, editando.original);
    if (error) {
      setErrorModal(error);
      return;
    }
    const normalizado = normalizarOverrideCatalogo(editando.game.id, datos);
    if (!overrideTieneCambios(normalizado)) {
      setErrorModal(
        'No seleccionaste cambios. Modifica al menos una opción o usa “Restablecer” para quitar la personalización.'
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

  const datosDesdeOverride = (ov) =>
    ov && overrideTieneCambios(ov)
      ? {
          oculto: ov.oculto,
          stock: ov.stock,
          precio: ov.precio,
          regalo: ov.regalo,
          PlystationPlus: ov.PlystationPlus,
          descuento: ov.descuento,
          discountDate: ov.discountDate,
          cantidadRegalos: ov.cantidadRegalos,
          excluirDeRegalos: ov.excluirDeRegalos,
          consolas: ov.consolas,
        }
      : {};

  const guardarCambioRapido = async (item, cambios) => {
    if (ocupadoId || !autorizadoCatalogo) return;
    const { game, ov } = item;
    setOcupadoId(String(game.id));
    setErrorLista('');
    setMensaje('');
    try {
      const datos = {
        ...datosDesdeOverride(ov),
        ...cambios,
        titulo: game.title || '',
      };
      const normalizado = normalizarOverrideCatalogo(game.id, datos);
      if (!overrideTieneCambios(normalizado)) {
        // Al revertir el último cambio a su valor original se elimina el
        // documento de override en lugar de intentar guardar uno vacío.
        await restablecerOverrideCatalogo(game.id, adminEmail, game.title || '');
        setMensaje(`«${game.title}» volvió a sus valores originales.`);
      } else {
        await guardarOverrideCatalogo(game.id, datos, adminEmail);
        setMensaje(`«${game.title}» actualizado. La tienda ya refleja los cambios.`);
      }
    } catch (err) {
      setErrorLista(mensajeErrorFirestore(err, 'guardado del catálogo'));
    } finally {
      setOcupadoId('');
    }
  };

  const alternarCampoRapido = (item, campo) => {
    const { original, oculto, stock, regalo, plus } = item;
    if (campo === 'visible') {
      const base = original.Oculto === 'si';
      const nuevoOculto = !oculto;
      guardarCambioRapido(item, {
        oculto: nuevoOculto === base ? null : nuevoOculto,
      });
      return;
    }
    if (campo === 'stock') {
      const base = original.stock === 'no' ? 'no' : 'si';
      const nuevo = stock === 'no' ? 'si' : 'no';
      guardarCambioRapido(item, { stock: nuevo === base ? null : nuevo });
      return;
    }
    if (campo === 'regalo') {
      const base = original.regalo === 'si' ? 'si' : 'no';
      const nuevo = regalo === 'si' ? 'no' : 'si';
      guardarCambioRapido(item, { regalo: nuevo === base ? null : nuevo });
      return;
    }
    if (campo === 'plus') {
      const base = original.PlystationPlus === 'si' ? 'si' : 'no';
      const nuevo = plus === 'si' ? 'no' : 'si';
      guardarCambioRapido(item, { PlystationPlus: nuevo === base ? null : nuevo });
    }
  };

  const consolaActivaEfectiva = (item, consola) => {
    const { original, ov } = item;
    const base = Boolean(esObjeto(original.editions) && original.editions[consola]);
    const cfg = ov?.consolas?.[consola];
    return cfg && typeof cfg.activa === 'boolean' ? cfg.activa : base;
  };

  const alternarConsolaRapida = (item, consola) => {
    const { original, ov } = item;
    const base = Boolean(esObjeto(original.editions) && original.editions[consola]);
    const actual = ov?.consolas?.[consola] || {};
    const activaActual =
      typeof actual.activa === 'boolean' ? actual.activa : base;
    const nuevaActiva = !activaActual;
    const consolas = { ...(ov?.consolas || {}) };
    consolas[consola] = {
      ...actual,
      licencias: actual.licencias || {},
      ediciones: actual.ediciones || {},
      activa: nuevaActiva === base ? null : nuevaActiva,
    };
    guardarCambioRapido(item, { consolas });
  };

  const actualizarOpcionFormulario = (consola, opcion, cambios) => {
    const clave = `${opcion.tipo}:${opcion.nombre}`;
    setForm((prev) => {
      const consolaActual = prev.consolas[consola];
      const opcionActual = consolaActual.opciones[clave];
      const nuevaOpcion = { ...opcionActual, ...cambios };
      if (Object.prototype.hasOwnProperty.call(cambios, 'precio')) {
        const numero = parseNumero(cambios.precio);
        const precioOriginal = precioDetalle(opcion.original);
        if (
          opcionActual.agotado &&
          precioOriginal !== null &&
          precioOriginal <= 0 &&
          numero !== null &&
          numero > 0
        ) {
          nuevaOpcion.agotado = false;
        }
      }
      return {
        ...prev,
        consolas: {
          ...prev.consolas,
          [consola]: {
            ...consolaActual,
            opciones: {
              ...consolaActual.opciones,
              [clave]: nuevaOpcion,
            },
          },
        },
      };
    });
  };

  if (!autorizadoCatalogo) {
    return (
      <div className="pg-seccion">
        <div className="pg-vacio">
          <div className="pg-vacio-icono">🔒</div>
          <h3>Acceso restringido</h3>
          <p>La gestión del catálogo solo está disponible para el propietario autorizado.</p>
        </div>
      </div>
    );
  }

  const consolasEditor = editando ? consolasDeJuego(editando.original) : [];

  return (
    <div className="pg-seccion">
      <div className="pg-seccion-cabecera">
        <div>
          <span className="pg-eyebrow">CATÁLOGO EN TIEMPO REAL</span>
          <h2>Gestión del catálogo</h2>
          <p>
            Activa o desactiva juegos, stock, regalo, PS Plus y consolas; edita descuentos con su
            fecha de cierre y los precios o agotado de cada licencia por consola. Los cambios se
            guardan en Firebase y la tienda los aplica al instante.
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
        <span>
          Visibles: <strong>{resumen.total - resumen.ocultos}</strong>
        </span>
        <span>
          Sin stock: <strong>{resumen.sinStock}</strong>
        </span>
        <span>
          Con regalo: <strong>{resumen.conRegalo}</strong>
        </span>
        <span>
          Con descuento: <strong>{resumen.conDescuento}</strong>
        </span>
        <span>
          Mostrando: <strong>{lista.length}</strong>
        </span>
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
            const {
              game,
              original,
              ov,
              tieneOverride,
              oculto,
              stock,
              regalo,
              plus,
              descuentoPct,
              discountDate,
            } = item;
            const precioEfectivo = tieneOverride && ov.precio !== null ? ov.precio : null;
            const precioOriginal = precioBaseTexto(original);
            const ocupado = ocupadoId === String(game.id);
            const consolas = consolasDeJuego(original);
            return (
              <article
                key={game.id}
                className={`pg-catalogo-card ${oculto ? 'pg-catalogo-card-oculto' : ''}`}
              >
                <div className="pg-catalogo-card-top">
                  <span className="pg-catalogo-id">#{game.id}</span>
                  <div className="pg-badges">
                    {tieneOverride && (
                      <span className="pg-badge pg-badge-neutro">Personalizado</span>
                    )}
                    <span
                      className={`pg-badge ${oculto ? 'pg-badge-rechazo' : 'pg-badge-exito'}`}
                    >
                      {oculto ? 'Oculto' : 'Visible'}
                    </span>
                    {descuentoPct > 0 && (
                      <span className="pg-badge pg-badge-proceso">-{descuentoPct}%</span>
                    )}
                  </div>
                </div>
                <h3>{game.title || 'Juego sin título'}</h3>
                <p className="pg-catalogo-plataformas">{game.platforms || 'Sin plataformas'}</p>

                <div className="pg-catalogo-toggles" role="group" aria-label="Activar o desactivar">
                  <button
                    type="button"
                    className={`pg-catalogo-toggle ${!oculto ? 'pg-catalogo-toggle-on' : ''}`}
                    onClick={() => alternarCampoRapido(item, 'visible')}
                    disabled={ocupado}
                    aria-pressed={!oculto}
                  >
                    Visible: {oculto ? 'No' : 'Sí'}
                  </button>
                  <button
                    type="button"
                    className={`pg-catalogo-toggle ${stock === 'si' ? 'pg-catalogo-toggle-on' : ''}`}
                    onClick={() => alternarCampoRapido(item, 'stock')}
                    disabled={ocupado}
                    aria-pressed={stock === 'si'}
                  >
                    Stock: {stock === 'si' ? 'Sí' : 'No'}
                  </button>
                  <button
                    type="button"
                    className={`pg-catalogo-toggle ${regalo === 'si' ? 'pg-catalogo-toggle-on' : ''}`}
                    onClick={() => alternarCampoRapido(item, 'regalo')}
                    disabled={ocupado}
                    aria-pressed={regalo === 'si'}
                  >
                    Regalo: {regalo === 'si' ? 'Sí' : 'No'}
                  </button>
                  <button
                    type="button"
                    className={`pg-catalogo-toggle ${plus === 'si' ? 'pg-catalogo-toggle-on' : ''}`}
                    onClick={() => alternarCampoRapido(item, 'plus')}
                    disabled={ocupado}
                    aria-pressed={plus === 'si'}
                  >
                    PS Plus: {plus === 'si' ? 'Sí' : 'No'}
                  </button>
                </div>

                <div className="pg-catalogo-datos">
                  <span>
                    Precio base:{' '}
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
                    Descuento:{' '}
                    <strong>{descuentoPct > 0 ? `${descuentoPct}%` : 'No'}</strong>
                    {descuentoPct > 0 && discountDate ? (
                      <small> · cierra {discountDate}</small>
                    ) : null}
                  </span>
                  {regalo === 'si' && (
                    <span>
                      Regalo:{' '}
                      <strong>
                        {parseInt(ov?.cantidadRegalos || original.cantidadRegalos, 10) > 1
                          ? `${parseInt(
                              ov?.cantidadRegalos || original.cantidadRegalos,
                              10
                            )} regalos`
                          : '1 regalo'}
                      </strong>
                    </span>
                  )}
                </div>

                {consolas.length > 0 && (
                  <div className="pg-catalogo-consolas">
                    {consolas.map((consola) => {
                      const activa = consolaActivaEfectiva(item, consola);
                      const detalles = activa ? resumenOpcionesConsola(game, consola) : [];
                      return (
                        <div
                          key={consola}
                          className={`pg-catalogo-consola ${
                            activa ? '' : 'pg-catalogo-consola-off'
                          }`}
                        >
                          <button
                            type="button"
                            className="pg-catalogo-consola-toggle"
                            onClick={() => alternarConsolaRapida(item, consola)}
                            disabled={ocupado}
                            aria-pressed={activa}
                            title={
                              activa
                                ? `Desactivar consola ${consola}`
                                : `Activar consola ${consola}`
                            }
                          >
                            <span>{consola}</span>
                            <strong>{activa ? 'Activa' : 'Desactivada'}</strong>
                          </button>
                          {activa && (
                            <span className="pg-catalogo-consola-detalle">
                              {detalles.length > 0
                                ? detalles.join(' · ')
                                : 'Sin licencias configuradas'}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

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
                    disabled={ocupado}
                  >
                    ✏️ Editar precios y más
                  </button>
                  {tieneOverride && (
                    <button
                      type="button"
                      className="pg-btn pg-btn-ghost"
                      onClick={() => restablecer(item)}
                      disabled={Boolean(ocupadoId)}
                    >
                      {ocupado ? 'Restableciendo…' : '♻️ Restablecer'}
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
                    Original: precio {editando.original.price || '—'} ·{' '}
                    {editando.original.Oculto === 'si' ? 'oculto' : 'visible'} · stock{' '}
                    {editando.original.stock === 'no' ? 'no' : 'sí'} · regalo{' '}
                    {editando.original.regalo === 'si' ? 'sí' : 'no'} · descuento{' '}
                    {parsePorcentaje(editando.original.discount) > 0
                      ? `${parsePorcentaje(editando.original.discount)}%`
                      : 'no'}
                    {editando.original.discountDate
                      ? ` hasta ${editando.original.discountDate}`
                      : ''}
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
                  Todo lo que cambies aquí se guarda como personalización en Firebase. Lo que dejes
                  igual al valor original no se modifica.
                </p>

                <section className="pg-catalogo-bloque">
                  <h3>Activación general del juego</h3>
                  <div className="pg-catalogo-switches">
                    <label className="pg-catalogo-switch">
                      <input
                        type="checkbox"
                        checked={form.visible}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, visible: e.target.checked }))
                        }
                        disabled={guardando}
                      />
                      <span>
                        <strong>Visible en la tienda</strong>
                        <small>Desmarca para ocultar el juego del catálogo.</small>
                      </span>
                    </label>
                    <label className="pg-catalogo-switch">
                      <input
                        type="checkbox"
                        checked={form.stock === 'si'}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            stock: e.target.checked ? 'si' : 'no',
                          }))
                        }
                        disabled={guardando}
                      />
                      <span>
                        <strong>Con stock / disponible</strong>
                        <small>Si está agotado se muestra como no disponible.</small>
                      </span>
                    </label>
                    <label className="pg-catalogo-switch">
                      <input
                        type="checkbox"
                        checked={form.regalo === 'si'}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            regalo: e.target.checked ? 'si' : 'no',
                          }))
                        }
                        disabled={guardando}
                      />
                      <span>
                        <strong>Incluye regalo</strong>
                        <small>Activa el selector flotante de regalos al comprar.</small>
                      </span>
                    </label>
                    <label className="pg-catalogo-switch">
                      <input
                        type="checkbox"
                        checked={form.plus === 'si'}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            plus: e.target.checked ? 'si' : 'no',
                          }))
                        }
                        disabled={guardando}
                      />
                      <span>
                        <strong>Botón PlayStation Plus</strong>
                        <small>Muestra el acceso a PlayStation Plus en la ficha.</small>
                      </span>
                    </label>
                    <label className="pg-catalogo-switch">
                      <input
                        type="checkbox"
                        checked={form.excluirDeRegalos === 'si'}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            excluirDeRegalos: e.target.checked ? 'si' : 'no',
                          }))
                        }
                        disabled={guardando}
                      />
                      <span>
                        <strong>Excluir como regalo de otros juegos</strong>
                        <small>No aparecerá como opción de regalo en otros productos.</small>
                      </span>
                    </label>
                  </div>
                  <div className="pg-modal-grid">
                    <label className="pg-catalogo-campo">
                      <span>Precio general en USD (opcional)</span>
                      <input
                        type="number"
                        inputMode="decimal"
                        min="0.01"
                        step="any"
                        value={form.precioGlobal}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, precioGlobal: e.target.value }))
                        }
                        placeholder={`Original: ${editando.original.price || '—'} (vacío = original)`}
                        disabled={guardando}
                      />
                    </label>
                    <label className="pg-catalogo-campo">
                      <span>Cantidad de regalos</span>
                      <input
                        type="number"
                        inputMode="numeric"
                        min="1"
                        step="1"
                        value={form.cantidadRegalos}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, cantidadRegalos: e.target.value }))
                        }
                        placeholder="Ej.: 2"
                        disabled={guardando}
                      />
                    </label>
                  </div>
                  <p className="pg-catalogo-ayuda">
                    El precio general solo se usa como respaldo; los precios por licencia o consola
                    que definas más abajo tienen prioridad.
                  </p>
                </section>

                <section className="pg-catalogo-bloque">
                  <h3>Descuento y fecha de cierre</h3>
                  <div className="pg-catalogo-switches">
                    <label className="pg-catalogo-switch">
                      <input
                        type="checkbox"
                        checked={form.descuentoActivo}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            descuentoActivo: e.target.checked,
                            descuentoPorcentaje:
                              e.target.checked && !p.descuentoPorcentaje
                                ? String(parsePorcentaje(editando.original.discount) || 10)
                                : p.descuentoPorcentaje,
                          }))
                        }
                        disabled={guardando}
                      />
                      <span>
                        <strong>Aplicar descuento</strong>
                        <small>Actívalo para fijar porcentaje y fecha de cierre.</small>
                      </span>
                    </label>
                  </div>
                  <div className="pg-modal-grid">
                    <label className="pg-catalogo-campo">
                      <span>Porcentaje de descuento (%)</span>
                      <input
                        type="number"
                        inputMode="decimal"
                        min="1"
                        max="100"
                        step="any"
                        value={form.descuentoPorcentaje}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            descuentoPorcentaje: e.target.value,
                          }))
                        }
                        placeholder="Ej.: 25"
                        disabled={guardando || !form.descuentoActivo}
                      />
                    </label>
                    <label className="pg-catalogo-campo">
                      <span>Fecha de cierre</span>
                      <input
                        type="date"
                        value={form.discountDate}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, discountDate: e.target.value }))
                        }
                        disabled={guardando || !form.descuentoActivo}
                      />
                      {editando.original.discountDate && (
                        <small className="pg-catalogo-ayuda">
                          Fecha original: {editando.original.discountDate}
                        </small>
                      )}
                    </label>
                  </div>
                </section>

                <section className="pg-catalogo-bloque">
                  <h3>Consolas, licencias y precios</h3>
                  {consolasEditor.length === 0 ? (
                    <p className="pg-catalogo-ayuda">
                      Este juego no tiene consolas ni licencias configuradas en la base.
                    </p>
                  ) : (
                    <div className="pg-catalogo-consolas-editor">
                      {consolasEditor.map((consola) => {
                        const consolaForm = form.consolas[consola];
                        const opciones = opcionesDeConsola(editando.original, consola);
                        const baseActiva = Boolean(
                          esObjeto(editando.original.editions) &&
                            editando.original.editions[consola]
                        );
                        return (
                          <div className="pg-catalogo-consola-editor" key={consola}>
                            <div className="pg-catalogo-consola-editor-head">
                              <label className="pg-catalogo-switch">
                                <input
                                  type="checkbox"
                                  checked={Boolean(consolaForm?.activa)}
                                  onChange={(e) =>
                                    setForm((p) => ({
                                      ...p,
                                      consolas: {
                                        ...p.consolas,
                                        [consola]: {
                                          ...p.consolas[consola],
                                          activa: e.target.checked,
                                        },
                                      },
                                    }))
                                  }
                                  disabled={guardando}
                                />
                                <span>
                                  <strong>Consola {consola}</strong>
                                  <small>
                                    Original: {baseActiva ? 'activa' : 'inactiva'} ·{' '}
                                    {consolaForm?.activa ? 'quedará activa' : 'quedará desactivada'}
                                  </small>
                                </span>
                              </label>
                            </div>

                            {opciones.length === 0 ? (
                              <p className="pg-catalogo-ayuda">
                                Sin licencias o ediciones configuradas para {consola}.
                              </p>
                            ) : (
                              <div className="pg-catalogo-opciones">
                                {opciones.map((opcion) => {
                                  const clave = `${opcion.tipo}:${opcion.nombre}`;
                                  const opcionForm = consolaForm?.opciones?.[clave];
                                  if (!opcionForm) return null;
                                  const precioOriginal = precioDetalle(opcion.original);
                                  const agotadoOriginal =
                                    precioOriginal !== null && precioOriginal <= 0;
                                  return (
                                    <div className="pg-catalogo-opcion" key={clave}>
                                      <div className="pg-catalogo-opcion-info">
                                        <strong>{opcion.nombre}</strong>
                                        <small>
                                          {opcion.tipo === 'licencia'
                                            ? 'Licencia / membresía'
                                            : 'Edición'}{' '}
                                          · Original: $
                                          {precioOriginal ?? 0}
                                          {agotadoOriginal ? ' (agotado)' : ''}
                                        </small>
                                      </div>
                                      <label className="pg-catalogo-campo pg-catalogo-opcion-precio">
                                        <span>Precio USD</span>
                                        <input
                                          type="number"
                                          inputMode="decimal"
                                          min="0"
                                          step="any"
                                          value={opcionForm.precio}
                                          onChange={(e) =>
                                            actualizarOpcionFormulario(consola, opcion, {
                                              precio: e.target.value,
                                            })
                                          }
                                          disabled={guardando}
                                          placeholder={String(precioOriginal ?? '')}
                                        />
                                      </label>
                                      <label className="pg-catalogo-switch pg-catalogo-opcion-agotado">
                                        <input
                                          type="checkbox"
                                          checked={Boolean(opcionForm.agotado)}
                                          onChange={(e) =>
                                            actualizarOpcionFormulario(consola, opcion, {
                                              agotado: e.target.checked,
                                            })
                                          }
                                          disabled={guardando}
                                        />
                                        <span>
                                          <strong>Agotado</strong>
                                          <small>No disponible para comprar</small>
                                        </span>
                                      </label>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                  <p className="pg-catalogo-ayuda">
                    Al desactivar una consola se oculta de la ficha y del catálogo; al activarla
                    vuelve a mostrarse. Si una licencia queda disponible debe tener un precio mayor
                    que 0.
                  </p>
                </section>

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
                  <button
                    type="submit"
                    className="pg-btn pg-btn-primario"
                    disabled={guardando}
                  >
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
