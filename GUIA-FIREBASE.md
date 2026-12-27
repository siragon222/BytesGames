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

El archivo **`firestore.rules`** de la raíz del proyecto ya contiene las reglas actualizadas con los correos administradores (`siragon222@gmail.com` y `ochobytes11@gmail.com`). Cópialo tal cual en **Firestore → Rules** y pulsa **Publish**:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    function esAdmin() {
      return request.auth != null
        && request.auth.token.email in [
          'siragon222@gmail.com',
          'ochobytes11@gmail.com'
        ];
    }

    function esDueno(uid) {
      return request.auth != null && request.auth.uid == uid;
    }

    match /usuarios/{uid} {
      allow read: if esDueno(uid) || esAdmin();
      allow create, update: if esDueno(uid) || esAdmin();
      allow delete: if esAdmin();

      match /compras/{compraId} {
        allow read: if esDueno(uid) || esAdmin();
        allow create, update: if esDueno(uid) || esAdmin();
        allow delete: if esAdmin();
      }
    }

    match /pedidos/{pedidoId} {
      allow read: if esAdmin() || (request.auth != null && resource.data.uid == request.auth.uid);

      allow create: if request.auth != null
        && request.resource.data.uid == request.auth.uid
        && request.resource.data.estado == 'en_proceso'
        && request.resource.data.reembolso == null;

      allow update: if esAdmin() || (
        request.auth != null
        && resource.data.uid == request.auth.uid
        && request.resource.data.uid == resource.data.uid
        && resource.data.estado in ['en_proceso', 'completado']
        && request.resource.data.estado == 'reembolso_en_proceso'
        && request.resource.data.reembolso != null
        && request.resource.data.reembolso.estado == 'en_proceso'
        && request.resource.data.diff(resource.data).affectedKeys().hasOnly(
          ['estado', 'reembolso', 'fechaActualizacion']
        )
      );

      allow delete: if esAdmin();
    }

    match /configuracion/divisas {
      allow read: if true;
      allow write: if esAdmin();
    }

    match /valoraciones/{juegoId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

Esto significa:

- Cada usuario solo ve **su perfil, sus compras y sus pedidos**.
- Cualquier usuario **logueado** puede valorar con estrellas.
- Solo el **administrador autorizado** puede leer todos los pedidos y clientes, y cambiar estados o resolver reembolsos.
- Un cliente solo puede **crear su propio pedido** (siempre nace `en_proceso`) y **solicitar un reembolso** sobre sus propios pedidos.
- Cualquier visitante puede **leer las tasas de cambio** (`configuracion/divisas`), pero solo el administrador puede modificarlas.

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

## 🛠️ Panel de gestión interno (pedidos, clientes, caja y reembolsos)

El panel está en una URL interna no enlazada en la tienda:

`https://tudominio/#/gestion-interna-b8f3c1e7`

La ruta exacta se define en **`src/config/admin.js`** (`ADMIN_RUTA`). Para habilitar a un administrador:

1. Abre **`src/config/admin.js`** y agrega los correos de Google autorizados en `ADMIN_EMAILS`:
   ```js
   export const ADMIN_EMAILS = [
     'siragon222@gmail.com',
     'ochobytes11@gmail.com',
   ];
   ```
2. Abre **`firestore.rules`** y pon los **mismos correos** dentro de la función `esAdmin()`.
3. Publica las reglas en **Firebase Console → Firestore Database → Rules → Publish**.
4. Entra a la URL del panel e inicia sesión con esa cuenta de Google.

> 🔒 La ruta oculta no es la seguridad: el acceso real lo controlan las reglas de Firestore y la verificación de la sesión de Firebase Auth. Si cambias el correo en un sitio y no en el otro, el panel mostrará error de permisos.

### Qué incluye el panel

- **Pedidos y facturas:** todos los pedidos en tiempo real (confirmados desde la tienda y enviados al panel interno, además de las facturas históricas de WhatsApp). Cada uno abre su factura completa y permite:
  - **Finalizar compra con éxito** (`en_proceso` → `completado`).
  - Aprobar o rechazar una **solicitud de reembolso** (`reembolso_en_proceso` → `reembolsado` o vuelve a `completado`).
  - **Reembolsar directamente** un pedido completado.
  - Escribir una respuesta al cliente (con respuestas rápidas predeterminadas) y abrir WhatsApp con el cliente.
- **Clientes:** usuarios registrados con sus datos, número de pedidos, pedidos en proceso, compras exitosas, total neto y acceso directo a sus pedidos.
- **Caja:** ventas cobradas, reembolsos pagados, neto en caja y ticket promedio, filtrables por **mes** y por **día**. Los pedidos en proceso se muestran aparte y no suman a caja hasta finalizarse.
- **Divisas:** actualiza cuántos **bolívares (BS)** y **pesos colombianos (COP)** equivalen a 1 dólar (USD, moneda base). Las tasas se guardan en Firebase (`configuracion/divisas`) y toda la tienda las aplica en tiempo real.

### Elegir la divisa desde la URL

La tienda también acepta la divisa en la URL:

- `https://bytesgames.co/?divisa=USD` → dólares
- `https://bytesgames.co/?divisa=BS` → bolívares
- `https://bytesgames.co/?divisa=COP` → pesos colombianos

También funciona con rutas del hash: `/#/carrito?divisa=COP`. Al cambiar la divisa desde el selector del header, la URL se actualiza automáticamente con `?divisa=...`.

### Colecciones de Firestore

- `usuarios` → lista de usuarios registrados (nombre, email, país, teléfono, bio, nº de compras)
- `usuarios/{uid}/compras` → compras antiguas (se siguen mostrando como respaldo en el perfil)
- `pedidos/{pedidoId}` → pedidos nuevos con factura completa, estado (`en_proceso`, `completado`, `reembolso_en_proceso`, `reembolsado`), datos del pago y objeto `reembolso`
- `configuracion/divisas` → tasas vigentes `{ USD: 1, COP, BS, actualizadoPor, fechaActualizacion... }`
- `valoraciones/{juegoId}` → `suma`, `total` y `votos` de cada juego

### Estados que ve el cliente en su perfil

- **En proceso** → el gestor aún no finaliza el pedido.
- **Compra exitosa** → el gestor lo finalizó con éxito.
- **Reembolso en proceso** → el cliente envió la solicitud desde su historial.
- **Reembolso exitoso** → el gestor aprobó el reembolso.
- Si el gestor rechaza la solicitud, el pedido vuelve a su estado anterior y el cliente ve la respuesta en su historial.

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
