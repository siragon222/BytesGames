// ============================================================
//  COMPROBANTES DE PAGO / REEMBOLSO
//  Convierte una captura de imagen en una versión comprimida
//  (data URL) que quepa dentro del documento de Firestore.
//  También acepta una URL externa del comprobante.
// ============================================================

const MAX_DATA_URL = 800000; // ~800 KB en caracteres base64
const MAX_ORIGINAL_BYTES = 12 * 1024 * 1024;

const cargarImagen = (archivo) =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(archivo);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('No se pudo leer la imagen seleccionada.'));
    };
    img.src = url;
  });

const comprimir = (img, maxDimension, calidad) => {
  const escala = Math.min(1, maxDimension / Math.max(img.width || 1, img.height || 1));
  const ancho = Math.max(1, Math.round((img.width || 1) * escala));
  const alto = Math.max(1, Math.round((img.height || 1) * escala));
  const canvas = document.createElement('canvas');
  canvas.width = ancho;
  canvas.height = alto;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, ancho, alto);
  ctx.drawImage(img, 0, 0, ancho, alto);
  return canvas.toDataURL('image/jpeg', calidad);
};

export async function leerComprobanteArchivo(archivo) {
  if (!archivo) throw new Error('No seleccionaste ningún archivo.');
  if (!String(archivo.type || '').startsWith('image/')) {
    throw new Error('Adjunta una imagen (JPG, PNG o WebP) o pega el enlace del comprobante.');
  }
  if (archivo.size > MAX_ORIGINAL_BYTES) {
    throw new Error('La imagen es demasiado grande (máximo 12 MB).');
  }
  const img = await cargarImagen(archivo);
  const intentos = [
    [1000, 0.72],
    [860, 0.62],
    [720, 0.55],
  ];
  let dataUrl = '';
  for (const [dimension, calidad] of intentos) {
    dataUrl = comprimir(img, dimension, calidad);
    if (dataUrl.length <= MAX_DATA_URL) break;
  }
  if (dataUrl.length > MAX_DATA_URL) {
    throw new Error('La captura sigue siendo muy pesada. Recórtala o pega una URL del comprobante.');
  }
  return {
    dataUrl,
    nombreArchivo: String(archivo.name || 'comprobante.jpg').slice(0, 120),
  };
}

export const urlComprobanteValida = (url) => {
  const texto = String(url || '').trim();
  if (!texto) return false;
  try {
    const parsed = new URL(texto);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};
