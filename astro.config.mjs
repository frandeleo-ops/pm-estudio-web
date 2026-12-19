import { defineConfig } from 'astro/config';
// Cambiar site por el dominio definitivo antes del lanzamiento.
export default defineConfig({
  site: 'https://pm-estudio.netlify.app',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
