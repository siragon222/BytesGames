import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useAuth } from '../../context/AuthContext';
import {
  actualizarPerfil,
  obtenerUsuario,
  suscribirUsuario,
} from '../../services/baseDatos';
import {
  actualizarComprobantePedido,
  convertirMs,
  fechaPagoMsPedido,
  mensajeErrorFirestore,
  obtenerComprasLegacy,
  solicitarReembolso,
  suscribirPedidosUsuario,
} from '../../services/pedidos';
import { generarFacturaPDF } from '../../services/facturaPdf';
import {
  formatearBytes,
  normalizarConfigBytes,
  suscribirConfigBytes,
} from '../../services/bytes';
import {
  MOTIVOS_REEMBOLSO,
  PASOS_SEGUIMIENTO,
  normalizarEstado,
  obtenerInfoEstado,
  obtenerMotivoReembolso,
  puedeSolicitarReembolso,
  reembolsoFueRechazado,
} from '../../config/pedidos';
import { useFirebaseAuthUsuario } from '../../hooks/useFirebaseAuth';
import {
  formatearFechaMs,
  formatearMontoPedido,
  formatearUSD,
  resumenItemsPedido,
} from '../../utils/pedidos';
import { leerComprobanteArchivo, urlComprobanteValida } from '../../utils/comprobante';
import { useNavigate, useSearchParams } from 'react-router-dom';
import './PerfilUsuario.css';

// ============================================================
//  PERFIL DEL USUARIO
//  - Datos personalizables (nombre, país, teléfono, bio)
//  - Historial de compras en tiempo real (Firestore: pedidos)
//    · Pago por verificar / Pago confirmado / En entrega /
//      Entregado / Reembolso en proceso / Reembolso exitoso
//  - Seguimiento paso a paso, factura PDF, comprobante de pago,
//    desglose de precios, cupón y tasa de cambio
//  - Solicitud de reembolso con motivos frecuentes
// ============================================================

const ESTADOS_EN_PROCESO = ['pago_por_verificar', 'en_proceso', 'pago_confirmado', 'en_entrega'];

const PerfilUsuario = () => {
  const { usuario, esGoogle, esInvitado, cerrarSesion, actualizarSesion, configurado } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const pedidoParam = searchParams.get('pedido') || '';
  const { listo: fbListo, usuario: fbUsuario } = useFirebaseAuthUsuario();
  // Solo se consulta Firestore cuando la sesión real de Firebase ya está
  // restaurada y coincide con el usuario de la tienda.
  const sesionFirebaseLista = configurado && fbListo && Boolean(fbUsuario?.uid) && fbUsuario.uid === usuario?.uid;

  const [form, setForm] = useState({ nombre: '', pais: '', telefono: '', bio: '' });
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState('');

  // Historial: pedidos nuevos (tiempo real) + compras antiguas (legacy)
  const [pedidosNube, setPedidosNube] = useState([]);
  const [comprasLegacy, setComprasLegacy] = useState([]);
  const [cargaNube, setCargaNube] = useState(true);
  const [cargaLegacy, setCargaLegacy] = useState(true);
  const [errorHistorial, setErrorHistorial] = useState('');
  const [mensajeHistorial, setMensajeHistorial] = useState('');
  const [avisoPdf, setAvisoPdf] = useState(null);
  const [pdfCargandoId, setPdfCargandoId] = useState('');
  const [pedidoResaltado, setPedidoResaltado] = useState('');
  const [perfilNube, setPerfilNube] = useState(null);
  const [bytesConfig, setBytesConfig] = useState(() => normalizarConfigBytes({}));

  // Modal de solicitud de reembolso
  const [pedidoReembolso, setPedidoReembolso] = useState(null);
  const [motivoId, setMotivoId] = useState(MOTIVOS_REEMBOLSO[0].id);
  const [motivoTexto, setMotivoTexto] = useState(MOTIVOS_REEMBOLSO[0].texto);
  const [enviandoReembolso, setEnviandoReembolso] = useState(false);
  const [errorReembolso, setErrorReembolso] = useState('');

  // Modal de comprobante de pago
  const [pedidoComprobante, setPedidoComprobante] = useState(null);
  const [compUrl, setCompUrl] = useState('');
  const [compArchivo, setCompArchivo] = useState(null);
  const [leyendoComp, setLeyendoComp] = useState(false);
  const [guardandoComp, setGuardandoComp] = useState(false);
  const [errorComp, setErrorComp] = useState('');

  // Carga datos del usuario
  useEffect(() => {
    if (usuario) {
      setForm({
        nombre: usuario.nombre || '',
        pais: usuario.pais || '',
        telefono: usuario.telefono || '',
        bio: usuario.bio || '',
      });
    }
  }, [usuario]);

  // Configuración de Bytes (pública, en tiempo real).
  useEffect(() => {
    const baja = suscribirConfigBytes(
      (config) => setBytesConfig(config),
      () => {}
    );
    return () => {
      if (typeof baja === 'function') baja();
    };
  }, []);

  // Saldo de Bytes del perfil en tiempo real.
  useEffect(() => {
    if (!esGoogle || !usuario?.uid || !configurado) {
      setPerfilNube(null);
      return undefined;
    }
    const baja = suscribirUsuario(
      usuario.uid,
      (perfil) => setPerfilNube(perfil || null),
      () => {}
    );
    return () => {
      if (typeof baja === 'function') baja();
    };
  }, [esGoogle, usuario?.uid, configurado]);

  // Refresca el perfil desde Firestore una sola vez al entrar
  useEffect(() => {
    if (!esGoogle || !usuario?.uid || !sesionFirebaseLista) return undefined;
    let activo = true;
    (async () => {
      try {
        const perfil = await obtenerUsuario(usuario.uid);
        if (!activo || !perfil) return;
        const cambio =
          (perfil.nombre || '') !== (usuario.nombre || '') ||
          (perfil.pais || '') !== (usuario.pais || '') ||
          (perfil.telefono || '') !== (usuario.telefono || '') ||
          (perfil.bio || '') !== (usuario.bio || '') ||
          (perfil.email || '') !== (usuario.email || '') ||
          (perfil.foto || '') !== (usuario.foto || '');

        if (cambio) {
          setForm({
            nombre: perfil.nombre || '',
            pais: perfil.pais || '',
            telefono: perfil.telefono || '',
            bio: perfil.bio || '',
          });
          actualizarSesion(perfil);
        }
      } catch {
        /* sin conexión: se conserva lo que ya había en sesión */
      }
    })();
    return () => {
      activo = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [esGoogle, usuario?.uid, sesionFirebaseLista]);

  // Historial de compras: pedidos en tiempo real + respaldo legacy
  useEffect(() => {
    if (!esGoogle || !usuario?.uid || !configurado) {
      setPedidosNube([]);
      setComprasLegacy([]);
      setCargaNube(false);
      setCargaLegacy(false);
      setErrorHistorial('');
      return undefined;
    }
    if (!sesionFirebaseLista) {
      // Esperando a que Firebase Auth restaure la sesión
      setCargaNube(true);
      setCargaLegacy(true);
      return undefined;
    }

    let activo = true;
    setCargaNube(true);
    setCargaLegacy(true);
    setErrorHistorial('');

    obtenerComprasLegacy(usuario.uid)
      .then((lista) => {
        if (!activo) return;
        setComprasLegacy(lista);
      })
      .catch(() => {
        if (activo) setComprasLegacy([]);
      })
      .finally(() => {
        if (activo) setCargaLegacy(false);
      });

    let unsub = null;
    try {
      unsub = suscribirPedidosUsuario(
        usuario.uid,
        (lista) => {
          if (!activo) return;
          setPedidosNube(lista);
          setErrorHistorial('');
          setCargaNube(false);
        },
        (error) => {
          if (!activo) return;
          setErrorHistorial(mensajeErrorFirestore(error, 'carga de pedidos'));
          setCargaNube(false);
        }
      );
    } catch (e) {
      setErrorHistorial(mensajeErrorFirestore(e, 'carga de pedidos'));
      setCargaNube(false);
    }

    return () => {
      activo = false;
      if (typeof unsub === 'function') unsub();
    };
  }, [esGoogle, usuario?.uid, configurado, sesionFirebaseLista]);

  const compras = useMemo(() => {
    const idsNube = new Set(pedidosNube.map((pedido) => pedido.id));
    const legacyFiltradas = comprasLegacy.filter(
      (pedido) => !idsNube.has(String(pedido.id).replace(/^legacy_/, ''))
    );
    return [...pedidosNube, ...legacyFiltradas].sort(
      (a, b) => fechaPagoMsPedido(b) - fechaPagoMsPedido(a)
    );
  }, [pedidosNube, comprasLegacy]);

  const resumenHistorial = useMemo(() => {
    return compras.reduce(
      (acc, pedido) => {
        const estado = normalizarEstado(pedido.estado);
        if (ESTADOS_EN_PROCESO.includes(estado)) acc.enProceso += 1;
        else if (estado === 'entregado' || estado === 'completado') acc.comprasExitosas += 1;
        else if (estado === 'reembolso_en_proceso') acc.reembolsosEnProceso += 1;
        else if (estado === 'reembolsado') acc.reembolsosExitosos += 1;
        return acc;
      },
      { enProceso: 0, comprasExitosas: 0, reembolsosEnProceso: 0, reembolsosExitosos: 0 }
    );
  }, [compras]);

  const cargandoCompras = esGoogle && configurado && (!sesionFirebaseLista || cargaNube || cargaLegacy);

  const saldoBytes = Math.max(
    0,
    Math.floor(Number(perfilNube?.bytes ?? usuario?.bytes) || 0)
  );
  const equivalenteBytesUSD = saldoBytes * bytesConfig.valorByteUSD;
  const bytesPendientes = useMemo(
    () =>
      compras.reduce((suma, pedido) => {
        const ganados = Math.max(0, Math.floor(Number(pedido.bytesGanados) || 0));
        if (ganados <= 0 || pedido.bytesAcreditado) return suma;
        const estado = normalizarEstado(pedido.estado);
        if (estado === 'reembolsado' || estado === 'reembolso_en_proceso') return suma;
        return suma + ganados;
      }, 0),
    [compras]
  );

  // Resalta el pedido indicado en la URL (#/perfil?pedido=BG-...)
  useEffect(() => {
    if (!pedidoParam || cargandoCompras || compras.length === 0) return undefined;
    const encontrado = compras.find(
      (pedido) =>
        String(pedido.numero || '') === pedidoParam ||
        String(pedido.id || '') === pedidoParam ||
        String(pedido.id || '').replace(/^legacy_/, '') === pedidoParam
    );
    if (!encontrado) {
      setPedidoResaltado('');
      return undefined;
    }
    setPedidoResaltado(String(encontrado.id));
    const temporizador = setTimeout(() => {
      const elemento = document.getElementById(`perfil-pedido-${encontrado.id}`);
      if (elemento && typeof elemento.scrollIntoView === 'function') {
        elemento.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 250);
    return () => clearTimeout(temporizador);
  }, [pedidoParam, compras, cargandoCompras]);

  // Bloquea el scroll del fondo mientras algún modal está abierto
  useEffect(() => {
    if (!pedidoReembolso && !pedidoComprobante) return undefined;
    const anterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const alPulsarTecla = (e) => {
      if (e.key !== 'Escape') return;
      if (pedidoReembolso && !enviandoReembolso) {
        setPedidoReembolso(null);
        setErrorReembolso('');
      }
      if (pedidoComprobante && !guardandoComp) {
        setPedidoComprobante(null);
        setErrorComp('');
      }
    };
    document.addEventListener('keydown', alPulsarTecla);
    return () => {
      document.body.style.overflow = anterior;
      document.removeEventListener('keydown', alPulsarTecla);
    };
  }, [pedidoReembolso, pedidoComprobante, enviandoReembolso, guardandoComp]);

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setMensaje('');
  };

  const guardar = async (e) => {
    e.preventDefault();
    setMensaje('');
    if (!esGoogle) return;
    setGuardando(true);
    try {
      await actualizarPerfil(usuario.uid, form);
      actualizarSesion(form);
      setMensaje('✅ Perfil actualizado correctamente.');
    } catch (err) {
      setMensaje('⚠️ No se pudo guardar: ' + (err.message || 'error'));
    } finally {
      setGuardando(false);
    }
  };

  const salir = async () => {
    await cerrarSesion();
    navigate('/');
  };

  // ---------- Factura PDF ----------
  const descargarFactura = async (pedido) => {
    if (pdfCargandoId) return;
    setAvisoPdf(null);
    setPdfCargandoId(String(pedido.id));
    try {
      await generarFacturaPDF(pedido);
      setAvisoPdf({ tipo: 'ok', texto: 'Factura PDF generada correctamente.' });
    } catch (err) {
      setAvisoPdf({
        tipo: 'error',
        texto: err?.message || 'No se pudo generar la factura PDF.',
      });
    } finally {
      setPdfCargandoId('');
    }
  };

  // ---------- Comprobante de pago ----------
  const abrirComprobante = (pedido) => {
    const actual = pedido.comprobante || {};
    setPedidoComprobante(pedido);
    setCompUrl(actual.url || '');
    setCompArchivo(null);
    setErrorComp('');
    setMensajeHistorial('');
    setAvisoPdf(null);
  };

  const cerrarComprobante = () => {
    if (guardandoComp || leyendoComp) return;
    setPedidoComprobante(null);
    setErrorComp('');
  };

  const elegirArchivoComprobante = async (e) => {
    const archivo = e.target.files?.[0];
    if (!archivo) return;
    setErrorComp('');
    setLeyendoComp(true);
    try {
      const leido = await leerComprobanteArchivo(archivo);
      setCompArchivo(leido);
    } catch (err) {
      setErrorComp(err?.message || 'No se pudo leer la imagen.');
      setCompArchivo(null);
    } finally {
      setLeyendoComp(false);
      e.target.value = '';
    }
  };

  const guardarComprobante = async (e) => {
    e.preventDefault();
    if (!pedidoComprobante || guardandoComp) return;
    const url = compUrl.trim();
    if (url && !urlComprobanteValida(url)) {
      setErrorComp('El enlace debe iniciar con http:// o https://');
      return;
    }
    const actual = pedidoComprobante.comprobante || {};
    const dataUrl = compArchivo?.dataUrl || (url ? '' : actual.dataUrl || '');
    if (!url && !dataUrl) {
      setErrorComp('Indica una URL o adjunta una captura del comprobante.');
      return;
    }
    setGuardandoComp(true);
    setErrorComp('');
    try {
      await actualizarComprobantePedido(pedidoComprobante, {
        url,
        dataUrl,
        nombreArchivo:
          compArchivo?.nombreArchivo || (url ? 'enlace-comprobante' : actual.nombreArchivo || ''),
      });
      setPedidoComprobante(null);
      setMensajeHistorial(
        `Comprobante guardado para el pedido ${pedidoComprobante.numero || pedidoComprobante.id}.`
      );
    } catch (err) {
      setErrorComp(mensajeErrorFirestore(err, 'actualización del comprobante'));
    } finally {
      setGuardandoComp(false);
    }
  };

  // ---------- Reembolsos ----------
  const abrirReembolso = (pedido) => {
    const primero = MOTIVOS_REEMBOLSO[0];
    setPedidoReembolso(pedido);
    setMotivoId(primero.id);
    setMotivoTexto(primero.texto);
    setErrorReembolso('');
    setMensajeHistorial('');
  };

  const cerrarReembolso = () => {
    if (enviandoReembolso) return;
    setPedidoReembolso(null);
    setErrorReembolso('');
  };

  const elegirMotivo = (motivo) => {
    setMotivoId(motivo.id);
    setMotivoTexto(motivo.id === 'otro' ? '' : motivo.texto);
    setErrorReembolso('');
  };

  const enviarReembolso = async (e) => {
    e.preventDefault();
    if (!pedidoReembolso || enviandoReembolso) return;
    const texto = motivoTexto.trim();
    if (texto.length < 10) {
      setErrorReembolso('Describe el motivo del reembolso (mínimo 10 caracteres).');
      return;
    }
    setEnviandoReembolso(true);
    setErrorReembolso('');
    try {
      const motivo = obtenerMotivoReembolso(motivoId);
      await solicitarReembolso(pedidoReembolso, {
        motivo: texto,
        categoria: motivoId,
        motivoLabel: motivo?.label || 'Otro motivo',
      });
      setPedidoReembolso(null);
      setMensajeHistorial(
        `Solicitud enviada para el pedido ${
          pedidoReembolso.numero || ''
        }. Tu reembolso está en proceso; el gestor la revisará y verás la respuesta en tu historial.`
      );
    } catch (err) {
      setErrorReembolso(mensajeErrorFirestore(err, 'solicitud de reembolso'));
    } finally {
      setEnviandoReembolso(false);
    }
  };

  // ---------- Invitado ----------
  if (esInvitado) {
    return (
      <div className="perfil-contenedor">
        <div className="perfil-tarjeta perfil-centrado">
          <div className="perfil-avatar perfil-avatar-invitado">👤</div>
          <h1 className="perfil-titulo">Estás navegando como invitado</h1>
          <p className="perfil-texto">
            Inicia sesión con tu cuenta de Google para personalizar tu perfil, ver tu historial de
            compras y poder finalizar compras.
          </p>
          <button type="button" className="perfil-boton perfil-boton-google" onClick={() => navigate('/')}>
            Iniciar sesión con Google
          </button>
        </div>
      </div>
    );
  }

  if (!usuario) return null;

  const iniciales = (usuario.nombre || 'U').trim().charAt(0).toUpperCase();

  return (
    <div className="perfil-contenedor">
      <div className="perfil-tarjeta">
        {/* ---------- Cabecera ---------- */}
        <div className="perfil-cabecera">
          {usuario.foto ? (
            <img src={usuario.foto} alt={usuario.nombre} className="perfil-avatar" />
          ) : (
            <div className="perfil-avatar perfil-avatar-invitado">{iniciales}</div>
          )}
          <div className="perfil-cabecera-texto">
            <h1 className="perfil-titulo">{usuario.nombre || 'Sin nombre'}</h1>
            <p className="perfil-email">{usuario.email}</p>
            <span className="perfil-insignia">
              {esGoogle ? '✅ Cuenta verificada con Google' : 'Invitado'}
            </span>
          </div>
          <button type="button" className="perfil-salir" onClick={salir}>
            Cerrar sesión
          </button>
        </div>

        {/* ---------- Mis Bytes ---------- */}
        {esGoogle && bytesConfig.activo && (
          <section className="perfil-bytes" aria-label="Mis Bytes">
            <div className="perfil-bytes-principal">
              <span className="perfil-bytes-icono" aria-hidden="true">
                🪙
              </span>
              <div>
                <span className="perfil-bytes-etiqueta">Mis Bytes</span>
                <strong className="perfil-bytes-saldo">{formatearBytes(saldoBytes)} Bytes</strong>
                <span className="perfil-bytes-equivalente">
                  Equivalen a {formatearUSD(equivalenteBytesUSD)} en descuentos
                </span>
              </div>
            </div>
            <div className="perfil-bytes-datos">
              <div>
                <span>Pendientes por acreditar</span>
                <strong>{formatearBytes(bytesPendientes)} Bytes</strong>
                <small>De pedidos pagados aún sin acreditar por el administrador</small>
              </div>
              <div>
                <span>Cómo se usan</span>
                <strong>Opcional</strong>
                <small>
                  Marca “Usar mis Bytes” en el carrito. Ganas{' '}
                  {bytesConfig.porcentajeGanancia}% en Bytes por compra y puedes canjear hasta el{' '}
                  {bytesConfig.porcentajeMaximoCanje}% del subtotal.
                </small>
              </div>
            </div>
          </section>
        )}

        {/* ---------- Formulario ---------- */}
        <form className="perfil-formulario" onSubmit={guardar}>
          <h2 className="perfil-subtitulo">Personaliza tu perfil</h2>

          <div className="perfil-campo">
            <label htmlFor="nombre">Nombre visible</label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              value={form.nombre}
              onChange={manejarCambio}
              placeholder="Tu nombre"
              maxLength={40}
            />
          </div>

          <div className="perfil-fila">
            <div className="perfil-campo">
              <label htmlFor="pais">País</label>
              <input
                id="pais"
                name="pais"
                type="text"
                value={form.pais}
                onChange={manejarCambio}
                placeholder="Venezuela"
                maxLength={40}
              />
            </div>
            <div className="perfil-campo">
              <label htmlFor="telefono">Teléfono</label>
              <input
                id="telefono"
                name="telefono"
                type="tel"
                value={form.telefono}
                onChange={manejarCambio}
                placeholder="+58 414 000 0000"
                maxLength={25}
              />
            </div>
          </div>

          <div className="perfil-campo">
            <label htmlFor="bio">Bio</label>
            <textarea
              id="bio"
              name="bio"
              value={form.bio}
              onChange={manejarCambio}
              placeholder="Cuéntanos algo sobre ti…"
              rows={3}
              maxLength={200}
            />
            <span className="perfil-contador">{form.bio.length}/200</span>
          </div>

          <button type="submit" className="perfil-boton perfil-boton-guardar" disabled={guardando}>
            {guardando ? 'Guardando…' : 'Guardar cambios'}
          </button>

          {mensaje && <p className="perfil-mensaje">{mensaje}</p>}
        </form>

        {/* ---------- Historial de compras ---------- */}
        <div className="perfil-historial">
          <h2 className="perfil-subtitulo">Historial de compras</h2>

          {compras.length > 0 && (
            <div className="perfil-historial-resumen" aria-label="Resumen de pedidos">
              <span className="perfil-resumen-chip">
                <strong>{compras.length}</strong> pedidos
              </span>
              {resumenHistorial.enProceso > 0 && (
                <span className="perfil-resumen-chip perfil-resumen-chip-proceso">
                  <strong>{resumenHistorial.enProceso}</strong> en proceso
                </span>
              )}
              {resumenHistorial.comprasExitosas > 0 && (
                <span className="perfil-resumen-chip perfil-resumen-chip-exito">
                  <strong>{resumenHistorial.comprasExitosas}</strong> compras exitosas
                </span>
              )}
              {resumenHistorial.reembolsosEnProceso > 0 && (
                <span className="perfil-resumen-chip perfil-resumen-chip-proceso">
                  <strong>{resumenHistorial.reembolsosEnProceso}</strong> reembolsos en proceso
                </span>
              )}
              {resumenHistorial.reembolsosExitosos > 0 && (
                <span className="perfil-resumen-chip perfil-resumen-chip-reembolso">
                  <strong>{resumenHistorial.reembolsosExitosos}</strong> reembolsos exitosos
                </span>
              )}
            </div>
          )}

          {mensajeHistorial && (
            <p className="perfil-mensaje perfil-mensaje-exito" role="status">
              ✅ {mensajeHistorial}
            </p>
          )}
          {avisoPdf && (
            <p
              className={`perfil-mensaje ${
                avisoPdf.tipo === 'error' ? 'perfil-mensaje-error' : 'perfil-mensaje-exito'
              }`}
              role={avisoPdf.tipo === 'error' ? 'alert' : 'status'}
            >
              {avisoPdf.tipo === 'error' ? '⚠️ ' : '✅ '}
              {avisoPdf.texto}
            </p>
          )}
          {errorHistorial && (
            <p className="perfil-mensaje perfil-mensaje-error" role="alert">
              ⚠️ {errorHistorial}
            </p>
          )}

          {cargandoCompras ? (
            <p className="perfil-texto">Cargando compras…</p>
          ) : compras.length === 0 ? (
            <p className="perfil-texto">Aún no has realizado compras. 🎮</p>
          ) : (
            <ul className="perfil-lista-compras">
              {compras.map((c) => {
                const estadoNorm = normalizarEstado(c.estado);
                const info = obtenerInfoEstado(c.estado);
                const rechazado = reembolsoFueRechazado(c);
                const reembolso = c.reembolso;
                const puedeReembolsar = puedeSolicitarReembolso(c);
                const titulos = resumenItemsPedido(c);
                const monto = formatearMontoPedido(c);
                const fecha = formatearFechaMs(fechaPagoMsPedido(c));
                const resaltado = String(c.id) === pedidoResaltado;
                const esReembolso = estadoNorm === 'reembolso_en_proceso' || estadoNorm === 'reembolsado';
                const pasoActual = info.paso || 0;
                const comprobante = c.comprobante || null;
                const tieneComprobante = Boolean(
                  comprobante && (comprobante.url || comprobante.dataUrl || comprobante.nombreArchivo)
                );
                const compReembolso = reembolso?.comprobanteReembolso || null;
                const subtotalOriginalUSD =
                  Number(c.subtotalOriginalUSD) ||
                  (Array.isArray(c.items)
                    ? c.items.reduce(
                        (suma, item) =>
                          suma +
                          (Number(item.precioOriginalUSD) || Number(item.precioUSD) || 0) *
                            (Number(item.cantidad) || 1),
                        0
                      )
                    : 0) ||
                  Number(c.totalUSD) ||
                  0;
                const descuentoUSD = Number(c.descuentoUSD) || 0;
                const descuentoBytesUSD = Math.max(0, Number(c.descuentoBytesUSD) || 0);
                const bytesUsados = Math.max(0, Math.floor(Number(c.bytesUsados) || 0));
                const bytesGanados = Math.max(0, Math.floor(Number(c.bytesGanados) || 0));
                const bytesRestituidos = c.bytesRestituidos === true;
                const ahorroCatalogoUSD =
                  Number(c.ahorroCatalogoUSD) ||
                  Math.max(
                    0,
                    subtotalOriginalUSD - descuentoUSD - descuentoBytesUSD - (Number(c.totalUSD) || 0)
                  );
                const moneda = c.moneda || { code: 'USD', symbol: '$ ', factor: 1 };
                const mostrarDesglose =
                  ahorroCatalogoUSD > 0 ||
                  descuentoUSD > 0 ||
                  descuentoBytesUSD > 0 ||
                  Boolean(c.cupon) ||
                  Boolean(comprobante);
                const fechaSolicitud = reembolso
                  ? convertirMs(reembolso.fechaSolicitudMs) ||
                    convertirMs(reembolso.fechaSolicitudISO)
                  : 0;
                const fechaResolucion = reembolso
                  ? convertirMs(reembolso.fechaResolucionMs) ||
                    convertirMs(reembolso.fechaRespuestaMs) ||
                    convertirMs(reembolso.fechaResolucionISO) ||
                    convertirMs(reembolso.fechaRespuestaISO)
                  : 0;

                return (
                  <li
                    key={c.id}
                    id={`perfil-pedido-${c.id}`}
                    className={`perfil-compra perfil-compra-${info.tono} ${
                      resaltado ? 'perfil-compra-resaltada' : ''
                    }`}
                  >
                    <div className="perfil-compra-cabecera">
                      <div className="perfil-compra-info">
                        <div className="perfil-compra-etiquetas">
                          <span className={`perfil-estado perfil-estado-${info.tono}`}>
                            {info.etiqueta}
                          </span>
                          {rechazado && (
                            <span className="perfil-estado perfil-estado-rechazo">
                              Reembolso rechazado
                            </span>
                          )}
                          {c.legacy && (
                            <span className="perfil-estado perfil-estado-neutro">Compra anterior</span>
                          )}
                        </div>
                        <span className="perfil-compra-numero">
                          Pedido {c.numero || c.referencia || '—'}
                        </span>
                        <strong className="perfil-compra-titulo">{titulos}</strong>
                        <span className="perfil-compra-fecha">
                          {fecha} · {c.metodoLabel || c.metodo || 'Pago'}
                        </span>
                      </div>
                      <div className="perfil-compra-datos">
                        <span className="perfil-compra-monto">{monto}</span>
                        {moneda.code && moneda.code !== 'USD' && (
                          <span className="perfil-compra-ref">≈ {formatearUSD(c.totalUSD)} USD</span>
                        )}
                        {c.referencia && (
                          <span className="perfil-compra-ref">Ref: {c.referencia}</span>
                        )}
                      </div>
                    </div>

                    {/* ---------- Seguimiento paso a paso ---------- */}
                    {pasoActual > 0 && !esReembolso && (
                      <ol className="perfil-pasos" aria-label="Seguimiento del pedido">
                        {PASOS_SEGUIMIENTO.map((paso, indice) => {
                          const numeroPaso = indice + 1;
                          const finalizado = pasoActual > numeroPaso || pasoActual >= 4;
                          const actual = !finalizado && pasoActual === numeroPaso;
                          return (
                            <li
                              key={paso.id}
                              className={`perfil-paso ${
                                finalizado ? 'perfil-paso-completado' : ''
                              } ${actual ? 'perfil-paso-actual' : ''}`}
                            >
                              <span className="perfil-paso-marca" aria-hidden="true">
                                {finalizado ? '✓' : numeroPaso}
                              </span>
                              <span className="perfil-paso-etiqueta">{paso.etiqueta}</span>
                            </li>
                          );
                        })}
                      </ol>
                    )}

                    {/* ---------- Desglose de precio, cupón y tasa ---------- */}
                    {(mostrarDesglose || (moneda.code && moneda.code !== 'USD')) && (
                      <div className="perfil-desglose">
                        {ahorroCatalogoUSD > 0 && (
                          <>
                            <div className="perfil-desglose-fila">
                              <span>Precio original</span>
                              <span>{formatearUSD(subtotalOriginalUSD)}</span>
                            </div>
                            <div className="perfil-desglose-fila perfil-desglose-ahorro">
                              <span>Ahorro por promociones</span>
                              <span>− {formatearUSD(ahorroCatalogoUSD)}</span>
                            </div>
                          </>
                        )}
                        {descuentoUSD > 0 && (
                          <div className="perfil-desglose-fila perfil-desglose-ahorro">
                            <span>
                              Cupón {c.cupon?.codigo ? `(${c.cupon.codigo})` : ''}
                              {c.cupon?.descripcion ? ` · ${c.cupon.descripcion}` : ''}
                            </span>
                            <span>− {formatearUSD(descuentoUSD)}</span>
                          </div>
                        )}
                        {descuentoBytesUSD > 0 && (
                          <div className="perfil-desglose-fila perfil-desglose-bytes">
                            <span>Bytes aplicados ({formatearBytes(bytesUsados)} Bytes)</span>
                            <span>− {formatearUSD(descuentoBytesUSD)}</span>
                          </div>
                        )}
                        <div className="perfil-desglose-fila perfil-desglose-total">
                          <span>Total</span>
                          <strong>{monto}</strong>
                        </div>
                        {moneda.code && moneda.code !== 'USD' && (
                          <div className="perfil-desglose-tasa">
                            <span>
                              Tasa: 1 USD ={' '}
                              {(Number(moneda.factor) || 1).toLocaleString('en-US', {
                                maximumFractionDigits: 4,
                              })}{' '}
                              {moneda.code}
                            </span>
                            <span>Total en USD: {formatearUSD(c.totalUSD)}</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* ---------- Bytes del pedido ---------- */}
                    {(bytesUsados > 0 || bytesGanados > 0) && (
                      <div className="perfil-compra-bytes">
                        {bytesUsados > 0 && (
                          <span>
                            🪙 Usaste <strong>{formatearBytes(bytesUsados)} Bytes</strong> (
                            −{formatearUSD(descuentoBytesUSD)})
                            {bytesRestituidos ? ' · Restituidos por el reembolso' : ''}
                          </span>
                        )}
                        {bytesGanados > 0 && (
                          <span>
                            {c.bytesAcreditado ? '✅' : '⏳'} Ganaste{' '}
                            <strong>{formatearBytes(bytesGanados)} Bytes</strong> ·{' '}
                            {c.bytesAcreditado
                              ? 'acreditados en tu perfil'
                              : estadoNorm === 'reembolsado' || estadoNorm === 'reembolso_en_proceso'
                                ? 'no aplican por reembolso'
                                : 'pendientes de acreditar por el administrador'}
                          </span>
                        )}
                      </div>
                    )}

                    {/* ---------- Comprobante de pago ---------- */}
                    {tieneComprobante && (
                      <div className="perfil-comprobante">
                        <span className="perfil-comprobante-etiqueta">🧾 Comprobante de pago:</span>
                        {comprobante.url && (
                          <a
                            href={comprobante.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="perfil-comprobante-enlace"
                          >
                            Ver enlace
                          </a>
                        )}
                        {comprobante.dataUrl && (
                          <a
                            href={comprobante.dataUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="perfil-comprobante-miniatura"
                            title="Abrir captura del comprobante"
                          >
                            <img src={comprobante.dataUrl} alt="Comprobante de pago" />
                          </a>
                        )}
                        {!comprobante.url && !comprobante.dataUrl && comprobante.nombreArchivo && (
                          <span>{comprobante.nombreArchivo}</span>
                        )}
                      </div>
                    )}

                    {reembolso && (
                      <div className={`perfil-reembolso perfil-reembolso-${reembolso.estado || 'en_proceso'}`}>
                        <div className="perfil-reembolso-cabecera">
                          <strong>
                            {reembolso.estado === 'aprobado'
                              ? 'Reembolso exitoso'
                              : reembolso.estado === 'rechazado'
                                ? 'Solicitud de reembolso rechazada'
                                : 'Reembolso en proceso'}
                          </strong>
                          {fechaSolicitud > 0 && (
                            <span>Solicitado: {formatearFechaMs(fechaSolicitud)}</span>
                          )}
                        </div>
                        {reembolso.motivoLabel && (
                          <p className="perfil-reembolso-linea">
                            <span>Motivo:</span> {reembolso.motivoLabel}
                          </p>
                        )}
                        {reembolso.motivo && (
                          <p className="perfil-reembolso-texto">“{reembolso.motivo}”</p>
                        )}
                        {reembolso.estado === 'en_proceso' && (
                          <p className="perfil-reembolso-nota">
                            Tu solicitud está en gestión. Cuando el administrador la resuelva, aquí
                            verás “Reembolso exitoso” o volverá a “Compra exitosa”.
                          </p>
                        )}
                        {reembolso.motivoResolucion && (
                          <p className="perfil-reembolso-respuesta">
                            <span>Resolución:</span> {reembolso.motivoResolucion}
                          </p>
                        )}
                        {reembolso.respuestaGestor && (
                          <p className="perfil-reembolso-respuesta">
                            <span>Respuesta del gestor:</span> {reembolso.respuestaGestor}
                          </p>
                        )}
                        {reembolso.aprobadoPor && (
                          <p className="perfil-reembolso-linea">
                            <span>Gestionado por:</span> {reembolso.aprobadoPor}
                          </p>
                        )}
                        {compReembolso && (compReembolso.url || compReembolso.dataUrl) && (
                          <div className="perfil-reembolso-comprobante">
                            <span>Comprobante del reembolso:</span>
                            {compReembolso.url && (
                              <a
                                href={compReembolso.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="perfil-comprobante-enlace"
                              >
                                Ver comprobante
                              </a>
                            )}
                            {compReembolso.dataUrl && (
                              <a
                                href={compReembolso.dataUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="perfil-comprobante-miniatura"
                                title="Abrir comprobante del reembolso"
                              >
                                <img src={compReembolso.dataUrl} alt="Comprobante del reembolso" />
                              </a>
                            )}
                          </div>
                        )}
                        {fechaResolucion > 0 && (
                          <small className="perfil-reembolso-fecha">
                            Respondido: {formatearFechaMs(fechaResolucion)}
                          </small>
                        )}
                      </div>
                    )}

                    <div className="perfil-compra-pie">
                      <p className="perfil-compra-descripcion">{info.descripcion}</p>
                      <div className="perfil-compra-acciones">
                        <button
                          type="button"
                          className="perfil-boton-secundario"
                          onClick={() => descargarFactura(c)}
                          disabled={Boolean(pdfCargandoId)}
                        >
                          {pdfCargandoId === String(c.id)
                            ? 'Generando PDF…'
                            : '📄 Descargar factura PDF'}
                        </button>
                        {!c.legacy && (
                          <button
                            type="button"
                            className="perfil-boton-secundario"
                            onClick={() => abrirComprobante(c)}
                          >
                            {tieneComprobante
                              ? '🧾 Actualizar comprobante'
                              : '🧾 Agregar comprobante'}
                          </button>
                        )}
                        {puedeReembolsar && (
                          <button
                            type="button"
                            className="perfil-boton-reembolso"
                            onClick={() => abrirReembolso(c)}
                          >
                            {rechazado ? 'Solicitar reembolso nuevamente' : 'Solicitar reembolso'}
                          </button>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          {pedidoParam && !cargandoCompras && compras.length > 0 && !pedidoResaltado && (
            <p className="perfil-texto perfil-aviso-pedido">
              No encontramos el pedido <strong>{pedidoParam}</strong> en tu historial.
            </p>
          )}
        </div>
      </div>

      {/* ---------- Modal de comprobante de pago ---------- */}
      {pedidoComprobante &&
        createPortal(
          <div className="perfil-modal-overlay" onClick={cerrarComprobante} role="presentation">
            <div
              className="perfil-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="comprobante-titulo"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="perfil-modal-cabecera">
                <div>
                  <span className="perfil-modal-eyebrow">COMPROBANTE DE PAGO</span>
                  <h2 id="comprobante-titulo">
                    Pedido {pedidoComprobante.numero || pedidoComprobante.id}
                  </h2>
                  <p>
                    {resumenItemsPedido(pedidoComprobante)} ·{' '}
                    <strong>{formatearMontoPedido(pedidoComprobante)}</strong>
                  </p>
                </div>
                <button
                  type="button"
                  className="perfil-modal-cerrar"
                  onClick={cerrarComprobante}
                  aria-label="Cerrar comprobante"
                  disabled={guardandoComp || leyendoComp}
                >
                  ✕
                </button>
              </div>

              <form className="perfil-modal-form" onSubmit={guardarComprobante}>
                <p className="perfil-modal-aviso">
                  📎 Adjunta una URL o una captura de tu comprobante para que el gestor verifique tu
                  pago más rápido.
                </p>

                <div className="perfil-campo">
                  <label htmlFor="perfil-comp-url">Enlace del comprobante</label>
                  <input
                    id="perfil-comp-url"
                    type="url"
                    value={compUrl}
                    onChange={(e) => {
                      setCompUrl(e.target.value);
                      setErrorComp('');
                    }}
                    placeholder="https://…"
                    disabled={guardandoComp || leyendoComp}
                  />
                </div>

                <div className="perfil-campo">
                  <label htmlFor="perfil-comp-archivo">
                    O adjunta una captura (JPG, PNG o WebP)
                  </label>
                  <input
                    id="perfil-comp-archivo"
                    type="file"
                    accept="image/*"
                    onChange={elegirArchivoComprobante}
                    disabled={guardandoComp || leyendoComp}
                  />
                  {leyendoComp && <span className="perfil-contador">Procesando imagen…</span>}
                </div>

                {(compArchivo?.dataUrl || pedidoComprobante.comprobante?.dataUrl) && (
                  <div className="perfil-comp-vista">
                    <img
                      src={compArchivo?.dataUrl || pedidoComprobante.comprobante.dataUrl}
                      alt="Vista previa del comprobante"
                    />
                    <span>
                      {compArchivo?.nombreArchivo ||
                        pedidoComprobante.comprobante?.nombreArchivo ||
                        'Captura adjunta'}
                    </span>
                    {compArchivo && (
                      <button
                        type="button"
                        className="perfil-boton perfil-boton-cancelar"
                        onClick={() => setCompArchivo(null)}
                        disabled={guardandoComp}
                      >
                        Quitar nueva captura
                      </button>
                    )}
                  </div>
                )}

                {errorComp && (
                  <p className="perfil-mensaje perfil-mensaje-error" role="alert">
                    ⚠️ {errorComp}
                  </p>
                )}

                <div className="perfil-modal-acciones">
                  <button
                    type="button"
                    className="perfil-boton perfil-boton-cancelar"
                    onClick={cerrarComprobante}
                    disabled={guardandoComp || leyendoComp}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="perfil-boton perfil-boton-guardar"
                    disabled={guardandoComp || leyendoComp}
                  >
                    {guardandoComp ? 'Guardando…' : 'Guardar comprobante'}
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}

      {/* ---------- Modal de solicitud de reembolso ---------- */}
      {pedidoReembolso &&
        createPortal(
          <div
            className="perfil-modal-overlay"
            onClick={cerrarReembolso}
            role="presentation"
          >
            <div
              className="perfil-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="reembolso-titulo"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="perfil-modal-cabecera">
                <div>
                  <span className="perfil-modal-eyebrow">SOLICITUD DE REEMBOLSO</span>
                  <h2 id="reembolso-titulo">
                    Pedido {pedidoReembolso.numero || pedidoReembolso.id}
                  </h2>
                  <p>
                    {resumenItemsPedido(pedidoReembolso)} ·{' '}
                    <strong>{formatearMontoPedido(pedidoReembolso)}</strong>
                  </p>
                </div>
                <button
                  type="button"
                  className="perfil-modal-cerrar"
                  onClick={cerrarReembolso}
                  aria-label="Cerrar solicitud de reembolso"
                  disabled={enviandoReembolso}
                >
                  ✕
                </button>
              </div>

              <form className="perfil-modal-form" onSubmit={enviarReembolso}>
                <fieldset className="perfil-motivos">
                  <legend>¿Cuál es el motivo de tu reembolso?</legend>
                  <div className="perfil-motivos-lista">
                    {MOTIVOS_REEMBOLSO.map((motivo) => (
                      <label
                        key={motivo.id}
                        className={`perfil-motivo ${
                          motivoId === motivo.id ? 'perfil-motivo-activo' : ''
                        }`}
                      >
                        <input
                          type="radio"
                          name="motivoReembolso"
                          value={motivo.id}
                          checked={motivoId === motivo.id}
                          onChange={() => elegirMotivo(motivo)}
                          disabled={enviandoReembolso}
                        />
                        <span>{motivo.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="perfil-campo">
                  <label htmlFor="reembolso-descripcion">Describe el motivo *</label>
                  <textarea
                    id="reembolso-descripcion"
                    value={motivoTexto}
                    onChange={(e) => {
                      setMotivoTexto(e.target.value);
                      setErrorReembolso('');
                    }}
                    placeholder="Explícanos qué ocurrió con tu pedido…"
                    rows={4}
                    maxLength={600}
                    disabled={enviandoReembolso}
                  />
                  <span className="perfil-contador">{motivoTexto.length}/600</span>
                </div>

                <p className="perfil-modal-aviso">
                  🔎 Al enviar la solicitud, tu pedido pasará a <strong>Reembolso en proceso</strong>{' '}
                  y el gestor de compras la revisará. El resultado se reflejará en tu historial.
                </p>

                {errorReembolso && (
                  <p className="perfil-mensaje perfil-mensaje-error" role="alert">
                    ⚠️ {errorReembolso}
                  </p>
                )}

                <div className="perfil-modal-acciones">
                  <button
                    type="button"
                    className="perfil-boton perfil-boton-cancelar"
                    onClick={cerrarReembolso}
                    disabled={enviandoReembolso}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="perfil-boton perfil-boton-guardar"
                    disabled={enviandoReembolso}
                  >
                    {enviandoReembolso ? 'Enviando solicitud…' : 'Enviar solicitud de reembolso'}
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

export default PerfilUsuario;
