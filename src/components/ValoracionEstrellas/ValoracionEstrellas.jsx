import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { obtenerValoracion, votarJuego } from '../../services/baseDatos';
import './ValoracionEstrellas.css';

// ============================================================
//  VALORACIÓN EN ESTRELLAS DE UN JUEGO
//  - Muestra el promedio y el total de votos
//  - Cada usuario puede votar 1-5 estrellas (persiste en
//    Firestore y el puntaje queda guardado)
//  - Invitados: se les pide iniciar sesión con Google
// ============================================================

const ValoracionEstrellas = ({ juegoId, titulo }) => {
  const { usuario, esInvitado, configurado, iniciarConGoogle } = useAuth();

  const [promedio, setPromedio] = useState(0);
  const [total, setTotal] = useState(0);
  const [miVoto, setMiVoto] = useState(0);
  const [hover, setHover] = useState(0);
  const [mensaje, setMensaje] = useState('');
  const [ocupado, setOcupado] = useState(false);
  const [cargando, setCargando] = useState(true);

  const clave = String(juegoId ?? titulo);

  const cargar = useCallback(async () => {
    if (!configurado) {
      setCargando(false);
      return;
    }
    try {
      const v = await obtenerValoracion(clave, usuario?.uid || null);
      setPromedio(v.promedio);
      setTotal(v.total);
      setMiVoto(v.miVoto);
    } catch {
      /* sin conexión: queda en 0 */
    } finally {
      setCargando(false);
    }
  }, [clave, usuario, configurado]);

  useEffect(() => {
    cargar();
  }, [cargar]);

  const votar = async (estrellas) => {
    setMensaje('');

    if (esInvitado) {
      setMensaje('Para valorar el juego inicia sesión con tu cuenta de Google.');
      return;
    }
    if (!configurado) {
      setMensaje('Firebase aún no está configurado (ver GUIA-FIREBASE.md).');
      return;
    }
    if (!usuario?.uid) {
      setMensaje('No se pudo identificar tu usuario. Vuelve a iniciar sesión.');
      return;
    }
    if (ocupado) return;

    setOcupado(true);
    try {
      await votarJuego(clave, usuario.uid, estrellas);
      setMiVoto(estrellas);
      await cargar();
      setMensaje(`¡Gracias! Tu valoración: ${estrellas} estrella${estrellas > 1 ? 's' : ''}. ⭐`);
    } catch (e) {
      setMensaje('No se pudo guardar tu valoración: ' + (e.message || 'error'));
    } finally {
      setOcupado(false);
    }
  };

  const entrarGoogle = async () => {
    setMensaje('');
    setOcupado(true);
    try {
      await iniciarConGoogle();
      setMensaje('¡Sesión iniciada! Ahora puedes valorar con las estrellas. ⭐');
    } catch (e) {
      setMensaje(e.message || 'No se pudo iniciar sesión.');
    } finally {
      setOcupado(false);
    }
  };

  const visible = hover || miVoto;
  const promedioRedondeado = Math.round(promedio);

  return (
    <div className="valoracion" aria-label={`Valoración de ${titulo}`}>
      <div className="valoracion-fila">
        {/* ---------- Estrellas interactivas ---------- */}
        <div className="valoracion-estrellas" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              className={`valoracion-estrella ${n <= visible ? 'llena' : ''} ${
                n <= promedioRedondeado && total > 0 && visible === 0 ? 'promedio' : ''
              }`}
              onMouseEnter={() => setHover(n)}
              onFocus={() => setHover(n)}
              onClick={() => votar(n)}
              disabled={ocupado}
              aria-label={`Valorar con ${n} estrella${n > 1 ? 's' : ''}`}
            >
              ★
            </button>
          ))}
        </div>

        {/* ---------- Promedio ---------- */}
        <div className="valoracion-info">
          <span className="valoracion-promedio">
            {cargando ? '…' : total > 0 ? promedio.toFixed(1) : '—'}
          </span>
          <span className="valoracion-total">
            {total === 0
              ? 'Sin valoraciones'
              : `${total} ${total === 1 ? 'voto' : 'votos'}`}
          </span>
        </div>
      </div>

      {/* ---------- Aviso ---------- */}
      {mensaje && <p className="valoracion-mensaje">{mensaje}</p>}

      {esInvitado && !mensaje && (
        <p className="valoracion-invitado">
          ¿Te gustó este juego?{' '}
          <button type="button" className="valoracion-link" onClick={entrarGoogle} disabled={ocupado}>
            Inicia sesión para valorarlo
          </button>
        </p>
      )}
    </div>
  );
};

export default ValoracionEstrellas;
