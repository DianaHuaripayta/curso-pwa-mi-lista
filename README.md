# Mi lista · Curso de PWA desde cero

Código completo del curso **"PWA desde cero"**: una lista de compras hecha con HTML, CSS y JavaScript (sin frameworks) que se instala en el celular y en la computadora, y funciona sin internet.

> ➡️ **Siguiente curso:** APIs y fetch desde cero, con esta misma app: [curso-api-mi-lista](https://github.com/DianaHuaripayta/curso-api-mi-lista)

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La página: formulario y lista. Enlaza el manifiesto. |
| `style.css` | Los estilos. |
| `app.js` | La lógica: agregar, borrar, guardar en `localStorage` y registrar el service worker. |
| `manifest.json` | Nombre, íconos, colores y modo de abrirse de la app. |
| `sw.js` | El service worker: guarda los archivos en la caché y los entrega aunque no haya internet. |
| `icons/` | Íconos de 192 × 192 y 512 × 512 px. |

## Probarla en tu computadora

1. Descarga o clona este repositorio.
2. En la carpeta, abre una terminal y escribe `npx serve` (necesitas [Node.js](https://nodejs.org)).
3. Abre `http://localhost:3000` en Chrome.

> No la abras con doble clic (`file://`): el service worker necesita `localhost` o HTTPS.

## Publicarla gratis

Sube la carpeta a un repositorio de GitHub y actívalo en **Settings → Pages → Deploy from a branch → `main` / (root)**. Todas las rutas son relativas, así que funciona dentro de `tu-usuario.github.io/nombre-del-repo/`.

## ¿Cambiaste el código y no se actualiza?

Cambia el nombre de la caché en `sw.js` (`mi-lista-v1` → `mi-lista-v2`).

## Reto

Cambia la lista de compras por tu propia idea, publícala y deja el enlace en los comentarios del video.
