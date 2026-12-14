// llms.txt: un resumen del sitio pensado para asistentes de IA (formato de llmstxt.org: Markdown con el nombre, un resumen y
// listas de enlaces). Va en inglés, que es el idioma base del sitio, y se arma con los mismos datos que las páginas: quién es
// la empresa, cada tour que se ofrece con sus días y su precio "desde", y dónde está la información práctica.
// Los tours retirados (unlisted) no entran. check-site.mjs comprueba enlaces, tours y precios.
import catalog from '../_data/catalog.js';
import site from '../_data/site.js';
import ui from '../_data/ui.js';
import { usd } from '../lib/helpers.js';

export function GET() {
  const t = ui.en;
  const en = (pages) => pages.filter((p) => p.lang === 'en');
  const url = (p) => site.origin + p.url;
  const link = (p, note) => `- [${p.title}](${url(p)}): ${note || p.desc}`;
  const tours = en(catalog.tourPages).filter((p) => !p.tour.unlisted);
  // "4 days, from USD 297 per person. Descripción"
  const tour = (p) => link(p, [[p.tour.days ? `${p.tour.days} days` : '', p.tour.minPrice ? `from ${usd(p.tour.minPrice).replace(/ /g, ' ')} per person` : 'price on request'].filter(Boolean).join(', '), p.desc].join('. '));
  const list = (title, pages) => (pages.length ? [`## ${title}`, '', ...pages.map(tour), ''] : []);
  const hub = (path) => en(catalog.hubPages).find((p) => p.path === path);
  const info = (path) => [...en(catalog.infoPages), ...en(catalog.planPages), ...en(catalog.contactPages), ...en(catalog.hubPages)].find((p) => p.path === path);
  const salar = (origin) => tours.filter((p) => p.tour.section === 'salar' && p.tour.origin === origin);
  const lines = [
    `# ${site.name}`,
    '',
    `> ${en(catalog.homePages)[0].desc}`,
    '',
    `- Office: ${site.address}. Open ${t.contact.hoursText.replace(/^E/, 'e')}.`,
    `- WhatsApp: ${site.whatsappLabel} (https://wa.me/${site.whatsapp}). Email: ${site.email}.`,
    '- Prices are in US dollars. "From" is the lowest price per person of each tour; the tour page lists the current price for every version (Basic, Comfort, Comfort+, Deluxe) and group size.',
    `- The website is in English, with the same pages in Spanish (${site.origin}/es/), Portuguese (${site.origin}/pt/), French (${site.origin}/fr/), and Italian (${site.origin}/it/).`,
    '',
    ...list('Salar de Uyuni tours starting in Tupiza', salar('tupiza')),
    ...list('Salar de Uyuni tours starting in Uyuni', salar('uyuni')),
    ...list('Salar de Uyuni tours starting in San Pedro de Atacama', salar('san-pedro')),
    ...list(hub('/tours-in-tupiza/').title, tours.filter((p) => p.tour.section === 'tupiza')),
    ...list(hub('/tours-in-la-paz/').title, tours.filter((p) => p.tour.section === 'lapaz')),
    ...list(hub('/around-bolivia/').title, tours.filter((p) => p.tour.section === 'bolivia')),
    '## Practical information',
    '',
    ...['/faqs/', '/how-to-arrive-tupiza/', '/bassic-accommodation/', '/contact-us/', '/our-hotels/'].map((path) => link(info(path))),
    '',
    '## Optional',
    '',
    ...['/terms-and-conditions/', '/privacy-policy/'].map((path) => link(info(path))),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
