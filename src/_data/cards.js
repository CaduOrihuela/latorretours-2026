// Tarjetas de "No incluido" y "Qué llevar", con el contenido de la landing resumido y en los cinco idiomas.
// Los importes no viven aquí: salen de lo que cada tour dice en la web actual.
// Los iconos son nombres de Font Awesome (ver la lista ICONS en eleventy.config.js).
// Precios: siempre la moneda primero y el número después ("USD 32", "Bs 20"), como pidió el dueño (2-12-2026), en los cinco idiomas.
// Puntos de "What to bring" de los tours de un día en Tupiza (jeep, caballo y triatlón).
const item = (icon, title, text) => ({ icon, title, text });
const SUN = { en: 'The sun is strong at 3,000 m, even on cloudy days.', es: 'El sol es fuerte a 3.000 m, incluso en días nublados.', pt: 'O sol é forte a 3.000 m, mesmo em dias nublados.', fr: 'Le soleil est fort à 3 000 m, même par temps nuageux.', it: 'A 3.000 m il sole è forte, anche nelle giornate nuvolose.' };
const HAT = { en: 'Hat or cap', es: 'Sombrero o gorra', pt: 'Chapéu ou boné', fr: 'Chapeau ou casquette', it: 'Cappello o berretto' };
const WATER = { en: 'Water', es: 'Agua', pt: 'Água', fr: 'Eau', it: 'Acqua' };
const PANTS = { en: 'Long pants', es: 'Pantalón largo', pt: 'Calça comprida', fr: 'Pantalon long', it: 'Pantaloni lunghi' };
const SWIM = { en: 'Swimsuit and towel', es: 'Traje de baño y toalla', pt: 'Roupa de banho e toalha', fr: 'Maillot de bain et serviette', it: 'Costume da bagno e asciugamano' };
const B = {
  sunscreen: item('sun', { en: 'Sunscreen', es: 'Protector solar', pt: 'Protetor solar', fr: 'Crème solaire', it: 'Crema solare' }, SUN),
  sunglasses: item('glasses', { en: 'Sunglasses', es: 'Lentes de sol', pt: 'Óculos de sol', fr: 'Lunettes de soleil', it: 'Occhiali da sole' },
    { en: 'To protect your eyes from the sun and the dust.', es: 'Para proteger tus ojos del sol y del polvo.', pt: 'Para proteger os olhos do sol e da poeira.', fr: 'Pour protéger vos yeux du soleil et de la poussière.', it: 'Per proteggere gli occhi dal sole e dalla polvere.' }),
  hatCanyons: item('hat-cowboy', HAT, { en: 'There is little shade in the canyons.', es: 'Hay poca sombra en los cañones.', pt: 'Há pouca sombra nos cânions.', fr: 'Il y a peu d’ombre dans les canyons.', it: 'Nei canyon c’è poca ombra.' }),
  hatWay: item('hat-cowboy', HAT, { en: 'There is little shade along the way.', es: 'Hay poca sombra en el camino.', pt: 'Há pouca sombra no caminho.', fr: 'Il y a peu d’ombre en chemin.', it: 'Lungo il percorso c’è poca ombra.' }),
  waterJeep: item('bottle-water', WATER, {
    en: 'Drinks are not included on the Half Day Tour; the Full Day Tour includes mineral water.',
    es: 'El tour de medio día no incluye bebidas; el de día completo incluye agua mineral.',
    pt: 'O passeio de meio dia não inclui bebidas; o de dia inteiro inclui água mineral.',
    fr: 'Les boissons ne sont pas comprises dans l’excursion demi-journée ; l’excursion journée complète comprend l’eau minérale.',
    it: 'L’escursione di mezza giornata non include le bevande; quella di una giornata intera include l’acqua minerale.' }),
  waterHorse: item('bottle-water', WATER, {
    en: 'Bring your own on the 3-hour trip; the 5-hour and 7-hour trips include mineral water.',
    es: 'Lleva la tuya en la cabalgata de 3 horas; las de 5 y 7 horas incluyen agua mineral.',
    pt: 'Leve a sua no passeio de 3 horas; os de 5 e 7 horas incluem água mineral.',
    fr: 'Apportez la vôtre pour l’excursion de 3 heures ; celles de 5 et 7 heures comprennent l’eau minérale.',
    it: 'Portate la vostra per l’escursione di 3 ore; quelle di 5 e 7 ore includono l’acqua minerale.' }),
  shoes: item('shoe-prints', { en: 'Comfortable shoes', es: 'Zapatos cómodos', pt: 'Calçados confortáveis', fr: 'Chaussures confortables', it: 'Scarpe comode' },
    { en: 'For the short walks in the canyons.', es: 'Para las caminatas cortas en los cañones.', pt: 'Para as caminhadas curtas nos cânions.', fr: 'Pour les petites marches dans les canyons.', it: 'Per le brevi camminate nei canyon.' }),
  swimJeep: item('person-swimming', SWIM, {
    en: 'If you want to swim in the river at Toroyoj (Half Day Trip B).', es: 'Si quieres bañarte en el río en Toroyoj (Tour de medio día B).',
    pt: 'Se quiser tomar banho de rio em Toroyoj (Passeio de Meio Dia B).', fr: 'Si vous souhaitez vous baigner dans la rivière à Toroyoj (Excursion demi-journée B).',
    it: 'Se volete fare il bagno nel fiume a Toroyoj (Escursione di mezza giornata B).' }),
  swim: item('person-swimming', SWIM, {
    en: 'If you want to swim in the river at Toroyoj.', es: 'Si quieres bañarte en el río en Toroyoj.', pt: 'Se quiser tomar banho de rio em Toroyoj.',
    fr: 'Si vous souhaitez vous baigner dans la rivière à Toroyoj.', it: 'Se volete fare il bagno nel fiume a Toroyoj.' }),
  pantsRide: item('horse', PANTS, { en: 'You need them to ride comfortably.', es: 'Lo necesitas para montar con comodidad.', pt: 'Necessária para cavalgar com conforto.', fr: 'Indispensable pour monter à cheval confortablement.', it: 'Servono per cavalcare comodamente.' }),
  pantsHorsePart: item('horse', PANTS, { en: 'For the horseback part.', es: 'Para la parte a caballo.', pt: 'Para o trecho a cavalo.', fr: 'Pour la partie à cheval.', it: 'Per la parte a cavallo.' }),
  ridingShoes: item('shoe-prints', { en: 'Sneakers or riding boots', es: 'Zapatos deportivos o botas de montar', pt: 'Tênis ou botas de montaria', fr: 'Baskets ou bottes d’équitation', it: 'Scarpe da ginnastica o stivali da equitazione' },
    { en: 'Comfortable closed shoes.', es: 'Calzado cerrado y cómodo.', pt: 'Calçado fechado e confortável.', fr: 'Des chaussures fermées et confortables.', it: 'Calzature chiuse e comode.' }),
  sneakers: item('shoe-prints', { en: 'Comfortable sneakers', es: 'Zapatos deportivos cómodos', pt: 'Tênis confortáveis', fr: 'Baskets confortables', it: 'Scarpe da ginnastica comode' },
    { en: 'For cycling, riding, and short walks.', es: 'Para la bicicleta, el caballo y las caminatas cortas.', pt: 'Para pedalar, cavalgar e fazer caminhadas curtas.', fr: 'Pour le vélo, le cheval et les petites marches.', it: 'Per la bici, il cavallo e le brevi camminate.' }),
};
// Puntos de "What to bring" de los tours que salen de La Paz (pedido del dueño, 2026-12-10).
const WARM = { en: 'Warm clothes', es: 'Ropa abrigada', pt: 'Roupas quentes', fr: 'Vêtements chauds', it: 'Abbigliamento caldo' };
const L = {
  warmCity: item('mitten', WARM, {
    en: 'The weather in La Paz changes fast: it can be sunny when we start and windy, cold, or even rainy an hour later. Keep a jacket at hand.',
    es: 'En La Paz el tiempo cambia rápido: puede haber sol al empezar y, una hora después, viento, frío o incluso lluvia. Ten una chaqueta a mano.',
    pt: 'Em La Paz, o tempo muda rápido: pode fazer sol no começo e, uma hora depois, ventar, esfriar ou até chover. Tenha uma jaqueta à mão.',
    fr: 'À La Paz, le temps change vite : il peut faire beau au départ et, une heure plus tard, y avoir du vent, du froid ou même de la pluie. Gardez une veste à portée de main.',
    it: 'A La Paz il tempo cambia in fretta: può esserci il sole alla partenza e, un’ora dopo, vento, freddo o persino pioggia. Tenete una giacca a portata di mano.' }),
  warmLake: item('mitten', WARM, {
    en: 'The weather changes fast on the Altiplano and by the lake: it can be sunny one moment and windy, cold, or rainy the next. Keep a jacket at hand.',
    es: 'En el Altiplano y junto al lago el tiempo cambia rápido: puede haber sol y, al rato, viento, frío o lluvia. Ten una chaqueta a mano.',
    pt: 'No Altiplano e à beira do lago, o tempo muda rápido: pode fazer sol e, logo depois, ventar, esfriar ou chover. Tenha uma jaqueta à mão.',
    fr: 'Sur l’Altiplano et au bord du lac, le temps change vite : du soleil, puis du vent, du froid ou de la pluie. Gardez une veste à portée de main.',
    it: 'Sull’Altiplano e in riva al lago il tempo cambia in fretta: può esserci il sole e, poco dopo, vento, freddo o pioggia. Tenete una giacca a portata di mano.' }),
  warmSajama: item('mitten', WARM, {
    en: 'It gets cold in Sajama, especially at night and early in the morning.', es: 'En Sajama hace frío, sobre todo de noche y temprano por la mañana.',
    pt: 'Em Sajama faz frio, principalmente à noite e no começo da manhã.', fr: 'Il fait froid à Sajama, surtout la nuit et tôt le matin.', it: 'A Sajama fa freddo, soprattutto di notte e al mattino presto.' }),
  sun: item('sun', B.sunscreen.title, {
    en: 'At this altitude, the sun burns more than you expect.', es: 'A esta altura, el sol quema más de lo que parece.', pt: 'Nesta altitude, o sol queima mais do que parece.',
    fr: 'À cette altitude, le soleil brûle plus qu’on ne le croit.', it: 'A questa altitudine il sole scotta più di quanto sembri.' }),
  shoesCity: item('shoe-prints', B.shoes.title, {
    en: 'We walk a good part of the day, so sandals are not recommended.', es: 'Caminamos buena parte del día, así que no recomendamos sandalias.', pt: 'Caminhamos boa parte do dia, por isso não recomendamos sandálias.',
    fr: 'Nous marchons une bonne partie de la journée : les sandales sont déconseillées.', it: 'Camminiamo per buona parte della giornata: i sandali sono sconsigliati.' }),
  shoesIsland: item('shoe-prints', B.shoes.title, {
    en: 'You will need them especially for the walk on Isla del Sol.', es: 'Los necesitarás sobre todo para la caminata en la Isla del Sol.', pt: 'Você vai precisar deles principalmente para a caminhada na Isla del Sol.',
    fr: 'Vous en aurez surtout besoin pour la marche sur l’Isla del Sol.', it: 'Vi serviranno soprattutto per la camminata sull’Isla del Sol.' }),
  shoesSajama: item('shoe-prints', B.shoes.title, {
    en: 'For the walks in the park: the Huallaqueri viewpoint and the queñua forest.', es: 'Para las caminatas en el parque: el mirador de Huallaqueri y el bosque de queñuas.', pt: 'Para as caminhadas no parque: o mirante de Huallaqueri e a floresta de queñuas.',
    fr: 'Pour les marches dans le parc : le belvédère de Huallaqueri et la forêt de queñuas.', it: 'Per le camminate nel parco: il belvedere di Huallaqueri e il bosco di queñua.' }),
  swimSajama: item('person-swimming', SWIM, {
    en: 'If you want to swim in the hot springs.', es: 'Si quieres bañarte en las aguas termales.', pt: 'Se quiser tomar banho nas fontes termais.',
    fr: 'Si vous souhaitez vous baigner dans les sources chaudes.', it: 'Se volete fare il bagno alle sorgenti termali.' }),
};

export default {
  units: {
    en: { person: 'person', group: 'group', use: 'use' },
    es: { person: 'persona', group: 'grupo', use: 'uso' },
    pt: { person: 'pessoa', group: 'grupo', use: 'uso' },
    fr: { person: 'personne', group: 'groupe', use: 'utilisation' },
    it: { person: 'persona', group: 'gruppo', use: 'utilizzo' },
  },

  countries: {
    bolivia: { en: 'Bolivia', es: 'Bolivia', pt: 'Bolívia', fr: 'Bolivie', it: 'Bolivia' },
    chile: { en: 'Chile', es: 'Chile', pt: 'Chile', fr: 'Chili', it: 'Cile' },
  },

  // Total en bolivianos que conviene llevar, por importe de entradas en dólares (dato del dueño, 30-11-2026).
  // Ese total cubre las entradas y los extras del camino: WiFi, duchas y baños públicos (dueño, 3-12-2026).
  // Los tours de 3 días Uyuni–Uyuni y Uyuni–San Pedro pagan USD 30 de entradas y llevan el mismo total (dueño, 4-12-2026).
  feesBs: { 32: '300–350', 30: '300–350' },

  // Temas reconocidos en la lista "no incluido" de cada tour.
  excluded: {
    fees: {
      icon: 'ticket-simple',
      title: { en: 'Entrance fees', es: 'Entradas', pt: 'Ingressos', fr: 'Droits d’entrée', it: 'Ingressi' },
      // {bs} se rellena con el total en bolivianos cuando se conoce (ver feesBs); si no, queda vacío.
      text: {
        en: 'Paid in cash along the route, in bolivianos{bs}. There are no ATMs: withdraw cash before you leave.',
        es: 'Se pagan en efectivo durante la ruta, en bolivianos{bs}. No hay cajeros: retira efectivo antes de salir.',
        pt: 'Pagos em dinheiro durante o roteiro, em bolivianos{bs}. Não há caixas eletrônicos: saque antes de sair.',
        fr: 'À payer en espèces en cours de route, en bolivianos{bs}. Pas de distributeur : retirez de l’argent avant le départ.',
        it: 'Si pagano in contanti lungo il percorso, in bolivianos{bs}. Non ci sono bancomat: prelevate prima di partire.',
      },
      bsNote: { en: ' (Bs {n} in total)', es: ' (Bs {n} en total)', pt: ' (Bs {n} no total)', fr: ' (Bs {n} au total)', it: ' (Bs {n} in totale)' },
      // Cuando se conoce el total en bolivianos, ese total cubre las entradas y también los extras del camino (WiFi, duchas y
      // baños públicos): dato del dueño, 3-12-2026. La tarjeta pasa a llamarse "Entrance fees and extras" y lo dice.
      titleExtras: { en: 'Entrance fees and extras', es: 'Entradas y extras', pt: 'Ingressos e extras', fr: 'Droits d’entrée et extras', it: 'Ingressi ed extra' },
      textExtras: {
        en: 'Paid in cash, in bolivianos. Bs {n} in total covers entrance fees, WiFi, showers, and public restrooms. There are no ATMs on the route: withdraw cash before you leave.',
        es: 'Se pagan en efectivo, en bolivianos. Bs {n} en total cubre las entradas, el WiFi, las duchas y los baños públicos. No hay cajeros en la ruta: retira efectivo antes de salir.',
        pt: 'Pagos em dinheiro, em bolivianos. Bs {n} no total cobre os ingressos, o WiFi, os banhos e os banheiros públicos. Não há caixas eletrônicos no roteiro: saque antes de sair.',
        fr: 'À payer en espèces, en bolivianos. Bs {n} au total couvrent les droits d’entrée, le WiFi, les douches et les toilettes publiques. Pas de distributeur sur le parcours : retirez de l’argent avant le départ.',
        it: 'Si pagano in contanti, in bolivianos. Bs {n} in totale coprono ingressi, WiFi, docce e bagni pubblici. Non ci sono bancomat lungo il percorso: prelevate prima di partire.',
      },
    },
    english: {
      icon: 'language',
      title: { en: 'English-speaking guide', es: 'Guía en inglés', pt: 'Guia em inglês', fr: 'Guide anglophone', it: 'Guida in lingua inglese' },
      text: {
        en: 'Optional: your driver-guide speaks Spanish. One fee for the whole trip, split among those in your group who want the guide. If only you want one, you pay it in full.',
        es: 'Opcional: tu conductor-guía habla español. Es una tarifa única por todo el viaje, que se divide entre quienes quieran guía en tu grupo. Si solo tú lo quieres, la pagas completa.',
        pt: 'Opcional: seu motorista-guia fala espanhol. É uma tarifa única para a viagem inteira, dividida entre as pessoas do grupo que quiserem o guia. Se só você quiser, paga o valor integral.',
        fr: 'En option : votre chauffeur-guide parle espagnol. Un tarif unique pour tout le voyage, partagé entre les personnes de votre groupe qui souhaitent le guide. Si vous êtes seul à le vouloir, vous le payez en entier.',
        it: 'Facoltativa: l’autista-guida parla spagnolo. Una tariffa unica per tutto il viaggio, divisa tra chi nel gruppo desidera la guida. Se la volete solo voi, la pagate per intero.',
      },
    },
    bathrooms: {
      icon: 'restroom',
      badge: '~USD\u00a01/{use}',
      title: { en: 'Public restrooms', es: 'Baños públicos', pt: 'Banheiros públicos', fr: 'Toilettes publiques', it: 'Bagni pubblici' },
      text: {
        en: 'Scarce along the route. Carry toilet paper and coins (Bs 5–10).',
        es: 'Hay pocos en la ruta. Lleva papel higiénico y monedas (Bs 5–10).',
        pt: 'São poucos no roteiro. Leve papel higiênico e moedas (Bs 5–10).',
        fr: 'Rares sur le parcours. Prévoyez du papier toilette et de la monnaie (Bs 5–10).',
        it: 'Pochi lungo il percorso. Portate carta igienica e monete (Bs 5–10).',
      },
    },
    wifi: {
      icon: 'wifi',
      soft: { en: 'Mostly offline', es: 'Casi sin conexión', pt: 'Quase sem conexão', fr: 'Peu de réseau', it: 'Quasi sempre offline' },
      title: { en: 'WiFi & mobile signal', es: 'WiFi y señal móvil', pt: 'WiFi e sinal de celular', fr: 'WiFi et réseau mobile', it: 'WiFi e segnale mobile' },
      text: {
        en: 'No coverage for most of the route. A few lodges sell WiFi (≈ Bs 20). Download offline maps before you go.',
        es: 'Sin cobertura en casi toda la ruta. Algunos alojamientos venden WiFi (≈ Bs 20). Descarga mapas sin conexión antes de salir.',
        pt: 'Sem cobertura em quase todo o roteiro. Algumas hospedagens vendem WiFi (≈ Bs 20). Baixe mapas offline antes de sair.',
        fr: 'Pas de réseau sur la majeure partie du parcours. Quelques hébergements vendent du WiFi (≈ Bs 20). Téléchargez des cartes hors ligne avant de partir.',
        it: 'Nessuna copertura per gran parte del percorso. Alcuni alloggi vendono il WiFi (≈ Bs 20). Scaricate le mappe offline prima di partire.',
      },
    },
    shower: {
      icon: 'shower',
      soft: { en: 'Basic only', es: 'Solo en Basic', pt: 'Só no Basic', fr: 'Basic uniquement', it: 'Solo in Basic' },
      title: { en: 'Hot shower', es: 'Ducha caliente', pt: 'Chuveiro quente', fr: 'Douche chaude', it: 'Doccia calda' },
      text: {
        // {versions}: las versiones del tour que no son Basic (catalog.js), p. ej. "Comfort, Comfort+, and Deluxe".
        en: 'Included in {versions}. On Basic it costs about Bs 20 per shower, per person, and is not always available.',
        es: 'Incluida en {versions}. En Basic cuesta unos Bs 20 por ducha, por persona, y no siempre hay.',
        pt: 'Incluído em {versions}. No Basic custa cerca de Bs 20 por banho, por pessoa, e nem sempre há.',
        fr: 'Incluse en {versions}. En Basic, elle coûte environ Bs 20 par douche et par personne, et n’est pas toujours disponible.',
        it: 'Inclusa in {versions}. In Basic costa circa Bs 20 a doccia, a persona, e non sempre è disponibile.',
      },
    },
    tips: {
      icon: 'hand-holding-heart',
      soft: { en: 'Optional', es: 'Opcional', pt: 'Opcional', fr: 'Facultatif', it: 'Facoltativo' },
      title: { en: 'Tips', es: 'Propinas', pt: 'Gorjetas', fr: 'Pourboires', it: 'Mance' },
      text: {
        en: 'Not expected, always appreciated. A common reference is 10–15% of the tour price, shared between guide and cook.',
        es: 'No son obligatorias, siempre se agradecen. Una referencia habitual es el 10–15 % del precio del tour, a repartir entre el guía y el cocinero.',
        pt: 'Não são obrigatórias, mas são sempre bem-vindas. Uma referência comum é 10–15% do preço do tour, dividida entre o guia e o cozinheiro.',
        fr: 'Ils ne sont pas obligatoires, mais toujours appréciés. Comptez en général 10 à 15 % du prix du circuit, à partager entre le guide et le cuisinier.',
        it: 'Non sono obbligatorie, ma sempre gradite. Di solito il 10–15% del prezzo del tour, da dividere tra guida e cuoco.',
      },
    },
  },

  // Sección "Included" de la ficha: frase corta bajo los puntos que la llevan. catalog.js reconoce cada punto por su texto
  // (INCLUDED_ICONS). Datos del dueño (3-12-2026): los vehículos son Land Cruiser o Nissan Patrol; el chofer es también el
  // guía, gente local que trabaja solo con la empresa, algunos desde 2004.
  included: {
    transport: {
      en: 'We use Toyota Land Cruisers or Nissan Patrols.', es: 'Usamos Toyota Land Cruiser o Nissan Patrol.', pt: 'Usamos Toyota Land Cruiser ou Nissan Patrol.',
      fr: 'Nous utilisons des Toyota Land Cruiser ou des Nissan Patrol.', it: 'Usiamo Toyota Land Cruiser o Nissan Patrol.' },
    driver: {
      en: 'Your driver is also your guide. Our drivers are locals who work exclusively with us, some since 2004.',
      es: 'Tu conductor es también tu guía. Nuestros conductores son gente local que trabaja solo con nosotros, algunos desde 2004.',
      pt: 'Seu motorista também é o seu guia. Nossos motoristas são moradores da região que trabalham só conosco, alguns desde 2004.',
      fr: 'Votre chauffeur est aussi votre guide. Nos chauffeurs sont des habitants de la région qui travaillent exclusivement avec nous, certains depuis 2004.',
      it: 'Il vostro autista è anche la vostra guida. I nostri autisti sono persone del posto che lavorano solo con noi, alcuni dal 2004.' },
    oxygen: {
      en: 'We carry it on every tour, in case the altitude affects you.', es: 'Lo llevamos en todos los tours, por si la altura te afecta.',
      pt: 'Levamos em todos os tours, caso a altitude afete você.', fr: 'Nous en emportons sur chaque circuit, au cas où l’altitude vous affecterait.',
      it: 'Lo portiamo in ogni tour, nel caso l’altitudine vi dia problemi.' },
    sleeping: {
      en: 'For the cold highland nights, at no extra cost.', es: 'Para las noches frías del altiplano, sin costo extra.',
      pt: 'Para as noites frias do altiplano, sem custo extra.', fr: 'Pour les nuits froides de l’Altiplano, sans frais supplémentaires.',
      it: 'Per le fredde notti dell’altopiano, senza costi aggiuntivi.' },
    // Comida vegetariana, vegana u otra dieta: se ofrece si el viajero avisa antes (dueño, 3-12-2026). Va después del detalle propio del punto.
    meals: {
      en: 'Vegetarian, vegan, and other diets available if you tell us in advance.', es: 'Menú vegetariano, vegano u otras dietas si nos avisas con anticipación.',
      pt: 'Opções vegetarianas, veganas e outras dietas, se você nos avisar com antecedência.', fr: 'Menus végétariens, végans ou autres régimes si vous nous prévenez à l’avance.',
      it: 'Menù vegetariani, vegani e altre diete se ci avvisate in anticipo.' },
  },

  // Iconos de los temas que conservan el texto propio de cada tour.
  icons: { localGuide: 'person-hiking', transfer: 'van-shuttle', food: 'utensils', insurance: 'shield-halved', snacks: 'bottle-water', other: 'circle-plus' },

  // Seguro de viaje: la última tarjeta de "No incluido" en todas las fichas (pedido del dueño, 2026-12-10). Recomendar comprarlo en
  // el país de cada uno es lo que él pidió decir en las preguntas frecuentes, que llevan el detalle.
  insurance: {
    title: { en: 'Travel insurance', es: 'Seguro de viaje', pt: 'Seguro viagem', fr: 'Assurance voyage', it: 'Assicurazione di viaggio' },
    text: {
      en: 'We recommend buying it in your home country before you travel.', es: 'Recomendamos contratarlo en tu país antes de viajar.', pt: 'Recomendamos contratar no seu país antes de viajar.',
      fr: 'Nous vous recommandons de la souscrire dans votre pays avant de partir.', it: 'Vi consigliamo di stipularla nel vostro Paese prima di partire.' },
  },

  bring: [
    { icon: 'mitten',
      title: { en: 'Warm clothes', es: 'Ropa abrigada', pt: 'Roupas quentes', fr: 'Vêtements chauds', it: 'Abbigliamento caldo' },
      text: {
        en: 'Down jacket, thermals, gloves, and hat. From June to August, nights are usually between 0 and −15 °C and can drop to −25 °C.',
        es: 'Chaqueta de plumas, ropa térmica, guantes y gorro. De junio a agosto las noches suelen estar entre 0 y −15 °C y pueden bajar a −25 °C.',
        pt: 'Jaqueta de plumas, roupa térmica, luvas e gorro. De junho a agosto, as noites costumam ficar entre 0 e −15 °C e podem chegar a −25 °C.',
        fr: 'Doudoune, sous-vêtements thermiques, gants et bonnet. De juin à août, les nuits sont généralement entre 0 et −15 °C et peuvent descendre à −25 °C.',
        it: 'Piumino, intimo termico, guanti e berretto. Da giugno ad agosto le notti sono di solito tra 0 e −15 °C e possono scendere a −25 °C.',
      } },
    { icon: 'shoe-prints',
      title: { en: 'Walking shoes', es: 'Calzado para caminar', pt: 'Calçado para caminhar', fr: 'Chaussures de marche', it: 'Scarpe da trekking' },
      text: {
        en: 'Sturdy, closed-toe, with good grip. No sandals.',
        es: 'Resistente, cerrado y con buen agarre. Nada de sandalias.',
        pt: 'Resistente, fechado e com boa aderência. Nada de sandálias.',
        fr: 'Solides, fermées et avec une bonne adhérence. Pas de sandales.',
        it: 'Robuste, chiuse e con buona aderenza. Niente sandali.',
      } },
    { icon: 'sun',
      title: { en: 'Sun protection', es: 'Protección solar', pt: 'Proteção solar', fr: 'Protection solaire', it: 'Protezione solare' },
      text: {
        en: 'SPF 50+ sunscreen and polarized sunglasses. UV is intense at altitude and the salt reflects like a mirror.',
        es: 'Protector solar FPS 50+ y lentes de sol polarizados. La radiación es fuerte en altura y la sal refleja como un espejo.',
        pt: 'Protetor FPS 50+ e óculos polarizados. A radiação é forte na altitude e o sal reflete como um espelho.',
        fr: 'Crème solaire SPF 50+ et lunettes polarisées. Les UV sont intenses en altitude et le sel réfléchit comme un miroir.',
        it: 'Crema solare SPF 50+ e occhiali polarizzati. I raggi UV sono intensi in quota e il sale riflette come uno specchio.',
      } },
    { icon: 'camera',
      title: { en: 'Electronics & power', es: 'Electrónica y energía', pt: 'Eletrônicos e energia', fr: 'Appareils et batteries', it: 'Elettronica ed energia' },
      text: {
        en: 'A high-capacity power bank and spare camera batteries. Electricity is only available for a few hours at night.',
        es: 'Batería externa de gran capacidad y baterías de repuesto para la cámara. Solo hay electricidad unas horas por la noche.',
        pt: 'Bateria externa de alta capacidade e baterias extras para a câmera. Só há eletricidade por algumas horas à noite.',
        fr: 'Une batterie externe de grande capacité et des batteries de rechange pour l’appareil photo. L’électricité n’est disponible que quelques heures le soir.',
        it: 'Power bank capiente e batterie di ricambio per la fotocamera. La corrente c’è solo per qualche ora la sera.',
      } },
    { icon: 'toilet-paper',
      title: { en: 'Hygiene kit', es: 'Kit de higiene', pt: 'Kit de higiene', fr: 'Trousse de toilette', it: 'Kit per l’igiene' },
      text: {
        en: 'Toilet paper, hand sanitizer, a small towel, and your toiletries.',
        es: 'Papel higiénico, alcohol en gel, una toalla pequeña y tus artículos de aseo.',
        pt: 'Papel higiênico, álcool em gel, uma toalha pequena e seus itens de higiene.',
        fr: 'Papier toilette, gel hydroalcoolique, une petite serviette et vos affaires de toilette.',
        it: 'Carta igienica, gel igienizzante, un piccolo asciugamano e i vostri prodotti per l’igiene.',
      } },
    { icon: 'pills',
      title: { en: 'Altitude medication', es: 'Medicación para la altura', pt: 'Medicação para a altitude', fr: 'Médicaments contre le mal d’altitude', it: 'Farmaci per l’altitudine' },
      text: {
        en: 'The route reaches {top}. Ask your doctor before the trip; coca tea also helps.',
        es: 'La ruta llega a {top}. Consulta a tu médico antes del viaje; el mate de coca también ayuda.',
        pt: 'O roteiro chega a {top}. Consulte seu médico antes da viagem; o chá de coca também ajuda.',
        fr: 'Le parcours atteint {top}. Demandez conseil à votre médecin avant le départ ; le maté de coca aide aussi.',
        it: 'Il percorso arriva a {top}. Chiedete al vostro medico prima del viaggio; anche il tè di coca aiuta.',
      } },
  ],
  // "What to bring" propio de los tours de un día en Tupiza (pedido del dueño, 2026-12-04; sus puntos están en B) y de los que salen
  // de La Paz (2026-12-10; en L). Los demás tours llevan la lista general (bring).
  bringTours: {
    'tours-in-la-paz__la-paz-city-tour': [L.warmCity, L.sun, L.shoesCity],
    'tours-in-la-paz__2-days-tiwanaku-and-lake-titicaca': [L.sun, L.warmLake, L.shoesIsland],
    'tours-in-la-paz__2-days-sajama-national-park': [L.swimSajama, L.shoesSajama, L.warmSajama, L.sun],
    'tours-in-tupiza__jeep-tours-around-tupiza': [B.sunscreen, B.sunglasses, B.hatCanyons, B.waterJeep, B.shoes, B.swimJeep],
    'tours-in-tupiza__horse-tours-around-tupiza': [B.pantsRide, B.ridingShoes, B.sunscreen, B.sunglasses, B.hatWay, B.waterHorse],
    'tours-in-tupiza__triathlon-in-tupiza': [B.pantsHorsePart, B.sneakers, B.sunscreen, B.sunglasses, B.hatWay, B.swim],
  },
};
