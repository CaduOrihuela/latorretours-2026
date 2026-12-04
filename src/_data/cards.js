// Tarjetas de "No incluido" y "Qué llevar", con el contenido de la landing resumido y en los cinco idiomas.
// Los importes no viven aquí: salen de lo que cada tour dice en la web actual.
// Los iconos son nombres de Font Awesome (ver la lista ICONS en eleventy.config.js).
// Precios: siempre la moneda primero y el número después ("USD 32", "Bs 20"), como pidió el dueño (2-12-2026).
// En inglés ya está así; los textos de los demás idiomas se ajustan cuando se traduzca.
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
  feesBs: { 32: '300–350' },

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
      bsNote: { en: ' (Bs {n} in total)', es: ' ({n} Bs en total)', pt: ' ({n} Bs no total)', fr: ' ({n} Bs au total)', it: ' ({n} Bs in totale)' },
      // Cuando se conoce el total en bolivianos, ese total cubre las entradas y también los extras del camino (WiFi, duchas y
      // baños públicos): dato del dueño, 3-12-2026. La tarjeta pasa a llamarse "Entrance fees and extras" y lo dice.
      // Solo en inglés por ahora: los demás idiomas siguen con el título y el texto de arriba hasta que se traduzca.
      titleExtras: { en: 'Entrance fees and extras' },
      textExtras: { en: 'Paid in cash, in bolivianos. Bs {n} in total covers entrance fees, WiFi, showers, and public restrooms. There are no ATMs on the route: withdraw cash before you leave.' },
    },
    english: {
      icon: 'language',
      title: { en: 'English-speaking guide', es: 'Guía en inglés', pt: 'Guia em inglês', fr: 'Guide anglophone', it: 'Guida in lingua inglese' },
      text: {
        en: 'Optional: your driver-guide speaks Spanish. One fee for the whole trip, split among those in your group who want the guide. If only you want one, you pay it in full.',
        es: 'Tu conductor-guía habla español. La explicación en inglés es opcional, con una tarifa única para todo el grupo.',
        pt: 'Seu motorista-guia fala espanhol. A explicação em inglês é opcional, com uma tarifa única para todo o grupo.',
        fr: 'Votre chauffeur-guide parle espagnol. Les explications en anglais sont en option, à un tarif unique pour tout le groupe.',
        it: 'L’autista-guida parla spagnolo. La spiegazione in inglese è facoltativa, con una tariffa unica per tutto il gruppo.',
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
        es: 'Incluida en Comfort y Deluxe. En Basic cuesta unos 20 Bs por ducha, por persona, y no siempre hay.',
        pt: 'Incluído em Comfort e Deluxe. No Basic custa cerca de 20 Bs por banho, por pessoa, e nem sempre há.',
        fr: 'Incluse en Comfort et Deluxe. En Basic, elle coûte environ 20 Bs par douche et par personne, et n’est pas toujours disponible.',
        it: 'Inclusa in Comfort e Deluxe. In Basic costa circa 20 Bs a doccia, a persona, e non sempre è disponibile.',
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
  // guía, gente local que trabaja solo con la empresa, algunos desde 2004. Solo en inglés por ahora.
  included: {
    transport: { en: 'We use Toyota Land Cruisers or Nissan Patrols.' },
    driver: { en: 'Your driver is also your guide. Our drivers are locals who work exclusively with us, some since 2004.' },
    oxygen: { en: 'We carry it on every tour, in case the altitude affects you.' },
    sleeping: { en: 'For the cold highland nights, at no extra cost.' },
    // Comida vegetariana, vegana u otra dieta: se ofrece si el viajero avisa antes (dueño, 3-12-2026). Va después del detalle propio del punto.
    meals: { en: 'Vegetarian, vegan, and other diets available if you tell us in advance.' },
  },

  // Iconos de los temas que conservan el texto propio de cada tour.
  icons: { localGuide: 'person-hiking', transfer: 'van-shuttle', food: 'utensils', insurance: 'shield-halved', other: 'circle-plus' },

  bring: [
    { icon: 'mitten',
      title: { en: 'Warm clothes', es: 'Ropa abrigada', pt: 'Roupas quentes', fr: 'Vêtements chauds', it: 'Abbigliamento caldo' },
      text: {
        en: 'Down jacket, thermals, gloves, and hat. From June to August, nights are usually between 0 and −15 °C and can drop to −25 °C.',
        es: 'Chaqueta de plumas, ropa térmica, guantes y gorro. En invierno las noches bajan a −25 °C.',
        pt: 'Jaqueta de plumas, roupa térmica, luvas e gorro. No inverno as noites chegam a −25 °C.',
        fr: 'Doudoune, sous-vêtements thermiques, gants et bonnet. En hiver, les nuits descendent à −25 °C.',
        it: 'Piumino, intimo termico, guanti e berretto. In inverno le notti scendono a −25 °C.',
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
        en: 'The route reaches 5,000 m. Ask your doctor before the trip; coca tea also helps.',
        es: 'La ruta llega a 5.000 m. Consulta a tu médico antes del viaje; el mate de coca también ayuda.',
        pt: 'O roteiro chega a 5.000 m. Consulte seu médico antes da viagem; o chá de coca também ajuda.',
        fr: 'Le parcours atteint 5 000 m. Demandez conseil à votre médecin avant le départ ; le maté de coca aide aussi.',
        it: 'Il percorso arriva a 5.000 m. Chiedete al vostro medico prima del viaggio; anche il tè di coca aiuta.',
      } },
  ],
};
