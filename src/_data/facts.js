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
      // Día 1: va de San Pablo de Lípez a Guadalupe por el mismo tramo que el día 2 desanda (4.719 m), así que su altura
      // máxima es la misma, 4.700 m, y no los 4.250 m de San Pablo que da el texto (corregido el 2026-12-04).
      { start: { en: '7:30 am', x: '07:30' }, altitude: 4700, night: 'Guadalupe / San Pablo de Lípez' },
      // Día 2 (desde el 2026-12-07 termina en Quetena; antes seguía hasta Polques): según el modelo de elevación SRTM, el camino
      // sube a unos 4.700 m entre Guadalupe y San Pablo (4.719).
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
      // Día 1: 4.700 m, como el día 2, porque pasa por el mismo tramo San Pablo–Guadalupe (corregido el 2026-12-04).
      { start: { en: '7:30 am', x: '07:30' }, altitude: 4700, night: 'Guadalupe / San Pablo de Lípez' },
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
  // por los géiseres Sol de Mañana. Altura máxima del día 3: la cumbre, 5.916 m (la cifra que aprobó el dueño el 2026-12-13; antes 5.868); día 4: los
  // géiseres (5.000 m, como en los demás tours). Día 2: el texto no la da; según el modelo de elevación SRTM, el camino de
  // Polques a Laguna Verde sube a unos 4.725 m pasando el Desierto Dalí (redondeado, 4.700).
  'salar-de-uyuni__5-days-tupiza-uyuni-licancabur': {
    meetTime: { en: '7:30 am', x: '07:30' },
    arriveTime: { en: '1:00 pm – 2:00 pm', x: '13:00 – 14:00' },
    days: [
      { start: { en: '7:30 am', x: '07:30' } },
      { altitude: 4700 },
      { start: { en: '3:00 am', x: '03:00' }, altitude: 5916 },
      { altitude: 5000 },
      { arrive: 'Uyuni', arriveTime: { en: '1:00 pm – 2:00 pm', x: '13:00 – 14:00' } },
    ],
  },
  // Tunupa: mismo día 1 que el tour de 4 días. Desde el 2026-12-07 (dueño) el día 4 es el salar, con noche en Coquesa, y el día 5
  // la subida al volcán y el cruce a Uyuni. Dueño, 2026-12-13: el día 4 sale temprano a ver el amanecer (no dio la hora: sin start);
  // el día 5 cruza el salar por el primer hotel de sal (museo) y las banderas, pasa por Colchani y el Cementerio de Trenes y llega a
  // Uyuni "alrededor de las 3-4pm".
  'salar-de-uyuni__5-days-tupiza-uyuni-tunupa': {
    meetTime: { en: '7:30 am', x: '07:30' },
    arriveTime: { en: '3:00 pm – 4:00 pm', x: '15:00 – 16:00' },
    days: [
      { start: { en: '7:30 am', x: '07:30' } },
      {}, {},
      {},
      { arrive: 'Uyuni', arriveTime: { en: '3:00 pm – 4:00 pm', x: '15:00 – 16:00' } },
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
      { start: { en: '5:30 – 6:00 am', x: '05:30 – 06:00' } },   // la misma salida de San Pedro que el tour de 3 días (dueño, 2026-12-09)
      {},
      { arrive: 'Uyuni', arriveTime: { en: '1:00 pm – 2:00 pm', x: '13:00 – 14:00' } },
    ],
  },
  // 3 días Uyuni–Uyuni (dueño, 2026-12-04): se puede empezar en Tupiza a las 7:00 (se viaja directo a Uyuni) o en Uyuni a
  // las 10:30; se llega de vuelta a Uyuni cerca de las 5 pm. El día 2 sale a las 7:30 (texto). Alturas máximas: las de
  // los mismos lugares en el tour de 4 días (salar, 3.650 m; ruta Candelaria–Laguna Colorada, 4.500 m; géiseres, 5.000 m).
  'salar-de-uyuni__3-days-uyuni-uyuni': {
    meets: [
      { place: 'Tupiza', time: { en: '7:00 am', x: '07:00' } },
      { place: 'Uyuni', time: { en: '10:30 am', x: '10:30' } },
    ],
    arriveTime: { en: '~5:00 pm', x: '~17:00' },
    days: [
      { start: { en: '7:00 am (Tupiza) or 10:30 am (Uyuni)', x: '07:00 (Tupiza) / 10:30 (Uyuni)' }, altitude: 3650 },
      { start: { en: '7:30 am', x: '07:30' }, altitude: 4500 },
      { altitude: 5000, arrive: 'Uyuni', arriveTime: { en: '~5:00 pm', x: '~17:00' } },
    ],
  },
  // 3 días Uyuni–San Pedro: los días 1 y 2 son los mismos que en 3 días Uyuni–Uyuni (salida desde Tupiza a las 7:00 o
  // desde Uyuni a las 10:30; día 2 a las 7:30). Llegada a San Pedro "around midday", según el texto del día 3.
  'salar-de-uyuni__3-days-uyuni-san-pedro': {
    meets: [
      { place: 'Tupiza', time: { en: '7:00 am', x: '07:00' } },
      { place: 'Uyuni', time: { en: '10:30 am', x: '10:30' } },
    ],
    arriveTime: { en: '~12:00 pm', x: '~12:00' },
    days: [
      { start: { en: '7:00 am (Tupiza) or 10:30 am (Uyuni)', x: '07:00 (Tupiza) / 10:30 (Uyuni)' }, altitude: 3650 },
      { start: { en: '7:30 am', x: '07:30' }, altitude: 4500 },
      { altitude: 5000, arrive: 'San Pedro de Atacama', arriveTime: { en: '~12:00 pm', x: '~12:00' } },
    ],
  },
  // 3 días San Pedro–Uyuni: salida de San Pedro entre las 5:30 y las 6:00 (dueño, 2026-12-09; antes de 6:00 a 7:00); el día 2
  // sale a las 7:30; llegada a Uyuni entre la 1 y las 2 pm. Las alturas de cada día ya vienen de tourDays.json.
  'salar-de-uyuni__3-days-san-pedro-uyuni': {
    meetTime: { en: '5:30 – 6:00 am', x: '05:30 – 06:00' },
    arriveTime: { en: '1:00 pm – 2:00 pm', x: '13:00 – 14:00' },
    days: [
      { start: { en: '5:30 – 6:00 am', x: '05:30 – 06:00' } },
      { start: { en: '7:30 am', x: '07:30' } },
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
  // Tours de La Paz (dueño, 2026-12-04): el city tour empieza a las 9:00 y termina cerca de las 4 pm; los dos tours de
  // 2 días salen de La Paz a las 9:00 el día 1 y terminan en La Paz entre las 4 y las 5 pm el día 2.
  'tours-in-la-paz__la-paz-city-tour': {
    meetTime: { en: '9:00 am', x: '09:00' },
    arriveTime: { en: '~4:00 pm', x: '~16:00' },
  },
  // Alturas máximas (pedido del dueño, 2026-12-04), del modelo de elevación SRTM: el paso de la carretera Tiquina–Copacabana
  // (4.270 m), que se cruza a la ida y a la vuelta; son los mismos días 9 y 10 del Altiplano Tour.
  'tours-in-la-paz__2-days-tiwanaku-and-lake-titicaca': {
    meetTime: { en: '9:00 am', x: '09:00' },
    arriveTime: { en: '4:00 pm – 5:00 pm', x: '16:00 – 17:00' },
    days: [
      { start: { en: '9:00 am', x: '09:00' }, altitude: 4250, night: 'Copacabana' },
      { altitude: 4250, arrive: 'La Paz', arriveTime: { en: '4:00 pm – 5:00 pm', x: '16:00 – 17:00' } },
    ],
  },
  // Altura máxima del día 1: 4.398 m cerca de Tomarapi, en el camino de Curahuara de Carangas a Sajama (modelo SRTM).
  'tours-in-la-paz__2-days-sajama-national-park': {
    meetTime: { en: '9:00 am', x: '09:00' },
    arriveTime: { en: '4:00 pm – 5:00 pm', x: '16:00 – 17:00' },
    days: [
      { start: { en: '9:00 am', x: '09:00' }, altitude: 4400, night: 'Sajama / Tomarapi' },
      { arrive: 'La Paz', arriveTime: { en: '4:00 pm – 5:00 pm', x: '16:00 – 17:00' } },
    ],
  },
  // Altiplano Tour (10 días): salida de Tupiza a las 7:30, como dice el itinerario PDF del dueño (10D9N Altiplano Tour) y como
  // en los demás tours que salen de Tupiza; las horas de los días 5 y 7 son las del texto del itinerario.
  // Dueño: el tour termina en La Paz entre las 4 y las 5 pm (2026-12-11; antes decía 3–4 pm y el texto del día 10, 4–5 pm); en Deluxe
  // las dos noches de Sajama son en Tomarapi (2026-12-04).
  'around-bolivia__10-days-tupiza-la-paz-altiplano-tour': {
    meetTime: { en: '7:30 am', x: '07:30' },
    arriveTime: { en: '4:00 pm – 5:00 pm', x: '16:00 – 17:00' },
    // Alturas máximas de los días 4, 5 y 7 a 10 (el texto no las da; pedido del dueño, 2026-12-04): del modelo de elevación
    // SRTM sobre la ruta del mapa, redondeadas. Día 4: 3.803 m en el camino de la orilla norte del salar a Garci Mendoza.
    // Día 5: 4.351 m entre Laguna Macaya y Sajama (un par de puntos de 4.370 m cerca de Sabaya caen en un tramo recto del
    // trazo). Día 7: 4.398 m cerca de Tomarapi. Día 8: El Alto, adonde sube el teleférico (4.103 m en el borde de la ciudad).
    // Días 9 y 10: 4.270 m en el paso de la carretera Tiquina–Copacabana (carretera de OpenStreetMap), que se cruza a la ida
    // y a la vuelta.
    days: [
      { start: { en: '7:30 am', x: '07:30' } },
      {}, {},
      { altitude: 3800 },
      { start: { en: '7:30 am', x: '07:30' }, altitude: 4350, night: 'Sajama / Tomarapi' },
      { night: 'Sajama / Tomarapi' },
      { start: { en: '8:00 am', x: '08:00' }, altitude: 4400 },
      { altitude: 4100 },
      { altitude: 4250 },
      { altitude: 4250, arrive: 'La Paz', arriveTime: { en: '4:00 pm – 5:00 pm', x: '16:00 – 17:00' } },
    ],
  },
  // Cities and Nature (10 días): salida de Tupiza a las 7:30 (itinerario PDF del dueño); el día 6 empieza a las 7:00 con el
  // tour a la mina (texto). El día 10 es el mismo del Altiplano Tour, así que lleva su hora de llegada (4–5 pm; dueño, 2026-12-11).
  // Alturas máximas de los días 5 a 10 (el texto no las da), del modelo de elevación SRTM, redondeadas. Día 5: 4.219 m en la
  // carretera Uyuni–Potosí. Día 6: las bocaminas del Cerro Rico están entre unos 4.200 y 4.350 m (Pailaviri 4.190 m, una
  // bocamina de OpenStreetMap a 4.321 m); se pone 4.300 m como aproximación.
  // Día 7 (entero en Sucre desde que el vuelo pasó a la mañana del día 8; dueño, 2026-12-04): el Parque Cretácico, 2.946 m.
  // Día 8: el vuelo aterriza en El Alto (4.061 m) y el teleférico sube a El Alto (4.103 m). Días 9 y 10: como en el Altiplano Tour.
  // El dueño dio por buena la altura de la mina (4.300 m) el 2026-12-04.
  'around-bolivia__10-days-tupiza-la-paz-cities-and-nature': {
    meetTime: { en: '7:30 am', x: '07:30' },
    arriveTime: { en: '4:00 pm – 5:00 pm', x: '16:00 – 17:00' },
    days: [
      { start: { en: '7:30 am', x: '07:30' } },
      {}, {}, {},
      { altitude: 4200 },
      { start: { en: '7:00 am', x: '07:00' }, altitude: 4300 },
      { altitude: 2950 },
      { altitude: 4100 },
      { altitude: 4250 },
      { altitude: 4250, arrive: 'La Paz', arriveTime: { en: '4:00 pm – 5:00 pm', x: '16:00 – 17:00' } },
    ],
  },
  // Explore Bolivia (18 días). Horas: las del texto (mina a las 7:00, salida de Huayllajara 7:30, de Garci Mendoza 7:30 y
  // de Sajama 8:00) y la salida de Tupiza de siempre (7:30). Alturas máximas (pedido del dueño, 2026-12-04), del modelo de
  // elevación SRTM sobre la ruta del mapa, redondeadas. Día 1: el aeropuerto de Alcantarí, donde aterriza el vuelo (3.117 m).
  // Día 2: Parque Cretácico (2.946 m). Día 3: 4.173 m al entrar a Potosí. Día 4: 4.345 m en la carretera al sur de Potosí
  // (la mina está a unos 4.300 m). Día 5: 3.112 m en el Cañón del Inca. Día 6: 4.719 m entre San Pablo de Lípez y Guadalupe
  // (como en el Full Lípez). Día 7: 4.606 m entre Relave y Laguna Celeste. Días 9 y 10: los del Full Lípez (días 4 y 5).
  // Días 11 a 16: los del Altiplano Tour (días 4 a 9). Día 17: Yumani, en lo alto de la Isla del Sol (3.983–3.994 m).
  // Día 18: el paso de la carretera Copacabana–Tiquina (4.270 m).
  // Dueño (2026-12-04): la hora de inicio depende de cuándo lleguen los clientes a Santa Cruz (no se pone hora); el tour
  // termina en La Paz cerca de las 4–5 pm; en Deluxe las dos noches de Sajama son en Tomarapi.
  // Dueño (2026-12-10): la noche en la Isla del Sol es a unos 3.990 m, sin decir en qué parte de la isla (nightAbout pone la "~").
  'around-bolivia__18-days-explore-bolivia': {
    arriveTime: { en: '4:00 pm – 5:00 pm', x: '16:00 – 17:00' },
    days: [
      { altitude: 3100 },
      { altitude: 2950 },
      { altitude: 4150 },
      { start: { en: '7:00 am', x: '07:00' }, altitude: 4350 },
      { altitude: 3100 },
      { start: { en: '7:30 am', x: '07:30' }, altitude: 4700 },
      { altitude: 4600 },
      {},
      { start: { en: '7:30 am', x: '07:30' }, altitude: 4650 },
      { altitude: 4250 },
      { altitude: 3800 },
      { start: { en: '7:30 am', x: '07:30' }, altitude: 4350, night: 'Sajama / Tomarapi' },
      { night: 'Sajama / Tomarapi' },
      { start: { en: '8:00 am', x: '08:00' }, altitude: 4400 },
      { altitude: 4100 },
      { altitude: 4250 },
      { altitude: 4000, nightAbout: true },
      { altitude: 4250, arrive: 'La Paz', arriveTime: { en: '4:00 pm – 5:00 pm', x: '16:00 – 17:00' } },
    ],
  },
  // Uyuni–Sajama–La Paz (dueño, 2026-12-04): se sale de Uyuni a las 7:00 y se cruza el salar hasta Garci Mendoza.
  'salar-de-uyuni__3-days-uyuni-la-paz-sajama': {
    // Punto más alto de la ruta, para la tarjeta "Altitude medication" de "What to bring" (el circuito del salar llega a 5.000 m;
    // este no): el mirador Huallaqueri del día 2, que es la altura máxima que da el itinerario.
    // Comprobado el 2026-12-04 con el modelo de elevación SRTM sobre la ruta del mapa: los días 1 y 3 no pasan de 4.398 m
    // (cerca de Tomarapi) y el punto del mirador da 4.405 m. El final de la línea de los géiseres da 4.792 m, pero ese
    // extremo (y la parada de los géiseres, puesta a mano por el dueño) cae en la ladera: el itinerario dice que desde los
    // géiseres se SUBE al mirador de 4.410 m, así que no cuenta.
    top: 4410,
    // Itinerario nuevo del dueño (2026-12-09): sale de Uyuni a las 8:30, duerme en Chipaya (o en Sabaya si el camino no está bien)
    // y en Sajama, y llega a La Paz entre las 5 y las 6 de la tarde.
    meetTime: { en: '8:30 am', x: '08:30' },
    arriveTime: { en: '5:00 – 6:00 pm', x: '17:00 – 18:00' },
    days: [
      // Alturas máximas: día 1, el primer mirador del Tunupa, 4.200 m, la altura que le da la ficha del Tunupa (el dueño, 2026-12-13: el
      // mirador de las momias es "su primer mirador"; el resto del día no pasa de 4.034 m según el modelo de elevación SRTM); día 2, 4.346 m entre el río Lauca y Sajama; día 3, el mirador Huallaqueri (4.410 m, del texto).
      { start: { en: '8:30 am', x: '08:30' }, altitude: 4200, night: 'Chipaya' },
      // Noche 2: Comfort en el hostal del pueblo de Sajama; Deluxe en el Ecolodge Tomarapi (dueño, 2026-12-04 y 2026-12-09).
      { altitude: 4350, night: 'Sajama / Tomarapi' },
      { altitude: 4410, arrive: 'La Paz', arriveTime: { en: '5:00 – 6:00 pm', x: '17:00 – 18:00' } },
    ],
  },
};
