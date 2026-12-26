import React, { useEffect, useMemo, useState } from 'react';
import { firebaseConfigListo } from '../../config/firebase';
import { useAuth } from '../../context/AuthContext';
import { useFirebaseAuthUsuario } from '../../hooks/useFirebaseAuth';
import {
  esAdminAutorizado,
  hayAdminConfigurado,
  normalizarEmail,
} from '../../config/admin';
import { normalizarEstado } from '../../config/pedidos';
import {
  mensajeErrorFirestore,
  suscribirClientes,
  suscribirTodosPedidos,
} from '../../services/pedidos';
import GestionPedidos from './GestionPedidos';
import GestionClientes from './GestionClientes';
import GestionCaja from './GestionCaja';
import GestionDivisas from './GestionDivisas';
import './PanelGestion.css';

// ============================================================
//  PANEL DE GESTIÓN INTERNO DE BYTESGAMES
//  URL oculta (ver src/config/admin.js) + login con Google.
//  Solo entran las cuentas autorizadas en ADMIN_EMAILS/ADMIN_UIDS
//  y, de forma definitiva, las reglas de Firestore (firestore.rules).
// ============================================================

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

  const [tab, setTab] = useState('pedidos');
  const [pedidos, setPedidos] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [cargandoDatos, setCargandoDatos] = useState(false);
  const [errorDatos, setErrorDatos] = useState('');
  const { listo: fbListo, usuario: fbUsuario } = useFirebaseAuthUsuario();
  const [entrando, setEntrando] = useState(false);
  const [errorLogin, setErrorLogin] = useState('');
  const [busquedaPedidos, setBusquedaPedidos] = useState('');
  const [clienteFiltro, setClienteFiltro] = useState(null);

  // Se valida contra la sesión REAL de Firebase Auth (no solo contra
  // localStorage), de modo que nadie pueda simular ser admin editando
  // el navegador. Las reglas de Firestore son la barrera definitiva.
  const autorizado =
    esGoogle &&
    fbListo &&
    Boolean(fbUsuario) &&
    esAdminAutorizado({ uid: fbUsuario.uid, email: fbUsuario.email });
  const emailAdmin = fbUsuario?.email || usuario?.email || '';

  // La tienda bloquea el scroll en algunas vistas; el panel usa su propio scroll.
  useEffect(() => {
    const anterior = document.body.style.overflow;
    document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = anterior;
    };
  }, []);

  // Suscripción en tiempo real a pedidos y clientes (solo admin autorizado)
  useEffect(() => {
    if (!autorizado || !fbListo) {
      setPedidos([]);
      setClientes([]);
      setCargandoDatos(false);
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

  const pendientesPorGestionar = useMemo(
    () =>
      pedidos.filter((pedido) => {
        const estado = normalizarEstado(pedido.estado);
        return estado === 'en_proceso' || estado === 'reembolso_en_proceso';
      }).length,
    [pedidos]
  );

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
    setTab('pedidos');
    setBusquedaPedidos('');
    setClienteFiltro(null);
    setErrorDatos('');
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

  const tabs = [
    {
      id: 'pedidos',
      icono: '🧾',
      label: 'Pedidos y compras',
      badge: pendientesPorGestionar,
      tonoBadge: 'proceso',
    },
    { id: 'clientes', icono: '👥', label: 'Clientes', badge: clientes.length },
    { id: 'caja', icono: '💵', label: 'Caja' },
    { id: 'divisas', icono: '💱', label: 'Divisas' },
  ];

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
              <span className={`pg-tab-badge ${item.tonoBadge === 'proceso' ? 'pg-tab-badge-proceso' : ''}`}>
                {item.badge}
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

        {cargandoDatos ? (
          <div className="pg-cargando">
            <span className="pg-spinner" aria-hidden="true" /> Cargando pedidos y clientes…
          </div>
        ) : tab === 'pedidos' ? (
          <GestionPedidos
            pedidos={pedidos}
            adminEmail={emailAdmin}
            busqueda={busquedaPedidos}
            onBusqueda={cambiarBusqueda}
            clienteFiltro={clienteFiltro}
            onQuitarClienteFiltro={() => setClienteFiltro(null)}
          />
        ) : tab === 'clientes' ? (
          <GestionClientes
            clientes={clientes}
            pedidos={pedidos}
            onVerPedidos={verPedidosDeCliente}
          />
        ) : tab === 'caja' ? (
          <GestionCaja pedidos={pedidos} />
        ) : (
          <GestionDivisas adminEmail={emailAdmin} />
        )}
      </main>

      <footer className="pg-footer">
        Panel interno de BytesGames · Los cambios se guardan en Firestore y se reflejan en el perfil
        del cliente.
      </footer>
    </div>
  );
};

export default PanelGestion;
