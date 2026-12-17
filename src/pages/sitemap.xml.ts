import type { APIRoute } from 'astro';

// Sitemap de la landing: por ahora una sola página
const PAGINAS = ['/'];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://sendaedu.com.ar');
  const urls = PAGINAS.map((ruta) => `  <url><loc>${new URL(ruta, base).href}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
