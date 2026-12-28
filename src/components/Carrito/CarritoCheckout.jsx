import React, { useContext, useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { CurrencyContext } from '../../context/CurrencyContext';
import { useAuth } from '../../context/AuthContext';
import {
  crearPedido,
  generarIdOrden,
  mensajeErrorFirestore,
} from '../../services/pedidos';
import { obtenerUsuario } from '../../services/baseDatos';
import { etiquetaValorCupon } from '../../services/cupones';
import { formatearBytes } from '../../services/bytes';
import { registrarEventoAnalitica } from '../../services/analitica';
import { generarFacturaPDF } from '../../services/facturaPdf';
import {
  leerComprobanteArchivo,
  urlComprobanteValida,
} from '../../utils/comprobante';
import { obtenerPortadaRegalo, obtenerRegalosItem } from '../../utils/regalos';
import {
  formatearGB,
  resolverPesoItem,
  resolverPesoRegaloItem,
  resolverPesoUnitarioItem,
  pesoTotalItem,
} from '../../utils/peso';
import { PAISES } from '../../data/paises';
import { WHATSAPP_EMPRESA, METODOS_PAGO, CUENTAS_PAGO } from '../../config/pagos';
import './Carrito.css';

// ============================================================
//  PROCESO DE COMPRA EN 3 PARTES
//    1. Carrito    → revisa, aplica cupones y ve el desglose
//    2. Tus datos  → datos guardados, validaciones y método de pago
//    3. Listo      → datos de pago, referencia/comprobante y
//                    confirmación del pedido (panel interno + WhatsApp)
//  Un INVITADO no puede pasar del paso 1 al 2: se le pide
//  iniciar sesión con Google para finalizar la compra.
// ============================================================

const PASOS = ['Carrito', 'Tus datos', 'Listo'];
const CLAVE_DATOS_GUARDADOS = 'bytesgames_datos_compra';

const leerDatosGuardados = () => {
  try {
    const raw = localStorage.getItem(CLAVE_DATOS_GUARDADOS);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const guardarDatosLocales = (datos) => {
  try {
    localStorage.setItem(CLAVE_DATOS_GUARDADOS, JSON.stringify(datos));
  } catch {
    /* modo privado: se ignora */
  }
};

const CarritoCheckout = () => {
  const {
    items,
    removeItem,
    updateCantidad,
    clearCart,
    totalUSD,
    subtotalUSD,
    subtotalOriginalUSD,
    ahorroCatalogoUSD,
    descuentoUSD,
    cupon,
    aplicarCupon,
    quitarCupon,
    totalUnidades,
    totalGB,
    carritoId,
    bytesConfig,
    bytesDisponibles,
    puedeUsarBytes,
    usarBytes,
    setUsarBytes,
    descuentoBytesUSD,
    bytesUsados,
    maxDescuentoBytesUSD,
    bytesGanadosEstimados,
  } = useContext(CartContext);
  const { selectedCurrency } = useContext(CurrencyContext);
  const { usuario, esInvitado, esGoogle, configurado, iniciarConGoogle } = useAuth();
  const navigate = useNavigate();

  const [paso, setPaso] = useState(0);
  const [bloqueoInvitado, setBloqueoInvitado] = useState(false);
  const [errorLogin, setErrorLogin] = useState('');
  const [entrando, setEntrando] = useState(false);
  const [guardandoCompra, setGuardandoCompra] = useState(false);
  const [pedidoConfirmado, setPedidoConfirmado] = useState(null); // { id, numero, whatsappUrl, pedido }
  const [avisoFactura, setAvisoFactura] = useState(null); // { tipo: 'ok' | 'error', texto }
  const confirmandoRef = useRef(false);
  const [datos, setDatos] = useState({
    nombre: '',
    apellido: '',
    correo: '',
    telefono: '',
    pais: '',
    documento: '',
    metodoPago: 'zelle',
  });
  const [errores, setErrores] = useState({});

  // Cupón dentro del paso 1
  const [codigoCupon, setCodigoCupon] = useState('');
  const [errorCupon, setErrorCupon] = useState('');
  const [validandoCupon, setValidandoCupon] = useState(false);

  // Referencia y comprobante de pago (paso 3)
  const [referencia, setReferencia] = useState('');
  const [comprobanteUrl, setComprobanteUrl] = useState('');
  const [comprobanteArchivo, setComprobanteArchivo] = useState(null);
  const [errorComprobante, setErrorComprobante] = useState('');
  const [leyendoComprobante, setLeyendoComprobante] = useState(false);

  // Rellena los datos con los datos guardados, Google o Firestore
  useEffect(() => {
    if (!esGoogle || !usuario) return undefined;
    let activo = true;

    const rellenar = (prev, fuente = {}) => {
      const siguiente = { ...prev };
      const campos = ['nombre', 'apellido', 'correo', 'telefono', 'pais', 'documento', 'metodoPago'];
      campos.forEach((campo) => {
        const valor = fuente[campo];
        if (!siguiente[campo] && valor) siguiente[campo] = String(valor);
      });
      return siguiente;
    };

    const guardadoLocal = leerDatosGuardados();
    const nombreCompleto = String(usuario.nombre || '').trim();
    const desdeGoogle = {
      nombre: nombreCompleto.split(' ')[0] || '',
      apellido: nombreCompleto.split(' ').slice(1).join(' ') || '',
      correo: usuario.email || '',
      telefono: String(usuario.telefono || '').replace(/\D/g, ''),
      pais: PAISES.includes(usuario.pais) ? usuario.pais : '',
    };

    setDatos((prev) =>
      rellenar(rellenar(rellenar(prev, guardadoLocal || {}), desdeGoogle), {})
    );

    (async () => {
      try {
        const perfil = await obtenerUsuario(usuario.uid);
        const datosCompra = perfil?.datosCompra;
        if (!activo || !datosCompra) return;
        setDatos((prev) => rellenar(prev, datosCompra));
      } catch {
        /* sin conexión: se conservan los datos locales y de Google */
      }
    })();

    return () => {
      activo = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [esGoogle, usuario?.uid]);

  // Analítica: registra la entrada a cada paso del checkout
  useEffect(() => {
    if (!items.length) return;
    registrarEventoAnalitica('checkout_paso', {
      carritoId,
      paso: PASOS[paso].toLowerCase(),
      pasoNumero: paso + 1,
      uid: usuario?.uid || '',
      items: totalUnidades,
      totalUSD,
    }).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paso]);

  const formatear = (usd) =>
    `${selectedCurrency.symbol}${(usd * selectedCurrency.factor).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const cuentaPagoSeleccionada = CUENTAS_PAGO.find(
    (cuenta) => cuenta.id === datos.metodoPago
  );
  const metodoPagoSeleccionado =
    METODOS_PAGO.find((m) => m.id === datos.metodoPago)?.label || datos.metodoPago;

  const cambiarDato = (campo, valor) => {
    setDatos((prev) => ({ ...prev, [campo]: valor }));
    setErrores((prev) => ({ ...prev, [campo]: undefined }));
  };

  const validarDatos = () => {
    const errs = {};
    if (!datos.nombre.trim()) errs.nombre = 'Obligatorio';
    if (!datos.apellido.trim()) errs.apellido = 'Obligatorio';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo.trim())) {
      errs.correo = 'Correo inválido';
    }
    if (!datos.telefono.trim()) errs.telefono = 'Obligatorio';
    else if (!/^\d+$/.test(datos.telefono)) errs.telefono = 'Solo números';
    else if (datos.telefono.length < 7) errs.telefono = 'Teléfono incompleto';
    if (!datos.pais.trim()) errs.pais = 'Selecciona tu país';
    if (!METODOS_PAGO.some((m) => m.id === datos.metodoPago)) {
      errs.metodoPago = 'Selecciona un método de pago';
    }
    if (datos.documento && datos.documento.trim().length < 4) {
      errs.documento = 'Documento inválido (o déjalo vacío)';
    }
    if (items.some((item) => !item.plataforma || !item.tipo || !item.opcion)) {
      errs.items = 'Hay un producto sin plataforma u opción seleccionada. Revísalo en el carrito.';
    }
    setErrores(errs);
    return Object.keys(errs).length === 0;
  };

  const registrarPaso = (nuevoPaso) => {
    setPaso(nuevoPaso);
  };

  const siguiente = () => {
    if (paso === 0) {
      if (items.length === 0) return;
      // Los invitados NO pueden avanzar: se les pide iniciar sesión
      if (esInvitado) {
        setBloqueoInvitado(true);
        return;
      }
      registrarPaso(1);
    } else if (paso === 1) {
      if (validarDatos()) registrarPaso(2);
    }
  };

  const anterior = () => setPaso((p) => Math.max(0, p - 1));

  // ---------- Cupón ----------
  const manejarAplicarCupon = async (e) => {
    e.preventDefault();
    if (validandoCupon) return;
    setErrorCupon('');
    const codigo = codigoCupon.trim();
    if (!codigo) {
      setErrorCupon('Escribe un código de cupón.');
      return;
    }
    setValidandoCupon(true);
    try {
      const resultado = await aplicarCupon(codigo);
      if (resultado.ok) setCodigoCupon('');
      else setErrorCupon(resultado.error || 'No se pudo aplicar el cupón.');
    } catch (err) {
      setErrorCupon(err?.message || 'No se pudo validar el cupón.');
    } finally {
      setValidandoCupon(false);
    }
  };

  // ---------- Login desde el aviso de bloqueo ----------
  const entrarGoogle = async () => {
    setEntrando(true);
    setErrorLogin('');
    try {
      await iniciarConGoogle();
      setBloqueoInvitado(false);
      setPaso(1); // continúa la compra donde quedó
    } catch (e) {
      setErrorLogin(e.message || 'No se pudo iniciar sesión.');
    } finally {
      setEntrando(false);
    }
  };

  // ---------- Datos de la cuenta elegida para guardarlos en el pedido ----------
  const obtenerDatosPago = () => {
    if (!cuentaPagoSeleccionada) {
      return { concepto: `Pago con ${metodoPagoSeleccionado}` };
    }
    const primerBloque = (cuentaPagoSeleccionada.bloques || [
      { campos: cuentaPagoSeleccionada.campos || [] },
    ])[0];
    const campos = primerBloque?.campos || [];
    const buscar = (...etiquetas) =>
      campos.find((campo) =>
        etiquetas.includes(String(campo.etiqueta || '').trim().toLowerCase())
      )?.valor || '';
    return {
      entidad: cuentaPagoSeleccionada.titulo || '',
      titular: buscar('a nombre de', 'titular'),
      cuenta: buscar('cuenta de ahorro', 'cuenta', 'correo', 'email', 'pay id', 'número'),
      tipoCuenta: primerBloque?.subtitulo || '',
      concepto: `Pago con ${metodoPagoSeleccionado}`,
      referencia: referencia.trim(),
    };
  };

  // ---------- Comprobante ----------
  const manejarArchivoComprobante = async (e) => {
    const archivo = e.target.files?.[0];
    if (!archivo) return;
    setErrorComprobante('');
    setLeyendoComprobante(true);
    try {
      const leido = await leerComprobanteArchivo(archivo);
      setComprobanteArchivo(leido);
    } catch (err) {
      setErrorComprobante(err?.message || 'No se pudo leer la imagen.');
      setComprobanteArchivo(null);
    } finally {
      setLeyendoComprobante(false);
      e.target.value = '';
    }
  };

  const construirComprobante = () => {
    const url = comprobanteUrl.trim();
    if (url && !urlComprobanteValida(url)) return null;
    if (!url && !comprobanteArchivo) return null;
    return {
      url,
      dataUrl: comprobanteArchivo?.dataUrl || '',
      nombreArchivo: comprobanteArchivo?.nombreArchivo || (url ? 'enlace-comprobante' : ''),
    };
  };

  const comprobanteValido = () => {
    const url = comprobanteUrl.trim();
    if (url && !urlComprobanteValida(url)) {
      setErrorComprobante('El enlace del comprobante debe iniciar con http:// o https://');
      return false;
    }
    return true;
  };

  // ---------- Mensaje de factura para WhatsApp ----------
  const construirMensajeFactura = (numeroPedido, comprobante = null, pedidoExtra = null) => {
    const metodo = METODOS_PAGO.find((m) => m.id === datos.metodoPago)?.label || datos.metodoPago;
    const bytesUsadosPedido =
      Number.isFinite(Number(pedidoExtra?.bytesUsados)) && Number(pedidoExtra?.bytesUsados) > 0
        ? Number(pedidoExtra.bytesUsados)
        : bytesUsados;
    const descuentoBytesPedido =
      Number.isFinite(Number(pedidoExtra?.descuentoBytesUSD)) && descuentoBytesUSD <= 0
        ? Number(pedidoExtra.descuentoBytesUSD)
        : descuentoBytesUSD;
    const bytesGanadosPedido =
      Number.isFinite(Number(pedidoExtra?.bytesGanados)) && Number(pedidoExtra?.bytesGanados) > 0
        ? Number(pedidoExtra.bytesGanados)
        : bytesGanadosEstimados;
    let enlaceSeguimiento = '#/perfil';
    try {
      enlaceSeguimiento = `${window.location.origin}${window.location.pathname}#/perfil?pedido=${encodeURIComponent(
        numeroPedido
      )}`;
    } catch {
      /* se usa el hash relativo */
    }
    let msg = '🧾 *FACTURA / PEDIDO - BytesGames*\n';
    msg += '━━━━━━━━━━━━━━━━━\n\n';
    msg += `Factura N.º: ${numeroPedido}\n`;
    msg += 'Estado: Pago por verificar (pendiente de verificación)\n\n';
    msg += '👤 *DATOS DEL CLIENTE*\n';
    msg += `Nombre: ${datos.nombre} ${datos.apellido}\n`;
    msg += `Correo: ${datos.correo}\n`;
    msg += `Teléfono: ${datos.telefono}\n`;
    if (datos.documento.trim()) msg += `Documento: ${datos.documento.trim()}\n`;
    msg += `País: ${datos.pais}\n`;
    msg += `Método de pago: ${metodo}\n`;
    if (referencia.trim()) msg += `Referencia: ${referencia.trim()}\n\n`;
    else msg += '\n';
    msg += '🎮 *PRODUCTOS*\n';

    items.forEach((item, i) => {
      msg += `\n${i + 1}. ${item.title}\n`;
      if (item.plataforma) msg += `   • Plataforma: ${item.plataforma}\n`;
      if (item.consola) msg += `   • Consola/Launcher: ${item.consola}\n`;
      if (item.tipo) msg += `   • ${item.tipo}: ${item.opcion}\n`;
      if (item.idioma) msg += `   • Idioma: ${item.idioma}\n`;
      const regalosItem = obtenerRegalosItem(item);
      if (regalosItem.length > 0) {
        msg += `   • ${regalosItem.length > 1 ? 'Regalos' : 'Regalo'}: ${regalosItem.join(', ')}\n`;
      }
      const pesoJuego = resolverPesoItem(item);
      const pesoRegalo = resolverPesoRegaloItem(item);
      const pesoUnitario = resolverPesoUnitarioItem(item);
      const pesoLinea = pesoTotalItem(item);
      if (Number.isFinite(pesoUnitario)) {
        msg += `   • Peso: ${formatearGB(pesoUnitario)}`;
        if (Number.isFinite(pesoRegalo) && Number.isFinite(pesoJuego)) {
          msg += ` (juego ${formatearGB(pesoJuego)} + ${
            regalosItem.length > 1 ? 'regalos' : 'regalo'
          } ${formatearGB(pesoRegalo)})`;
        }
        if (item.cantidad > 1 && Number.isFinite(pesoLinea)) {
          msg += ` x ${item.cantidad} = ${formatearGB(pesoLinea)}`;
        }
        msg += '\n';
      }
      msg += `   • Cantidad: ${item.cantidad}\n`;
      msg += `   • Precio unitario: ${formatear(item.precioUSD)}\n`;
      msg += `   • Subtotal: ${formatear(item.precioUSD * item.cantidad)}\n`;
    });

    msg += `\n━━━━━━━━━━━━━━━━━\n`;
    msg += '💵 *DESGLOSE*\n';
    if (ahorroCatalogoUSD > 0) {
      msg += `Precio original: ${formatear(subtotalOriginalUSD)}\n`;
      msg += `Ahorro por promociones: − ${formatear(ahorroCatalogoUSD)}\n`;
    }
    if (descuentoUSD > 0) {
      msg += `Cupón${cupon?.codigo ? ` (${cupon.codigo})` : ''}: − ${formatear(descuentoUSD)}\n`;
    }
    if (descuentoBytesPedido > 0) {
      msg += `Bytes aplicados (${formatearBytes(bytesUsadosPedido)} Bytes): − ${formatear(
        descuentoBytesPedido
      )}\n`;
    }
    msg += `💰 *TOTAL: ${formatear(totalUSD)}* (${totalUnidades} ${
      totalUnidades === 1 ? 'producto' : 'productos'
    })\n`;
    if (bytesGanadosPedido > 0) {
      msg += `🪙 *BYTES GANADOS: ${formatearBytes(
        bytesGanadosPedido
      )}* (se acreditan al verificarse el pago)\n`;
    }
    if (selectedCurrency.code !== 'USD') {
      msg += `Moneda: ${selectedCurrency.code} · Tasa: 1 USD = ${selectedCurrency.factor.toLocaleString(
        'en-US',
        { maximumFractionDigits: 4 }
      )} ${selectedCurrency.code}\n`;
    } else {
      msg += 'Moneda: USD\n';
    }
    if (totalGB > 0) msg += `💾 *PESO TOTAL EN DISCO: ${formatearGB(totalGB)}*\n`;
    if (comprobante?.url) msg += `🧾 Comprobante: ${comprobante.url}\n`;
    else if (comprobante?.dataUrl) msg += '🧾 Comprobante: captura adjunta en la web\n';
    msg += `\n🔎 Seguimiento de tu pedido: ${enlaceSeguimiento}\n`;
    msg += '\n¡Gracias por tu compra!';
    return msg;
  };

  const urlWhatsApp = (mensaje) =>
    `https://wa.me/${WHATSAPP_EMPRESA.replace(/\D/g, '')}?text=${encodeURIComponent(mensaje)}`;

  // ---------- Confirmar pedido y registrarlo en la gestión interna ----------
  const confirmarPedido = async () => {
    // Un invitado jamás llega aquí (bloqueo en el paso 1), por seguridad
    if (esInvitado) {
      setBloqueoInvitado(true);
      return;
    }
    // Evita crear pedidos duplicados si se pulsa varias veces seguidas
    if (confirmandoRef.current || pedidoConfirmado) return;
    if (!items.length) return;
    if (!esGoogle || !configurado || !usuario?.uid) {
      setAvisoFactura({
        tipo: 'error',
        texto: 'Inicia sesión con Google para registrar tu pedido.',
      });
      return;
    }
    if (!comprobanteValido()) {
      setAvisoFactura({ tipo: 'error', texto: errorComprobante || 'Revisa el comprobante.' });
      return;
    }

    confirmandoRef.current = true;
    setGuardandoCompra(true);
    setAvisoFactura(null);

    const numeroPedido = generarIdOrden();
    const metodo = METODOS_PAGO.find((m) => m.id === datos.metodoPago)?.label || datos.metodoPago;
    const ahoraISO = new Date().toISOString();
    const comprobante = construirComprobante();
    const clienteDatos = {
      nombre: datos.nombre.trim(),
      apellido: datos.apellido.trim(),
      correo: datos.correo.trim(),
      telefono: datos.telefono.trim(),
      pais: datos.pais,
      documento: datos.documento.trim(),
    };

    try {
      const resultado = await crearPedido(usuario.uid, {
        numero: numeroPedido,
        cliente: clienteDatos,
        items,
        subtotalUSD,
        subtotalOriginalUSD,
        ahorroCatalogoUSD,
        descuentoUSD,
        descuentoBytesUSD,
        bytesUsados,
        bytesConfig,
        cupon: cupon
          ? {
              codigo: cupon.codigo,
              tipo: cupon.tipo,
              valor: cupon.valor,
              descripcion: cupon.descripcion || etiquetaValorCupon(cupon),
            }
          : null,
        totalUSD,
        totalTexto: formatear(totalUSD),
        moneda: selectedCurrency,
        unidades: totalUnidades,
        totalGB,
        metodo,
        metodoId: datos.metodoPago,
        referencia: referencia.trim(),
        concepto: `Pago con ${metodoPagoSeleccionado}`,
        pago: {
          ...obtenerDatosPago(),
          fecha: ahoraISO,
        },
        comprobante,
        fechaPagoISO: ahoraISO,
        origen: 'web',
      });
      const numeroFinal = resultado.numero || numeroPedido;
      const pedidoGuardado = {
        ...(resultado.pedido || {}),
        id: resultado.id,
        numero: numeroFinal,
        comprobante,
        referencia: referencia.trim(),
      };
      const mensaje = construirMensajeFactura(numeroFinal, comprobante, pedidoGuardado);

      guardarDatosLocales({
        ...clienteDatos,
        metodoPago: datos.metodoPago,
      });

      setPedidoConfirmado({
        id: resultado.id,
        numero: numeroFinal,
        whatsappUrl: urlWhatsApp(mensaje),
        pedido: pedidoGuardado,
      });

      registrarEventoAnalitica('pedido_creado', {
        carritoId,
        uid: usuario.uid,
        items: totalUnidades,
        totalUSD,
        pedidoId: resultado.id,
        numero: numeroFinal,
      }).catch(() => {});
      if (comprobante) {
        registrarEventoAnalitica('pago_comprobante', {
          carritoId,
          uid: usuario.uid,
          totalUSD,
          pedidoId: resultado.id,
          numero: numeroFinal,
        }).catch(() => {});
      }
    } catch (e) {
      setAvisoFactura({
        tipo: 'error',
        texto: mensajeErrorFirestore(e, 'registro del pedido'),
      });
    } finally {
      setGuardandoCompra(false);
      confirmandoRef.current = false;
    }
  };

  // ---------- Enviar la factura del pedido ya registrado por WhatsApp ----------
  const enviarFacturaWhatsApp = () => {
    if (!pedidoConfirmado?.whatsappUrl) return;
    window.open(pedidoConfirmado.whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const descargarFactura = async () => {
    if (!pedidoConfirmado?.pedido) return;
    setAvisoFactura(null);
    try {
      await generarFacturaPDF(pedidoConfirmado.pedido);
    } catch (err) {
      setAvisoFactura({
        tipo: 'error',
        texto: err?.message || 'No se pudo generar la factura PDF.',
      });
    }
  };

  const irAlPerfilPedido = () => {
    if (!pedidoConfirmado?.numero) {
      navigate('/perfil');
      return;
    }
    navigate(`/perfil?pedido=${encodeURIComponent(pedidoConfirmado.numero)}`);
  };

  const vaciarYSalir = () => {
    clearCart();
    navigate('/');
  };

  const mostrarDesglose =
    ahorroCatalogoUSD > 0 || descuentoUSD > 0 || Boolean(cupon) || descuentoBytesUSD > 0;
  const mostrarBytes = esGoogle && bytesConfig.activo;
  const comprobanteVistaPrevia = comprobanteArchivo?.dataUrl || '';

  // ---------- Render ----------
  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <h1 className="checkout-titulo">Finalizar compra</h1>

        {/* Indicador de pasos */}
        <div className="checkout-pasos">
          {PASOS.map((nombre, i) => (
            <div
              key={nombre}
              className={`checkout-paso ${i === paso ? 'activo' : ''} ${i < paso ? 'completado' : ''}`}
            >
              <span className="checkout-paso-num">{i < paso ? '✓' : i + 1}</span>
              <span className="checkout-paso-nombre">{nombre}</span>
            </div>
          ))}
        </div>

        {/* ---------- PASO 1: CARRITO ---------- */}
        {paso === 0 && (
          <div className="checkout-seccion">
            {items.length === 0 ? (
              <div className="carrito-vacio">
                <p>Tu carrito está vacío</p>
                <button className="checkout-boton-secundario" onClick={() => navigate('/')}>
                  Volver a la tienda
                </button>
              </div>
            ) : (
              <>
                <div className="checkout-lista">
                  {items.map((item) => {
                    const regalosItem = obtenerRegalosItem(item);
                    const portadasRegalo = regalosItem.map((titulo) => ({
                      titulo,
                      portada: obtenerPortadaRegalo(titulo),
                    }));
                    const pesoJuego = resolverPesoItem(item);
                    const pesoRegalo = resolverPesoRegaloItem(item);
                    const pesoUnitario = resolverPesoUnitarioItem(item);
                    const pesoLinea = pesoTotalItem(item);
                    const tieneAhorro = Number(item.precioOriginalUSD) > Number(item.precioUSD);
                    return (
                      <div className="carrito-item" key={item.key}>
                        <div className="carrito-item-portadas">
                          <img src={item.image} alt={item.title} className="carrito-item-img" />
                          {portadasRegalo.map(({ titulo, portada }, index) => (
                            <div
                              className="carrito-item-regalo"
                              key={`${item.key}-regalo-${index}`}
                            >
                              {portada && (
                                <img
                                  src={portada}
                                  alt={`Regalo: ${titulo}`}
                                  className="carrito-item-img carrito-item-img-regalo"
                                />
                              )}
                              <span className="carrito-regalo-texto">REGALO</span>
                            </div>
                          ))}
                        </div>
                        <div className="carrito-item-info">
                          <h3>{item.title}</h3>
                          <ul className="carrito-item-specs">
                            {item.plataforma && <li>Plataforma: {item.plataforma}</li>}
                            {item.consola && <li>Consola/Launcher: {item.consola}</li>}
                            {item.tipo && (
                              <li>
                                {item.tipo}: {item.opcion}
                              </li>
                            )}
                            {item.idioma && <li>Idioma: {item.idioma}</li>}
                            {regalosItem.length > 0 && (
                              <li>
                                {regalosItem.length > 1 ? 'Regalos' : 'Regalo'}:{' '}
                                {regalosItem.join(', ')}
                              </li>
                            )}
                            {Number.isFinite(pesoUnitario) && (
                              <li className="carrito-item-peso">
                                Peso: {formatearGB(pesoUnitario)}
                                {Number.isFinite(pesoRegalo) && Number.isFinite(pesoJuego) && (
                                  <span className="carrito-item-peso-regalo">
                                    {' '}(juego {formatearGB(pesoJuego)} +{' '}
                                    {regalosItem.length > 1 ? 'regalos' : 'regalo'}{' '}
                                    {formatearGB(pesoRegalo)})
                                  </span>
                                )}
                                {item.cantidad > 1 && Number.isFinite(pesoLinea) && (
                                  <span className="carrito-item-peso-cantidad">
                                    {' '}× {item.cantidad} = <strong>{formatearGB(pesoLinea)}</strong>
                                  </span>
                                )}
                              </li>
                            )}
                          </ul>
                          <p className="carrito-item-precio">
                            {tieneAhorro && (
                              <span className="carrito-item-precio-original">
                                {formatear(item.precioOriginalUSD)}
                              </span>
                            )}
                            {formatear(item.precioUSD)}
                          </p>
                        </div>
                        <div className="carrito-item-controles">
                          <div className="carrito-cantidad">
                            <button onClick={() => updateCantidad(item.key, item.cantidad - 1)}>−</button>
                            <span>{item.cantidad}</span>
                            <button onClick={() => updateCantidad(item.key, item.cantidad + 1)}>+</button>
                          </div>
                          <button className="carrito-quitar" onClick={() => removeItem(item.key)}>
                            Quitar
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {errores.items && (
                  <p className="checkout-error" role="alert">
                    ⚠️ {errores.items}
                  </p>
                )}

                <form className="carrito-cupon checkout-cupon" onSubmit={manejarAplicarCupon}>
                  {cupon ? (
                    <div className="carrito-cupon-aplicado">
                      <div>
                        <strong>🏷️ Cupón {cupon.codigo}</strong>
                        <span>
                          {cupon.descripcion || etiquetaValorCupon(cupon)} · −{formatear(descuentoUSD)}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="carrito-cupon-quitar"
                        onClick={() => {
                          quitarCupon();
                          setErrorCupon('');
                        }}
                      >
                        Quitar
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="carrito-cupon-fila">
                        <input
                          type="text"
                          value={codigoCupon}
                          onChange={(e) => {
                            setCodigoCupon(e.target.value.toUpperCase());
                            setErrorCupon('');
                          }}
                          placeholder="Código de cupón o promoción 2x1"
                          aria-label="Código de cupón"
                          disabled={validandoCupon}
                        />
                        <button type="submit" disabled={validandoCupon}>
                          {validandoCupon ? 'Validando…' : 'Aplicar cupón'}
                        </button>
                      </div>
                      {errorCupon && (
                        <span className="carrito-cupon-error" role="alert">
                          ⚠️ {errorCupon}
                        </span>
                      )}
                    </>
                  )}
                </form>

                {mostrarBytes && (
                  <div className={`checkout-bytes ${usarBytes ? 'checkout-bytes-activo' : ''}`}>
                    <div className="checkout-bytes-cabecera">
                      <div>
                        <strong>🪙 Mis Bytes</strong>
                        <span>
                          Saldo disponible: <strong>{formatearBytes(bytesDisponibles)} Bytes</strong>
                        </span>
                      </div>
                      <span className="checkout-bytes-etiqueta">
                        {bytesGanadosEstimados > 0
                          ? `Ganarás aprox. ${formatearBytes(bytesGanadosEstimados)} Bytes`
                          : 'Acumula para tu próxima compra'}
                      </span>
                    </div>
                    {puedeUsarBytes ? (
                      <label className="checkout-bytes-check">
                        <input
                          type="checkbox"
                          checked={usarBytes}
                          onChange={(e) => setUsarBytes(e.target.checked)}
                        />
                        <span>
                          <strong>Usar mis Bytes en esta compra</strong>
                          <small>
                            {usarBytes
                              ? `Canjeas ${formatearBytes(
                                  bytesUsados
                                )} Bytes y ahorras ${formatear(descuentoBytesUSD)}.`
                              : `Puedes ahorrar hasta ${formatear(
                                  maxDescuentoBytesUSD
                                )} según tu saldo y el máximo permitido por pedido.`}
                          </small>
                        </span>
                      </label>
                    ) : (
                      <p className="checkout-bytes-aviso">
                        {bytesDisponibles > 0
                          ? 'Con este pedido no hay descuento canjeable por Bytes en este momento.'
                          : 'Aún no tienes Bytes acreditados. Cada compra genera Bytes que el administrador acredita en tu perfil al verificar el pago.'}
                      </p>
                    )}
                    <p className="checkout-bytes-nota">
                      Los Bytes son opcionales: si dejas la casilla desmarcada, se acumulan para tu próxima compra.
                    </p>
                  </div>
                )}

                <div className="checkout-desglose">
                  {ahorroCatalogoUSD > 0 && (
                    <>
                      <div className="checkout-desglose-fila">
                        <span>Precio original</span>
                        <span>{formatear(subtotalOriginalUSD)}</span>
                      </div>
                      <div className="checkout-desglose-fila checkout-desglose-ahorro">
                        <span>Ahorro por promociones del catálogo</span>
                        <span>− {formatear(ahorroCatalogoUSD)}</span>
                      </div>
                    </>
                  )}
                  {mostrarDesglose && (
                    <div className="checkout-desglose-fila">
                      <span>Subtotal</span>
                      <span>{formatear(subtotalUSD)}</span>
                    </div>
                  )}
                  {descuentoUSD > 0 && (
                    <div className="checkout-desglose-fila checkout-desglose-ahorro">
                      <span>Cupón {cupon?.codigo ? `(${cupon.codigo})` : ''}</span>
                      <span>− {formatear(descuentoUSD)}</span>
                    </div>
                  )}
                  {descuentoBytesUSD > 0 && (
                    <div className="checkout-desglose-fila checkout-desglose-bytes">
                      <span>Bytes aplicados ({formatearBytes(bytesUsados)} Bytes)</span>
                      <span>− {formatear(descuentoBytesUSD)}</span>
                    </div>
                  )}
                  <div className="checkout-desglose-fila checkout-desglose-total">
                    <span>
                      Total ({totalUnidades} {totalUnidades === 1 ? 'producto' : 'productos'})
                    </span>
                    <strong>{formatear(totalUSD)}</strong>
                  </div>
                  {selectedCurrency.code !== 'USD' && (
                    <div className="checkout-desglose-tasa">
                      <span>
                        Tasa de cambio: 1 USD ={' '}
                        {selectedCurrency.factor.toLocaleString('en-US', {
                          maximumFractionDigits: 4,
                        })}{' '}
                        {selectedCurrency.code}
                      </span>
                      <span>Total en USD: {totalUSD.toFixed(2)}</span>
                    </div>
                  )}
                </div>

                <div className="carrito-peso-total checkout-peso-total">
                  <span>Peso total en disco:</span>
                  <strong>{formatearGB(totalGB)}</strong>
                </div>

                <div className="checkout-acciones">
                  <button className="checkout-boton-secundario" onClick={() => navigate('/')}>
                    Seguir comprando
                  </button>
                  <button className="checkout-boton-principal" onClick={siguiente}>
                    Continuar →
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* ---------- PASO 2: TUS DATOS ---------- */}
        {paso === 1 && (
          <div className="checkout-seccion">
            <form
              className="checkout-form"
              onSubmit={(e) => {
                e.preventDefault();
                if (validarDatos()) setPaso(2);
              }}
            >
              <div className="checkout-campo-row">
                <div className="checkout-campo">
                  <label>Nombre *</label>
                  <input
                    type="text"
                    value={datos.nombre}
                    onChange={(e) => cambiarDato('nombre', e.target.value)}
                    placeholder="Tu nombre"
                  />
                  {errores.nombre && <span className="checkout-error">{errores.nombre}</span>}
                </div>
                <div className="checkout-campo">
                  <label>Apellido *</label>
                  <input
                    type="text"
                    value={datos.apellido}
                    onChange={(e) => cambiarDato('apellido', e.target.value)}
                    placeholder="Tu apellido"
                  />
                  {errores.apellido && <span className="checkout-error">{errores.apellido}</span>}
                </div>
              </div>

              <div className="checkout-campo-row">
                <div className="checkout-campo">
                  <label>Correo *</label>
                  <input
                    type="email"
                    value={datos.correo}
                    onChange={(e) => cambiarDato('correo', e.target.value)}
                    placeholder="tucorreo@email.com"
                  />
                  {errores.correo && <span className="checkout-error">{errores.correo}</span>}
                </div>
                <div className="checkout-campo">
                  <label>Teléfono *</label>
                  <input
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={datos.telefono}
                    onChange={(e) => cambiarDato('telefono', e.target.value.replace(/\D/g, ''))}
                    placeholder="Ej: 584140000000"
                  />
                  {errores.telefono && <span className="checkout-error">{errores.telefono}</span>}
                </div>
              </div>

              <div className="checkout-campo-row">
                <div className="checkout-campo">
                  <label>País *</label>
                  <select
                    value={datos.pais}
                    onChange={(e) => cambiarDato('pais', e.target.value)}
                  >
                    <option value="">Selecciona tu país</option>
                    {PAISES.map((pais) => (
                      <option key={pais} value={pais}>
                        {pais}
                      </option>
                    ))}
                  </select>
                  {errores.pais && <span className="checkout-error">{errores.pais}</span>}
                </div>
                <div className="checkout-campo">
                  <label>Documento / Cédula (opcional)</label>
                  <input
                    type="text"
                    value={datos.documento}
                    onChange={(e) => cambiarDato('documento', e.target.value)}
                    placeholder="Ej: V-12345678"
                    maxLength={25}
                  />
                  {errores.documento && <span className="checkout-error">{errores.documento}</span>}
                </div>
              </div>

              <div className="checkout-campo">
                <label>Método de pago *</label>
                <div className="checkout-metodos">
                  {METODOS_PAGO.map((m) => (
                    <label
                      key={m.id}
                      className={`checkout-metodo ${datos.metodoPago === m.id ? 'activo' : ''}`}
                    >
                      <input
                        type="radio"
                        name="metodoPago"
                        value={m.id}
                        checked={datos.metodoPago === m.id}
                        onChange={(e) => cambiarDato('metodoPago', e.target.value)}
                      />
                      {m.label}
                    </label>
                  ))}
                </div>
                {errores.metodoPago && (
                  <span className="checkout-error">{errores.metodoPago}</span>
                )}
              </div>

              <p className="checkout-datos-guardados">
                💾 Guardamos tus datos para rellenar automáticamente tu próxima compra.
              </p>

              <div className="checkout-resumen-mini">
                <span>
                  {totalUnidades} {totalUnidades === 1 ? 'producto' : 'productos'}
                  {totalGB > 0 && (
                    <small className="checkout-resumen-peso"> · {formatearGB(totalGB)} en disco</small>
                  )}
                </span>
                <strong>{formatear(totalUSD)}</strong>
              </div>

              <div className="checkout-acciones">
                <button type="button" className="checkout-boton-secundario" onClick={anterior}>
                  ← Volver
                </button>
                <button type="submit" className="checkout-boton-principal">
                  Continuar →
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ---------- PASO 3: LISTO ---------- */}
        {paso === 2 && (
          <div className="checkout-seccion checkout-listo">
            <div className="checkout-check">✓</div>
            <h2>¡Todo listo, {datos.nombre}!</h2>
            <p className="checkout-listo-texto">
              Revisa tu pedido, realiza el pago con el método que elegiste y confirma para
              registrarlo. Nuestro equipo verificará el pago desde la gestión interna de BytesGames
              y podrás seguir el estado en tu perfil.
            </p>

            <div className="checkout-resumen-final">
              <h3>Resumen del pedido</h3>
              <ul>
                <li>
                  <span>Cliente:</span> {datos.nombre} {datos.apellido}
                </li>
                <li>
                  <span>Correo:</span> {datos.correo}
                </li>
                <li>
                  <span>Teléfono:</span> {datos.telefono}
                </li>
                {datos.documento.trim() && (
                  <li>
                    <span>Documento:</span> {datos.documento.trim()}
                  </li>
                )}
                <li>
                  <span>País:</span> {datos.pais}
                </li>
                <li>
                  <span>Método de pago:</span>{' '}
                  {METODOS_PAGO.find((m) => m.id === datos.metodoPago)?.label}
                </li>
                <li>
                  <span>Productos:</span> {totalUnidades}
                </li>
                {totalGB > 0 && (
                  <li>
                    <span>Peso total en disco:</span> {formatearGB(totalGB)}
                  </li>
                )}
              </ul>

              <div className="checkout-desglose checkout-desglose-final">
                {ahorroCatalogoUSD > 0 && (
                  <>
                    <div className="checkout-desglose-fila">
                      <span>Precio original</span>
                      <span>{formatear(subtotalOriginalUSD)}</span>
                    </div>
                    <div className="checkout-desglose-fila checkout-desglose-ahorro">
                      <span>Ahorro por promociones del catálogo</span>
                      <span>− {formatear(ahorroCatalogoUSD)}</span>
                    </div>
                  </>
                )}
                {mostrarDesglose && (
                  <div className="checkout-desglose-fila">
                    <span>Subtotal</span>
                    <span>{formatear(subtotalUSD)}</span>
                  </div>
                )}
                {descuentoUSD > 0 && (
                  <div className="checkout-desglose-fila checkout-desglose-ahorro">
                    <span>Cupón {cupon?.codigo ? `(${cupon.codigo})` : ''}</span>
                    <span>− {formatear(descuentoUSD)}</span>
                  </div>
                )}
                {descuentoBytesUSD > 0 && (
                  <div className="checkout-desglose-fila checkout-desglose-bytes">
                    <span>Bytes aplicados ({formatearBytes(bytesUsados)} Bytes)</span>
                    <span>− {formatear(descuentoBytesUSD)}</span>
                  </div>
                )}
                <div className="checkout-desglose-fila checkout-desglose-total">
                  <span>Total:</span>
                  <strong>{formatear(totalUSD)}</strong>
                </div>
                {bytesGanadosEstimados > 0 && (
                  <div className="checkout-desglose-bytes-ganados">
                    🪙 Ganarás <strong>{formatearBytes(bytesGanadosEstimados)} Bytes</strong> al
                    verificarse el pago.
                  </div>
                )}
                {selectedCurrency.code !== 'USD' && (
                  <div className="checkout-desglose-tasa">
                    <span>
                      Tasa: 1 USD ={' '}
                      {selectedCurrency.factor.toLocaleString('en-US', { maximumFractionDigits: 4 })}{' '}
                      {selectedCurrency.code}
                    </span>
                    <span>Total en USD: {totalUSD.toFixed(2)}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="checkout-pago-info">
              <h3>Datos para realizar el pago</h3>
              {cuentaPagoSeleccionada ? (
                <>
                  <p className="checkout-pago-intro">
                    Realiza el pago con el método que seleccionaste usando los siguientes datos.
                    Después confirma tu pedido y, si lo deseas, envía la factura y tu comprobante
                    por WhatsApp.
                  </p>
                  <div className="checkout-pago-grid unico">
                    <div className="checkout-pago-card seleccionado">
                      <div className="checkout-pago-card-header">
                        <h4>{cuentaPagoSeleccionada.titulo}</h4>
                        <span className="checkout-pago-etiqueta">Seleccionado</span>
                      </div>

                      {(cuentaPagoSeleccionada.bloques || [
                        { campos: cuentaPagoSeleccionada.campos },
                      ]).map((bloque, iBloque) => (
                        <div className="checkout-pago-bloque" key={bloque.subtitulo || iBloque}>
                          {bloque.subtitulo && <h5>{bloque.subtitulo}</h5>}
                          <dl>
                            {bloque.campos.map((campo) => (
                              <div className="checkout-pago-fila" key={campo.etiqueta}>
                                <dt>{campo.etiqueta}</dt>
                                <dd>{campo.valor}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <p className="checkout-pago-intro">
                  Solicita los datos de pago de <strong>{metodoPagoSeleccionado}</strong> por
                  WhatsApp al confirmar tu pedido.
                </p>
              )}
            </div>

            {!pedidoConfirmado && (
              <div className="checkout-comprobante">
                <h3>Referencia y comprobante de pago</h3>
                <p className="checkout-comprobante-intro">
                  Opcional pero recomendado: agrega la referencia de tu pago o una captura para que
                  el gestor verifique tu pedido más rápido. También puedes completarlo luego desde
                  tu perfil.
                </p>
                <div className="checkout-campo-row">
                  <div className="checkout-campo">
                    <label htmlFor="checkout-referencia">Referencia de pago</label>
                    <input
                      id="checkout-referencia"
                      type="text"
                      value={referencia}
                      onChange={(e) => setReferencia(e.target.value)}
                      placeholder="Ej: 0012345678"
                      maxLength={80}
                      disabled={guardandoCompra}
                    />
                  </div>
                  <div className="checkout-campo">
                    <label htmlFor="checkout-comprobante-url">Enlace del comprobante</label>
                    <input
                      id="checkout-comprobante-url"
                      type="url"
                      value={comprobanteUrl}
                      onChange={(e) => {
                        setComprobanteUrl(e.target.value);
                        setErrorComprobante('');
                      }}
                      placeholder="https://…"
                      disabled={guardandoCompra || leyendoComprobante}
                    />
                  </div>
                </div>
                <div className="checkout-comprobante-archivo">
                  <label htmlFor="checkout-comprobante-archivo">
                    O adjunta una captura (JPG, PNG o WebP)
                  </label>
                  <input
                    id="checkout-comprobante-archivo"
                    type="file"
                    accept="image/*"
                    onChange={manejarArchivoComprobante}
                    disabled={guardandoCompra || leyendoComprobante}
                  />
                  {leyendoComprobante && <span>Procesando imagen…</span>}
                  {comprobanteArchivo && (
                    <div className="checkout-comprobante-preview">
                      {comprobanteVistaPrevia && (
                        <img src={comprobanteVistaPrevia} alt="Comprobante de pago" />
                      )}
                      <div>
                        <span>{comprobanteArchivo.nombreArchivo}</span>
                        <button
                          type="button"
                          className="checkout-boton-secundario"
                          onClick={() => setComprobanteArchivo(null)}
                          disabled={guardandoCompra}
                        >
                          Quitar captura
                        </button>
                      </div>
                    </div>
                  )}
                  {errorComprobante && (
                    <p className="checkout-error" role="alert">
                      ⚠️ {errorComprobante}
                    </p>
                  )}
                </div>
              </div>
            )}

            {pedidoConfirmado ? (
              <div className="checkout-confirmado" role="status">
                <div className="checkout-confirmado-cabecera">
                  <span className="checkout-confirmado-icono" aria-hidden="true">
                    ✅
                  </span>
                  <div>
                    <h3>Pedido {pedidoConfirmado.numero} registrado</h3>
                    <p>
                      Estado: <strong>Pago por verificar</strong>. El gestor ya recibió tu pedido
                      en el panel interno.
                    </p>
                  </div>
                </div>
                <p className="checkout-confirmado-texto">
                  Envía la factura por WhatsApp para agilizar la verificación de tu pago. También
                  puedes descargar tu factura en PDF y seguir el estado en tiempo real desde tu
                  perfil.
                </p>
                <div className="checkout-confirmado-acciones">
                  <button
                    type="button"
                    className="checkout-boton-whatsapp"
                    onClick={enviarFacturaWhatsApp}
                  >
                    📲 Enviar factura al WhatsApp
                  </button>
                  <button
                    type="button"
                    className="checkout-boton-secundario"
                    onClick={descargarFactura}
                  >
                    📄 Descargar factura PDF
                  </button>
                  <button
                    type="button"
                    className="checkout-boton-secundario"
                    onClick={irAlPerfilPedido}
                  >
                    Ver mi pedido en el perfil
                  </button>
                  <button
                    type="button"
                    className="checkout-boton-secundario"
                    onClick={vaciarYSalir}
                  >
                    Finalizar y vaciar carrito
                  </button>
                </div>
              </div>
            ) : (
              <div className="checkout-confirmar-cta">
                <button
                  type="button"
                  className="checkout-boton-principal checkout-boton-confirmar"
                  onClick={confirmarPedido}
                  disabled={guardandoCompra || leyendoComprobante}
                >
                  {guardandoCompra ? 'Registrando pedido…' : 'Confirmar pedido'}
                </button>
                <p className="checkout-confirmar-nota">
                  Al confirmar, tu pedido queda registrado como “Pago por verificar” y aparece en el
                  panel interno del gestor. No se realiza ningún cobro automático.
                </p>
                <button
                  type="button"
                  className="checkout-boton-secundario"
                  onClick={anterior}
                  disabled={guardandoCompra}
                >
                  ← Volver a mis datos
                </button>
              </div>
            )}

            {avisoFactura && (
              <p
                className={`checkout-aviso-factura checkout-aviso-factura-${avisoFactura.tipo}`}
                role={avisoFactura.tipo === 'error' ? 'alert' : 'status'}
              >
                {avisoFactura.tipo === 'error' ? '⚠️ ' : '✅ '}
                {avisoFactura.texto}
              </p>
            )}
          </div>
        )}

        {/* ---------- AVISO: INVITADO NO PUEDE COMPRAR ---------- */}
        {bloqueoInvitado && (
          <div className="checkout-bloqueo-overlay" onClick={() => setBloqueoInvitado(false)}>
            <div
              className="checkout-bloqueo"
              role="alertdialog"
              aria-modal="true"
              aria-label="Inicia sesión para comprar"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="checkout-bloqueo-icono">🔐</div>
              <h2>Inicia sesión para finalizar tu compra</h2>
              <p>
                Estás navegando como <strong>invitado</strong>. Para poder comprar necesitas iniciar
                sesión con tu cuenta de Google: así guardamos tu compra en tu historial.
              </p>

              <button
                type="button"
                className="checkout-bloqueo-google"
                onClick={entrarGoogle}
                disabled={entrando}
              >
                <svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true">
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
                {entrando ? 'Abriendo Google…' : 'Iniciar sesión con Google'}
              </button>

              {errorLogin && <p className="checkout-bloqueo-error">⚠️ {errorLogin}</p>}

              <button
                type="button"
                className="checkout-bloqueo-cancelar"
                onClick={() => setBloqueoInvitado(false)}
              >
                Seguir viendo la tienda
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CarritoCheckout;
