import React, { useEffect, useMemo, useRef, useState } from 'react';
import { firebaseConfigListo } from '../../config/firebase';
import { useAuth } from '../../context/AuthContext';
import { useFirebaseAuthUsuario } from '../../hooks/useFirebaseAuth';
import {
  esAdminAutorizado,
  esDuenoCatalogo,
  hayAdminConfigurado,
  normalizarEmail,
} from '../../config/admin';
import { ESTADOS_PENDIENTES, normalizarEstado } from '../../config/pedidos';
import {
  mensajeErrorFirestore,
  suscribirClientes,
  suscribirTodosPedidos,
} from '../../services/pedidos';
import { suscribirBitacora } from '../../services/bitacora';
import { suscribirAnalitica } from '../../services/analitica';
import { normalizarPlantillas, suscribirPlantillas } from '../../services/plantillas';
import { suscribirCupones } from '../../services/cupones';
import {
  normalizarPreguntasFrecuentes,
  suscribirPreguntasFrecuentes,
} from '../../services/preguntasFrecuentes';
import { normalizarConfigBytes, suscribirConfigBytes } from '../../services/bytes';
import { formatearUSD, nombreClientePedido } from '../../utils/pedidos';
import GestionDashboard from './GestionDashboard';
import GestionPedidos from './GestionPedidos';
import GestionClientes from './GestionClientes';
import GestionCatalogo from './GestionCatalogo';
import GestionCupones from './GestionCupones';
import GestionCaja from './GestionCaja';
import GestionPlantillas from './GestionPlantillas';
import GestionBitacora from './GestionBitacora';
import GestionDivisas from './GestionDivisas';
import GestionTarifasPlus from './GestionTarifasPlus';
import GestionPreguntas from './GestionPreguntas';
import GestionBytes from './GestionBytes';
import './PanelGestion.css';

// ============================================================
//  PANEL DE GESTIÓN INTERNO DE BYTESGAMES
//  URL oculta (ver src/config/admin.js) + login con Google.
//  Solo entran las cuentas autorizadas en ADMIN_EMAILS/ADMIN_UIDS
//  y, de forma definitiva, las reglas de Firestore (firestore.rules).
// ============================================================

const ESTADOS_PENDIENTES_SET = new Set(ESTADOS_PENDIENTES);
const TABS_CON_CARGA = ['dashboard', 'pedidos', 'clientes', 'caja'];

const memoriaNotificacionesVacia = () => ({
  iniciado: false,
  pedidos: new Set(),
  reembolsos: new Set(),
});

const IconoGoogle = () => (
  <svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true">
    <path
      fill="#EA4335"
      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
    />
    <path
      fill="#4285F4"
      d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
    />
    <path
      fill="#FBBC05"
      d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
    />
    <path
      fill="#34A853"
      d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
    />
  </svg>
);

const horaCorta = (ms) => {
  if (!ms) return '';
  try {
    return new Date(ms).toLocaleTimeString('es-VE', {
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
};

const PanelGestion = () => {
  const {
    usuario,
    esGoogle,
    esInvitado,
    cargando,
    configurado,
    iniciarConGoogle,
    cerrarSesion,
  } = useAuth();

  const [tab, setTab] = useState('dashboard');
  const [pedidos, setPedidos] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [bitacora, setBitacora] = useState([]);
  const [analitica, setAnalitica] = useState([]);
  const [cupones, setCupones] = useState([]);
  const [plantillasDatos, setPlantillasDatos] = useState(() => normalizarPlantillas({}));
  const [preguntasDatos, setPreguntasDatos] = useState(() =>
    normalizarPreguntasFrecuentes({})
  );
  const [bytesConfig, setBytesConfig] = useState(() => normalizarConfigBytes({}));
  const [cargandoDatos, setCargandoDatos] = useState(false);
  const [errorDatos, setErrorDatos] = useState('');
  const { listo: fbListo, usuario: fbUsuario } = useFirebaseAuthUsuario();
  const [entrando, setEntrando] = useState(false);
  const [errorLogin, setErrorLogin] = useState('');
  const [busquedaPedidos, setBusquedaPedidos] = useState('');
  const [clienteFiltro, setClienteFiltro] = useState(null);
  const [notificaciones, setNotificaciones] = useState([]);
  const [campanaAbierta, setCampanaAbierta] = useState(false);
  const [toast, setToast] = useState(null);
  const refCampana = useRef(null);
  const refNotificaciones = useRef(memoriaNotificacionesVacia());

  // Se valida contra la sesión REAL de Firebase Auth (no solo contra
  // localStorage), de modo que nadie pueda simular ser admin editando
  // el navegador. Las reglas de Firestore son la barrera definitiva.
  const autorizado =
    esGoogle &&
    fbListo &&
    Boolean(fbUsuario) &&
    esAdminAutorizado({ uid: fbUsuario.uid, email: fbUsuario.email });
  const emailAdmin = fbUsuario?.email || usuario?.email || '';
  const puedeGestionarCatalogo = esDuenoCatalogo(emailAdmin);

  // La tienda bloquea el scroll en algunas vistas; el panel usa su propio scroll.
  useEffect(() => {
    const anterior = document.body.style.overflow;
    document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = anterior;
    };
  }, []);

  // El toast de notificación se cierra solo a los pocos segundos.
  useEffect(() => {
    if (!toast) return undefined;
    const temporizador = setTimeout(() => setToast(null), 6500);
    return () => clearTimeout(temporizador);
  }, [toast]);

  // Cerrar la campana al hacer clic fuera o pulsar Escape.
  useEffect(() => {
    if (!campanaAbierta) return undefined;
    const alPulsarFuera = (e) => {
      if (refCampana.current && !refCampana.current.contains(e.target)) {
        setCampanaAbierta(false);
      }
    };
    const alPulsarTecla = (e) => {
      if (e.key === 'Escape') setCampanaAbierta(false);
    };
    document.addEventListener('mousedown', alPulsarFuera);
    document.addEventListener('keydown', alPulsarTecla);
    return () => {
      document.removeEventListener('mousedown', alPulsarFuera);
      document.removeEventListener('keydown', alPulsarTecla);
    };
  }, [campanaAbierta]);

  // Suscripción principal en tiempo real a pedidos y clientes (solo admin).
  useEffect(() => {
    if (!autorizado || !fbListo) {
      setPedidos([]);
      setClientes([]);
      setCargandoDatos(false);
      refNotificaciones.current = memoriaNotificacionesVacia();
      return undefined;
    }

    let activo = true;
    setCargandoDatos(true);
    setErrorDatos('');
    let offPedidos = null;
    let offClientes = null;

    try {
      offPedidos = suscribirTodosPedidos(
        (lista) => {
          if (!activo) return;
          setPedidos(lista);
          setErrorDatos('');
          setCargandoDatos(false);

          const memoria = refNotificaciones.current;
          const ahora = Date.now();
          if (!memoria.iniciado) {
            memoria.iniciado = true;
            memoria.pedidos = new Set(lista.map((pedido) => pedido.id));
            memoria.reembolsos = new Set(
              lista
                .filter((pedido) => normalizarEstado(pedido.estado) === 'reembolso_en_proceso')
                .map((pedido) => pedido.id)
            );
            return;
          }

          const nuevas = [];
          lista.forEach((pedido) => {
            const estado = normalizarEstado(pedido.estado);
            if (!memoria.pedidos.has(pedido.id)) {
              memoria.pedidos.add(pedido.id);
              nuevas.push({
                id: `pedido-${pedido.id}-${ahora}`,
                tipo: 'pedido',
                titulo: 'Nuevo pedido recibido',
                texto: `${pedido.numero || 'Pedido'} · ${nombreClientePedido(
                  pedido
                )} · ${formatearUSD(pedido.totalUSD)}`,
                ms: ahora,
                leida: false,
                pedidoId: pedido.id,
                numero: pedido.numero || '',
              });
            }

            if (estado === 'reembolso_en_proceso') {
              if (!memoria.reembolsos.has(pedido.id)) {
                memoria.reembolsos.add(pedido.id);
                nuevas.push({
                  id: `reembolso-${pedido.id}-${ahora}`,
                  tipo: 'reembolso',
                  titulo: 'Nueva solicitud de reembolso',
                  texto: `${pedido.numero || 'Pedido'} · ${nombreClientePedido(
                    pedido
                  )} · ${formatearUSD(pedido.totalUSD)}`,
                  ms: ahora,
                  leida: false,
                  pedidoId: pedido.id,
                  numero: pedido.numero || '',
                });
              }
            } else {
              memoria.reembolsos.delete(pedido.id);
            }
          });

          if (nuevas.length) {
            nuevas.reverse();
            setNotificaciones((prev) => [...nuevas, ...prev].slice(0, 40));
            setToast(nuevas[0]);
          }
        },
        (error) => {
          if (!activo) return;
          setErrorDatos(mensajeErrorFirestore(error, 'carga de pedidos'));
          setCargandoDatos(false);
        }
      );

      offClientes = suscribirClientes(
        (lista) => {
          if (activo) setClientes(lista);
        },
        (error) => {
          if (!activo) return;
          setErrorDatos((previo) => previo || mensajeErrorFirestore(error, 'carga de clientes'));
        }
      );
    } catch (e) {
      setErrorDatos(mensajeErrorFirestore(e, 'conexión con Firestore'));
      setCargandoDatos(false);
    }

    return () => {
      activo = false;
      if (typeof offPedidos === 'function') offPedidos();
      if (typeof offClientes === 'function') offClientes();
    };
  }, [autorizado, fbListo]);

  // Suscripciones auxiliares: tolerantes a errores para no bloquear el panel.
  useEffect(() => {
    if (!autorizado || !fbListo) {
      setBitacora([]);
      setAnalitica([]);
      setCupones([]);
      setPlantillasDatos(normalizarPlantillas({}));
      setPreguntasDatos(normalizarPreguntasFrecuentes({}));
      setBytesConfig(normalizarConfigBytes({}));
      return undefined;
    }

    let activo = true;
    const bajas = [];
    const avisar = (error, contexto) => {
      if (!activo) return;
      setErrorDatos((previo) => previo || mensajeErrorFirestore(error, contexto));
    };
    const suscribirSeguro = (crear, contexto) => {
      try {
        const baja = crear();
        if (typeof baja === 'function') bajas.push(baja);
      } catch (error) {
        avisar(error, contexto);
      }
    };

    suscribirSeguro(
      () =>
        suscribirBitacora(
          (lista) => {
            if (activo) setBitacora(lista);
          },
          (error) => avisar(error, 'carga de bitácora')
        ),
      'conexión con la bitácora'
    );

    suscribirSeguro(
      () =>
        suscribirAnalitica(
          (lista) => {
            if (activo) setAnalitica(lista);
          },
          (error) => avisar(error, 'carga de analítica')
        ),
      'conexión con la analítica'
    );

    suscribirSeguro(
      () =>
        suscribirPlantillas(
          (datos) => {
            if (activo) setPlantillasDatos(datos);
          },
          (error) => avisar(error, 'carga de plantillas de WhatsApp')
        ),
      'conexión con las plantillas de WhatsApp'
    );

    suscribirSeguro(
      () =>
        suscribirCupones(
          (lista) => {
            if (activo) setCupones(lista);
          },
          (error) => avisar(error, 'carga de cupones')
        ),
      'conexión con los cupones'
    );

    suscribirSeguro(
      () =>
        suscribirPreguntasFrecuentes(
          (datos) => {
            if (activo) setPreguntasDatos(datos);
          },
          (error) => avisar(error, 'carga de preguntas frecuentes')
        ),
      'conexión con las preguntas frecuentes'
    );

    suscribirSeguro(
      () =>
        suscribirConfigBytes(
          (config) => {
            if (activo) setBytesConfig(config);
          },
          (error) => avisar(error, 'carga de configuración de Bytes')
        ),
      'conexión con la configuración de Bytes'
    );

    return () => {
      activo = false;
      bajas.forEach((baja) => {
        try {
          baja();
        } catch {
          /* sin conexión */
        }
      });
    };
  }, [autorizado, fbListo]);

  const pendientesPorGestionar = useMemo(
    () =>
      pedidos.filter((pedido) =>
        ESTADOS_PENDIENTES_SET.has(normalizarEstado(pedido.estado))
      ).length,
    [pedidos]
  );

  const noLeidas = notificaciones.filter((notificacion) => !notificacion.leida).length;

  const entrarConGoogle = async () => {
    if (entrando) return;
    setErrorLogin('');
    setEntrando(true);
    try {
      await iniciarConGoogle();
    } catch (e) {
      setErrorLogin(e?.message || 'No se pudo iniciar sesión con Google.');
    } finally {
      setEntrando(false);
    }
  };

  const salir = async () => {
    await cerrarSesion();
    setPedidos([]);
    setClientes([]);
    setBitacora([]);
    setAnalitica([]);
    setCupones([]);
    setPlantillasDatos(normalizarPlantillas({}));
    setPreguntasDatos(normalizarPreguntasFrecuentes({}));
    setBytesConfig(normalizarConfigBytes({}));
    setTab('dashboard');
    setBusquedaPedidos('');
    setClienteFiltro(null);
    setErrorDatos('');
    setNotificaciones([]);
    setCampanaAbierta(false);
    setToast(null);
    refNotificaciones.current = memoriaNotificacionesVacia();
  };

  const cambiarBusqueda = (valor) => {
    setBusquedaPedidos(valor);
    if (clienteFiltro) setClienteFiltro(null);
  };

  const verPedidosDeCliente = (cliente) => {
    setClienteFiltro({
      uid: cliente.uid,
      nombre: cliente.nombre || '',
      email: cliente.email || '',
    });
    setBusquedaPedidos('');
    setTab('pedidos');
  };

  const irAPedidosConBusqueda = (texto) => {
    setClienteFiltro(null);
    setBusquedaPedidos(texto || '');
    setTab('pedidos');
    setCampanaAbierta(false);
    setToast(null);
  };

  const abrirNotificacion = (notificacion) => {
    if (!notificacion) return;
    setNotificaciones((prev) =>
      prev.map((item) =>
        item.id === notificacion.id ? { ...item, leida: true } : item
      )
    );
    irAPedidosConBusqueda(notificacion.numero || notificacion.pedidoId || '');
  };

  const alternarCampana = () => {
    if (!campanaAbierta) {
      setNotificaciones((prev) =>
        prev.map((item) => (item.leida ? item : { ...item, leida: true }))
      );
    }
    setCampanaAbierta((abierta) => !abierta);
  };

  const tabs = [
    { id: 'dashboard', icono: '📊', label: 'Dashboard' },
    {
      id: 'pedidos',
      icono: '🧾',
      label: 'Pedidos y compras',
      badge: pendientesPorGestionar,
      tonoBadge: 'proceso',
    },
    { id: 'clientes', icono: '👥', label: 'Clientes', badge: clientes.length },
    { id: 'bytes', icono: '🪙', label: 'Bytes' },
    ...(puedeGestionarCatalogo
      ? [{ id: 'catalogo', icono: '🎮', label: 'Catálogo' }]
      : []),
    { id: 'cupones', icono: '🏷️', label: 'Cupones', badge: cupones.length },
    { id: 'caja', icono: '💵', label: 'Caja' },
    {
      id: 'preguntas',
      icono: '❓',
      label: 'Preguntas',
      badge: preguntasDatos.general.length + preguntasDatos.plus.length,
    },
    { id: 'plantillas', icono: '💬', label: 'Plantillas' },
    {
      id: 'bitacora',
      icono: '📜',
      label: 'Bitácora',
      badge: bitacora.length,
    },
    { id: 'divisas', icono: '💱', label: 'Divisas' },
    { id: 'tarifasplus', icono: '🎮', label: 'Tarifas PS Plus' },
  ];

  const renderSeccion = () => {
    if (tab === 'dashboard') {
      return (
        <GestionDashboard
          pedidos={pedidos}
          clientes={clientes}
          analitica={analitica}
          onIrATab={(destino) => {
            setClienteFiltro(null);
            setTab(destino);
          }}
          onVerPedido={(pedido) =>
            irAPedidosConBusqueda(pedido?.numero || pedido?.id || '')
          }
        />
      );
    }
    if (tab === 'pedidos') {
      return (
        <GestionPedidos
          pedidos={pedidos}
          adminEmail={emailAdmin}
          busqueda={busquedaPedidos}
          onBusqueda={cambiarBusqueda}
          clienteFiltro={clienteFiltro}
          onQuitarClienteFiltro={() => setClienteFiltro(null)}
          plantillas={plantillasDatos.plantillas}
        />
      );
    }
    if (tab === 'clientes') {
      return (
        <GestionClientes
          clientes={clientes}
          pedidos={pedidos}
          onVerPedidos={verPedidosDeCliente}
        />
      );
    }
    if (tab === 'catalogo') {
      if (!puedeGestionarCatalogo) {
        return (
          <div className="pg-seccion">
            <div className="pg-vacio">
              <div className="pg-vacio-icono">🔒</div>
              <h3>Acceso restringido</h3>
              <p>La sección Catálogo solo está disponible para el propietario autorizado.</p>
            </div>
          </div>
        );
      }
      return <GestionCatalogo adminEmail={emailAdmin} />;
    }
    if (tab === 'bytes') {
      return (
        <GestionBytes
          config={bytesConfig}
          clientes={clientes}
          pedidos={pedidos}
          adminEmail={emailAdmin}
        />
      );
    }
    if (tab === 'preguntas') {
      return <GestionPreguntas datos={preguntasDatos} adminEmail={emailAdmin} />;
    }
    if (tab === 'cupones') {
      return (
        <GestionCupones cupones={cupones} pedidos={pedidos} adminEmail={emailAdmin} />
      );
    }
    if (tab === 'caja') {
      return <GestionCaja pedidos={pedidos} adminEmail={emailAdmin} />;
    }
    if (tab === 'plantillas') {
      return <GestionPlantillas datos={plantillasDatos} adminEmail={emailAdmin} />;
    }
    if (tab === 'bitacora') {
      return <GestionBitacora entradas={bitacora} />;
    }
    if (tab === 'tarifasplus') {
      return (
        <GestionTarifasPlus
          adminEmail={emailAdmin}
          onIrADivisas={() => setTab('divisas')}
        />
      );
    }
    return <GestionDivisas adminEmail={emailAdmin} />;
  };

  // ---------- Firebase no configurado ----------
  if (!firebaseConfigListo) {
    return (
      <div className="pg-app pg-app-centrado">
        <div className="pg-login-card">
          <span className="pg-login-icono">🔧</span>
          <h1>Firebase no está configurado</h1>
          <p>
            El panel de gestión necesita la conexión con Firebase. Pega los datos de tu proyecto en
            <strong> src/config/firebase.js</strong> y recarga la página.
          </p>
        </div>
      </div>
    );
  }

  // ---------- Restaurando sesión ----------
  if (cargando) {
    return (
      <div className="pg-app pg-app-centrado">
        <div className="pg-cargando">
          <span className="pg-spinner" aria-hidden="true" /> Comprobando sesión…
        </div>
      </div>
    );
  }

  // ---------- Login de administrador ----------
  if (!esGoogle) {
    return (
      <div className="pg-app pg-app-centrado">
        <div className="pg-login-card">
          <div className="pg-login-marca">
            <span className="pg-logo">BG</span>
            <div>
              <strong>BytesGames</strong>
              <span>Panel de gestión interno</span>
            </div>
          </div>
          <span className="pg-login-candado" aria-hidden="true">
            🔐
          </span>
          <h1>Acceso restringido</h1>
          <p>
            Esta zona es solo para personal autorizado. Inicia sesión con la cuenta de Google
            autorizada para gestionar pedidos, clientes, caja y reembolsos.
          </p>
          {esInvitado && (
            <p className="pg-login-aviso">
              Tienes una sesión de invitado en la tienda. Al iniciar sesión aquí se usará tu cuenta
              de Google.
            </p>
          )}
          <button
            type="button"
            className="pg-btn-google"
            onClick={entrarConGoogle}
            disabled={entrando}
          >
            <IconoGoogle />
            {entrando ? 'Abriendo Google…' : 'Iniciar sesión con Google'}
          </button>
          {(errorLogin || (!configurado && !errorLogin)) && (
            <p className="pg-login-error" role="alert">
              ⚠️ {errorLogin || 'Firebase no está configurado.'}
            </p>
          )}
          {!hayAdminConfigurado() && (
            <p className="pg-login-nota">
              Nota para el administrador: aún no hay correos autorizados en{' '}
              <code>src/config/admin.js</code> ni en <code>firestore.rules</code>.
            </p>
          )}
        </div>
      </div>
    );
  }

  // ---------- Esperando la sesión real de Firebase Auth ----------
  if (!fbListo) {
    return (
      <div className="pg-app pg-app-centrado">
        <div className="pg-cargando">
          <span className="pg-spinner" aria-hidden="true" /> Conectando con Firebase…
        </div>
      </div>
    );
  }

  // ---------- Cuenta de Google sin autorización ----------
  if (!autorizado) {
    return (
      <div className="pg-app pg-app-centrado">
        <div className="pg-login-card">
          <div className="pg-login-marca">
            <span className="pg-logo">BG</span>
            <div>
              <strong>BytesGames</strong>
              <span>Panel de gestión interno</span>
            </div>
          </div>
          <span className="pg-login-candado" aria-hidden="true">
            🚫
          </span>
          <h1>Acceso denegado</h1>
          <p>
            La cuenta <strong>{fbUsuario?.email || usuario?.email || 'desconocida'}</strong> no
            tiene permiso para entrar al panel de gestión.
          </p>
          {!hayAdminConfigurado() && (
            <div className="pg-login-aviso">
              No hay ningún administrador configurado todavía. Agrega tu correo en{' '}
              <code>src/config/admin.js</code> (ADMIN_EMAILS) y el mismo correo en{' '}
              <code>firestore.rules</code>, luego publícalo en Firebase Console → Firestore →
              Rules.
            </div>
          )}
          <div className="pg-login-acciones">
            <button
              type="button"
              className="pg-btn-google"
              onClick={entrarConGoogle}
              disabled={entrando}
            >
              <IconoGoogle />
              {entrando ? 'Abriendo Google…' : 'Usar otra cuenta de Google'}
            </button>
            <button type="button" className="pg-btn pg-btn-ghost" onClick={salir}>
              Cerrar sesión
            </button>
          </div>
          {errorLogin && (
            <p className="pg-login-error" role="alert">
              ⚠️ {errorLogin}
            </p>
          )}
        </div>
      </div>
    );
  }

  // ---------- Panel autorizado ----------
  return (
    <div className="pg-app">
      <header className="pg-header">
        <div className="pg-header-marca">
          <span className="pg-logo">BG</span>
          <div>
            <strong>BytesGames</strong>
            <span>Panel de gestión</span>
          </div>
        </div>

        <div className="pg-header-derecha">
          <span className="pg-live">
            <span className="pg-live-dot" aria-hidden="true" /> En vivo
          </span>

          <div className="pg-campana" ref={refCampana}>
            <button
              type="button"
              className={`pg-campana-btn ${campanaAbierta ? 'pg-campana-btn-activa' : ''}`}
              onClick={alternarCampana}
              aria-label={
                noLeidas > 0
                  ? `Notificaciones: ${noLeidas} sin leer`
                  : 'Notificaciones'
              }
              aria-expanded={campanaAbierta}
            >
              <span aria-hidden="true">🔔</span>
              {noLeidas > 0 && (
                <span className="pg-campana-badge">{noLeidas > 9 ? '9+' : noLeidas}</span>
              )}
            </button>

            {campanaAbierta && (
              <div className="pg-campana-panel" role="dialog" aria-label="Notificaciones">
                <div className="pg-campana-cabecera">
                  <strong>Notificaciones</strong>
                  <span>Pedidos y reembolsos en tiempo real</span>
                </div>
                {notificaciones.length === 0 ? (
                  <p className="pg-campana-vacia">
                    Sin novedades por ahora. Los pedidos y solicitudes de reembolso nuevos
                    aparecerán aquí automáticamente.
                  </p>
                ) : (
                  <ul className="pg-campana-lista">
                    {notificaciones.map((notificacion) => (
                      <li key={notificacion.id}>
                        <button
                          type="button"
                          className={`pg-campana-item ${
                            notificacion.leida ? '' : 'pg-campana-item-nueva'
                          }`}
                          onClick={() => abrirNotificacion(notificacion)}
                        >
                          <span className="pg-campana-icono" aria-hidden="true">
                            {notificacion.tipo === 'reembolso' ? '↩️' : '🧾'}
                          </span>
                          <span className="pg-campana-texto">
                            <strong>{notificacion.titulo}</strong>
                            <span>{notificacion.texto}</span>
                            <small>{horaCorta(notificacion.ms)}</small>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <span className="pg-admin-email" title={emailAdmin}>
            {normalizarEmail(emailAdmin) || emailAdmin}
          </span>
          <button type="button" className="pg-btn pg-btn-ghost pg-btn-salir" onClick={salir}>
            Cerrar sesión
          </button>
        </div>
      </header>

      <nav className="pg-tabs" aria-label="Secciones del panel de gestión">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`pg-tab ${tab === item.id ? 'pg-tab-activo' : ''}`}
            onClick={() => {
              setTab(item.id);
              setClienteFiltro(null);
            }}
          >
            <span aria-hidden="true">{item.icono}</span>
            <span>{item.label}</span>
            {item.badge > 0 && (
              <span
                className={`pg-tab-badge ${
                  item.tonoBadge === 'proceso' ? 'pg-tab-badge-proceso' : ''
                }`}
              >
                {item.badge > 99 ? '99+' : item.badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      <main className="pg-main">
        {errorDatos && (
          <div className="pg-alerta-error" role="alert">
            <strong>⚠️ No se pudieron cargar todos los datos</strong>
            <span>{errorDatos}</span>
          </div>
        )}

        {cargandoDatos && TABS_CON_CARGA.includes(tab) ? (
          <div className="pg-cargando">
            <span className="pg-spinner" aria-hidden="true" /> Cargando pedidos y clientes…
          </div>
        ) : (
          renderSeccion()
        )}
      </main>

      <footer className="pg-footer">
        Panel interno de BytesGames · Los cambios se guardan en Firestore y se reflejan en el perfil
        del cliente.
      </footer>

      {toast && (
        <div
          className={`pg-toast ${
            toast.tipo === 'reembolso' ? 'pg-toast-reembolso' : 'pg-toast-pedido'
          }`}
          role="status"
          aria-live="polite"
        >
          <span className="pg-toast-icono" aria-hidden="true">
            {toast.tipo === 'reembolso' ? '↩️' : '🧾'}
          </span>
          <div className="pg-toast-cuerpo">
            <strong>{toast.titulo}</strong>
            <span>{toast.texto}</span>
          </div>
          <div className="pg-toast-acciones">
            <button
              type="button"
              className="pg-btn-mini"
              onClick={() => abrirNotificacion(toast)}
            >
              Ver
            </button>
            <button
              type="button"
              className="pg-btn-mini"
              onClick={() => setToast(null)}
              aria-label="Cerrar notificación"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PanelGestion;
