import type { APIRoute } from 'astro';
import { obrasOrdenadas, urlObra } from '../lib/obras';

// Mapa del sitio para Google. Al publicar, sumar "Sitemap: https://<dominio>/sitemap.xml" a public/robots.txt.
export const GET: APIRoute = async ({ site }) => {
  const obras = await obrasOrdenadas();
  const rutas = ['/', '/proyectos/', '/estudio/', '/contacto/', ...obras.map(urlObra)];
  const urls = rutas.map((r) => `  <url><loc>${new URL(r, site).href}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
