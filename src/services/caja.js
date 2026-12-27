// ============================================================
//  CIERRES DE CAJA (Firestore)
//  Colección: cierresCaja/{id}
//  Guarda una foto de los totales de un día o mes para comparar
//  con los pedidos en tiempo real y auditar diferencias.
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
import { registrarBitacora } from './bitacora';

export const normalizarCierreCaja = (id, datos = {}) => ({
  id,
  tipo: datos.tipo === 'dia' ? 'dia' : 'mes',
  clave: String(datos.clave || ''),
  mes: String(datos.mes || ''),
  dia: String(datos.dia || ''),
  ventasUSD: Number(datos.ventasUSD) || 0,
  reembolsosUSD: Number(datos.reembolsosUSD) || 0,
  netoUSD: Number(datos.netoUSD) || 0,
  pedidos: Number(datos.pedidos) || 0,
  reembolsosCantidad: Number(datos.reembolsosCantidad) || 0,
  ticketUSD: Number(datos.ticketUSD) || 0,
  pendientesUSD: Number(datos.pendientesUSD) || 0,
  observaciones: String(datos.observaciones || ''),
  cerradoPor: String(datos.cerradoPor || ''),
  fechaISO: String(datos.fechaISO || ''),
  fechaMs: Number(datos.fechaMs) || 0,
});

export function suscribirCierresCaja(onData, onError, limite = 200) {
  if (!db) return () => {};
  const q = query(collection(db, 'cierresCaja'), orderBy('fechaMs', 'desc'), limit(limite));
  return onSnapshot(
    q,
    (snap) => onData(snap.docs.map((d) => normalizarCierreCaja(d.id, d.data()))),
    (error) => {
      if (typeof onError === 'function') onError(error);
    }
  );
}

export async function cerrarCaja(datos = {}, adminEmail = '') {
  if (!db) throw new Error('Firebase no está configurado.');
  if (!datos.clave) throw new Error('Selecciona un día o mes para cerrar caja.');
  const ahora = Date.now();
  const cierre = {
    tipo: datos.tipo === 'dia' ? 'dia' : 'mes',
    clave: String(datos.clave),
    mes: String(datos.mes || ''),
    dia: String(datos.dia || ''),
    ventasUSD: Number(datos.ventasUSD) || 0,
    reembolsosUSD: Number(datos.reembolsosUSD) || 0,
    netoUSD: Number(datos.netoUSD) || 0,
    pedidos: Number(datos.pedidos) || 0,
    reembolsosCantidad: Number(datos.reembolsosCantidad) || 0,
    ticketUSD: Number(datos.ticketUSD) || 0,
    pendientesUSD: Number(datos.pendientesUSD) || 0,
    observaciones: String(datos.observaciones || '').trim(),
    cerradoPor: String(adminEmail || ''),
    fechaISO: new Date(ahora).toISOString(),
    fechaMs: ahora,
    fecha: serverTimestamp(),
  };
  const ref = await addDoc(collection(db, 'cierresCaja'), cierre);
  registrarBitacora({
    accion: 'caja_cerrada',
    entidad: 'caja',
    entidadId: ref.id,
    descripcion: `Cierre de caja ${cierre.tipo === 'dia' ? 'del día' : 'del mes'} ${cierre.clave}: ventas $${cierre.ventasUSD.toFixed(
      2
    )}, reembolsos $${cierre.reembolsosUSD.toFixed(2)}, neto $${cierre.netoUSD.toFixed(2)}`,
    adminEmail,
    actorRol: 'admin',
    meta: {
      tipo: cierre.tipo,
      clave: cierre.clave,
      ventasUSD: cierre.ventasUSD,
      reembolsosUSD: cierre.reembolsosUSD,
      netoUSD: cierre.netoUSD,
      pedidos: cierre.pedidos,
    },
  }).catch(() => {});
  return { id: ref.id, ...cierre };
}
