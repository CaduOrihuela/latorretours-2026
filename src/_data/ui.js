// Textos de interfaz en los cinco idiomas. El contenido de los tours no vive aquí: sale de content/.
// En las frases, {v} {n} {p} {t} {a} son huecos que rellenan las plantillas.
export default {
  en: {
    // tours es la entrada del menú que despliega todos los tours; all, el enlace "ver todos" de cada grupo en el teléfono.
    nav: { tours: 'Our tours', salar: 'Salar de Uyuni', tupiza: 'Tupiza', bolivia: 'Bolivia tailor-made', hotels: 'Our hotels', plan: 'FAQs', book: 'Book', menu: 'Menu', close: 'Close', contact: 'Contact', terms: 'Terms and conditions', privacy: 'Privacy policy', allSalar: 'All Salar de Uyuni tours', lang: 'Language' },
    origins: {
      tupiza: { name: 'Tupiza', nav: 'From Tupiza', title: 'Salar de Uyuni from Tupiza', lead: 'Routes that leave from Tupiza, cross the Lípez highlands, and finish on the salt flat.' },
      uyuni: { name: 'Uyuni', nav: 'From Uyuni', title: 'Salar de Uyuni from Uyuni', lead: 'Routes that leave from Uyuni and return there, continue to San Pedro de Atacama, or head north to La Paz.' },
      'san-pedro': { name: 'San Pedro de Atacama', nav: 'From San Pedro de Atacama', title: 'Salar de Uyuni from San Pedro de Atacama', lead: 'For travelers coming from Chile: the route that starts in San Pedro de Atacama.' },
    },
    tags: { standard: 'Standard', volcano: 'With volcano climb', long: 'Longer route' },
    c: { from: 'from', perPerson: 'per person', days: 'days', day: 'day', seeTour: 'See the tour', seeTours: 'See tours', routes: 'routes', route: 'route', readMore: 'Read more', home: 'Home', since: 'Local tour operator in Tupiza since 2004', back: 'Back' },
    home: {
      title: 'Salar de Uyuni tours from Tupiza, Uyuni, and San Pedro de Atacama',
      desc: 'Local tour operator in Tupiza since 2004. 4x4 tours to the Salar de Uyuni and the colored lagoons from Tupiza, Uyuni, or San Pedro de Atacama.',
      // Banner: h1Top es la línea pequeña de arriba (forma parte del título) y h1 es el eslogan de la empresa.
      h1Top: 'Salar de Uyuni tours from Tupiza', h1: 'Turning dreams into real stories to tell',
      lead: 'Shared or private trips of 3 to 18+ days across the colored lagoons, the geysers, the Uyuni salt flat, and the rest of Bolivia, with local guides and drivers.',
      // Cajitas del banner: el dato grande sale de site.js y aquí va lo que se lee debajo.
      stats: { since: 'year we started', reviews: 'reviews' },
      where: 'Where do you start?', originsTitle: 'Choose your starting point', starTitle: 'Our classic routes',
      // Botones: cta es el del banner (baja a "Choose your starting point"), want el de cada ruta clásica y check el de las tarjetas de "More with us".
      cta: 'Let’s plan my tour', want: 'I want this experience', check: 'Check these options',
      // Puntos de partida y por qué empezar en cada uno: una pestaña por lugar (la clave es la misma que en origins).
      // tab es el nombre corto de la pestaña (y del botón) y name el que va en el título. {p} es el lugar.
      whyFor: 'Why start in {p}', seeRoutes: 'Check routes from {p}',
      whys: {
        tupiza: { tab: 'Tupiza', name: 'Tupiza', items: [
          ['The salt flat comes last', 'Every route from Tupiza ends on the Salar de Uyuni, with sunset and sunrise on the salt to close the trip.'],
          ['Day one is already scenery', 'Quebrada de Palala, El Sillar, and Ciudad del Encanto, all on the way to the Lípez highlands.'],
          ['Fewer jeeps on the route', 'Only 10 to 15 companies run tours from Tupiza, and just two have daily departures. In Uyuni, more than 100 companies run the same circuit.'],
          ['Better timing at each stop', 'We reach Laguna Colorada between 2 and 4 p.m., when its red is at its strongest. Tours from Uyuni arrive at the end of the afternoon.'],
        ] },
        uyuni: { tab: 'Uyuni', name: 'Uyuni', items: [
          ['The shortest route', 'Three days are enough for the salt flat, the colored lagoons, and the geysers.'],
          ['The salt flat on day one', 'The Salar de Uyuni and Isla Incahuasi are the first day of the tour.'],
          ['Pickup where you are staying', 'We pick you up anywhere in Uyuni at 10:30 a.m. to start the tour.'],
          ['Two ways to finish', 'Return to Uyuni on day three, or cross the border and end in San Pedro de Atacama.'],
        ] },
        'san-pedro': { tab: 'San Pedro', name: 'San Pedro de Atacama', items: [
          ['Made for travelers coming from Chile', 'You leave San Pedro early in the morning and the tour starts as soon as you cross into Bolivia, around 9:30 a.m.'],
          ['Lagoons from the first hour', 'Laguna Blanca and Laguna Verde are the first stops, and you reach Laguna Colorada that same day.'],
          ['The salt flat comes last', 'Sunrise on the Salar de Uyuni is the final morning of the trip.'],
          ['No need to go back to Chile', 'The tour ends in Uyuni or Tupiza, so you keep traveling through Bolivia from there.'],
        ] },
      },
      instaTitle: 'Follow us on Instagram',
      // Franja de respiro entre "Our classic routes" y "More with us": una frase sobre una foto, con el botón de WhatsApp.
      // Un idioma sin esta frase no muestra la franja.
      pause: { title: 'Some places can’t be explained. They have to be crossed.' },
      moreTitle: 'More with us', tupizaTitle: 'A day in Tupiza', tupizaText: 'Jeep tours, horseback rides, and a jeep-horse-bike triathlon through the red canyons around town.',
      lapazTitle: 'Short trips from La Paz', lapazText: 'A full-day city tour, two days at Tiwanaku and Lake Titicaca, or two days in Sajama National Park.',
      boliviaTitle: 'Bolivia tailor-made', boliviaText: 'Private trips of 10 and 18 days across the Altiplano, colonial cities, and Lake Titicaca.',
    },
    salar: { title: 'Salar de Uyuni tours', desc: 'All our 4x4 routes to the Salar de Uyuni, grouped by where they start: Tupiza, Uyuni, or San Pedro de Atacama.', lead: '{n} routes, grouped by where you start.',
      // Bloques en que se reparten los tours de un origen con muchas rutas (Tupiza). La clave es el group de scripts/pages.mjs.
      groups: { classic: 'Classic and extended routes', volcano: 'With a volcano climb', atacama: 'Combined with San Pedro de Atacama' } },
    tour: {
      itinerary: 'Itinerary', route: 'Route', gallery: 'Photos', prices: 'Prices', shared: 'Shared tour', private: 'Private tour', travellers: 'Group size', total: 'Per person', book: 'Book this tour', ask: 'Ask on WhatsApp', seePrices: 'See prices',
      notIncluded: 'Not included', bring: 'What to bring', reviews: 'Reviews', more: 'More tours', map: 'Route map', photo: 'Photo',
      level: 'Choose your version', adds: 'What makes this version different', common: 'Included in every version', included: 'What is included', yes: 'included', no: 'not included',
      // Sección "Included": lo que traen todas las versiones. En la caja de precios cada versión muestra solo lo suyo.
      includedTitle: 'Included', includedLead: 'Every version of this tour comes with:', alsoIn: 'Also included in {v}', includedIn: 'Included in {v}', plusIncluded: 'Plus everything listed under Included', allIncluded: 'Everything included is listed under Included',
      meet: 'Meeting point', timeIn: '{t} in {p}', or: 'or', arriveIn: 'Arrival in {p}', endsIn: 'Ends in', distance: 'Total distance',
      dayStart: 'Departure {t}', maxAlt: 'Max altitude {a}', night: 'Overnight in {p}', nightNear: 'Overnight near {p}', arriveAt: 'Arrival in {p} {t}',
      // Bloques de día junto al mapa de ruta: altura del lugar donde se duerme o, el día que no se duerme en ruta, la del día
      // (corto, para que quepa en una línea del bloque).
      nightAt: 'Night at {a}', altAt: 'Altitude {a}',
      // Bajo los bloques de día: qué se puede hacer con ellos (swipe: en el teléfono, donde la fila se desliza; click: en computadora).
      dayHint: { swipe: 'Swipe to see every day, and tap one to see its route in more detail on the map above.', click: 'Click a day to see its route in more detail on the map above.', prev: 'Previous days', next: 'Next days' },
      // Tours de un día (Tupiza): los bloques son opciones, no días.
      optionHint: { swipe: 'Swipe to see every option, and tap one to see its route in more detail on the map above.', click: 'Click an option to see its route in more detail on the map above.' },
      // Botón de reserva según el tipo de tour elegido, y el submenú de la ficha.
      bookMode: { shared: 'Book this shared tour', private: 'Book this private tour' }, onThisPage: 'On this page',
      close: 'Close', prev: 'Previous photo', next: 'Next photo',
      // Mapa de ruta: qué significa cada ícono (va bajo el mapa y al tocar una parada).
      mapKey: { start: 'Start and end', sleep: 'Overnight stop', summit: 'Summit', town: 'Town on the way', stop: 'Stop' },
      // Tour sin precios cargados todavía: onRequest va donde iría el precio y onRequestText en la caja de precios.
      onRequest: 'Price on request', onRequestText: 'Tell us your travel dates and how many people are in your group, and we will send you the price on WhatsApp.',
    },
    // intro: frase bajo el título del bloque de reseñas; {y} son los años que lleva operando la empresa.
    rating: { title: 'What travelers say about us', line: '{v}/5 from {n} reviews', intro: 'In {y} years, we have learned that happy travelers start with a happy team. Our reviews show we are on the right track.' },
    hubs: {
      tupiza: { title: 'Tours in Tupiza', desc: 'Jeep, horse, and triathlon day tours through the canyons around Tupiza.', lead: 'Day tours through the red canyons around town. A good plan for the day before the salt flat.', arrive: 'How to get to Tupiza' },
      bolivia: { title: 'Bolivia tailor-made', desc: 'Private trips across Bolivia of 10 and 18 days: Altiplano, colonial cities, and Lake Titicaca.', lead: 'Longer private trips across the country, starting in La Paz, Sucre, Santa Cruz, or Tupiza.' },
      // Tours de La Paz. Los que ya tienen ficha salen solos (section lapaz en scripts/pages.mjs);
      // tours son los anunciados que todavía no la tienen: [nombre, duración].
      lapaz: {
        title: 'Tours in La Paz', desc: 'Short trips from La Paz: a full-day city tour, two days at Tiwanaku and Lake Titicaca, and two days in Sajama National Park.',
        lead: 'Short trips from La Paz: the city in one day, two days at Tiwanaku and Lake Titicaca, or two days in Sajama National Park. Write to us on WhatsApp for prices and dates.',
        soon: 'Coming soon', wa: 'Hi! I would like information about your tours from La Paz.',
        tours: [],
      },
      // Nuestros hoteles: un resumen de cada uno, tomado de su propia web (hotelboutiquelatorre.com y latorrehostal.com,
      // leídas el 2-12-2026), y un botón que lleva a ella. Sin precios ni puntuaciones, que cambian: eso se ve en cada web.
      // list: key es la clave de su web en site.js (hotels); kind, la etiqueta; stars, su categoría (dato del dueño);
      // text, el resumen; facts, los datos en lista; photos, las fotos del carrusel: [archivo en assets/img/hotels, pie de foto].
      // Las fotos son las de la web de cada hotel; el dueño pidió ponerlas aquí (2-12-2026).
      hotels: {
        title: 'Our hotels', desc: 'Our two places to stay in Tupiza: the four-star Hotel Boutique La Torre, with 16 themed rooms, and the three-star Hostal La Torre, the family home with 15 rooms.',
        lead: 'Two places to stay in Tupiza, both run by our family: a boutique hotel and the hostel where our story began.',
        wa: 'Hi! I would like information about your hotels.',
        visit: 'Visit the website', rates: 'Rates and booking on the hotel’s website.', starsLabel: '{n} stars',
        list: [
          {
            key: 'boutique', name: 'Hotel Boutique La Torre', kind: 'Boutique hotel', stars: 4,
            text: 'Sixteen themed rooms, each one a tribute to a landscape of the Bolivian Andes: Laguna Colorada, Laguna Verde, Laguna Amarilla, the Salar de Uyuni, and Tupiza itself, with a suite named after Butch Cassidy.',
            facts: [
              '5 Master Suites (42–54 m²) with a hydromassage bathtub',
              '11 Suites (30–39 m²)',
              'Central heating, smart TV, and minibar in every room',
              'Restaurant, rooftop bar and grill',
              'Pool and hot tub for guests only',
              'Reception open 24 hours, every day of the year',
            ],
            address: 'Av. Regimiento Chichas 229, Tupiza',
            photos: [['boutique_fachada', 'Facade'], ['boutique_master_suite', 'Master Suite · Laguna Amarilla'], ['boutique_suite', 'Suite · Laguna Colorada'], ['boutique_restaurante', 'Restaurant'], ['boutique_piscina', 'Pool and hot tub'], ['boutique_terraza', 'Rooftop bar and terrace']],
          },
          {
            key: 'hostal', name: 'Hostal La Torre', kind: 'Family hostel', stars: 3,
            text: 'The house where it all began. In 2004 our family opened its home in the center of Tupiza to travelers, and Torre Tours was born here soon after. It is still a family house, with breakfast every morning and a terrace facing the hills.',
            facts: [
              '15 rooms: single, twin, double, triple, and family',
              '13 rooms with a private bathroom and 2 with a shared bathroom',
              'Free Wi-Fi in every room',
              'Breakfast every morning, included depending on the rate',
              'Reception open 24 hours',
              '300 m from the main square, 400 m from the bus terminal, and 450 m from the train station',
            ],
            address: 'Avenida Chichas 220, Tupiza',
            photos: [['hostal_sala', 'Lounge'], ['hostal_habitacion', 'Twin room'], ['hostal_comedor', 'Breakfast room'], ['hostal_terraza', 'Terrace'], ['hostal_habitacion_2', 'Twin room']],
          },
        ],
      },
    },
    info: { 'how-to-arrive-tupiza': { title: 'How to get to Tupiza', desc: 'Buses and trains to Tupiza from La Paz, Villazón, Potosí, Sucre, and Tarija.' }, 'bassic-accommodation': { title: 'Basic accommodation on the route', desc: 'What the basic accommodation is like in Quetena, Polques, Huayllajara, Villamar, and Villa Candelaria.' }, 'terms-and-conditions': { title: 'Terms and conditions', desc: 'Booking, payment, and cancellation terms of La Torre Tours.' }, 'privacy-policy': { title: 'Privacy policy', desc: 'Privacy policy of La Torre Tours.' } },
    contact: { title: 'Contact', desc: 'Write or call La Torre Tours in Tupiza, Bolivia.', lead: 'We answer by WhatsApp, phone, and email.', email: 'Email', phone: 'Phone', whatsapp: 'WhatsApp', address: 'Address', mapTitle: 'La Torre Tours on Google Maps' },
    // faq: las preguntas de la landing del tour de 4 días. Cada una: q (pregunta), a (respuesta), list (puntos bajo la
    // respuesta), after (frase de cierre) y link (página a la que enlaza: los términos). Solo q y a son obligatorios.
    // La de cancelación no repite la de la landing ("hasta 48 horas antes", texto vetado): resume los términos del sitio.
    // Las temperaturas del clima son las que dio el dueño (2-12-2026).
    plan: {
      title: 'FAQs', desc: 'Answers to the most common questions about our Salar de Uyuni tours: altitude, weather, electricity, meals, vehicles, children, and cancellations.', lead: 'What you need to know before the tour.',
      faq: [
        { q: 'What about altitude sickness?', a: 'The tour reaches altitudes of up to 5,000 m. We carry oxygen for emergencies and recommend acclimatizing in Tupiza (2,950 m) for at least one day before the tour. Drinking coca tea helps, and our guides are trained to handle altitude-related problems.' },
        { q: 'What is the weather like?', a: 'It depends on the time of year:',
          list: [
            'January to March or April (rainy season): 10 to 15 °C during the day, and nights can drop to 0 °C. Some areas may be flooded.',
            'April and May: 10 to 15 °C during the day and about 5 °C at night.',
            'June to August: usually 5 to 10 °C during the day. Nights are normally between 0 and −15 °C and can drop to −25 °C.',
            'September to December: about 15 °C during the day and 5 °C at night.',
          ],
          after: 'Bring layers and warm clothing whatever the season.' },
        { q: 'Is there electricity to charge devices?', a: 'Most accommodations have limited electricity, usually available for a few hours in the evening. We recommend bringing a portable power bank. The hotels in the Deluxe option have full electricity.' },
        { q: 'What is the cancellation policy?', a: 'If you cancel more than 30 days before departure, we refund 100% of your deposit, less the bank fees for the transfer. From 8 to 30 days before departure, we keep 50% of the deposit. From 7 days to 1 day before, we keep the full deposit, and with less than 24 hours’ notice the full price of the tour is due.', link: '/terms-and-conditions/' },
        { q: 'Is the tour suitable for children?', a: 'Children over 6 years old can join the tour. However, because of the high altitude and the long drives, we recommend it for children over 10 who are comfortable with adventure travel.' },
        { q: 'What type of vehicle do you use?', a: 'We use Toyota Land Cruiser 4x4 vehicles, well maintained and equipped for the rugged terrain of the Bolivian Altiplano.' },
        { q: 'Why choose the 4-day route from Tupiza instead of the 3-day route from Uyuni?', a: 'The Tupiza route includes landscapes you do not see on the Uyuni route: the dramatic red canyons, Ciudad del Encanto, and the southern Lípez region. You also travel in the opposite direction from most groups, which means fewer crowds at the popular stops.' },
        { q: 'What meals are included?', a: 'All meals are included: breakfast, lunch, and dinner each day, plus snacks. Our cook prepares fresh meals along the route. Please tell us about any dietary requirements in advance.' },
      ],
    },
    wa: { generic: 'Hi! I would like information about your tours.', tour: 'Hi! I am interested in the tour "{t}". Could you help me with more information?', label: 'Chat on WhatsApp' },
    foot: { tagline: 'Local tour operator in Tupiza, Bolivia, since 2004.', rights: 'All rights reserved' },
  },

  es: {
    nav: { salar: 'Salar de Uyuni', tupiza: 'Tupiza', bolivia: 'Bolivia a medida', hotels: 'Nuestros hoteles', plan: 'FAQ', book: 'Reservar', menu: 'Menú', close: 'Cerrar', contact: 'Contacto', terms: 'Términos y condiciones', privacy: 'Política de privacidad', allSalar: 'Todos los tours al Salar de Uyuni', lang: 'Idioma' },
    origins: {
      tupiza: { name: 'Tupiza', nav: 'Desde Tupiza', title: 'Salar de Uyuni desde Tupiza', lead: 'Rutas que salen de Tupiza, cruzan el altiplano de Lípez y terminan en el salar.' },
      uyuni: { name: 'Uyuni', nav: 'Desde Uyuni', title: 'Salar de Uyuni desde Uyuni', lead: 'Rutas que salen de Uyuni y vuelven allí o siguen hasta San Pedro de Atacama.' },
      'san-pedro': { name: 'San Pedro de Atacama', nav: 'Desde San Pedro de Atacama', title: 'Salar de Uyuni desde San Pedro de Atacama', lead: 'Para quien viene de Chile: la ruta que empieza en San Pedro de Atacama.' },
    },
    tags: { standard: 'Estándar', volcano: 'Con ascenso a volcán', long: 'Ruta larga' },
    c: { from: 'desde', perPerson: 'por persona', days: 'días', day: 'día', seeTour: 'Ver el tour', seeTours: 'Ver tours', routes: 'rutas', route: 'ruta', readMore: 'Leer más', home: 'Inicio', since: 'Operadora local en Tupiza desde 2004', back: 'Volver' },
    home: {
      title: 'Tours al Salar de Uyuni desde Tupiza, Uyuni y San Pedro de Atacama',
      desc: 'Operadora local en Tupiza desde 2004. Tours en 4x4 al Salar de Uyuni y las lagunas de colores desde Tupiza, Uyuni o San Pedro de Atacama.',
      h1Top: 'Tours al Salar de Uyuni desde Tupiza', h1: 'Convertimos sueños en historias reales para contar',
      lead: 'Viajes compartidos o privados de 3 a 18 días o más por las lagunas de colores, los géiseres, el Salar de Uyuni y el resto de Bolivia, con guías y conductores locales.',
      stats: { since: 'año en que empezamos', reviews: 'reseñas' },
      where: '¿De dónde sales?', originsTitle: 'Elige tu punto de partida', starTitle: 'Nuestras rutas clásicas',
      cta: 'Planifiquemos mi tour', want: 'Quiero esta experiencia', check: 'Ver estas opciones',
      whyFor: 'Por qué empezar en {p}', seeRoutes: 'Ver rutas desde {p}',
      whys: {
        tupiza: { tab: 'Tupiza', name: 'Tupiza', items: [
          ['El salar queda para el final', 'Todas las rutas desde Tupiza terminan en el Salar de Uyuni, con atardecer y amanecer sobre la sal como cierre del viaje.'],
          ['El primer día ya es paisaje', 'Quebrada de Palala, El Sillar y Ciudad del Encanto, todo de camino al altiplano de Lípez.'],
          ['Menos jeeps en la ruta', 'Solo entre 10 y 15 empresas operan tours desde Tupiza, y apenas dos tienen salidas diarias. En Uyuni, más de 100 empresas hacen el mismo circuito.'],
          ['Mejor horario en cada parada', 'Llegamos a la Laguna Colorada entre las 2 y las 4 de la tarde, cuando su rojo es más intenso. Los tours desde Uyuni llegan al final de la tarde.'],
        ] },
        uyuni: { tab: 'Uyuni', name: 'Uyuni', items: [
          ['La ruta más corta', 'Tres días alcanzan para el salar, las lagunas de colores y los géiseres.'],
          ['El salar el primer día', 'El Salar de Uyuni y la Isla Incahuasi son el primer día del tour.'],
          ['Te recogemos donde te alojas', 'Te recogemos en cualquier punto de Uyuni a las 10:30 de la mañana para empezar el tour.'],
          ['Dos formas de terminar', 'Vuelve a Uyuni el tercer día, o cruza la frontera y termina en San Pedro de Atacama.'],
        ] },
        'san-pedro': { tab: 'San Pedro', name: 'San Pedro de Atacama', items: [
          ['Pensada para quien viene de Chile', 'Sales de San Pedro temprano por la mañana y el tour empieza apenas cruzas a Bolivia, alrededor de las 9:30.'],
          ['Lagunas desde la primera hora', 'Laguna Blanca y Laguna Verde son las primeras paradas, y ese mismo día llegas a la Laguna Colorada.'],
          ['El salar queda para el final', 'El amanecer en el Salar de Uyuni es la última mañana del viaje.'],
          ['No hace falta volver a Chile', 'El tour termina en Uyuni o en Tupiza, así que desde ahí sigues viajando por Bolivia.'],
        ] },
      },
      instaTitle: 'Síguenos en Instagram',
      pause: { title: 'Hay lugares que no se pueden explicar. Hay que cruzarlos.' },
      moreTitle: 'Más con nosotros', tupizaTitle: 'Un día en Tupiza', tupizaText: 'Tours en jeep, cabalgatas y un triatlón de jeep, caballo y bicicleta por los cañones rojos que rodean la ciudad.',
      lapazTitle: 'Viajes cortos desde La Paz', lapazText: 'Un city tour de día completo, dos días en Tiwanaku y el lago Titicaca, o dos días en el Parque Nacional Sajama.',
      boliviaTitle: 'Bolivia a medida', boliviaText: 'Viajes privados de 10 y 18 días por el Altiplano, las ciudades coloniales y el lago Titicaca.',
    },
    salar: { title: 'Tours al Salar de Uyuni', desc: 'Todas nuestras rutas en 4x4 al Salar de Uyuni, agrupadas según dónde empiezan: Tupiza, Uyuni o San Pedro de Atacama.', lead: '{n} rutas, agrupadas según dónde empiezas.' },
    tour: {
      itinerary: 'Itinerario', route: 'Ruta', gallery: 'Fotos', prices: 'Precios', shared: 'Tour compartido', private: 'Tour privado', travellers: 'Número de personas', total: 'Por persona', book: 'Reservar este tour', ask: 'Preguntar por WhatsApp', seePrices: 'Ver precios',
      notIncluded: 'No incluido', bring: 'Qué llevar', reviews: 'Reseñas', more: 'Más tours', map: 'Mapa de la ruta', photo: 'Foto',
      level: 'Elige tu versión', adds: 'Lo que distingue a esta versión', common: 'Incluido en todas las versiones', included: 'Qué incluye', yes: 'incluido', no: 'no incluido',
      includedTitle: 'Incluido', includedLead: 'Todas las versiones de este tour incluyen:', alsoIn: 'También incluido en {v}', includedIn: '{v}: incluye', plusIncluded: 'Más todo lo que figura en Incluido', allIncluded: 'Todo lo incluido figura en la sección Incluido',
      nightAt: 'Noche a {a}', altAt: 'Altura {a}',
      dayHint: { swipe: 'Desliza para ver todos los días y toca uno para ver su ruta con más detalle en el mapa de arriba.', click: 'Haz clic en un día para ver su ruta con más detalle en el mapa de arriba.', prev: 'Días anteriores', next: 'Días siguientes' },
      optionHint: { swipe: 'Desliza para ver todas las opciones y toca una para ver su ruta con más detalle en el mapa de arriba.', click: 'Haz clic en una opción para ver su ruta con más detalle en el mapa de arriba.' },
      bookMode: { shared: 'Reservar este tour compartido', private: 'Reservar este tour privado' }, onThisPage: 'En esta página',
      mapKey: { start: 'Inicio y fin', sleep: 'Lugar donde se duerme', summit: 'Cumbre', town: 'Pueblo de paso', stop: 'Parada' },
      onRequest: 'Precio a consultar', onRequestText: 'Cuéntanos tus fechas de viaje y cuántas personas son, y te enviamos el precio por WhatsApp.',
      meet: 'Punto de encuentro', timeIn: '{t} en {p}', or: 'o', arriveIn: 'Llegada a {p}', endsIn: 'Termina en', distance: 'Distancia total',
      dayStart: 'Salida {t}', maxAlt: 'Altura máx. {a}', night: 'Noche en {p}', nightNear: 'Noche cerca de {p}', arriveAt: 'Llegada a {p} {t}',
      close: 'Cerrar', prev: 'Foto anterior', next: 'Foto siguiente',
    },
    rating: { title: 'Lo que dicen los viajeros sobre nosotros', line: '{v}/5 en {n} reseñas de Google, TripAdvisor y Facebook', intro: 'En {y} años aprendimos que los viajeros felices empiezan con un equipo feliz. Nuestras reseñas muestran que vamos por buen camino.' },
    hubs: {
      tupiza: { title: 'Tours en Tupiza', desc: 'Tours de un día en jeep, a caballo y triatlón por los cañones de Tupiza.', lead: 'Tours de un día por los cañones rojos que rodean la ciudad. Un buen plan para el día antes del salar.', arrive: 'Cómo llegar a Tupiza' },
      bolivia: { title: 'Bolivia a medida', desc: 'Viajes privados por Bolivia de 10 y 18 días: Altiplano, ciudades coloniales y lago Titicaca.', lead: 'Viajes privados más largos por el país, saliendo de Tupiza.' },
    },
    info: { 'how-to-arrive-tupiza': { title: 'Cómo llegar a Tupiza', desc: 'Buses y trenes a Tupiza desde La Paz, Villazón, Potosí, Sucre y Tarija.' }, 'bassic-accommodation': { title: 'Hospedaje básico en la ruta', desc: 'Cómo es el hospedaje básico en Quetena, Polques, Huayllajara, Villamar y Villa Candelaria.' }, 'terms-and-conditions': { title: 'Términos y condiciones', desc: 'Condiciones de reserva, pago y cancelación de La Torre Tours.' }, 'privacy-policy': { title: 'Política de privacidad', desc: 'Política de privacidad de La Torre Tours.' } },
    contact: { title: 'Contacto', desc: 'Escribe o llama a La Torre Tours en Tupiza, Bolivia.', lead: 'Respondemos por WhatsApp, teléfono y correo.', email: 'Correo', phone: 'Teléfono', whatsapp: 'WhatsApp' },
    plan: { title: 'Preguntas frecuentes', desc: 'Cómo llegar a Tupiza, cómo es el hospedaje, qué no está incluido y qué llevar.', lead: 'Lo que conviene saber antes del tour.', bringNote: 'Para el tour de 4 días de Tupiza a Uyuni.' },
    wa: { generic: '¡Hola! Quisiera información sobre sus tours.', tour: '¡Hola! Me interesa el tour "{t}". ¿Me pueden dar más información?', label: 'Escríbenos por WhatsApp' },
    foot: { tagline: 'Operadora local en Tupiza, Bolivia, desde 2004.', rights: 'Todos los derechos reservados' },
  },

  pt: {
    nav: { salar: 'Salar de Uyuni', tupiza: 'Tupiza', bolivia: 'Bolívia sob medida', hotels: 'Nossos hotéis', plan: 'FAQ', book: 'Reservar', menu: 'Menu', close: 'Fechar', contact: 'Contato', terms: 'Termos e condições', privacy: 'Política de privacidade', allSalar: 'Todos os tours ao Salar de Uyuni', lang: 'Idioma' },
    origins: {
      tupiza: { name: 'Tupiza', nav: 'Saindo de Tupiza', title: 'Salar de Uyuni saindo de Tupiza', lead: 'Roteiros que saem de Tupiza, cruzam o altiplano de Lípez e terminam no salar.' },
      uyuni: { name: 'Uyuni', nav: 'Saindo de Uyuni', title: 'Salar de Uyuni saindo de Uyuni', lead: 'Roteiros que saem de Uyuni e voltam para lá ou seguem até San Pedro de Atacama.' },
      'san-pedro': { name: 'San Pedro de Atacama', nav: 'Saindo de San Pedro de Atacama', title: 'Salar de Uyuni saindo de San Pedro de Atacama', lead: 'Para quem vem do Chile: o roteiro que começa em San Pedro de Atacama.' },
    },
    tags: { standard: 'Padrão', volcano: 'Com subida a vulcão', long: 'Roteiro longo' },
    c: { from: 'a partir de', perPerson: 'por pessoa', days: 'dias', day: 'dia', seeTour: 'Ver o tour', seeTours: 'Ver tours', routes: 'roteiros', route: 'roteiro', readMore: 'Saiba mais', home: 'Início', since: 'Operadora local em Tupiza desde 2004', back: 'Voltar' },
    home: {
      title: 'Tours ao Salar de Uyuni saindo de Tupiza, Uyuni e San Pedro de Atacama',
      desc: 'Operadora local em Tupiza desde 2004. Tours em 4x4 ao Salar de Uyuni e às lagoas coloridas saindo de Tupiza, Uyuni ou San Pedro de Atacama.',
      h1Top: 'Tours ao Salar de Uyuni saindo de Tupiza', h1: 'Transformamos sonhos em histórias reais para contar',
      lead: 'Viagens compartilhadas ou privativas de 3 a 18 dias ou mais pelas lagoas coloridas, pelos gêiseres, pelo Salar de Uyuni e pelo resto da Bolívia, com guias e motoristas locais.',
      stats: { since: 'ano em que começamos', reviews: 'avaliações' },
      where: 'De onde você sai?', originsTitle: 'Escolha seu ponto de partida', starTitle: 'Nossos roteiros clássicos',
      cta: 'Vamos planejar meu tour', want: 'Quero esta experiência', check: 'Ver estas opções',
      whyFor: 'Por que começar em {p}', seeRoutes: 'Ver roteiros saindo de {p}',
      whys: {
        tupiza: { tab: 'Tupiza', name: 'Tupiza', items: [
          ['O salar fica para o final', 'Todos os roteiros saindo de Tupiza terminam no Salar de Uyuni, com pôr do sol e nascer do sol sobre o sal para fechar a viagem.'],
          ['O primeiro dia já é paisagem', 'Quebrada de Palala, El Sillar e Ciudad del Encanto, tudo no caminho para o altiplano de Lípez.'],
          ['Menos jipes no roteiro', 'Só de 10 a 15 empresas operam tours saindo de Tupiza, e apenas duas têm saídas diárias. Em Uyuni, mais de 100 empresas fazem o mesmo circuito.'],
          ['Melhor horário em cada parada', 'Chegamos à Laguna Colorada entre 14h e 16h, quando o vermelho está mais intenso. Os tours saindo de Uyuni chegam no fim da tarde.'],
        ] },
        uyuni: { tab: 'Uyuni', name: 'Uyuni', items: [
          ['O roteiro mais curto', 'Três dias bastam para o salar, as lagoas coloridas e os gêiseres.'],
          ['O salar no primeiro dia', 'O Salar de Uyuni e a Isla Incahuasi são o primeiro dia do tour.'],
          ['Buscamos você na sua hospedagem', 'Buscamos você em qualquer ponto de Uyuni às 10h30 para começar o tour.'],
          ['Duas formas de terminar', 'Volte a Uyuni no terceiro dia, ou cruze a fronteira e termine em San Pedro de Atacama.'],
        ] },
        'san-pedro': { tab: 'San Pedro', name: 'San Pedro de Atacama', items: [
          ['Feito para quem vem do Chile', 'Você sai de San Pedro de manhã cedo e o tour começa assim que cruza para a Bolívia, por volta das 9h30.'],
          ['Lagoas desde a primeira hora', 'Laguna Blanca e Laguna Verde são as primeiras paradas, e no mesmo dia você chega à Laguna Colorada.'],
          ['O salar fica para o final', 'O nascer do sol no Salar de Uyuni é a última manhã da viagem.'],
          ['Não precisa voltar ao Chile', 'O tour termina em Uyuni ou em Tupiza, e de lá você segue viagem pela Bolívia.'],
        ] },
      },
      instaTitle: 'Siga a gente no Instagram',
      pause: { title: 'Alguns lugares não dá para explicar. É preciso atravessá-los.' },
      moreTitle: 'Mais com a gente', tupizaTitle: 'Um dia em Tupiza', tupizaText: 'Passeios de jipe, cavalgadas e um triatlo de jipe, cavalo e bicicleta pelos cânions vermelhos ao redor da cidade.',
      lapazTitle: 'Viagens curtas saindo de La Paz', lapazText: 'Um city tour de dia inteiro, dois dias em Tiwanaku e no lago Titicaca, ou dois dias no Parque Nacional Sajama.',
      boliviaTitle: 'Bolívia sob medida', boliviaText: 'Viagens privativas de 10 e 18 dias pelo Altiplano, cidades coloniais e lago Titicaca.',
    },
    salar: { title: 'Tours ao Salar de Uyuni', desc: 'Todos os nossos roteiros em 4x4 ao Salar de Uyuni, agrupados por onde começam: Tupiza, Uyuni ou San Pedro de Atacama.', lead: '{n} roteiros, agrupados por onde você começa.' },
    tour: {
      itinerary: 'Itinerário', route: 'Rota', gallery: 'Fotos', prices: 'Preços', shared: 'Tour compartilhado', private: 'Tour privativo', travellers: 'Número de pessoas', total: 'Por pessoa', book: 'Reservar este tour', ask: 'Perguntar pelo WhatsApp', seePrices: 'Ver preços',
      notIncluded: 'Não incluído', bring: 'O que levar', reviews: 'Avaliações', more: 'Mais tours', map: 'Mapa da rota', photo: 'Foto',
      level: 'Escolha sua versão', adds: 'O que diferencia esta versão', common: 'Incluído em todas as versões', included: 'O que inclui', yes: 'incluído', no: 'não incluído',
      includedTitle: 'Incluído', includedLead: 'Todas as versões deste tour incluem:', alsoIn: 'Também incluído no {v}', includedIn: '{v}: inclui', plusIncluded: 'Mais tudo o que está em Incluído', allIncluded: 'Tudo o que está incluído aparece na seção Incluído',
      nightAt: 'Noite a {a}', altAt: 'Altitude {a}',
      dayHint: { swipe: 'Deslize para ver todos os dias e toque em um para ver a rota com mais detalhes no mapa acima.', click: 'Clique em um dia para ver a rota com mais detalhes no mapa acima.', prev: 'Dias anteriores', next: 'Próximos dias' },
      optionHint: { swipe: 'Deslize para ver todas as opções e toque em uma para ver a rota com mais detalhes no mapa acima.', click: 'Clique em uma opção para ver a rota com mais detalhes no mapa acima.' },
      bookMode: { shared: 'Reservar este tour compartilhado', private: 'Reservar este tour privativo' }, onThisPage: 'Nesta página',
      mapKey: { start: 'Início e fim', sleep: 'Local de pernoite', summit: 'Cume', town: 'Vilarejo no caminho', stop: 'Parada' },
      onRequest: 'Preço sob consulta', onRequestText: 'Conte-nos as datas da viagem e quantas pessoas são, e enviaremos o preço pelo WhatsApp.',
      meet: 'Ponto de encontro', timeIn: '{t} em {p}', or: 'ou', arriveIn: 'Chegada a {p}', endsIn: 'Termina em', distance: 'Distância total',
      dayStart: 'Saída {t}', maxAlt: 'Altitude máx. {a}', night: 'Noite em {p}', nightNear: 'Noite perto de {p}', arriveAt: 'Chegada a {p} {t}',
      close: 'Fechar', prev: 'Foto anterior', next: 'Próxima foto',
    },
    rating: { title: 'O que os viajantes dizem sobre nós', line: '{v}/5 em {n} avaliações no Google, TripAdvisor e Facebook', intro: 'Em {y} anos, aprendemos que viajantes felizes começam com uma equipe feliz. Nossas avaliações mostram que estamos no caminho certo.' },
    hubs: {
      tupiza: { title: 'Passeios em Tupiza', desc: 'Passeios de um dia de jipe, a cavalo e triatlo pelos cânions de Tupiza.', lead: 'Passeios de um dia pelos cânions vermelhos ao redor da cidade. Um bom plano para o dia antes do salar.', arrive: 'Como chegar a Tupiza' },
      bolivia: { title: 'Bolívia sob medida', desc: 'Viagens privativas pela Bolívia de 10 e 18 dias: Altiplano, cidades coloniais e lago Titicaca.', lead: 'Viagens privativas mais longas pelo país, saindo de Tupiza.' },
    },
    info: { 'how-to-arrive-tupiza': { title: 'Como chegar a Tupiza', desc: 'Ônibus e trens para Tupiza saindo de La Paz, Villazón, Potosí, Sucre e Tarija.' }, 'bassic-accommodation': { title: 'Hospedagem básica no roteiro', desc: 'Como é a hospedagem básica em Quetena, Polques, Huayllajara, Villamar e Villa Candelaria.' }, 'terms-and-conditions': { title: 'Termos e condições', desc: 'Condições de reserva, pagamento e cancelamento da La Torre Tours.' }, 'privacy-policy': { title: 'Política de privacidade', desc: 'Política de privacidade da La Torre Tours.' } },
    contact: { title: 'Contato', desc: 'Escreva ou ligue para a La Torre Tours em Tupiza, Bolívia.', lead: 'Respondemos por WhatsApp, telefone e e-mail.', email: 'E-mail', phone: 'Telefone', whatsapp: 'WhatsApp' },
    plan: { title: 'Perguntas frequentes', desc: 'Como chegar a Tupiza, como é a hospedagem, o que não está incluído e o que levar.', lead: 'O que vale saber antes do tour.', bringNote: 'Para o tour de 4 dias de Tupiza a Uyuni.' },
    wa: { generic: 'Olá! Gostaria de informações sobre os tours.', tour: 'Olá! Tenho interesse no tour "{t}". Podem me passar mais informações?', label: 'Fale pelo WhatsApp' },
    foot: { tagline: 'Operadora local em Tupiza, Bolívia, desde 2004.', rights: 'Todos os direitos reservados' },
  },

  fr: {
    nav: { salar: 'Salar d’Uyuni', tupiza: 'Tupiza', bolivia: 'Bolivie sur mesure', hotels: 'Nos hôtels', plan: 'FAQ', book: 'Réserver', menu: 'Menu', close: 'Fermer', contact: 'Contact', terms: 'Conditions générales', privacy: 'Politique de confidentialité', allSalar: 'Tous les circuits au Salar d’Uyuni', lang: 'Langue' },
    origins: {
      tupiza: { name: 'Tupiza', nav: 'Au départ de Tupiza', title: 'Salar d’Uyuni au départ de Tupiza', lead: 'Des itinéraires qui partent de Tupiza, traversent les hauts plateaux du Lípez et se terminent sur le salar.' },
      uyuni: { name: 'Uyuni', nav: 'Au départ d’Uyuni', title: 'Salar d’Uyuni au départ d’Uyuni', lead: 'Des itinéraires qui partent d’Uyuni et y reviennent ou continuent jusqu’à San Pedro de Atacama.' },
      'san-pedro': { name: 'San Pedro de Atacama', nav: 'Au départ de San Pedro de Atacama', title: 'Salar d’Uyuni au départ de San Pedro de Atacama', lead: 'Pour les voyageurs qui arrivent du Chili : l’itinéraire qui commence à San Pedro de Atacama.' },
    },
    tags: { standard: 'Standard', volcano: 'Avec ascension de volcan', long: 'Itinéraire long' },
    c: { from: 'à partir de', perPerson: 'par personne', days: 'jours', day: 'jour', seeTour: 'Voir le circuit', seeTours: 'Voir les circuits', routes: 'itinéraires', route: 'itinéraire', readMore: 'En savoir plus', home: 'Accueil', since: 'Agence locale à Tupiza depuis 2004', back: 'Retour' },
    home: {
      title: 'Circuits au Salar d’Uyuni au départ de Tupiza, Uyuni et San Pedro de Atacama',
      desc: 'Agence locale à Tupiza depuis 2004. Circuits en 4x4 au Salar d’Uyuni et aux lagunes colorées au départ de Tupiza, Uyuni ou San Pedro de Atacama.',
      h1Top: 'Circuits au Salar d’Uyuni au départ de Tupiza', h1: 'Transformer les rêves en histoires vraies à raconter',
      lead: 'Circuits partagés ou privés de 3 à 18 jours et plus à travers les lagunes colorées, les geysers, le Salar d’Uyuni et le reste de la Bolivie, avec des guides et des chauffeurs locaux.',
      stats: { since: 'année de nos débuts', reviews: 'avis' },
      where: 'D’où partez-vous ?', originsTitle: 'Choisissez votre point de départ', starTitle: 'Nos itinéraires classiques',
      cta: 'Planifions mon circuit', want: 'Je veux vivre cette expérience', check: 'Voir ces options',
      whyFor: 'Pourquoi partir de {p}', seeRoutes: 'Voir les itinéraires au départ de {p}',
      whys: {
        tupiza: { tab: 'Tupiza', name: 'Tupiza', items: [
          ['Le salar pour la fin', 'Tous les itinéraires au départ de Tupiza se terminent sur le Salar d’Uyuni, avec le coucher et le lever du soleil sur le sel pour clore le voyage.'],
          ['Des paysages dès le premier jour', 'Quebrada de Palala, El Sillar et Ciudad del Encanto, le tout sur la route des hauts plateaux du Lípez.'],
          ['Moins de jeeps sur la route', 'Seules 10 à 15 agences proposent des circuits au départ de Tupiza, et deux seulement ont des départs quotidiens. À Uyuni, plus de 100 agences font le même circuit.'],
          ['De meilleurs horaires à chaque étape', 'Nous arrivons à la Laguna Colorada entre 14 h et 16 h, quand son rouge est le plus intense. Les circuits au départ d’Uyuni y arrivent en fin d’après-midi.'],
        ] },
        uyuni: { tab: 'Uyuni', name: 'Uyuni', title: 'Pourquoi partir d’Uyuni', cta: 'Voir les itinéraires au départ d’Uyuni', items: [
          ['L’itinéraire le plus court', 'Trois jours suffisent pour le salar, les lagunes colorées et les geysers.'],
          ['Le salar dès le premier jour', 'Le Salar d’Uyuni et l’Isla Incahuasi occupent la première journée du circuit.'],
          ['Prise en charge à votre hébergement', 'Nous venons vous chercher n’importe où à Uyuni à 10 h 30 pour commencer le circuit.'],
          ['Deux façons de terminer', 'Retour à Uyuni le troisième jour, ou passage de la frontière et fin à San Pedro de Atacama.'],
        ] },
        'san-pedro': { tab: 'San Pedro', name: 'San Pedro de Atacama', items: [
          ['Pensé pour les voyageurs qui arrivent du Chili', 'Vous quittez San Pedro tôt le matin et le circuit commence dès votre entrée en Bolivie, vers 9 h 30.'],
          ['Des lagunes dès la première heure', 'La Laguna Blanca et la Laguna Verde sont les premiers arrêts, et vous atteignez la Laguna Colorada le jour même.'],
          ['Le salar pour la fin', 'Le lever du soleil sur le Salar d’Uyuni est la dernière matinée du voyage.'],
          ['Pas besoin de retourner au Chili', 'Le circuit se termine à Uyuni ou à Tupiza, et vous poursuivez votre voyage en Bolivie à partir de là.'],
        ] },
      },
      instaTitle: 'Suivez-nous sur Instagram',
      pause: { title: 'Certains lieux ne s’expliquent pas. Il faut les traverser.' },
      moreTitle: 'À découvrir aussi', tupizaTitle: 'Une journée à Tupiza', tupizaText: 'Excursions en jeep, balades à cheval et un triathlon jeep, cheval et vélo dans les canyons rouges autour de la ville.',
      lapazTitle: 'Courts séjours au départ de La Paz', lapazText: 'Une visite de la ville sur une journée, deux jours à Tiwanaku et au lac Titicaca, ou deux jours dans le parc national Sajama.',
      boliviaTitle: 'Bolivie sur mesure', boliviaText: 'Voyages privés de 10 et 18 jours à travers l’Altiplano, les villes coloniales et le lac Titicaca.',
    },
    salar: { title: 'Circuits au Salar d’Uyuni', desc: 'Tous nos itinéraires en 4x4 au Salar d’Uyuni, regroupés selon leur point de départ : Tupiza, Uyuni ou San Pedro de Atacama.', lead: '{n} itinéraires, regroupés selon votre point de départ.' },
    tour: {
      itinerary: 'Itinéraire', route: 'Parcours', gallery: 'Photos', prices: 'Tarifs', shared: 'Circuit partagé', private: 'Circuit privé', travellers: 'Nombre de personnes', total: 'Par personne', book: 'Réserver ce circuit', ask: 'Demander sur WhatsApp', seePrices: 'Voir les tarifs',
      notIncluded: 'Non inclus', bring: 'À emporter', reviews: 'Avis', more: 'Autres circuits', map: 'Carte du parcours', photo: 'Photo',
      level: 'Choisissez votre version', adds: 'Ce qui distingue cette version', common: 'Inclus dans toutes les versions', included: 'Ce qui est inclus', yes: 'inclus', no: 'non inclus',
      includedTitle: 'Inclus', includedLead: 'Toutes les versions de ce circuit comprennent :', alsoIn: 'Également inclus en {v}', includedIn: '{v} : comprend', plusIncluded: 'En plus de tout ce qui figure dans Inclus', allIncluded: 'Tout ce qui est inclus figure dans la section Inclus',
      nightAt: 'Nuit à {a}', altAt: 'Altitude {a}',
      dayHint: { swipe: 'Faites défiler pour voir tous les jours et touchez-en un pour voir son parcours plus en détail sur la carte ci-dessus.', click: 'Cliquez sur un jour pour voir son parcours plus en détail sur la carte ci-dessus.', prev: 'Jours précédents', next: 'Jours suivants' },
      optionHint: { swipe: 'Faites défiler pour voir toutes les options et touchez-en une pour voir son parcours plus en détail sur la carte ci-dessus.', click: 'Cliquez sur une option pour voir son parcours plus en détail sur la carte ci-dessus.' },
      bookMode: { shared: 'Réserver ce circuit partagé', private: 'Réserver ce circuit privé' }, onThisPage: 'Sur cette page',
      mapKey: { start: 'Départ et arrivée', sleep: 'Étape pour la nuit', summit: 'Sommet', town: 'Village sur la route', stop: 'Arrêt' },
      onRequest: 'Prix sur demande', onRequestText: 'Indiquez-nous vos dates de voyage et le nombre de personnes, et nous vous enverrons le prix sur WhatsApp.',
      meet: 'Point de rendez-vous', timeIn: '{t} à {p}', or: 'ou', arriveIn: 'Arrivée à {p}', endsIn: 'Fin du circuit', distance: 'Distance totale',
      dayStart: 'Départ {t}', maxAlt: 'Altitude max. {a}', night: 'Nuit à {p}', nightNear: 'Nuit près de {p}', arriveAt: 'Arrivée à {p} {t}',
      close: 'Fermer', prev: 'Photo précédente', next: 'Photo suivante',
    },
    rating: { title: 'Ce que les voyageurs disent de nous', line: '{v}/5 sur {n} avis Google, TripAdvisor et Facebook', intro: 'En {y} ans, nous avons appris que des voyageurs heureux, c’est d’abord une équipe heureuse. Nos avis montrent que nous sommes sur la bonne voie.' },
    hubs: {
      tupiza: { title: 'Excursions à Tupiza', desc: 'Excursions d’une journée en jeep, à cheval et triathlon dans les canyons de Tupiza.', lead: 'Excursions d’une journée dans les canyons rouges autour de la ville. Une bonne idée pour la veille du salar.', arrive: 'Comment se rendre à Tupiza' },
      bolivia: { title: 'Bolivie sur mesure', desc: 'Voyages privés en Bolivie de 10 et 18 jours : Altiplano, villes coloniales et lac Titicaca.', lead: 'Des voyages privés plus longs à travers le pays, au départ de Tupiza.' },
    },
    info: { 'how-to-arrive-tupiza': { title: 'Comment se rendre à Tupiza', desc: 'Bus et trains pour Tupiza depuis La Paz, Villazón, Potosí, Sucre et Tarija.' }, 'bassic-accommodation': { title: 'Hébergement basique sur l’itinéraire', desc: 'À quoi ressemble l’hébergement basique à Quetena, Polques, Huayllajara, Villamar et Villa Candelaria.' }, 'terms-and-conditions': { title: 'Conditions générales', desc: 'Conditions de réservation, de paiement et d’annulation de La Torre Tours.' }, 'privacy-policy': { title: 'Politique de confidentialité', desc: 'Politique de confidentialité de La Torre Tours.' } },
    contact: { title: 'Contact', desc: 'Écrivez ou appelez La Torre Tours à Tupiza, en Bolivie.', lead: 'Nous répondons par WhatsApp, téléphone et e-mail.', email: 'E-mail', phone: 'Téléphone', whatsapp: 'WhatsApp' },
    plan: { title: 'Questions fréquentes', desc: 'Comment se rendre à Tupiza, à quoi ressemble l’hébergement, ce qui n’est pas inclus et ce qu’il faut emporter.', lead: 'Ce qu’il faut savoir avant le circuit.', bringNote: 'Pour le circuit de 4 jours de Tupiza à Uyuni.' },
    wa: { generic: 'Bonjour ! Je souhaite des informations sur vos circuits.', tour: 'Bonjour ! Je suis intéressé(e) par le circuit « {t} ». Pouvez-vous me donner plus d’informations ?', label: 'Écrivez-nous sur WhatsApp' },
    foot: { tagline: 'Agence locale à Tupiza, en Bolivie, depuis 2004.', rights: 'Tous droits réservés' },
  },

  it: {
    nav: { salar: 'Salar de Uyuni', tupiza: 'Tupiza', bolivia: 'Bolivia su misura', hotels: 'I nostri hotel', plan: 'FAQ', book: 'Prenota', menu: 'Menu', close: 'Chiudi', contact: 'Contatti', terms: 'Termini e condizioni', privacy: 'Informativa sulla privacy', allSalar: 'Tutti i tour al Salar de Uyuni', lang: 'Lingua' },
    origins: {
      tupiza: { name: 'Tupiza', nav: 'Da Tupiza', title: 'Salar de Uyuni da Tupiza', lead: 'Itinerari che partono da Tupiza, attraversano l’altopiano del Lípez e terminano sul salar.' },
      uyuni: { name: 'Uyuni', nav: 'Da Uyuni', title: 'Salar de Uyuni da Uyuni', lead: 'Itinerari che partono da Uyuni e vi ritornano oppure proseguono fino a San Pedro de Atacama.' },
      'san-pedro': { name: 'San Pedro de Atacama', nav: 'Da San Pedro de Atacama', title: 'Salar de Uyuni da San Pedro de Atacama', lead: 'Per chi arriva dal Cile: l’itinerario che inizia a San Pedro de Atacama.' },
    },
    tags: { standard: 'Standard', volcano: 'Con salita al vulcano', long: 'Itinerario lungo' },
    c: { from: 'da', perPerson: 'a persona', days: 'giorni', day: 'giorno', seeTour: 'Vedi il tour', seeTours: 'Vedi i tour', routes: 'itinerari', route: 'itinerario', readMore: 'Scopri di più', home: 'Home', since: 'Tour operator locale a Tupiza dal 2004', back: 'Indietro' },
    home: {
      title: 'Tour al Salar de Uyuni da Tupiza, Uyuni e San Pedro de Atacama',
      desc: 'Tour operator locale a Tupiza dal 2004. Tour in 4x4 al Salar de Uyuni e alle lagune colorate da Tupiza, Uyuni o San Pedro de Atacama.',
      h1Top: 'Tour al Salar de Uyuni da Tupiza', h1: 'Trasformiamo i sogni in storie vere da raccontare',
      lead: 'Viaggi condivisi o privati da 3 a 18 giorni e oltre tra le lagune colorate, i geyser, il Salar de Uyuni e il resto della Bolivia, con guide e autisti locali.',
      stats: { since: 'anno in cui abbiamo iniziato', reviews: 'recensioni' },
      where: 'Da dove parti?', originsTitle: 'Scegli il punto di partenza', starTitle: 'I nostri itinerari classici',
      cta: 'Organizziamo il mio tour', want: 'Voglio questa esperienza', check: 'Scopri queste opzioni',
      whyFor: 'Perché partire da {p}', seeRoutes: 'Vedi gli itinerari da {p}',
      whys: {
        tupiza: { tab: 'Tupiza', name: 'Tupiza', items: [
          ['Il salar arriva alla fine', 'Tutti gli itinerari da Tupiza terminano sul Salar de Uyuni, con tramonto e alba sul sale a chiusura del viaggio.'],
          ['Il primo giorno è già paesaggio', 'Quebrada de Palala, El Sillar e Ciudad del Encanto, tutto lungo la strada verso l’altopiano del Lípez.'],
          ['Meno jeep lungo il percorso', 'Solo 10-15 agenzie organizzano tour da Tupiza, e appena due hanno partenze giornaliere. A Uyuni, più di 100 agenzie fanno lo stesso circuito.'],
          ['Orari migliori a ogni tappa', 'Arriviamo alla Laguna Colorada tra le 14 e le 16, quando il suo rosso è più intenso. I tour da Uyuni arrivano a fine pomeriggio.'],
        ] },
        uyuni: { tab: 'Uyuni', name: 'Uyuni', items: [
          ['L’itinerario più breve', 'Tre giorni bastano per il salar, le lagune colorate e i geyser.'],
          ['Il salar il primo giorno', 'Il Salar de Uyuni e l’Isla Incahuasi sono il primo giorno del tour.'],
          ['Ti veniamo a prendere dove alloggi', 'Ti veniamo a prendere ovunque a Uyuni alle 10:30 per iniziare il tour.'],
          ['Due modi per concludere', 'Rientra a Uyuni il terzo giorno, oppure attraversa il confine e concludi a San Pedro de Atacama.'],
        ] },
        'san-pedro': { tab: 'San Pedro', name: 'San Pedro de Atacama', items: [
          ['Pensato per chi arriva dal Cile', 'Parti da San Pedro la mattina presto e il tour inizia appena entri in Bolivia, verso le 9:30.'],
          ['Lagune fin dalla prima ora', 'Laguna Blanca e Laguna Verde sono le prime tappe, e lo stesso giorno arrivi alla Laguna Colorada.'],
          ['Il salar arriva alla fine', 'L’alba sul Salar de Uyuni è l’ultima mattina del viaggio.'],
          ['Non serve tornare in Cile', 'Il tour termina a Uyuni o a Tupiza, e da lì prosegui il viaggio in Bolivia.'],
        ] },
      },
      instaTitle: 'Seguici su Instagram',
      pause: { title: 'Certi luoghi non si possono spiegare. Bisogna attraversarli.' },
      moreTitle: 'Altre proposte', tupizaTitle: 'Un giorno a Tupiza', tupizaText: 'Tour in jeep, passeggiate a cavallo e un triathlon in jeep, a cavallo e in bici tra i canyon rossi intorno alla città.',
      lapazTitle: 'Brevi viaggi da La Paz', lapazText: 'Un city tour di un’intera giornata, due giorni a Tiwanaku e al lago Titicaca, oppure due giorni nel Parco Nazionale Sajama.',
      boliviaTitle: 'Bolivia su misura', boliviaText: 'Viaggi privati di 10 e 18 giorni tra l’Altiplano, le città coloniali e il lago Titicaca.',
    },
    salar: { title: 'Tour al Salar de Uyuni', desc: 'Tutti i nostri itinerari in 4x4 al Salar de Uyuni, raggruppati per punto di partenza: Tupiza, Uyuni o San Pedro de Atacama.', lead: '{n} itinerari, raggruppati per punto di partenza.' },
    tour: {
      itinerary: 'Itinerario', route: 'Percorso', gallery: 'Foto', prices: 'Prezzi', shared: 'Tour condiviso', private: 'Tour privato', travellers: 'Numero di persone', total: 'A persona', book: 'Prenota questo tour', ask: 'Chiedi su WhatsApp', seePrices: 'Vedi i prezzi',
      notIncluded: 'Non incluso', bring: 'Cosa portare', reviews: 'Recensioni', more: 'Altri tour', map: 'Mappa del percorso', photo: 'Foto',
      level: 'Scegli la versione', adds: 'Cosa distingue questa versione', common: 'Incluso in tutte le versioni', included: 'Cosa include', yes: 'incluso', no: 'non incluso',
      includedTitle: 'Incluso', includedLead: 'Tutte le versioni di questo tour comprendono:', alsoIn: 'Incluso anche in {v}', includedIn: '{v}: include', plusIncluded: 'Più tutto ciò che è elencato in Incluso', allIncluded: 'Tutto ciò che è incluso è elencato nella sezione Incluso',
      nightAt: 'Notte a {a}', altAt: 'Altitudine {a}',
      dayHint: { swipe: 'Scorri per vedere tutti i giorni e toccane uno per vedere il percorso più in dettaglio sulla mappa qui sopra.', click: 'Clicca su un giorno per vedere il percorso più in dettaglio sulla mappa qui sopra.', prev: 'Giorni precedenti', next: 'Giorni successivi' },
      optionHint: { swipe: 'Scorri per vedere tutte le opzioni e toccane una per vedere il percorso più in dettaglio sulla mappa qui sopra.', click: 'Clicca su un’opzione per vedere il percorso più in dettaglio sulla mappa qui sopra.' },
      bookMode: { shared: 'Prenota questo tour condiviso', private: 'Prenota questo tour privato' }, onThisPage: 'In questa pagina',
      mapKey: { start: 'Partenza e arrivo', sleep: 'Tappa per la notte', summit: 'Vetta', town: 'Paese lungo il percorso', stop: 'Tappa' },
      onRequest: 'Prezzo su richiesta', onRequestText: 'Indicaci le date del viaggio e quante persone siete: ti invieremo il prezzo su WhatsApp.',
      meet: 'Punto d’incontro', timeIn: '{t} a {p}', or: 'o', arriveIn: 'Arrivo a {p}', endsIn: 'Termina a', distance: 'Distanza totale',
      dayStart: 'Partenza {t}', maxAlt: 'Altitudine max {a}', night: 'Notte a {p}', nightNear: 'Notte vicino a {p}', arriveAt: 'Arrivo a {p} {t}',
      close: 'Chiudi', prev: 'Foto precedente', next: 'Foto successiva',
    },
    rating: { title: 'Cosa dicono di noi i viaggiatori', line: '{v}/5 su {n} recensioni di Google, TripAdvisor e Facebook', intro: 'In {y} anni abbiamo imparato che i viaggiatori felici nascono da una squadra felice. Le nostre recensioni dimostrano che siamo sulla strada giusta.' },
    hubs: {
      tupiza: { title: 'Tour a Tupiza', desc: 'Tour di un giorno in jeep, a cavallo e triathlon tra i canyon di Tupiza.', lead: 'Tour di un giorno tra i canyon rossi intorno alla città. Un buon programma per il giorno prima del salar.', arrive: 'Come arrivare a Tupiza' },
      bolivia: { title: 'Bolivia su misura', desc: 'Viaggi privati in Bolivia di 10 e 18 giorni: Altiplano, città coloniali e lago Titicaca.', lead: 'Viaggi privati più lunghi attraverso il paese, con partenza da Tupiza.' },
    },
    info: { 'how-to-arrive-tupiza': { title: 'Come arrivare a Tupiza', desc: 'Autobus e treni per Tupiza da La Paz, Villazón, Potosí, Sucre e Tarija.' }, 'bassic-accommodation': { title: 'Alloggi semplici lungo il percorso', desc: 'Come sono gli alloggi semplici a Quetena, Polques, Huayllajara, Villamar e Villa Candelaria.' }, 'terms-and-conditions': { title: 'Termini e condizioni', desc: 'Condizioni di prenotazione, pagamento e cancellazione di La Torre Tours.' }, 'privacy-policy': { title: 'Informativa sulla privacy', desc: 'Informativa sulla privacy di La Torre Tours.' } },
    contact: { title: 'Contatti', desc: 'Scrivi o chiama La Torre Tours a Tupiza, Bolivia.', lead: 'Rispondiamo via WhatsApp, telefono ed e-mail.', email: 'E-mail', phone: 'Telefono', whatsapp: 'WhatsApp' },
    plan: { title: 'Domande frequenti', desc: 'Come arrivare a Tupiza, com’è l’alloggio, cosa non è incluso e cosa portare.', lead: 'Quello che conviene sapere prima del tour.', bringNote: 'Per il tour di 4 giorni da Tupiza a Uyuni.' },
    wa: { generic: 'Ciao! Vorrei informazioni sui vostri tour.', tour: 'Ciao! Sono interessato/a al tour "{t}". Potete darmi più informazioni?', label: 'Scrivici su WhatsApp' },
    foot: { tagline: 'Tour operator locale a Tupiza, Bolivia, dal 2004.', rights: 'Tutti i diritti riservati' },
  },
};
