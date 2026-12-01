// Lista cerrada de páginas del sitio actual (sitemap de producción, 30-11-2026).
// Estas rutas se conservan tal cual en el sitio nuevo.

export const ORIGIN = 'https://latorretours-tupiza.com';

export const LANGS = [
  { code: 'en', prefix: '' },
  { code: 'es', prefix: '/es' },
  { code: 'pt', prefix: '/pt' },
];

// type: home | hub | tour | contact | info
// section: salar | tupiza | bolivia (solo hub y tour)
// origin: tupiza | uyuni | san-pedro (solo tours del salar)
// tag: standard | volcano | long (solo tours del salar)
export const PAGES = [
  { path: '/', type: 'home' },

  { path: '/salar-de-uyuni/', type: 'hub', section: 'salar' },
  { path: '/salar-de-uyuni/4-days-tupiza-uyuni/', type: 'tour', section: 'salar', origin: 'tupiza', tag: 'standard', days: 4, star: true },
  { path: '/salar-de-uyuni/5-days-tupiza-uyuni-ciudad-de-roma-and-laguna-celeste/', type: 'tour', section: 'salar', origin: 'tupiza', tag: 'long', days: 5 },
  { path: '/salar-de-uyuni/6-day-trip-tupiza-uyuni-full-lipez-tour/', type: 'tour', section: 'salar', origin: 'tupiza', tag: 'long', days: 6 },
  { path: '/salar-de-uyuni/6-days-tupiza-san-pedro-atacama-uyuni/', type: 'tour', section: 'salar', origin: 'tupiza', tag: 'long', days: 6 },
  { path: '/salar-de-uyuni/5-days-tupiza-uyuni-uturuncu/', type: 'tour', section: 'salar', origin: 'tupiza', tag: 'volcano', days: 5 },
  { path: '/salar-de-uyuni/5-days-tupiza-uyuni-licancabur/', type: 'tour', section: 'salar', origin: 'tupiza', tag: 'volcano', days: 5 },
  { path: '/salar-de-uyuni/5-days-tupiza-uyuni-tunupa/', type: 'tour', section: 'salar', origin: 'tupiza', tag: 'volcano', days: 5 },
  { path: '/salar-de-uyuni/7-days-tupiza-uyuni-climbing-lovers/', type: 'tour', section: 'salar', origin: 'tupiza', tag: 'volcano', days: 7 },
  { path: '/salar-de-uyuni/3-days-uyuni-uyuni/', type: 'tour', section: 'salar', origin: 'uyuni', tag: 'standard', days: 3 },
  { path: '/salar-de-uyuni/3-days-uyuni-san-pedro/', type: 'tour', section: 'salar', origin: 'uyuni', tag: 'standard', days: 3 },
  { path: '/salar-de-uyuni/3-days-san-pedro-uyuni/', type: 'tour', section: 'salar', origin: 'san-pedro', tag: 'standard', days: 3 },

  { path: '/tours-in-tupiza/', type: 'hub', section: 'tupiza' },
  { path: '/tours-in-tupiza/jeep-tours-around-tupiza/', type: 'tour', section: 'tupiza' },
  { path: '/tours-in-tupiza/horse-tours-around-tupiza/', type: 'tour', section: 'tupiza' },
  { path: '/tours-in-tupiza/triathlon-in-tupiza/', type: 'tour', section: 'tupiza' },

  { path: '/around-bolivia/', type: 'hub', section: 'bolivia' },
  { path: '/around-bolivia/10-days-tupiza-la-paz-altiplano-tour/', type: 'tour', section: 'bolivia', days: 10 },
  { path: '/around-bolivia/10-days-tupiza-la-paz-cities-and-nature/', type: 'tour', section: 'bolivia', days: 10 },
  { path: '/around-bolivia/18-days-explore-bolivia/', type: 'tour', section: 'bolivia', days: 18 },

  { path: '/contact-us/', type: 'contact' },
  { path: '/how-to-arrive-tupiza/', type: 'info' },
  { path: '/bassic-accommodation/', type: 'info' },
  { path: '/terms-and-conditions/', type: 'info' },
  { path: '/privacy-policy/', type: 'info' },
];

// Nombre de archivo estable para una ruta: "/a/b/" -> "a__b", "/" -> "index".
export function fileKey(path) {
  const k = path.replace(/^\/|\/$/g, '').replace(/\//g, '__');
  return k || 'index';
}
