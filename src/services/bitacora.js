// ============================================================
//  BITÁCORA DE ACCIONES DEL PANEL (Firestore)
//  Colección: bitacora/{id}
//  Registra quién cambió un estado, aprobó un reembolso, actualizó
//  divisas, editó el catálogo, cerró caja, etc. Solo el admin lee.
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

export const ACCIONES_BITACORA = {
  pedido_creado: { label: 'Pedido creado', icono: '🧾', tono: 'neutro' },
  cambio_estado: { label: 'Cambio de estado', icono: '🔄', tono: 'proceso' },
  asignar_pedido: { label: 'Asignación', icono: '👤', tono: 'neutro' },
  nota_interna: { label: 'Nota interna', icono: '📝', tono: 'neutro' },
  solicitud_reembolso: { label: 'Solicitud de reembolso', icono: '↩️', tono: 'proceso' },
  reembolso_aprobado: { label: 'Reembolso aprobado', icono: '✅', tono: 'reembolso' },
  reembolso_rechazado: { label: 'Reembolso rechazado', icono: '❌', tono: 'rechazo' },
  reembolso_directo: { label: 'Reembolso directo', icono: '💸', tono: 'reembolso' },
  divisas_actualizadas: { label: 'Divisas actualizadas', icono: '💱', tono: 'proceso' },
  tarifas_plus_actualizadas: { label: 'Tarifas PS Plus', icono: '🎮', tono: 'proceso' },
  catalogo_editado: { label: 'Catálogo editado', icono: '🎮', tono: 'proceso' },
  catalogo_restablecido: { label: 'Catálogo restablecido', icono: '♻️', tono: 'neutro' },
  cupon_creado: { label: 'Cupón creado', icono: '🏷️', tono: 'proceso' },
  cupon_editado: { label: 'Cupón editado', icono: '🏷️', tono: 'proceso' },
  cupon_eliminado: { label: 'Cupón eliminado', icono: '🗑️', tono: 'rechazo' },
  caja_cerrada: { label: 'Cierre de caja', icono: '🔒', tono: 'proceso' },
  plantillas_actualizadas: { label: 'Plantillas WhatsApp', icono: '💬', tono: 'proceso' },
};

export const obtenerInfoAccion = (accion) =>
  ACCIONES_BITACORA[accion] || { label: accion || 'Acción', icono: '•', tono: 'neutro' };

export async function registrarBitacora({
  accion = 'accion',
  entidad = '',
  entidadId = '',
  pedidoId = '',
  numero = '',
  descripcion = '',
  adminEmail = '',
  actorRol = 'admin',
  uid = '',
  meta = null,
} = {}) {
  if (!db) return null;
  try {
    const ahora = Date.now();
    const entrada = {
      accion: String(accion),
      entidad: String(entidad || ''),
      entidadId: String(entidadId || ''),
      pedidoId: String(pedidoId || ''),
      numero: String(numero || ''),
      descripcion: String(descripcion || ''),
      adminEmail: String(adminEmail || ''),
      actorRol: String(actorRol || 'admin'),
      uid: String(uid || ''),
      meta: meta && typeof meta === 'object' ? meta : null,
      fechaISO: new Date(ahora).toISOString(),
      fechaMs: ahora,
      fecha: serverTimestamp(),
    };
    const ref = await addDoc(collection(db, 'bitacora'), entrada);
    return ref.id;
  } catch {
    // La bitácora nunca debe bloquear la acción principal del panel.
    return null;
  }
}

export function suscribirBitacora(onData, onError, limite = 400) {
  if (!db) return () => {};
  const q = query(collection(db, 'bitacora'), orderBy('fechaMs', 'desc'), limit(limite));
  return onSnapshot(
    q,
    (snap) => onData(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
    (error) => {
      if (typeof onError === 'function') onError(error);
    }
  );
}
