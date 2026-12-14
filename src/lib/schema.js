// Datos estructurados (schema.org, en JSON-LD): una ficha escondida en cada página que dice a buscadores e IAs qué es cada
// cosa, sin que tengan que adivinarlo leyendo el texto. El visitante no la ve. Todo sale de los mismos datos que la página:
//   · la empresa, en todas las páginas;
//   · el tour, en su ficha: nombre, descripción, foto, días del itinerario y precio "desde" (el del día en que se genera el
//     sitio: la página lo toma de la hoja de precios al abrirse, así que tras cambiar la hoja conviene volver a publicar);
//   · las preguntas frecuentes, con las mismas preguntas y respuestas que se ven;
//   · el nombre del sitio, en la página de inicio.
// Las fichas retiradas (unlisted) no llevan ficha de tour. check-site.mjs comprueba que coincidan con lo que se ve.
import site from '../_data/site.js';
import ui from '../_data/ui.js';
import { shareImage } from './helpers.js';

const AGENCY = `${site.origin}/#empresa`;
const abs = (path) => site.origin + path;

const agency = (lang) => ({
  '@type': 'TravelAgency',
  '@id': AGENCY,
  name: site.name,
  description: ui[lang].foot.tagline,
  url: abs('/'),
  logo: abs('/assets/img/icons/icon-512.png'),
  image: abs('/assets/img/hero-salar.jpg'),
  foundingDate: `${site.since}-${String(site.sinceMonth).padStart(2, '0')}`,
  telephone: '+' + site.whatsapp,
  email: site.email,
  address: { '@type': 'PostalAddress', streetAddress: site.address.split(', Tupiza')[0], addressLocality: 'Tupiza', addressRegion: 'Potosí', addressCountry: 'BO' },
  hasMap: site.google,
  sameAs: [site.instagram, site.facebook, site.tiktok, site.youtube].filter(Boolean),
});

const trip = (p) => ({
  '@type': 'TouristTrip',
  name: p.title,
  description: p.desc,
  url: abs(p.url),
  image: abs(shareImage(p)),
  inLanguage: p.htmlLang,
  provider: { '@id': AGENCY },
  itinerary: {
    '@type': 'ItemList',
    numberOfItems: p.c.itinerary.length,
    itemListElement: p.c.itinerary.map((day, i) => ({ '@type': 'ListItem', position: i + 1, name: day.title })),
  },
  ...(p.tour.minPrice ? { offers: { '@type': 'AggregateOffer', lowPrice: p.tour.minPrice, priceCurrency: 'USD', url: abs(p.url), offeredBy: { '@id': AGENCY } } } : {}),
});

const faq = (p) => {
  const list = ui[p.lang].plan.faq || ui.en.plan.faq;
  const answer = (f) => [f.a, ...(f.list || []), f.after].filter(Boolean).join(' ');
  return { '@type': 'FAQPage', url: abs(p.url), inLanguage: p.htmlLang, mainEntity: list.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: answer(f) } })) };
};

// La ficha de una página, lista para escribirse dentro de <script type="application/ld+json">. null si la página no lleva.
export function schema(p) {
  if (p.kind === 'lost') return null;
  const graph = [agency(p.lang)];
  if (p.kind === 'home') graph.push({ '@type': 'WebSite', '@id': `${site.origin}/#sitio`, name: site.name, url: abs('/'), inLanguage: p.htmlLang, publisher: { '@id': AGENCY } });
  if (p.kind === 'tour' && !p.tour.unlisted) graph.push(trip(p));
  if (p.kind === 'plan') graph.push(faq(p));
  // "<" escrito como <: así ningún texto puede cerrar la etiqueta por error.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}
