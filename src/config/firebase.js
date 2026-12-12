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
  apiKey: "AIzaSyDijsqHqFL1Vl11yrjlV_KQ84J2p7SNDWU",
  authDomain: "bytesgames-4e2bc.firebaseapp.com",
  projectId: "bytesgames-4e2bc",
  storageBucket: "bytesgames-4e2bc.firebasestorage.app",
  messagingSenderId: "330179681815",
  appId: "1:330179681815:web:bc42e02aef4069b4158652",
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
