// Datos clave que la web actual no tiene y que el dueño ha dado para cada tour.
// Cada tour se identifica por su clave (la ruta con "__" en lugar de "/").
// Horas: "en" para inglés (am/pm) y "x" para el resto de idiomas (24 h).
// Para añadir otro tour, copia el bloque y cambia los valores; lo que no se ponga no se muestra.
export default {
  'salar-de-uyuni__4-days-tupiza-uyuni': {
    meetTime: { en: '7:30 am', x: '07:30' },
    arriveTime: { en: '1:00 pm – 2:00 pm', x: '13:00 – 14:00' },
    distanceKm: 1300,
    // card: el bloque de cada día sobre el mapa de ruta (título y resumen; en: inglés, que vale para los demás idiomas
    // mientras no tengan el suyo). nightAlt: altura del lugar donde se duerme.
    // Quetena Chico 4,190 m (dato del dueño); Huayllajara (el refugio junto a Laguna Colorada) y Candelaria, del modelo
    // de elevación SRTM. La tabla común de alturas de las noches está en scripts/maps/alturas.json.
    days: [
      { start: { en: '7:30 am', x: '07:30' }, altitude: 4250, night: 'Quetena', nightAlt: 4190,
        card: { en: ['Tupiza → Quetena', 'Palala, El Sillar, Awanapampa, Ciudad del Encanto, San Antonio de Lípez'] } },
      { altitude: 5000, nightNear: 'Laguna Colorada', nightAlt: 4300,
        card: { en: ['Quetena → Huayllajara', 'Hot springs, Laguna Verde, Desierto Dalí, Sol de Mañana Geysers, Laguna Colorada'] } },
      { altitude: 4500, night: 'Candelaria', nightAlt: 3700,
        card: { en: ['Siloli Desert → Candelaria', 'Árbol de Piedra, Andean lagoons, Laguna Negra, Salar de Uyuni sunset'] } },
      { altitude: 3650, arrive: 'Uyuni', arriveTime: { en: '1:00 pm – 2:00 pm', x: '13:00 – 14:00' },
        card: { en: ['Salt Flat → Uyuni', 'Sunrise on the Salar, Incahuasi Island, Ojos de Agua, Train Cemetery'] } },
    ],
  },
  // Salida a las 7:30 como en el itinerario PDF del dueño (6D5N Tupiza–Celeste, mismo día 1); llegada según el texto del día 5.
  // Primera noche (dueño, 2026-12-03): Basic duerme en Guadalupe; Comfort, Comfort+ y Deluxe, en San Pablo de Lípez.
  'salar-de-uyuni__5-days-tupiza-uyuni-ciudad-de-roma-and-laguna-celeste': {
    meetTime: { en: '7:30 am', x: '07:30' },
    arriveTime: { en: '1:00 pm – 2:00 pm', x: '13:00 – 14:00' },
    days: [
      { start: { en: '7:30 am', x: '07:30' }, night: 'Guadalupe / San Pablo de Lípez' },
      // Día 2: el itinerario PDF del dueño solo da Laguna Hedionda Sur (4.532 m); según el modelo de elevación SRTM, el camino
      // sube a unos 4.700 m entre Guadalupe y San Pablo (4.719) y entre Quetena y Laguna Hedionda Sur (4.715).
      // (Entre Laguna Celeste y Quetena sale un pico de 5.054 m, pero ahí el trazo es una recta que cruza un cerro: no cuenta.)
      { altitude: 4700 },
      {}, {},
      { arrive: 'Uyuni', arriveTime: { en: '1:00 pm – 2:00 pm', x: '13:00 – 14:00' } },
    ],
  },
  // Mismo día 1 que el tour de 5 días con Laguna Celeste (salida 7:30; Basic duerme en Guadalupe, Comfort y Deluxe en
  // San Pablo de Lípez); llegada según el texto del día 6.
  'salar-de-uyuni__6-day-trip-tupiza-uyuni-full-lipez-tour': {
    meetTime: { en: '7:30 am', x: '07:30' },
    arriveTime: { en: '1:00 pm – 2:00 pm', x: '13:00 – 14:00' },
    days: [
      { start: { en: '7:30 am', x: '07:30' }, night: 'Guadalupe / San Pablo de Lípez' },
      // Alturas máximas de los días 2, 4 y 5: el texto no las da; salen del modelo de elevación SRTM sobre la ruta del mapa,
      // redondeadas. Día 2: 4.719 m entre Guadalupe y San Pablo (lo mismo que el día 2 del tour de 5 días con Laguna Celeste;
      // los picos de más de 4.750 m caen en tramos rectos del trazo que cruzan cerros). Día 4: 4.655 m al norte de Árbol de
      // Piedra, camino a Laguna Honda. Día 5: 4.249 m al sur de San Agustín.
      { altitude: 4700 }, {}, { altitude: 4650 }, { altitude: 4250 },
      { arrive: 'Uyuni', arriveTime: { en: '1:00 pm – 2:00 pm', x: '13:00 – 14:00' } },
    ],
  },
  // Mismo día 1 y mismo día final que el tour de 4 días (salida 7:30, llegada 1–2 pm); el día 2 sale hacia el Uturuncu
  // a las 4:30, según el texto del itinerario.
  'salar-de-uyuni__5-days-tupiza-uyuni-uturuncu': {
    meetTime: { en: '7:30 am', x: '07:30' },
    arriveTime: { en: '1:00 pm – 2:00 pm', x: '13:00 – 14:00' },
    days: [
      { start: { en: '7:30 am', x: '07:30' } },
      { start: { en: '4:30 am', x: '04:30' } },
      {}, {},
      { arrive: 'Uyuni', arriveTime: { en: '1:00 pm – 2:00 pm', x: '13:00 – 14:00' } },
    ],
  },
  // Licancabur: mismo día 1 y mismo día final que el tour de 4 días; el día 3 sale hacia el volcán a las 3:00 (texto).
  // Noches (dueño, 2026-12-03): Quetena, Cabañas (muy cerca del volcán), Polques y Candelaria; el día 4 sale de Polques
  // por los géiseres Sol de Mañana. Altura máxima del día 3: la cumbre, con el número que da el texto (5.868 m); día 4: los
  // géiseres (5.000 m, como en los demás tours). Día 2: el texto no la da; según el modelo de elevación SRTM, el camino de
  // Polques a Laguna Verde sube a unos 4.725 m pasando el Desierto Dalí (redondeado, 4.700).
  'salar-de-uyuni__5-days-tupiza-uyuni-licancabur': {
    meetTime: { en: '7:30 am', x: '07:30' },
    arriveTime: { en: '1:00 pm – 2:00 pm', x: '13:00 – 14:00' },
    days: [
      { start: { en: '7:30 am', x: '07:30' } },
      { altitude: 4700 },
      { start: { en: '3:00 am', x: '03:00' }, altitude: 5868 },
      { altitude: 5000 },
      { arrive: 'Uyuni', arriveTime: { en: '1:00 pm – 2:00 pm', x: '13:00 – 14:00' } },
    ],
  },
  // Tunupa: mismo día 1 que el tour de 4 días; el día 4 sale hacia el volcán a las 4:30 (texto).
  'salar-de-uyuni__5-days-tupiza-uyuni-tunupa': {
    meetTime: { en: '7:30 am', x: '07:30' },
    arriveTime: { en: '1:00 pm – 2:00 pm', x: '13:00 – 14:00' },
    days: [
      { start: { en: '7:30 am', x: '07:30' } },
      {}, {},
      { start: { en: '4:30 am', x: '04:30' } },
      { arrive: 'Uyuni', arriveTime: { en: '1:00 pm – 2:00 pm', x: '13:00 – 14:00' } },
    ],
  },
  // San Pedro de Atacama: mismo día 1 y mismo día final que el tour de 4 días; horas de los días 3 y 4 según el texto.
  // Alturas máximas de los días 2 y 3 (el texto no las da), del modelo de elevación SRTM sobre la ruta, redondeadas:
  // día 2, unos 4.700 m pasando el Desierto Dalí (el pico de 4.913 m cae en un tramo recto del trazo que cruza un cerro);
  // día 3, 4.427 m en el camino a los Géiseres del Tatio.
  'salar-de-uyuni__6-days-tupiza-san-pedro-atacama-uyuni': {
    meetTime: { en: '7:30 am', x: '07:30' },
    arriveTime: { en: '1:00 pm – 2:00 pm', x: '13:00 – 14:00' },
    days: [
      { start: { en: '7:30 am', x: '07:30' } },
      { altitude: 4700 },
      { start: { en: '5:30 am', x: '05:30' }, altitude: 4400 },
      { start: { en: '6:00 – 7:00 am', x: '06:00 – 07:00' } },
      {},
      { arrive: 'Uyuni', arriveTime: { en: '1:00 pm – 2:00 pm', x: '13:00 – 14:00' } },
    ],
  },
  // Tours de Tupiza: horas de salida de cada opción, según el texto de cada una.
  'tours-in-tupiza__jeep-tours-around-tupiza': {
    days: [
      { start: { en: '9:30 am or 2:30 pm', x: '09:30 / 14:30' } },
      { start: { en: '9:30 am or 2:30 pm', x: '09:30 / 14:30' } },
    ],
  },
  // Triatlón (dueño, 2026-12-04): empieza a las 9:30 y termina hacia las 16:30.
  'tours-in-tupiza__triathlon-in-tupiza': {
    meetTime: { en: '9:30 am', x: '09:30' },
    arriveTime: { en: '~4:30 pm', x: '~16:30' },
  },
  'tours-in-tupiza__horse-tours-around-tupiza': {
    days: [
      { start: { en: 'between 9:00 am and 3:00 pm', x: '09:00 – 15:00' } },
      { start: { en: 'between 9:00 am and 1:00 pm', x: '09:00 – 13:00' } },
      { start: { en: '9:00 or 10:00 am', x: '09:00 / 10:00' } },
    ],
  },
  // Tours nuevos: horas y noches tal como figuran en el itinerario del dueño.
  'tours-in-la-paz__2-days-tiwanaku-and-lake-titicaca': {
    days: [
      { night: 'Copacabana' },
      { arrive: 'La Paz' },
    ],
  },
  'tours-in-la-paz__2-days-sajama-national-park': {
    days: [
      { night: 'Sajama / Tomarapi' },
      { arrive: 'La Paz' },
    ],
  },
  'salar-de-uyuni__3-days-uyuni-la-paz-sajama': {
    arriveTime: { en: '~4:00 pm', x: '~16:00' },
    days: [
      { start: { en: '7:30 am', x: '07:30' }, night: 'Sajama' },
      { night: 'Sajama' },
      { start: { en: '8:00 am', x: '08:00' }, arrive: 'La Paz', arriveTime: { en: '~4:00 pm', x: '~16:00' } },
    ],
  },
};
