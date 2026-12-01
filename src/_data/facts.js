// Datos clave que la web actual no tiene y que el dueño ha dado para cada tour.
// Cada tour se identifica por su clave (la ruta con "__" en lugar de "/").
// Horas: "en" para inglés (am/pm) y "x" para el resto de idiomas (24 h).
// Para añadir otro tour, copia el bloque y cambia los valores; lo que no se ponga no se muestra.
export default {
  'salar-de-uyuni__4-days-tupiza-uyuni': {
    meetTime: { en: '07:30am', x: '07:30' },
    arriveTime: { en: '1:00pm – 2:00pm', x: '13:00 – 14:00' },
    distanceKm: 1300,
    days: [
      { start: { en: '07:30am', x: '07:30' }, altitude: 4250, night: 'Quetena', image: '/assets/img/wp/el_sillar-639.webp' },
      { altitude: 5000, nightNear: 'Laguna Colorada', image: '/assets/img/wp/laguna_colorada_2-639.webp' },
      { altitude: 4500, night: 'Candelaria', image: '/assets/img/wp/crazy_photo_salar_2-639.webp' },
      { altitude: 3650, arrive: 'Uyuni', arriveTime: { en: '1:00pm – 2:00pm', x: '13:00 – 14:00' }, image: '/assets/img/wp/crazy_photo_salar_4-639.webp' },
    ],
  },
};
