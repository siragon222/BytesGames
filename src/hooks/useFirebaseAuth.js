import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../config/firebase';

// ============================================================
//  HOOK: SESIÓN REAL DE FIREBASE AUTH
//  Devuelve { listo, usuario } cuando Firebase ya restauró la
//  sesión. Evita consultar Firestore antes de que exista el
//  token y evita falsos errores de permisos al recargar.
// ============================================================

export function useFirebaseAuthUsuario() {
  const [estado, setEstado] = useState(() => ({
    listo: !auth,
    usuario: null,
  }));

  useEffect(() => {
    if (!auth) {
      setEstado({ listo: true, usuario: null });
      return undefined;
    }

    setEstado((prev) => ({ ...prev, listo: false }));
    const off = onAuthStateChanged(auth, (fbUser) => {
      setEstado({ listo: true, usuario: fbUser || null });
    });
    return off;
  }, []);

  return estado;
}

export default useFirebaseAuthUsuario;
