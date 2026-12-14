// robots.txt: el sitio entero queda abierto a los buscadores y se les dice dónde está el mapa del sitio.
// (La vista de pruebas no depende de este archivo: sus páginas llevan "noindex", ver NOINDEX en src/lib/helpers.js.)
import site from '../_data/site.js';

export const GET = () => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${site.origin}/sitemap.xml\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
