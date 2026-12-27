# 🔥 GUÍA DE FIREBASE (paso a paso)

Esta guía hace que funcionen:

- ✅ **Inicio de sesión con Google**
- ✅ **Lista de usuarios registrados**
- ✅ **Historial de compras por usuario**
- ✅ **Perfil personalizable** (nombre, país, teléfono, bio)
- ✅ **Valoraciones en estrellas** de los juegos
- ✅ **Checkout con cupones, comprobante de pago, factura PDF y seguimiento en tiempo real**
- ✅ **Panel de gestión** con pedidos, clientes, catálogo, cupones, caja, plantillas de WhatsApp, bitácora y divisas
- ✅ **Correos transaccionales encolados** (pedido creado, pago confirmado, reembolso resuelto) y **analítica de conversión**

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

> ⚠️ **Importante:** los pedidos nuevos ahora nacen con estado `pago_por_verificar`. Si no publicas estas reglas actualizadas, Firestore rechazará las compras nuevas con `Missing or insufficient permissions`.

```rules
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
        && request.resource.data.estado in ['pago_por_verificar', 'en_proceso']
        && request.resource.data.reembolso == null;

      allow update: if esAdmin() || (
        request.auth != null
        && resource.data.uid == request.auth.uid
        && request.resource.data.uid == resource.data.uid
        && (
          (
            resource.data.estado in [
              'pago_por_verificar',
              'en_proceso',
              'pago_confirmado',
              'en_entrega',
              'entregado',
              'completado'
            ]
            && request.resource.data.estado == 'reembolso_en_proceso'
            && request.resource.data.reembolso != null
            && request.resource.data.reembolso.estado == 'en_proceso'
            && request.resource.data.diff(resource.data).affectedKeys().hasOnly(
              ['estado', 'reembolso', 'historialEstados', 'fechaActualizacion']
            )
          )
          || (
            request.resource.data.estado == resource.data.estado
            && request.resource.data.reembolso == resource.data.reembolso
            && request.resource.data.diff(resource.data).affectedKeys().hasOnly(
              ['comprobante', 'fechaActualizacion']
            )
          )
        )
      );

      allow delete: if esAdmin();
    }

    match /configuracion/{docId} {
      allow read: if docId == 'divisas' || esAdmin();
      allow write: if esAdmin();
    }

    match /catalogo/{gameId} {
      allow read: if true;
      allow write: if esAdmin();
    }

    match /cupones/{codigo} {
      allow get: if true;
      allow list, write: if esAdmin();
    }

    match /bitacora/{entradaId} {
      allow create: if request.auth != null && (
        esAdmin()
        || (
          request.resource.data.actorRol == 'cliente'
          && request.resource.data.uid == request.auth.uid
        )
      );
      allow read, update, delete: if esAdmin();
    }

    match /analitica/{eventoId} {
      allow create: if request.resource.data.tipo in [
        'carrito_creado',
        'checkout_paso',
        'pedido_creado',
        'pago_comprobante'
      ];
      allow read, update, delete: if esAdmin();
    }

    match /correos/{correoId} {
      allow create: if request.auth != null;
      allow read, update, delete: if esAdmin();
    }

    match /cierresCaja/{cierreId} {
      allow read, create, update, delete: if esAdmin();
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
- Solo el **administrador autorizado** puede leer todos los pedidos y clientes, y cambiar estados, asignar pedidos, escribir notas internas o resolver reembolsos.
- Un cliente solo puede **crear su propio pedido** (nace `pago_por_verificar`), **actualizar el comprobante de pago** de su pedido y **solicitar un reembolso** sobre sus propios pedidos, sin tocar otros campos.
- Cualquier visitante puede **leer las tasas de cambio** (`configuracion/divisas`) y los **overrides del catálogo** (`catalogo`), pero solo el administrador puede modificarlos.
- Los cupones se pueden validar por código (`get`), pero solo el administrador puede listarlos, crearlos, editarlos o eliminarlos.
- La **bitácora** admite altas de administradores y de clientes (solo sus propias acciones), pero solo el administrador puede leerla.
- La **analítica** admite eventos anónimos de carritos/checkout y solo el administrador puede leerla.
- Los **correos** se pueden encolar desde la app; solo el administrador puede leerlos. El envío real lo hace la extensión de Firebase si está instalada.
- Los **cierres de caja** (`cierresCaja`) y las **plantillas de WhatsApp** (`configuracion/plantillasWhatsApp`) son exclusivos del administrador.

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

- **Dashboard:** métricas de ventas netas, pedidos totales, pendientes, reembolsos, ticket promedio, clientes y conversión de carritos, además del **embudo por pasos** (`carrito_creado`, `checkout_paso`, `pedido_creado`, `pago_comprobante`) con carritos abandonados por paso y distribución de pedidos por estado.
- **Notificaciones en tiempo real:** campana en el encabezado y aviso flotante cuando entra un **pedido nuevo** o una **nueva solicitud de reembolso**; al pulsar, abre el pedido filtrado.
- **Pedidos y facturas:** todos los pedidos en tiempo real. Incluye filtros por estado, método de pago, asignación, fechas y texto; exportación **CSV** y **PDF**; cada pedido abre su detalle con:
  - Flujo de verificación de pago: `pago_por_verificar`/`en_proceso` → `pago_confirmado` → `en_entrega` → `entregado` (y transición manual a otro estado).
  - **Asignación** de pedidos (lista sugerida con `ADMIN_EMAILS`), **notas internas** e historial de estados.
  - Visualización del **comprobante de pago** (enlace o captura adjunta).
  - Resolución de **reembolsos con doble control**: motivo obligatorio, respuesta al cliente, quién aprobó/rechazó y comprobante opcional del reembolso. También permite reembolsar directamente un pedido finalizado.
  - **Plantillas rápidas de WhatsApp** editables con variables `{cliente}`, `{pedido}`, `{estado}`, `{total}`, `{productos}`, `{metodo}` y descarga de la factura en PDF.
- **Clientes:** usuarios registrados con sus datos, documento, número de pedidos, pendientes, compras exitosas, total neto y acceso directo a sus pedidos.
- **Catálogo:** oculta/muestra juegos, cambia stock, precio o si incluye regalo **sin tocar código**. Los cambios se guardan en `catalogo/{gameId}` y la tienda los aplica al instante.
- **Cupones:** crea, edita, activa/desactiva y elimina cupones por **porcentaje**, **monto fijo USD** o **promoción 2x1** (`cupones/{CODIGO}`). Los usos se calculan desde los pedidos.
- **Caja:** ventas cobradas, reembolsos pagados, neto en caja y ticket promedio, filtrables por **mes** y por **día**, con exportación CSV/PDF, **cierre de caja** guardado en `cierresCaja` (con observaciones y comparación de diferencias) e historial de cierres.
- **Plantillas:** edición de las plantillas rápidas de WhatsApp con vista previa (`configuracion/plantillasWhatsApp`).
- **Bitácora:** registro cronológico de acciones del panel y de clientes (cambios de estado, reembolsos, notas, asignaciones, catálogo, cupones, divisas, plantillas, cierres), con búsqueda, filtros y exportación CSV.
- **Divisas:** actualiza cuántos **bolívares (BS)** y **pesos colombianos (COP)** equivalen a 1 dólar (USD, moneda base). Las tasas se guardan en Firebase (`configuracion/divisas`) y toda la tienda las aplica en tiempo real; cada actualización queda en la bitácora.

### Elegir la divisa desde la URL

La tienda también acepta la divisa en la URL:

- `https://bytesgames.co/?divisa=USD` → dólares
- `https://bytesgames.co/?divisa=BS` → bolívares
- `https://bytesgames.co/?divisa=COP` → pesos colombianos

También funciona con rutas del hash: `/#/carrito?divisa=COP`. Al cambiar la divisa desde el selector del header, la URL se actualiza automáticamente con `?divisa=...`.

### Colecciones de Firestore

- `usuarios` → lista de usuarios registrados (nombre, email, país, teléfono, documento, bio, `datosCompra`, nº de compras)
- `usuarios/{uid}/compras` → compras antiguas (se siguen mostrando como respaldo en el perfil)
- `pedidos/{pedidoId}` → pedidos nuevos con factura completa: estado, items con precios/descuentos, `subtotalOriginalUSD`, `ahorroCatalogoUSD`, `descuentoUSD`, `cupon`, `moneda`, `referencia`, `comprobante`, `historialEstados`, `notasInternas`, `asignadoA`, `asignadoNombre` y objeto `reembolso` (`motivo`, `motivoResolucion`, `respuestaGestor`, `aprobadoPor`, `comprobanteReembolso`, `resueltoPor`, fechas)
- `configuracion/divisas` → tasas vigentes `{ USD: 1, COP, BS, actualizadoPor, fechaActualizacion... }`
- `configuracion/plantillasWhatsApp` → plantillas de WhatsApp por id + `actualizadoPor`/`actualizadoISO`
- `catalogo/{gameId}` → overrides `{ oculto, stock, precio, regalo, titulo, actualizadoPor, fechaActualizacionISO }`
- `cupones/{CODIGO}` → cupón `{ codigo, tipo, valor, activo, minimoUSD, descripcion, fechaExpiracionISO, ... }`
- `bitacora/{id}` → acción, entidad, descripción, `adminEmail`/`uid`, `actorRol`, `numero`, `meta`, `fechaISO`, `fechaMs`
- `analitica/{id}` → eventos anónimos `{ tipo, carritoId, paso, pasoNumero, uid, items, totalUSD, pedidoId, numero, fechaISO, fechaMs }`
- `correos/{id}` → cola de correos con formato Trigger Email `{ to, message: { subject, html, text }, ... }`
- `cierresCaja/{id}` → cierres de caja `{ tipo, clave, mes, dia, ventasUSD, reembolsosUSD, netoUSD, pedidos, reembolsosCantidad, ticketUSD, pendientesUSD, observaciones, cerradoPor, fechaISO, fechaMs }`
- `valoraciones/{juegoId}` → `suma`, `total` y `votos` de cada juego

### Estados que ve el cliente en su perfil

- **Pago por verificar** (o **En proceso** en pedidos antiguos) → recibimos el pedido y el gestor está verificando el pago.
- **Pago confirmado** → el pago fue verificado correctamente.
- **En proceso de entrega** → estamos preparando la entrega.
- **Entregado** (o **Compra exitosa** en pedidos antiguos) → compra finalizada con éxito.
- **Reembolso en proceso** → el cliente envió la solicitud desde su perfil.
- **Reembolso exitoso** → el gestor aprobó el reembolso (se muestra motivo, respuesta, quién aprobó y comprobante si existe).
- Si el gestor rechaza la solicitud, el pedido vuelve a su estado anterior y el cliente ve la respuesta en su historial.

### Correos transaccionales (opcional)

La app **encola** correos en la colección `correos` con el formato de la extensión oficial **Trigger Email from Firestore**:

- Pedido creado → aviso de recepción del pedido.
- Pago confirmado → aviso de pago verificado.
- Reembolso resuelto → aviso de aprobación/rechazo con la respuesta del gestor.

Para enviarlos de verdad (opcional):

1. En Firebase Console → **Extensions** → busca **Trigger Email from Firestore** → instala.
2. Configura el bucket/colección de correos como `correos` (valor por defecto) y tu proveedor SMTP (por ejemplo SendGrid, Mailgun o Gmail).
3. Sin la extensión, los correos quedan guardados en `correos` (solo visibles para el admin) y **no bloquean** la compra ni el panel.

> 💡 La analítica (`analitica`) y los correos (`correos`) son **best-effort**: si Firestore rechaza permisos o falla la red, la compra y el panel siguen funcionando. Publica las reglas actualizadas para que se guarden correctamente.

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
