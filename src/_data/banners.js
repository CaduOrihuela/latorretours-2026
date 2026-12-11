// Foto de banner de cada página. Los archivos están en public/assets/img/banners/ (unos 2048 px de ancho, como en la web actual).
// La clave es la ruta de la página en inglés y vale para todos los idiomas; el valor, el nombre del archivo sin ".jpg".
// Las páginas que ya existían llevan el mismo banner que en la web actual. Las nuevas (los tres puntos de partida,
// La Paz, Our hotels y FAQs) llevan uno elegido entre esos. Una página que no esté en la lista usa FALLBACK.
const FALLBACK = 'salar-latorre';
const FILES = {
  '/': 'isla-incahuasi',

  // La persona que camina sobre el salar con agua. Es un recorte de la foto de la web actual (salar-agua.jpg, guardada fuera del
  // sitio en docs/fotos-originales/): 1,4 veces más cerca, pegado a la izquierda y abajo, y un 12 % más claro, para que la
  // persona quede a la derecha del título y no detrás de él (pedido del dueño, 2026-12-07). Con sharp:
  //   extract({ left: 0, top: 213, width: 1463, height: 531 }).modulate({ brightness: 1.12 })
  '/salar-de-uyuni/': 'salar-caminante',
  // Puntos de partida (páginas nuevas)
  '/salar-de-uyuni/4-days-tupiza-uyuni/': 'laguna-colorada',
  // Dos fotos enteras que se turnan solas, Ciudad de Roma y Laguna Celeste (pedido del dueño, 2026-12-07; antes era una sola
  // foto armada con las dos, roma-celeste.jpg). Una página con varias fotos las lleva en una lista: la primera es la que se
  // ve al abrir y las demás entran después (PageHero.astro y site.js).
  '/salar-de-uyuni/5-days-tupiza-uyuni-ciudad-de-roma-and-laguna-celeste/': ['ciudad-de-roma', 'uturuncu'],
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

  // Páginas nuevas. La foto de Copacabana va aclarada (curva de 1,28 y un 8 % más de color): el dueño la vio muy oscura (2026-12-10) y,
  // aun con el velo más suave, la oscura era la foto. La original está en docs/fotos-originales/copacabana.jpg.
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
const names = (path) => [].concat(FILES[path] || FALLBACK);
// Dirección de la foto de banner de una página, a partir de su ruta en inglés (si lleva varias, la primera).
export const bannerOf = (path) => file(names(path)[0]);
// Las demás fotos del banner de una página que lleva varias (se turnan con la primera); lista vacía si lleva una sola.
export const bannerMoreOf = (path) => names(path).slice(1).map(file);
export default Object.fromEntries(Object.keys(FILES).map((path) => [path, bannerOf(path)]));
