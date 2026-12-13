import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { configEfectos } from './config';
import './EfectosTemporada.css';

// ============================================================
//  PAGINAS SIN EFECTO
//  En estas rutas la nieve solo estorbaria, asi que se apaga:
//   - detalle de un juego (y de un DLC)
//   - proceso de compra (checkout)
//  El panel del carrito y los modales quedan POR ENCIMA del
//  canvas (ver z-index en EfectosTemporada.css), asi que el
//  efecto tampoco se coloca por encima de ellos.
// ============================================================
const RUTAS_SIN_EFECTO = ['/ver-detalles', '/verdetallesdlc', '/carrito'];

/**
 * Efectos de Temporada - Nieve navidena
 * ------------------------------------------------------------
 * Dibuja en un canvas partivulas cayendo suavemente:
 *   - Copos de nieve
 *   - Estrellas
 *   - Regalos
 *   - Botas de navidad (calcetines)
 * Todas de diferentes tamanos, lentas y con opacidad baja
 * para no estorbar la lectibilidad del contenido.
 *
 * ACTIVAR / DESACTIVAR: ver "config.js" (campo "activo").
 */

// ---------- Dibujo de cada tipo de particula (origen 0,0) ----------

function dibujarCopo(ctx, s) {
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = Math.max(1, s * 0.09);
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((Math.PI / 3) * i);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -s);
    // ramitas del copo
    ctx.moveTo(0, -s * 0.55);
    ctx.lineTo(s * 0.22, -s * 0.75);
    ctx.moveTo(0, -s * 0.55);
    ctx.lineTo(-s * 0.22, -s * 0.75);
    ctx.moveTo(0, -s * 0.85);
    ctx.lineTo(s * 0.15, -s * 0.98);
    ctx.moveTo(0, -s * 0.85);
    ctx.lineTo(-s * 0.15, -s * 0.98);
    ctx.stroke();
    ctx.restore();
  }
}

function dibujarEstrella(ctx, s) {
  ctx.fillStyle = '#ffd75e';
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? s : s * 0.45;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    ctx[i === 0 ? 'moveTo' : 'lineTo'](Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fill();
}

function dibujarRegalo(ctx, s) {
  const w = s * 1.5;
  const h = s * 1.25;
  // caja
  ctx.fillStyle = '#d8383a';
  ctx.fillRect(-w / 2, -h / 2, w, h);
  // tapa
  ctx.fillStyle = '#b52b2d';
  ctx.fillRect(-w / 2, -h / 2, w, h * 0.28);
  // cinta vertical
  ctx.fillStyle = '#ffd75e';
  ctx.fillRect(-w * 0.09, -h / 2, w * 0.18, h);
  // cinta horizontal
  ctx.fillRect(-w / 2, -h * 0.1, w, h * 0.2);
  // moño
  ctx.beginPath();
  ctx.fillStyle = '#ffd75e';
  ctx.ellipse(-w * 0.16, -h / 2 - s * 0.16, w * 0.17, s * 0.16, -0.5, 0, Math.PI * 2);
  ctx.ellipse(w * 0.16, -h / 2 - s * 0.16, w * 0.17, s * 0.16, 0.5, 0, Math.PI * 2);
  ctx.fill();
}

function dibujarBota(ctx, s) {
  // bota de navidad (calcetin) apuntando a la derecha
  ctx.fillStyle = '#d8383a';
  ctx.beginPath();
  ctx.moveTo(-s * 0.45, -s * 0.7);
  ctx.lineTo(s * 0.1, -s * 0.7);
  ctx.lineTo(s * 0.1, s * 0.25);
  ctx.quadraticCurveTo(s * 0.75, s * 0.15, s * 0.8, s * 0.55);
  ctx.quadraticCurveTo(s * 0.8, s * 0.8, s * 0.4, s * 0.8);
  ctx.lineTo(-s * 0.45, s * 0.8);
  ctx.closePath();
  ctx.fill();
  // puño blanco arriba
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-s * 0.5, -s * 0.85, s * 0.68, s * 0.3);
  // punta blanca
  ctx.beginPath();
  ctx.fillStyle = '#ffffff';
  ctx.moveTo(s * 0.45, s * 0.28);
  ctx.quadraticCurveTo(s * 0.8, s * 0.2, s * 0.8, s * 0.55);
  ctx.quadraticCurveTo(s * 0.8, s * 0.8, s * 0.4, s * 0.8);
  ctx.lineTo(s * 0.1, s * 0.8);
  ctx.lineTo(s * 0.1, s * 0.45);
  ctx.closePath();
  ctx.fill();
}

// ---------- Componente ----------

const DIBUJOS = {
  copo: dibujarCopo,
  estrella: dibujarEstrella,
  regalo: dibujarRegalo,
  bota: dibujarBota,
};

// pesos: dominan los copos (se ve mas natural y menos cargado)
const TIPOS = [
  { tipo: 'copo', peso: 72 },
  { tipo: 'estrella', peso: 18 },
  { tipo: 'regalo', peso: 6 },
  { tipo: 'bota', peso: 4 },
];

function tipoAleatorio() {
  const total = TIPOS.reduce((a, t) => a + t.peso, 0);
  let r = Math.random() * total;
  for (const t of TIPOS) {
    r -= t.peso;
    if (r <= 0) return t.tipo;
  }
  return 'copo';
}

export default function EfectosTemporada() {
  const canvasRef = useRef(null);
  const { pathname } = useLocation();

  // Ruta actual en minusculas (las rutas del proyecto mezclan mayusculas)
  const ruta = (pathname || '/').toLowerCase();
  const encendido =
    configEfectos.activo && !RUTAS_SIN_EFECTO.some((r) => ruta.startsWith(r));

  useEffect(() => {
    // ▶ Si esta desactivado en config.js (o estamos en una ruta
    //   sin efecto), no hace nada ▶
    if (!encendido) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let ancho = 0;
    let alto = 0;
    let particulas = [];
    let animacion = null;

    const opacidadBase = Math.max(0.05, Math.min(1, configEfectos.opacidad));
    const densidad = Math.max(0.1, configEfectos.densidad);
    const rapidez = Math.max(0.1, configEfectos.velocidad);

    function dimensionar() {
      ancho = window.innerWidth;
      alto = window.innerHeight;
      canvas.width = Math.floor(ancho * dpr);
      canvas.height = Math.floor(alto * dpr);
      canvas.style.width = ancho + 'px';
      canvas.style.height = alto + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      crearParticulas();
    }

    function nuevaParticula(alturaFija) {
      const tipo = tipoAleatorio();
      // copos: pequenos | estrellas/regalos/botas: tambien pequenos
      // (tamanos reducidos para que el efecto quede discreto)
      let s;
      if (tipo === 'copo') s = 3 + Math.random() * 6; // 3-9 px
      else if (tipo === 'estrella') s = 4 + Math.random() * 6; // 4-10
      else s = 6 + Math.random() * 9; // 6-15 px (regalo/bota)
      return {
        tipo,
        x: Math.random() * ancho,
        y: alturaFija ? -s * 2 - Math.random() * 60 : Math.random() * alto,
        s,
        // caida lenta y relajada
        vy: (0.25 + Math.random() * 0.45) * rapidez * (s / 10 + 0.6),
        // balanceo lateral suave
        vx: (Math.random() - 0.5) * 0.3 * rapidez,
        angulo: Math.random() * Math.PI * 2,
        giro: (Math.random() - 0.5) * 0.01,
        // parpadeo muy leve para dar vida (0.55 - 1)
        opacidad: opacidadBase * (0.55 + Math.random() * 0.45),
        fase: Math.random() * Math.PI * 2,
      };
    }

    function crearParticulas() {
      // ~1 particula cada 2200 px2 de pantalla, tope bajo a proposito
      const cantidad = Math.round((ancho * alto) / 2200 * densidad);
      const limite = Math.max(12, Math.min(60, cantidad));
      particulas = [];
      for (let i = 0; i < limite; i++) particulas.push(nuevaParticula(false));
    }

    function fotograma() {
      ctx.clearRect(0, 0, ancho, alto);
      for (const p of particulas) {
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.fase + p.y * 0.01) * 0.25;
        p.angulo += p.giro;

        // salir por abajo -> volver arriba
        if (p.y - p.s > alto) {
          Object.assign(p, nuevaParticula(true));
          p.y = -p.s * 2;
        }
        // salir por los lados
        if (p.x < -40) p.x = ancho + 30;
        if (p.x > ancho + 40) p.x = -30;

        ctx.save();
        ctx.globalAlpha = p.opacidad;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angulo);
        DIBUJOS[p.tipo](ctx, p.s);
        ctx.restore();
      }
      animacion = requestAnimationFrame(fotograma);
    }

    dimensionar();
    window.addEventListener('resize', dimensionar);
    animacion = requestAnimationFrame(fotograma);

    return () => {
      window.removeEventListener('resize', dimensionar);
      if (animacion) cancelAnimationFrame(animacion);
    };
  }, [encendido]);

  // Si esta desactivado (o la ruta no lo permite) no se pinta nada
  if (!encendido) return null;

  return <canvas ref={canvasRef} className="efectos-temporada" aria-hidden="true" />;
}
