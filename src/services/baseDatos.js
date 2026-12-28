// ============================================================
//  SERVICIOS DE BASE DE DATOS (Firestore)
//  - Lista de usuarios registrados
//  - Historial de compras por usuario
//  - Perfil personalizable
//  - Valoraciones en estrellas por juego
//
//  Si Firebase no está configurado, las funciones lanzan un
//  error amigable y la UI muestra las instrucciones.
// ============================================================
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../config/firebase';

const requerirDb = () => {
  if (!db) throw new Error('Firebase no está configurado. Revisa GUIA-FIREBASE.md');
  return db;
};

// ---------- Usuarios registrados ----------
export async function guardarUsuario(user) {
  const base = requerirDb();
  const ref = doc(base, 'usuarios', user.uid);
  const existente = await getDoc(ref);
  if (!existente.exists()) {
    await setDoc(ref, {
      uid: user.uid,
      nombre: user.displayName || '',
      email: user.email || '',
      foto: user.photoURL || '',
      pais: '',
      telefono: '',
      bio: '',
      proveedor: 'google',
      fechaRegistro: serverTimestamp(),
      compras: 0,
      bytes: 0,
    });
  } else {
    // Actualiza datos básicos sin tocar el perfil personalizado
    await updateDoc(ref, {
      nombre: user.displayName || existente.data().nombre || '',
      email: user.email || existente.data().email || '',
      foto: user.photoURL || existente.data().foto || '',
    });
  }
}

export async function obtenerUsuario(uid) {
  const base = requerirDb();
  const snap = await getDoc(doc(base, 'usuarios', uid));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function actualizarPerfil(uid, datos) {
  const base = requerirDb();
  await updateDoc(doc(base, 'usuarios', uid), datos);
}

// Suscripción en tiempo real al perfil (incluye saldo de Bytes).
export function suscribirUsuario(uid, onData, onError) {
  if (!db || !uid) return () => {};
  return onSnapshot(
    doc(db, 'usuarios', uid),
    (snap) => onData(snap.exists() ? { id: snap.id, ...snap.data() } : null),
    (error) => {
      if (typeof onError === 'function') onError(error);
    }
  );
}

// ---------- Historial de compras ----------
export async function guardarCompra(uid, compra) {
  const base = requerirDb();
  const ref = await addDoc(collection(base, 'usuarios', uid, 'compras'), {
    ...compra,
    fecha: serverTimestamp(),
  });
  // incrementa contador de compras del usuario
  const userRef = doc(base, 'usuarios', uid);
  const snap = await getDoc(userRef);
  if (snap.exists()) {
    await updateDoc(userRef, { compras: (snap.data().compras || 0) + 1 });
  }
  return ref.id;
}

export async function obtenerCompras(uid) {
  const base = requerirDb();
  const q = query(collection(base, 'usuarios', uid, 'compras'), orderBy('fecha', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

// ---------- Valoraciones en estrellas ----------
// colección: valoraciones/{juegoId} -> { suma, total, votos: { uid: estrellas } }
export async function obtenerValoracion(juegoId, uid) {
  const base = requerirDb();
  const snap = await getDoc(doc(base, 'valoraciones', String(juegoId)));
  if (!snap.exists()) return { promedio: 0, total: 0, miVoto: 0 };
  const d = snap.data();
  const votos = d.votos || {};
  return {
    promedio: d.total > 0 ? d.suma / d.total : 0,
    total: d.total || 0,
    miVoto: uid ? votos[uid] || 0 : 0,
  };
}

export async function votarJuego(juegoId, uid, estrellas) {
  const base = requerirDb();
  const ref = doc(base, 'valoraciones', String(juegoId));
  const snap = await getDoc(ref);

  if (!snap.exists()) {
    await setDoc(ref, {
      suma: estrellas,
      total: 1,
      votos: { [uid]: estrellas },
    });
    return;
  }

  const d = snap.data();
  const votos = d.votos || {};
  const anterior = votos[uid] || 0;
  const suma = (d.suma || 0) - anterior + estrellas;
  const total = anterior === 0 ? (d.total || 0) + 1 : d.total || 0;

  votos[uid] = estrellas;
  await updateDoc(ref, { suma, total, votos });
}
