// Mapa del sitio para los buscadores: cada página con su dirección en el dominio real y sus versiones en los otros idiomas.
// No entran las fichas que ya no salen en listados (unlisted) ni la página de "no encontrada".
import catalog from '../_data/catalog.js';
import site from '../_data/site.js';

export function GET() {
  const pages = [catalog.homePages, catalog.salarPages, catalog.hubPages, catalog.tourPages, catalog.planPages, catalog.infoPages, catalog.contactPages]
    .flat().filter((p) => !(p.tour && p.tour.unlisted));
  const alt = (hreflang, url) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${site.origin}${url}"/>`;
  const urls = pages.map((p) => ['  <url>', `    <loc>${site.origin}${p.url}</loc>`, ...site.langs.map((l) => alt(l.html, p.alt[l.code])), alt('x-default', p.alt.en), '  </url>'].join('\n'));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
