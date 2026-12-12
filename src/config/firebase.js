import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// ============================================================
//  CONFIGURACIÓN DE FIREBASE
//  Sigue la guía GUIA-FIREBASE.md y pega aquí tus datos.
//  Mientras no los pegues, la app funciona en modo demo:
//  el login de Google mostrará instrucciones en pantalla.
// ============================================================
export const firebaseConfig = {
  apiKey: "PEGA_TU_API_KEY_AQUI",
  authDomain: "PEGA_TU_AUTH_DOMAIN_AQUI",
  projectId: "PEGA_TU_PROJECT_ID_AQUI",
  storageBucket: "PEGA_TU_STORAGE_BUCKET_AQUI",
  messagingSenderId: "PEGA_TU_MESSAGING_SENDER_ID_AQUI",
  appId: "PEGA_TU_APP_ID_AQUI",
};

// true cuando ya pegaste tus datos reales
export const firebaseConfigListo =
  typeof firebaseConfig.apiKey === 'string' &&
  firebaseConfig.apiKey.startsWith('AIza') &&
  typeof firebaseConfig.projectId === 'string' &&
  !firebaseConfig.projectId.startsWith('PEGA_');

let _app = null;
let _auth = null;
let _db = null;

if (firebaseConfigListo) {
  try {
    _app = initializeApp(firebaseConfig);
    _auth = getAuth(_app);
    _db = getFirestore(_app);
  } catch (e) {
    console.error('Error inicializando Firebase:', e);
  }
}

export const auth = _auth;
export const db = _db;
