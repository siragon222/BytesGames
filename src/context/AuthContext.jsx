import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged } from 'firebase/auth';
import { auth, firebaseConfigListo } from '../config/firebase';
import { guardarUsuario, obtenerUsuario } from '../services/baseDatos';

// ============================================================
//  CONTEXTO DE AUTENTICACIÓN
//  - "google": sesión con cuenta de Google (puede comprar)
//  - "invitado": entra sin sesión (NO puede finalizar compra)
//  Se guarda en localStorage para que la sesión persista.
// ============================================================

const AuthContext = createContext(null);

const CLAVE = 'bytesgames_sesion';

function leerSesion() {
  try {
    const raw = localStorage.getItem(CLAVE);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function guardarSesionLocal(sesion) {
  try {
    if (sesion) localStorage.setItem(CLAVE, JSON.stringify(sesion));
    else localStorage.removeItem(CLAVE);
  } catch {
    /* modo privado: se ignora */
  }
}

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null); // { tipo, uid, nombre, email, foto, ...perfil }
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Restaura la sesión guardada al cargar
  useEffect(() => {
    const guardada = leerSesion();
    if (guardada) setUsuario(guardada);

    // Si había sesión de Google, sincroniza con Firebase
    if (guardada && guardada.tipo === 'google' && auth) {
      const off = onAuthStateChanged(auth, async (fbUser) => {
        if (fbUser) {
          try {
            const perfil = await obtenerUsuario(fbUser.uid).catch(() => null);
            const actualizado = {
              tipo: 'google',
              uid: fbUser.uid,
              nombre: perfil?.nombre || fbUser.displayName || '',
              email: fbUser.email || '',
              foto: perfil?.foto || fbUser.photoURL || '',
              pais: perfil?.pais || '',
              telefono: perfil?.telefono || '',
              bio: perfil?.bio || '',
            };
            setUsuario(actualizado);
            guardarSesionLocal(actualizado);
          } catch {
            /* sin conexión: mantiene la sesión local */
          }
        } else {
          // Sesión de Google cerrada desde Firebase
          setUsuario(null);
          guardarSesionLocal(null);
        }
        setCargando(false);
      });
      setCargando(false);
      return off;
    }

    setCargando(false);
  }, []);

  // ---------- Iniciar sesión con Google ----------
  const iniciarConGoogle = useCallback(async () => {
    setError(null);

    if (!firebaseConfigListo || !auth) {
      const msg =
        'Firebase aún no está configurado. Pega los datos de tu proyecto en src/config/firebase.js (ver GUIA-FIREBASE.md).';
      setError(msg);
      throw new Error(msg);
    }

    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const credenciales = await signInWithPopup(auth, provider);
      const fbUser = credenciales.user;

      // Guarda/actualiza en la lista de usuarios registrados
      await guardarUsuario(fbUser).catch(() => null);
      const perfil = await obtenerUsuario(fbUser.uid).catch(() => null);

      const sesion = {
        tipo: 'google',
        uid: fbUser.uid,
        nombre: perfil?.nombre || fbUser.displayName || '',
        email: fbUser.email || '',
        foto: perfil?.foto || fbUser.photoURL || '',
        pais: perfil?.pais || '',
        telefono: perfil?.telefono || '',
        bio: perfil?.bio || '',
      };
      setUsuario(sesion);
      guardarSesionLocal(sesion);
      return sesion;
    } catch (e) {
      const msg =
        e?.code === 'auth/popup-closed-by-user'
          ? 'Cerraste la ventana de Google antes de terminar.'
          : e?.code === 'auth/unauthorized-domain'
            ? 'Dominio no autorizado en Firebase: agrega localhost:5173 (Authentication → Settings → Authorized domains).'
            : e?.message || 'No se pudo iniciar sesión con Google.';
      setError(msg);
      throw new Error(msg);
    }
  }, []);

  // ---------- Entrar como invitado ----------
  const entrarComoInvitado = useCallback(() => {
    setError(null);
    const sesion = { tipo: 'invitado', uid: null, nombre: 'Invitado', email: '', foto: '' };
    setUsuario(sesion);
    guardarSesionLocal(sesion);
    return sesion;
  }, []);

  // ---------- Cerrar sesión (vuelve a la pantalla de inicio) ----------
  const cerrarSesion = useCallback(async () => {
    setUsuario(null);
    guardarSesionLocal(null);
    setError(null);
    try {
      if (auth) await signOut(auth);
    } catch {
      /* ignorado */
    }
  }, []);

  // ---------- Volver a la pantalla de inicio ----------
  const salirAlInicio = useCallback(async () => {
    setUsuario(null);
    guardarSesionLocal(null);
    setError(null);
    try {
      if (auth) await signOut(auth);
    } catch {
      /* ignorado */
    }
  }, []);

  // ---------- Actualizar perfil en memoria ----------
  const actualizarSesion = useCallback((datos) => {
    setUsuario((prev) => {
      if (!prev) return prev;
      const nuevo = { ...prev, ...datos };
      guardarSesionLocal(nuevo);
      return nuevo;
    });
  }, []);

  const esGoogle = usuario?.tipo === 'google';
  const esInvitado = usuario?.tipo === 'invitado';

  return (
    <AuthContext.Provider
      value={{
        usuario,
        cargando,
        error,
        esGoogle,
        esInvitado,
        configurado: firebaseConfigListo,
        iniciarConGoogle,
        entrarComoInvitado,
        cerrarSesion,
        salirAlInicio,
        actualizarSesion,
        limpiarError: () => setError(null),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return ctx;
};

export default AuthContext;
