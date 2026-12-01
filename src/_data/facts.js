// Datos clave que la web actual no tiene y que el dueño ha dado para cada tour.
// Cada tour se identifica por su clave (la ruta con "__" en lugar de "/").
// Horas: "en" para inglés (am/pm) y "x" para el resto de idiomas (24 h).
// Para añadir otro tour, copia el bloque y cambia los valores; lo que no se ponga no se muestra.
export default {
  'salar-de-uyuni__4-days-tupiza-uyuni': {
    meetTime: { en: '7:30 am', x: '07:30' },
    arriveTime: { en: '1:00 pm – 2:00 pm', x: '13:00 – 14:00' },
    distanceKm: 1300,
    days: [
      { start: { en: '7:30 am', x: '07:30' }, altitude: 4250, night: 'Quetena' },
      { altitude: 5000, nightNear: 'Laguna Colorada' },
      { altitude: 4500, night: 'Candelaria' },
      { altitude: 3650, arrive: 'Uyuni', arriveTime: { en: '1:00 pm – 2:00 pm', x: '13:00 – 14:00' } },
    ],
  },
};
