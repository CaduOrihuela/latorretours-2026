// Lista cerrada de páginas del sitio actual (sitemap de producción, 30-11-2026).
// Estas rutas se conservan tal cual en el sitio nuevo.

export const ORIGIN = 'https://latorretours-tupiza.com';

// Idiomas que existen en la web actual: de ellos se extrae el contenido.
export const SOURCE_LANGS = [
  { code: 'en', prefix: '' },
  { code: 'es', prefix: '/es' },
  { code: 'pt', prefix: '/pt' },
];
// Idiomas del sitio nuevo. Francés e italiano se generan traduciendo el inglés (scripts/i18n-*.mjs).
export const LANGS = [
  ...SOURCE_LANGS,
  { code: 'fr', prefix: '/fr' },
  { code: 'it', prefix: '/it' },
];

// type: home | hub | tour | contact | info
// section: salar | tupiza | bolivia (solo hub y tour)
// origin: tupiza | uyuni | san-pedro (solo tours del salar)
// tag: standard | volcano | long (solo tours del salar)
// start / end: ciudad donde empieza y termina, cuando el título de la web actual lo dice
// group: classic | volcano | atacama (solo tours del salar que salen de Tupiza): bloque en el que aparece en los listados
// unlisted: true = la ficha sigue existiendo en su dirección de siempre, pero el tour no sale en listados, menús ni conteos
export const PAGES = [
  { path: '/', type: 'home' },

  { path: '/salar-de-uyuni/', type: 'hub', section: 'salar' },
  { path: '/salar-de-uyuni/4-days-tupiza-uyuni/', type: 'tour', section: 'salar', origin: 'tupiza', group: 'classic', tag: 'standard', days: 4, star: true, start: 'Tupiza', end: 'Uyuni' },
  { path: '/salar-de-uyuni/5-days-tupiza-uyuni-ciudad-de-roma-and-laguna-celeste/', type: 'tour', section: 'salar', origin: 'tupiza', group: 'classic', tag: 'long', days: 5, start: 'Tupiza', end: 'Uyuni' },
  { path: '/salar-de-uyuni/6-day-trip-tupiza-uyuni-full-lipez-tour/', type: 'tour', section: 'salar', origin: 'tupiza', group: 'classic', tag: 'long', days: 6, start: 'Tupiza', end: 'Uyuni' },
  { path: '/salar-de-uyuni/6-days-tupiza-san-pedro-atacama-uyuni/', type: 'tour', section: 'salar', origin: 'tupiza', group: 'atacama', tag: 'long', days: 6, start: 'Tupiza', end: 'Uyuni' },
  { path: '/salar-de-uyuni/5-days-tupiza-uyuni-uturuncu/', type: 'tour', section: 'salar', origin: 'tupiza', group: 'volcano', tag: 'volcano', days: 5, start: 'Tupiza', end: 'Uyuni' },
  { path: '/salar-de-uyuni/5-days-tupiza-uyuni-licancabur/', type: 'tour', section: 'salar', origin: 'tupiza', group: 'volcano', tag: 'volcano', days: 5, start: 'Tupiza', end: 'Uyuni' },
  { path: '/salar-de-uyuni/5-days-tupiza-uyuni-tunupa/', type: 'tour', section: 'salar', origin: 'tupiza', group: 'volcano', tag: 'volcano', days: 5, start: 'Tupiza', end: 'Uyuni' },
  { path: '/salar-de-uyuni/7-days-tupiza-uyuni-climbing-lovers/', type: 'tour', section: 'salar', origin: 'tupiza', tag: 'volcano', unlisted: true, days: 7, start: 'Tupiza', end: 'Uyuni' },
  { path: '/salar-de-uyuni/3-days-uyuni-uyuni/', type: 'tour', section: 'salar', origin: 'uyuni', tag: 'standard', days: 3, start: 'Uyuni', end: 'Uyuni' },
  { path: '/salar-de-uyuni/3-days-uyuni-san-pedro/', type: 'tour', section: 'salar', origin: 'uyuni', tag: 'standard', days: 3, start: 'Uyuni', end: 'San Pedro de Atacama' },
  { path: '/salar-de-uyuni/3-days-san-pedro-uyuni/', type: 'tour', section: 'salar', origin: 'san-pedro', tag: 'standard', days: 3, start: 'San Pedro de Atacama', end: 'Uyuni' },

  { path: '/tours-in-tupiza/', type: 'hub', section: 'tupiza' },
  { path: '/tours-in-tupiza/jeep-tours-around-tupiza/', type: 'tour', section: 'tupiza', start: 'Tupiza' },
  { path: '/tours-in-tupiza/horse-tours-around-tupiza/', type: 'tour', section: 'tupiza', start: 'Tupiza' },
  { path: '/tours-in-tupiza/triathlon-in-tupiza/', type: 'tour', section: 'tupiza', start: 'Tupiza', end: 'Tupiza' },

  { path: '/around-bolivia/', type: 'hub', section: 'bolivia' },
  { path: '/around-bolivia/10-days-tupiza-la-paz-altiplano-tour/', type: 'tour', section: 'bolivia', days: 10, start: 'Tupiza', end: 'La Paz' },
  { path: '/around-bolivia/10-days-tupiza-la-paz-cities-and-nature/', type: 'tour', section: 'bolivia', days: 10, start: 'Tupiza', end: 'La Paz' },
  { path: '/around-bolivia/18-days-explore-bolivia/', type: 'tour', section: 'bolivia', days: 18, start: 'Santa Cruz', end: 'La Paz' },

  { path: '/contact-us/', type: 'contact' },
  { path: '/how-to-arrive-tupiza/', type: 'info' },
  { path: '/bassic-accommodation/', type: 'info' },
  { path: '/terms-and-conditions/', type: 'info' },
  { path: '/privacy-policy/', type: 'info' },
];

// Tours nuevos: no existen en la web actual, así que no entran en PAGES (la lista cerrada de rutas que se conservan).
// Su contenido no se extrae de la web: está escrito a mano en content/en-us/<clave>.json, a partir de los itinerarios
// del dueño, y mientras no se traduzca todos los idiomas muestran el inglés.
// section: lapaz = tours que salen de La Paz (página /tours-in-la-paz/).
// Un tour sin precios en su archivo se muestra con "precio a consultar".
// Galería del city tour de La Paz: el dueño no tenía fotos propias y pidió usar fotos libres (2026-12-04). Ninguna exige
// atribución; aquí queda de dónde salió cada una (public/assets/img/tours/la_paz_<nombre>-639.webp):
//   mirador           Unsplash, Milly Fernández Varela, unsplash.com/photos/1Q8GECh3Ko8 (licencia de Unsplash)
//   san_francisco     Unsplash, Falco Negenman, unsplash.com/photos/OSZER5bzppo (licencia de Unsplash)
//   mercado           Unsplash, Gabriel Ramos, unsplash.com/photos/1-kyNZhQn8s (licencia de Unsplash)
//   teleferico        Unsplash, Snowscat, unsplash.com/photos/ahAHZzVEEjo (licencia de Unsplash)
//   plaza_murillo     Wikimedia Commons, "Edificios en la Plaza Murillo de La Paz, Bolivia.jpg", de EEJCC (CC0)
//   valle_de_la_luna  Wikimedia Commons, "La Paz52.jpg", de Alexson Scheppa Peisino (dominio público)
export const NEW_PAGES = [
  { path: '/tours-in-la-paz/la-paz-city-tour/', type: 'tour', section: 'lapaz', start: 'La Paz', end: 'La Paz' },
  { path: '/tours-in-la-paz/2-days-tiwanaku-and-lake-titicaca/', type: 'tour', section: 'lapaz', days: 2, start: 'La Paz', end: 'La Paz' },
  { path: '/tours-in-la-paz/2-days-sajama-national-park/', type: 'tour', section: 'lapaz', days: 2, start: 'La Paz', end: 'La Paz' },
  { path: '/salar-de-uyuni/3-days-uyuni-la-paz-sajama/', type: 'tour', section: 'salar', origin: 'uyuni', days: 3, start: 'Uyuni', end: 'La Paz' },
];

// Nombre de archivo estable para una ruta: "/a/b/" -> "a__b", "/" -> "index".
export function fileKey(path) {
  const k = path.replace(/^\/|\/$/g, '').replace(/\//g, '__');
  return k || 'index';
}
