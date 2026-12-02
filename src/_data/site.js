// Datos fijos de la empresa. Lo que cambia con frecuencia (precios) vive en la hoja de cálculo.
export default {
  name: 'La Torre Tours',
  origin: 'https://latorretours-tupiza.com',
  since: 2004,
  sinceMonth: 5, // mayo: con esto se calculan los años que lleva operando
  email: 'latorretours@gmail.com',
  phone: '+591 26942633',
  phoneHref: 'tel:+59126942633',
  whatsapp: '59176751355',
  whatsappLabel: '+591 76751355',
  instagram: 'https://www.instagram.com/torretours/',
  instagramLabel: '@torretours',
  facebook: 'https://www.facebook.com/latorretours',
  facebookLabel: '@latorretours',
  // Redes del pie de página. Las que estén vacías no se muestran.
  tiktok: '',
  youtube: '',
  // Ficha de La Torre Tours en Google Maps (la misma del mapa de la página de contacto de la web actual).
  google: 'https://www.google.com/maps?cid=8606442017252927679',
  logo: '/assets/img/wp/Logo_LaTorre_transparente.svg',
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
