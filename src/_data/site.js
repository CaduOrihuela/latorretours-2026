// Datos fijos de la empresa. Lo que cambia con frecuencia (precios) vive en la hoja de cálculo.
export default {
  // El nombre comercial es "Torre Tours", sin "La", como en el logo (dueño, 2026-12-05 para el pie y 2026-12-13 para todo el sitio).
  name: 'Torre Tours',
  origin: 'https://latorretours-tupiza.com',
  since: 2004,
  sinceMonth: 5, // mayo: con esto se calculan los años que lleva operando
  email: 'latorretours@gmail.com',
  whatsapp: '59176751355',
  whatsappLabel: '+591 76751355',
  instagram: 'https://www.instagram.com/torretours/',
  instagramLabel: '@torretours',
  facebook: 'https://www.facebook.com/latorretours',
  facebookLabel: '@latorretours',
  // Redes del pie de página y de la página de contacto. Las que estén vacías no se muestran.
  // TikTok: la cuenta @torretours ("Tour operator in Bolivia"), encontrada el 2-12-2026 con el mismo nombre que la de Instagram; el dueño confirmó el 2026-12-13 que es suya.
  tiktok: 'https://www.tiktok.com/@torretours',
  tiktokLabel: '@torretours',
  youtube: '',
  // Ficha de La Torre Tours en Google Maps (la misma del mapa de la página de contacto de la web actual).
  google: 'https://www.google.com/maps?cid=8606442017252927679',
  // Dirección que se lee en la página de contacto; el enlace lleva a la ficha de Google Maps de arriba.
  // Es la que figura en esa ficha (2-12-2026): "Oficina A, Av. Regimiento Chichas 220, Tupiza".
  address: 'Av. Regimiento Chichas 220, Oficina A, Tupiza, Bolivia',
  // Fondo de los mapas de ruta de las fichas: "Calles", el mapa estándar de OpenStreetMap, que eligió el dueño.
  // Sus condiciones piden usar esta dirección exacta y mostrar el crédito visible con enlace. Para cambiar de proveedor, solo aquí.
  mapTiles: { url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', credit: '© OpenStreetMap', creditUrl: 'https://www.openstreetmap.org/copyright' },
  // Mapa de la página de contacto: el mismo que incrusta la web actual (ficha de La Torre Tours). {l} es el idioma de la página.
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3713.5822672322124!2d-65.72143698837662!3d-21.44565838022794!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x940729ab1628d88f%3A0x7770396a725b68bf!2sLa%20Torre%20Tours!5e0!3m2!1s{l}!2sbo!4v1683378250840!5m2!1s{l}!2sbo',
  // Medición: el mismo contenedor de Google Tag Manager de la web anterior (trae Google Analytics, el píxel de Meta y Google Ads).
  // No va escrito en las páginas: lo carga assets/js/consent.js, solo en el dominio real y solo si el visitante acepta las cookies.
  gtm: 'GTM-W4ZVQLQ',
  logo: '/assets/img/wp/Logo_LaTorre_transparente.svg',
  // Webs de los dos hoteles de la familia (página "Our hotels"). La clave es la de cada hotel en ui.js (hubs.hotels.list).
  hotels: { boutique: 'https://hotelboutiquelatorre.com/', hostal: 'https://latorrehostal.com/' },
  langs: [
    { code: 'en', prefix: '', label: 'English', short: 'EN', html: 'en', flag: '/assets/img/flags/en.svg' },
    { code: 'es', prefix: '/es', label: 'Español', short: 'ES', html: 'es', flag: '/assets/img/flags/es.svg' },
    { code: 'pt', prefix: '/pt', label: 'Português', short: 'PT', html: 'pt-BR', flag: '/assets/img/flags/pt.svg' },
    { code: 'fr', prefix: '/fr', label: 'Français', short: 'FR', html: 'fr', flag: '/assets/img/flags/fr.svg' },
    { code: 'it', prefix: '/it', label: 'Italiano', short: 'IT', html: 'it', flag: '/assets/img/flags/it.svg' },
  ],
  // Caja de precios de la ficha de tour. Dos variantes; se cambia aquí y se vuelve a generar el sitio.
  //   'levels': botones por nivel y, debajo, lo que distingue al nivel elegido
  //   'table':  tabla comparativa con todas las prestaciones y un visto por nivel
  priceBox: 'levels',
  // Nota de la empresa: total de reseñas en Google, TripAdvisor y Facebook (dato del dueño, 30-11-2026).
  rating: { value: 4.8, count: 2307 },
  // Widget de fotos de Instagram (LightWidget): el identificador que da su panel.
  lightwidget: '474db59fd4aa5b2bb8cb540d23bd9f01',
  // Widget de reseñas que ya usa la web actual.
  elfsight: '4c894d63-47e4-47c9-9a67-a2255dc3101a',
  // Hoja de precios publicada como CSV: tour, plan_key, price, badge.
  sheetCsv: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRba5ShjL2izTcH7Bl1-WMDDu1MIfzi6AXNQEVvp1L_9MtZzZuBX9TKPnQSL5ebaVwKHu9Zw5UJWTq-/pub?gid=0&single=true&output=csv',
};
