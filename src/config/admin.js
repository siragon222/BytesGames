// ============================================================
//  CONFIGURACIÓN DEL PANEL DE GESTIÓN (ACCESO INTERNO)
//  - La ruta es poco evidente y NO está enlazada en la tienda.
//  - El acceso real lo controla Firebase: además de los correos que
//    pongas aquí, debes publicar las reglas de firestore.rules
//    con los MISMOS correos autorizados.
// ============================================================

// URL interna del panel (con HashRouter): https://tudominio/#/gestion-interna-b8f3c1e7
export const ADMIN_RUTA = '/gestion-interna-b8f3c1e7';

// Correos de Google autorizados para entrar al panel.
export const ADMIN_EMAILS = [
  'siragon222@gmail.com',
  'ochobytes11@gmail.com',
];

// Opcional: UIDs de Firebase autorizados (si prefieres usar UID en vez de correo).
export const ADMIN_UIDS = [];

// Único correo propietario con permiso para ver y modificar el Catálogo.
export const CATALOGO_EMAIL = 'siragon222@gmail.com';

export const normalizarEmail = (email) => String(email || '').trim().toLowerCase();

export const esDuenoCatalogo = (email) =>
  normalizarEmail(email) === normalizarEmail(CATALOGO_EMAIL);

export const esAdminAutorizado = (usuario) => {
  if (!usuario) return false;
  const uid = usuario.uid || '';
  if (uid && ADMIN_UIDS.includes(uid)) return true;
  const email = normalizarEmail(usuario.email);
  if (!email) return false;
  return ADMIN_EMAILS.some((autorizado) => normalizarEmail(autorizado) === email);
};

export const hayAdminConfigurado = () => ADMIN_EMAILS.length > 0 || ADMIN_UIDS.length > 0;
