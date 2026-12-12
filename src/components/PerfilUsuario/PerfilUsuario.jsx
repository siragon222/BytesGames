import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { actualizarPerfil, obtenerCompras, obtenerUsuario } from '../../services/baseDatos';
import { useNavigate } from 'react-router-dom';
import './PerfilUsuario.css';

// ============================================================
//  PERFIL DEL USUARIO
//  - Datos personalizables (nombre, país, teléfono, bio)
//  - Historial de compras (Firestore)
//  - Botón cerrar sesión
// ============================================================

const PerfilUsuario = () => {
  const { usuario, esGoogle, esInvitado, cerrarSesion, actualizarSesion, configurado } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ nombre: '', pais: '', telefono: '', bio: '' });
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [compras, setCompras] = useState([]);
  const [cargandoCompras, setCargandoCompras] = useState(true);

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

  // Carga el historial de compras (solo sesión con Google)
  const cargarCompras = useCallback(async () => {
    if (!esGoogle || !usuario?.uid || !configurado) {
      setCompras([]);
      setCargandoCompras(false);
      return;
    }
    setCargandoCompras(true);
    try {
      // refresca el perfil desde Firestore (solo si algo cambió)
      const perfil = await obtenerUsuario(usuario.uid);
      if (perfil) {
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
          actualizarSesion(perfil); // dispara un solo render extra, no un bucle
        }
      }
      const lista = await obtenerCompras(usuario.uid);
      setCompras(lista);
    } catch (e) {
      setCompras([]);
      setMensaje('No se pudo cargar el historial: ' + (e.message || 'error de conexión'));
    } finally {
      setCargandoCompras(false);
    }
  }, [esGoogle, usuario, configurado, actualizarSesion]);

  useEffect(() => {
    cargarCompras();
  }, [cargarCompras]);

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

          {cargandoCompras ? (
            <p className="perfil-texto">Cargando compras…</p>
          ) : compras.length === 0 ? (
            <p className="perfil-texto">Aún no has realizado compras. 🎮</p>
          ) : (
            <ul className="perfil-lista-compras">
              {compras.map((c) => (
                <li key={c.id} className="perfil-compra">
                  <div className="perfil-compra-info">
                    <strong>
                      {Array.isArray(c.items) && c.items.length > 0
                        ? c.items.map((i) => i.nombre || i.title).filter(Boolean).join(', ')
                        : c.titulo || 'Compra'}
                    </strong>
                    <span className="perfil-compra-fecha">
                      {c.fecha?.toDate
                        ? c.fecha.toDate().toLocaleString('es-VE')
                        : c.fechaTexto || 'Reciente'}
                    </span>
                  </div>
                  <div className="perfil-compra-datos">
                    <span className="perfil-compra-monto">{c.totalTexto || c.total || ''}</span>
                    <span className="perfil-compra-estado">{c.metodo || 'WhatsApp'}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default PerfilUsuario;
