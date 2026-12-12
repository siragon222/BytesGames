import React, { useState } from 'react';
import Logo from '../../assets/logo.svg';
import { useAuth } from '../../context/AuthContext';
import './PantallaInicio.css';

// ============================================================
//  PANTALLA DE INICIO (antes de entrar a la tienda)
//  - Botón "Iniciar sesión con Google"
//  - Botón "Entrar como invitado" (no permite comprar)
//  Se muestra una sola vez por navegador (localStorage).
// ============================================================

const PantallaInicio = ({ onEntrar }) => {
  const { iniciarConGoogle, entrarComoInvitado, error, configurado, limpiarError } = useAuth();
  const [ocupado, setOcupado] = useState(null); // 'google' | 'invitado'
  const [mensaje, setMensaje] = useState('');

  const manejarGoogle = async () => {
    limpiarError();
    setMensaje('');
    setOcupado('google');
    try {
      await iniciarConGoogle();
      onEntrar?.();
    } catch (e) {
      setMensaje(e.message);
    } finally {
      setOcupado(null);
    }
  };

  const manejarInvitado = () => {
    limpiarError();
    setOcupado('invitado');
    entrarComoInvitado();
    onEntrar?.();
  };

  return (
    <div className="pantalla-inicio" role="dialog" aria-modal="true" aria-label="Iniciar sesión">
      {/* Fondo decorativo */}
      <div className="pantalla-inicio-fondo" aria-hidden="true">
        <span className="pi-brillo pi-brillo-1" />
        <span className="pi-brillo pi-brillo-2" />
        <span className="pi-brillo pi-brillo-3" />
      </div>

      <div className="pantalla-inicio-tarjeta">
        <img src={Logo} alt="BytesGames" className="pantalla-inicio-logo" />
        <h1 className="pantalla-inicio-titulo">Bienvenido a BytesGames</h1>
        <p className="pantalla-inicio-subtitulo">
          Inicia sesión para guardar tus compras, personalizar tu perfil y valorar tus juegos
          favoritos.
        </p>

        <div className="pantalla-inicio-botones">
          {/* ---------- Google ---------- */}
          <button
            type="button"
            className="pi-boton pi-boton-google"
            onClick={manejarGoogle}
            disabled={ocupado !== null}
          >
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
            {ocupado === 'google' ? 'Abriendo Google…' : 'Iniciar sesión con cuenta de Google'}
          </button>

          {/* ---------- Invitado ---------- */}
          <button
            type="button"
            className="pi-boton pi-boton-invitado"
            onClick={manejarInvitado}
            disabled={ocupado !== null}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
            Entrar como invitado
          </button>
        </div>

        {/* ---------- Aviso de invitado ---------- */}
        <p className="pantalla-inicio-nota">
          👤 Como invitado puedes navegar y agregar al carrito, pero <strong>no podrás finalizar
          tu compra</strong> sin iniciar sesión con Google.
        </p>

        {/* ---------- Errores / instrucciones ---------- */}
        {(mensaje || error) && (
          <div className="pantalla-inicio-error" role="alert">
            ⚠️ {mensaje || error}
            {!configurado && (
              <>
                {' '}
                <br />
                <span className="pi-instrucciones">
                  Mientras tanto, puedes entrar como <strong>invitado</strong> para ver la tienda.
                </span>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PantallaInicio;
