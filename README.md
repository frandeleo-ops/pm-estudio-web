# pm estudio · sitio web

Sitio de pm estudio, arquitectura y diseño (Mar del Plata). Astro, estático, publicado en Netlify.

```
npm install
npm run dev      # http://localhost:4321
npm run build    # sale en dist/
```

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Datos del estudio (dirección, WhatsApp, mail, servicios) | `src/lib/sitio.ts` |
| Una obra | `src/content/obras/<slug>.md` y sus fotos en `src/content/obras/<slug>/` |
| Estilos (sistema Trazo, interfaz sobre la foto) | `src/styles/site.css` y `src/styles/extra.css` |
| Logo en vector | `src/lib/logo.ts` |

Un dato en `null` se muestra en la página como `[FALTA]`: no se inventa. Las fotos se suben en JPG (ideal 2560 px, sRGB) y Astro genera AVIF y WebP en varios tamaños.

Hasta el lanzamiento el sitio queda fuera de los buscadores: `publico: false` en `src/lib/sitio.ts`, `public/robots.txt` y el encabezado `X-Robots-Tag` de `netlify.toml`. Las tres cosas se cambian juntas.

Fotografía: Francisco Deleonardis.

## Google y al compartir

- Cada página tiene descripción e imagen para WhatsApp y redes (1200 × 630). Inicio, Estudio y Contacto usan `public/og.jpg` (portada con el logo; se regenera con `node scripts/og.mjs`). Cada ficha usa su portada.
- Inicio lleva los datos del estudio para Google (JSON-LD). Teléfono y mail se agregan solos cuando se cargan en `src/lib/sitio.ts`.
- El mapa del sitio está en `/sitemap.xml`.
- **Al publicar:** `publico: true` en `src/lib/sitio.ts`, quitar el `X-Robots-Tag` de `netlify.toml` y cambiar `public/robots.txt` por `Allow: /` más la línea `Sitemap: https://<dominio>/sitemap.xml`.
