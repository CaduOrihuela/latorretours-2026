// Datos fijos de la empresa. Lo que cambia con frecuencia (precios) vive en la hoja de cálculo.
export default {
  name: 'La Torre Tours',
  origin: 'https://latorretours-tupiza.com',
  since: 2004,
  email: 'latorretours@gmail.com',
  phone: '+591 26942633',
  phoneHref: 'tel:+59126942633',
  whatsapp: '59176751355',
  whatsappLabel: '+591 76751355',
  instagram: 'https://www.instagram.com/torretours/',
  instagramLabel: '@torretours',
  facebook: 'https://www.facebook.com/latorretours',
  facebookLabel: '@latorretours',
  logo: '/assets/img/wp/Logo_LaTorre_transparente.svg',
  langs: [
    { code: 'en', prefix: '', label: 'English', short: 'EN', html: 'en' },
    { code: 'es', prefix: '/es', label: 'Español', short: 'ES', html: 'es' },
    { code: 'pt', prefix: '/pt', label: 'Português', short: 'PT', html: 'pt-BR' },
  ],
  // Nota del tour de 4 días en Viator (incluye reseñas de TripAdvisor). Comprobada el 30-11-2026.
  rating: { value: '4.9', count: 138, source: 'Viator', date: '2026-11-30', url: 'https://www.viator.com/tours/Sucre/4-Day-Trip-from-Tupiza-to-Uyuni/d23958-51662P2' },
  // Widget de reseñas que ya usa la web actual.
  elfsight: '4c894d63-47e4-47c9-9a67-a2255dc3101a',
  // Hoja de precios publicada como CSV: tour, plan_key, price, badge.
  sheetCsv: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRba5ShjL2izTcH7Bl1-WMDDu1MIfzi6AXNQEVvp1L_9MtZzZuBX9TKPnQSL5ebaVwKHu9Zw5UJWTq-/pub?gid=0&single=true&output=csv',
};
