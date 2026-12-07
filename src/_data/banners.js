// Foto de banner de cada página. Los archivos están en public/assets/img/banners/ (unos 2048 px de ancho, como en la web actual).
// La clave es la ruta de la página en inglés y vale para todos los idiomas; el valor, el nombre del archivo sin ".jpg".
// Las páginas que ya existían llevan el mismo banner que en la web actual. Las nuevas (los tres puntos de partida,
// La Paz, Our hotels y FAQs) llevan uno elegido entre esos. Una página que no esté en la lista usa FALLBACK.
const FALLBACK = 'salar-latorre';
const FILES = {
  '/': 'isla-incahuasi',

  '/salar-de-uyuni/': 'salar-agua',
  // Puntos de partida (páginas nuevas)
  '/salar-de-uyuni/4-days-tupiza-uyuni/': 'laguna-colorada',
  // Foto armada con las de Ciudad de Roma y Laguna Celeste (scripts/banner-roma-celeste.py), pedida por el dueño el 2026-12-04.
  '/salar-de-uyuni/5-days-tupiza-uyuni-ciudad-de-roma-and-laguna-celeste/': 'roma-celeste',
  '/salar-de-uyuni/6-day-trip-tupiza-uyuni-full-lipez-tour/': 'ciudad-de-roma',
  '/salar-de-uyuni/6-days-tupiza-san-pedro-atacama-uyuni/': 'laguna-colorada',
  '/salar-de-uyuni/5-days-tupiza-uyuni-uturuncu/': 'uturuncu',
  '/salar-de-uyuni/5-days-tupiza-uyuni-licancabur/': 'laguna-verde',
  '/salar-de-uyuni/5-days-tupiza-uyuni-tunupa/': 'tunupa',
  '/salar-de-uyuni/7-days-tupiza-uyuni-climbing-lovers/': 'tunupa-2',
  '/salar-de-uyuni/3-days-uyuni-uyuni/': 'salar-atardecer',
  '/salar-de-uyuni/3-days-uyuni-san-pedro/': 'salar-atardecer',
  '/salar-de-uyuni/3-days-san-pedro-uyuni/': 'geysers',

  '/tours-in-tupiza/': 'tupiza-atardecer',
  '/tours-in-tupiza/jeep-tours-around-tupiza/': 'tupiza-jeep',
  '/tours-in-tupiza/horse-tours-around-tupiza/': 'tupiza-caballos',
  '/tours-in-tupiza/triathlon-in-tupiza/': 'tupiza-triatlon',

  '/around-bolivia/': 'grupo-king-top',
  '/around-bolivia/10-days-tupiza-la-paz-altiplano-tour/': 'bolivia-altiplano',
  '/around-bolivia/10-days-tupiza-la-paz-cities-and-nature/': 'bolivia-ciudades',
  '/around-bolivia/18-days-explore-bolivia/': 'grupo-king-top',

  // Páginas nuevas
  '/tours-in-la-paz/': 'copacabana',
  // Tours nuevos: la foto sale de los itinerarios del dueño (más pequeñas que las demás: 1600 y 1920 px de ancho).
  '/tours-in-la-paz/la-paz-city-tour/': 'la-paz',
  '/tours-in-la-paz/2-days-tiwanaku-and-lake-titicaca/': 'copacabana',
  '/tours-in-la-paz/2-days-sajama-national-park/': 'sajama',
  '/salar-de-uyuni/3-days-uyuni-la-paz-sajama/': 'sajama',
  '/our-hotels/': 'tupiza-atardecer',
  '/faqs/': 'salar-latorre',

  '/contact-us/': 'salar-latorre',
  '/how-to-arrive-tupiza/': 'salar-latorre',
  '/bassic-accommodation/': 'salar-latorre',
  '/terms-and-conditions/': 'salar-latorre',
  '/privacy-policy/': 'salar-latorre',
};

const file = (name) => `/assets/img/banners/${name}.jpg`;
// Dirección de la foto de banner de una página, a partir de su ruta en inglés.
export const bannerOf = (path) => file(FILES[path] || FALLBACK);
export default Object.fromEntries(Object.entries(FILES).map(([path, name]) => [path, file(name)]));
