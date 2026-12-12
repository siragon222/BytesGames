# 🔥 GUÍA DE FIREBASE (paso a paso)

Esta guía hace que funcionen:

- ✅ **Inicio de sesión con Google**
- ✅ **Lista de usuarios registrados**
- ✅ **Historial de compras por usuario**
- ✅ **Perfil personalizable** (nombre, país, teléfono, bio)
- ✅ **Valoraciones en estrellas** de los juegos

> ⏱️ Toma unos **10 minutos**. Es gratis (plan Spark) y no requiere tarjeta.

---

## PASO 1 — Crear el proyecto

1. Entra a <https://console.firebase.google.com/>
2. Inicia sesión con tu cuenta de Google.
3. Pulsa **Crear un proyecto** (o **Add project**).
4. Ponle un nombre, por ejemplo: `bytesgames`.
5. Desactiva (o activa) Google Analytics — da igual — y pulsa **Crear proyecto**.
6. Espera y pulsa **Continuar**.

---

## PASO 2 — Crear la app Web

1. En la pantalla del proyecto, en la tarjeta central (**Get started by adding Firebase to your app**), elige el icono **</>** (Web).
2. Ponle un nombre: `bytesgames-web`.
3. **NO** marques "Firebase Hosting" (usamos GitHub Pages).
4. Pulsa **Register app**.
5. Te aparecerá un bloque de código con tu `firebaseConfig`. **Copia los 6 valores**:

```js
const firebaseConfig = {
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "...",
};
```

6. Pulsa **Continue to console**.

> 💷 Guarda ese bloque: lo pegarás en el PASO 5.

---

## PASO 3 — Habilitar el inicio de sesión con Google

1. En el menú lateral izquierdo: **Build → Authentication**.
2. Si te pide, pulsa **Get started**.
3. En la pestaña **Sign-in method**, elige **Google**.
4. Activa el interruptor **Enable**.
5. Pon un **Project support email** (tu correo).
6. Pulsa **Save**.

---

## PASO 4 — Crear la base de datos (Firestore)

1. Menú lateral: **Build → Firestore Database**.
2. Pulsa **Create database**.
3. Elige **Start in test mode** (modo de prueba) → **Next**.
4. Elige la ubicación más cercana (por ejemplo `southamerica-east1`) → **Enable**.

### Reglas de seguridad (copiar y pegar)

En **Firestore → Rules**, reemplaza todo por esto y pulsa **Publish**:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /usuarios/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;

      match /compras/{compraId} {
        allow read, write: if request.auth != null && request.auth.uid == uid;
      }
    }
    match /valoraciones/{juegoId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

Esto significa:

- Cada usuario solo ve **su perfil y sus compras**.
- Cualquier usuario **logueado** puede valorar con estrellas.
- Nadie puede leer los datos de otros usuarios.

---

## PASO 5 — Pegar la configuración en el código

Abre **`src/config/firebase.js`** y reemplaza los `PEGA_TU_...` con tus valores:

```js
export const firebaseConfig = {
  apiKey: "AIzaSyC... (tu valor)",
  authDomain: "bytesgames.firebaseapp.com",
  projectId: "bytesgames",
  storageBucket: "bytesgames.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456",
};
```

Guarda el archivo. La app ya detecta que está configurada
(`firebaseConfigListo` se vuelve `true`) y desaparecen los mensajes de
"Firebase aún no está configurado".

---

## PASO 6 — Autorizar los dominios

Firebase bloquea el login en dominios no autorizados.

1. **Authentication → Settings → Authorized domains → Add domain**.
2. Agrega estos dominios:

| Dominio | Cuándo |
|---|---|
| `localhost` | Desarrollo local (http://localhost:5173) |
| `siragon222.github.io` | Producción en GitHub Pages |
| `bytesgames-XXXX.web.app` | Dominio de Firebase (opcional) |

> ⚠️ Si usas la URL `http://127.0.0.1:5173` en vez de `localhost`, agrega
> también `127.0.0.1`.

---

## PASO 7 — Probar

1. Reinicia el servidor: `npm run dev`
2. Abre <http://localhost:5173/>
3. Pulsa **Iniciar sesión con cuenta de Google** y elige tu cuenta.
4. Deberías entrar y ver tu nombre arriba a la derecha.
5. Entra a un juego y **valóralo con estrellas** → recarga la página y
   verifica que el puntaje persiste.
6. Revisa tu perfil en `http://localhost:5173/#/perfil`.

---

## 📦 Cómo ver los datos (usuarios, compras, valoraciones)

En la consola de Firebase:

- **Firestore Database → Collections**
  - `usuarios` → lista de usuarios registrados (nombre, email, país, teléfono, bio, nº de compras)
  - `usuarios/{uid}/compras` → historial de compras de cada usuario
  - `valoraciones/{juegoId}` → `suma`, `total` y `votos` de cada juego

---

## 🌍 PUBLICAR PARA TODO EL MUNDO (obligatorio)

Tu web ya se publica **sola** en `https://bytesgames.co` con cada push
(workflow FTP). Falta autorizar ese dominio en Firebase para que
cualquier persona del mundo pueda iniciar sesión.

### A. Autorizar dominios en Firebase

`Firebase Console → Authentication → Settings → Authorized domains → Add domain`

| Dominio | Estado |
|---|---|
| `localhost` | ✅ ya agregado (desarrollo) |
| `bytesgames.co` | ⬜ **agrégalo** (tu web en producción) |
| `www.bytesgames.co` | ⬜ **agrégalo** (por si redirige con www) |
| `siragon222.github.io` | ⬜ **agrégalo** si activas GitHub Pages |

> Sin esto, en tu web real aparecerá el error
> `auth/unauthorized-domain`.

### B. Publicar la app de OAuth (para que cualquiera registre cuenta)

Si la pantalla de consentimiento está en modo **Testing**, solo podrán
entrar 100 usuarios de prueba que tú agregues.

`Google Cloud Console → APIs & Services → OAuth consent screen → Publishing status → Publish app`

Confirma. A partir de ese momento **cualquier cuenta Google del mundo**
podrá iniciar sesión y crear cuenta en tu web.

### C. Activar GitHub Pages (opcional)

`GitHub → repositorio BytesGames → Settings → Pages → Source:
Deploy from a branch → rama gh-pages / root → Save`

Tu web quedará también en `https://siragon222.github.io/BytesGames/`
(publicación automática con cada push a `main`).

---

## 🚀 Publicar en GitHub Pages

Ya está **automático**: cada push a `main` ejecuta dos workflows:

| Archivo | Qué hace |
|---|---|
| `.github/workflows/deploy-ftp.yml` | Publica en **bytesgames.co** por FTP |
| `.github/workflows/deploy.yml` | Publica en **GitHub Pages** (rama `gh-pages`) |

Para verlo en GitHub falta solo activarlo una vez:
**Settings → Pages → Source: Deploy from a branch → gh-pages / root → Save**.

> Recuerda agregar `siragon222.github.io` a los dominios autorizados (PASO 6).

---

## 🧯 Problemas frecuentes

| Error | Solución |
|---|---|
| `auth/unauthorized-domain` | Agrega el dominio en Authentication → Settings → Authorized domains |
| `auth/popup-closed-by-user` | Cerraste la ventana; vuelve a intentarlo |
| `Firebase aún no está configurado` | Falta pegar la configuración en `src/config/firebase.js` |
| `Missing or insufficient permissions` | Publica las reglas del PASO 4 |
| El login funciona en local pero no en GitHub Pages | Falta agregar el dominio de Pages (PASO 6) |
