// ============================================================
//  ANALÍTICA DE CONVERSIÓN (Firestore)
//  Colección: analitica/{id}
//  Eventos anónimos del embudo de compra:
//    carrito_creado, checkout_paso, pedido_creado, pago_comprobante
//  Permite calcular carritos abandonados y en qué paso se pierden.
// ============================================================
import {
  addDoc,
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../config/firebase';

const TIPOS_VALIDOS = ['carrito_creado', 'checkout_paso', 'pedido_creado', 'pago_comprobante'];

export async function registrarEventoAnalitica(tipo, datos = {}) {
  if (!db || !TIPOS_VALIDOS.includes(tipo)) return null;
  try {
    const ahora = Date.now();
    const evento = {
      tipo,
      carritoId: String(datos.carritoId || ''),
      paso: String(datos.paso || ''),
      pasoNumero: Math.max(0, Number(datos.pasoNumero) || 0),
      uid: String(datos.uid || ''),
      items: Math.max(0, Number(datos.items) || 0),
      totalUSD: Number(datos.totalUSD) || 0,
      pedidoId: String(datos.pedidoId || ''),
      numero: String(datos.numero || ''),
      fechaISO: new Date(ahora).toISOString(),
      fechaMs: ahora,
      fecha: serverTimestamp(),
    };
    const ref = await addDoc(collection(db, 'analitica'), evento);
    return ref.id;
  } catch {
    // La analítica es auxiliar: si falla, nunca interrumpe la compra.
    return null;
  }
}

export function suscribirAnalitica(onData, onError, limite = 1500) {
  if (!db) return () => {};
  const q = query(collection(db, 'analitica'), orderBy('fechaMs', 'desc'), limit(limite));
  return onSnapshot(
    q,
    (snap) => onData(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
    (error) => {
      if (typeof onError === 'function') onError(error);
    }
  );
}
