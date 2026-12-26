import React, { useEffect } from 'react';
import Footer from './components/Footer';
import './App.css';
import Header2 from './components/Header2';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import JuegosPs3 from './WebLinks/Header/Juegos/Ps3Juegos';
import Homecontenido from './WebLinks/Home/Homecontenido';
import ResultSearch from './WebLinks/Header/Juegos/ResultSearch';
import VerDetallesComponente from './components/VerDetallesComponente/VerDetallesComponente';
import VerDetallesDLC from './components/VerDetallesDLC/VerDetallesDLC';
import { GameProvider } from './context/GameContext';
import { CurrencyProvider } from './context/CurrencyContext';
import PreguntasFrecuentes from './components/PreguntasFrecuentes/PreguntasFrecuentes';
import ScrollToTop from './components/ScrollToTop';
import Separator from './components/Separator';
import MembresiasPlaystationPlus from './components/MembresiasPlaystationPlus';
import VentanaMantenimiento from './components/VentanaMantenimiento/VentanaMantenimiento';
import EfectosTemporada from './efectos de temporada/EfectosTemporada';
import { CartProvider } from './context/CartContext';
import CarritoCheckout from './components/Carrito/CarritoCheckout';
import PasarelaPago from './components/Pasarela/PasarelaPago';
import ResultadoPago from './components/Pasarela/ResultadoPago';
import { AuthProvider, useAuth } from './context/AuthContext';
import PantallaInicio from './components/PantallaInicio/PantallaInicio';
import PerfilUsuario from './components/PerfilUsuario/PerfilUsuario';
import CarritoButton from './components/Carrito/CarritoButton';
import PanelGestion from './components/Gestion/PanelGestion';
import { ADMIN_RUTA } from './config/admin';

// ============================================================
//  PUERTA DE ACCESO
//  Muestra la pantalla de inicio (Google / invitado) hasta que
//  el usuario elija cómo entrar. Bloquea el scroll mientras tanto.
// ============================================================
function PuertaAcceso() {
  const { usuario, cargando } = useAuth();

  useEffect(() => {
    if (usuario) return;
    const scrollOriginal = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = scrollOriginal;
    };
  }, [usuario]);

  if (cargando) return null; // restaurando sesión
  if (!usuario) return <PantallaInicio />;
  return null;
}

// ============================================================
//  CONTENIDO DE LA APP
//  La ruta interna del panel de gestión se renderiza sola (sin
//  header, footer, carrito flotante ni bloqueo de la tienda).
// ============================================================
function ContenidoApp() {
  const location = useLocation();
  const esRutaGestion = location.pathname.startsWith(ADMIN_RUTA);

  if (esRutaGestion) {
    return <PanelGestion />;
  }

  return (
    <>
      <ScrollToTop />
      <EfectosTemporada />
      <PuertaAcceso />
      <CarritoButton />
      <GameProvider>
        <main>
          <Header2 />
          <Routes>
            <Route path="/" element={<Homecontenido />} />
            {/* Menu Juegos */}
            <Route path="/JuegosPs3" element={<JuegosPs3 />} />
            <Route path="/JuegosPs4" element={<JuegosPs3 />} />
            <Route path="/JuegosPs5" element={<JuegosPs3 />} />
            <Route path="/JuegosXbox360" element={<JuegosPs3 />} />
            <Route path="/JuegosXboxOne" element={<JuegosPs3 />} />
            <Route path="/JuegosXboxSeriesX" element={<JuegosPs3 />} />
            <Route path="/JuegosPC" element={<JuegosPs3 />} />
            <Route path="/ResultSearch" element={<ResultSearch />} />
            {/* Nueva ruta para VerDetallesComponente */}
            <Route path="/ver-detalles" element={<VerDetallesComponente />} />
            {/* Nueva ruta para VerDetallesDLC */}
            <Route path="/VerDetallesDLC" element={<VerDetallesDLC />} />
            <Route path="/PreguntasFrecuentes" element={<PreguntasFrecuentes />} />
            <Route path="/playstation-plus" element={<MembresiasPlaystationPlus />} /> 
            <Route path="/mantenimiento" element={<VentanaMantenimiento />} />
            <Route path="/carrito" element={<CarritoCheckout />} />
            {/* Pasarela de pago demo (prueba local, sin pago real) */}
            <Route path="/pasarela-pago" element={<PasarelaPago />} />
            <Route path="/pago-exitoso" element={<ResultadoPago />} />
            <Route path="/pago-resultado" element={<ResultadoPago />} />
            <Route path="/perfil" element={<PerfilUsuario />} />
          </Routes>
          <Footer />
        </main>
      </GameProvider>
    </>
  );
}

function App() {
  return (
    <CurrencyProvider>
      <CartProvider>
        <AuthProvider>
          <HashRouter>
            <ContenidoApp />
          </HashRouter>
        </AuthProvider>
      </CartProvider>
    </CurrencyProvider>
  );
}

export default App;
