import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './MenuUsuario.css';

// ============================================================
//  MENÚ DE USUARIO EN EL HEADER
//  - Avatar + nombre con desplegable
//  - Ir al perfil / cerrar sesión
//  - Invitado: opción para iniciar sesión con Google
// ============================================================

const MenuUsuario = () => {
  const { usuario, esInvitado, cerrarSesion, salirAlInicio, iniciarConGoogle, configurado } =
    useAuth();
  const [abierto, setAbierto] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const manejarClic = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setAbierto(false);
    };
    document.addEventListener('mousedown', manejarClic);
    return () => document.removeEventListener('mousedown', manejarClic);
  }, []);

  if (!usuario) return null;

  const iniciales = (usuario.nombre || 'U').trim().charAt(0).toUpperCase();

  const irPerfil = () => {
    setAbierto(false);
    navigate('/perfil');
  };

  const salir = async () => {
    setAbierto(false);
    await cerrarSesion();
    navigate('/');
  };

  const intentarGoogle = async () => {
    setAbierto(false);
    try {
      await iniciarConGoogle();
      navigate('/perfil');
    } catch {
      /* el error lo muestra la pantalla de inicio */
      salirAlInicio();
    }
  };

  return (
    <div className="menu-usuario" ref={ref}>
      <button
        type="button"
        className={`menu-usuario-boton ${abierto ? 'activo' : ''}`}
        onClick={() => setAbierto((v) => !v)}
        aria-label="Menú de usuario"
        aria-expanded={abierto}
      >
        {usuario.foto ? (
          <img src={usuario.foto} alt={usuario.nombre} className="menu-usuario-foto" />
        ) : (
          <span className="menu-usuario-inicial">{iniciales}</span>
        )}
        <span className="menu-usuario-nombre">{usuario.nombre || 'Invitado'}</span>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
          <path d="M7 10l5 5 5-5z" />
        </svg>
      </button>

      {abierto && (
        <div className="menu-usuario-panel" role="menu">
          <div className="menu-usuario-cabecera">
            <strong>{usuario.nombre || 'Invitado'}</strong>
            <span>{esInvitado ? 'Sesión de invitado' : usuario.email}</span>
          </div>

          <button type="button" className="menu-usuario-opcion" onClick={irPerfil} role="menuitem">
            👤 Mi perfil
          </button>

          {esInvitado && configurado && (
            <button
              type="button"
              className="menu-usuario-opcion menu-usuario-google"
              onClick={intentarGoogle}
              role="menuitem"
            >
              🔵 Iniciar sesión con Google
            </button>
          )}

          {esInvitado && !configurado && (
            <button
              type="button"
              className="menu-usuario-opcion menu-usuario-google"
              onClick={salirAlInicio}
              role="menuitem"
            >
              🔵 Iniciar sesión con Google
            </button>
          )}

          <button type="button" className="menu-usuario-opcion menu-usuario-salir" onClick={salir} role="menuitem">
            ⎋ Cerrar sesión
          </button>

          {esInvitado && (
            <p className="menu-usuario-nota">Para comprar necesitas iniciar sesión con Google.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default MenuUsuario;
