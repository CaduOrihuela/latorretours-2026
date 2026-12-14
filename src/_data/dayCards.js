// Traducciones de los bloques de día (título y resumen) que van bajo el mapa de ruta.
// Los bloques se escriben en inglés (tourDays.json y facts.js); aquí está cada texto en es, pt, fr e it, en ese orden.
// Un título que es solo "Lugar → Lugar" no necesita entrada: se muestra igual en todos los idiomas.
// Un texto sin entrada se muestra en inglés hasta que se traduzca.
export const LANG_INDEX = { es: 0, pt: 1, fr: 2, it: 3 };

export default {
  titles: {
    'Siloli Desert → Candelaria': ['Desierto de Siloli → Candelaria', 'Desierto de Siloli → Candelaria', 'Desierto de Siloli → Candelaria', 'Desierto de Siloli → Candelaria'],
    'Salt Flat → Uyuni': ['Salar → Uyuni', 'Salar → Uyuni', 'Salar → Uyuni', 'Salar → Uyuni'],
    'Licancabur Volcano trek': ['Ascenso al volcán Licancabur', 'Subida ao vulcão Licancabur', 'Ascension du volcan Licancabur', 'Salita al vulcano Licancabur'],
    // Fichas de 3 días, Bolivia y La Paz (2026-12-04).
    'Salt Flat → Garci Mendoza': ['Salar → Garci Mendoza', 'Salar → Garci Mendoza', 'Salar → Garci Mendoza', 'Salar → Garci Mendoza'],
    'Sajama National Park': ['Parque Nacional Sajama', 'Parque Nacional Sajama', 'Parc national Sajama', 'Parco Nazionale Sajama'],
    'Sajama National Park → La Paz': ['Parque Nacional Sajama → La Paz', 'Parque Nacional Sajama → La Paz', 'Parc national Sajama → La Paz', 'Parco Nazionale Sajama → La Paz'],
    'La Paz city tour': ['City tour de La Paz', 'City tour em La Paz', 'Visite de la ville de La Paz', 'Tour della città di La Paz'],
    'Lake Titicaca → La Paz': ['Lago Titicaca → La Paz', 'Lago Titicaca → La Paz', 'Lac Titicaca → La Paz', 'Lago Titicaca → La Paz'],
    'Full day in Sucre': ['Día completo en Sucre', 'Dia inteiro em Sucre', 'Journée complète à Sucre', 'Giornata intera a Sucre'],
    'Tupiza canyons': ['Cañones de Tupiza', 'Cânions de Tupiza', 'Canyons de Tupiza', 'Canyon di Tupiza'],
    'Teleférico to El Alto': ['Teleférico a El Alto', 'Teleférico até El Alto', 'Teleférico vers El Alto', 'Teleférico per El Alto'],
  },
  texts: {
    'Palala, El Sillar, Ciudad del Encanto, Palacio Quemado, Ciudad de Roma viewpoint': [
      'Palala, El Sillar, Ciudad del Encanto, Palacio Quemado, mirador de Ciudad de Roma',
      'Palala, El Sillar, Ciudad del Encanto, Palacio Quemado, mirante da Ciudad de Roma',
      'Palala, El Sillar, Ciudad del Encanto, Palacio Quemado, belvédère de Ciudad de Roma',
      'Palala, El Sillar, Ciudad del Encanto, Palacio Quemado, belvedere di Ciudad de Roma'],
    'Laguna Amarilla, Laguna Celeste, Uturuncu Volcano, Quetena, hot springs under the stars': [
      'Laguna Amarilla, Laguna Celeste, volcán Uturuncu, Quetena, aguas termales bajo las estrellas',
      'Laguna Amarilla, Laguna Celeste, vulcão Uturuncu, Quetena, fontes termais sob as estrelas',
      'Laguna Amarilla, Laguna Celeste, volcan Uturuncu, Quetena, sources chaudes sous les étoiles',
      'Laguna Amarilla, Laguna Celeste, vulcano Uturuncu, Quetena, sorgenti termali sotto le stelle'],
    'Hot springs sunrise, Desierto Dalí, Laguna Verde, Sol de Mañana Geysers, Laguna Colorada': [
      'Amanecer en las termas, Desierto Dalí, Laguna Verde, géiseres Sol de Mañana, Laguna Colorada',
      'Nascer do sol nas termas, Desierto Dalí, Laguna Verde, gêiseres Sol de Mañana, Laguna Colorada',
      'Lever du soleil aux thermes, Desierto Dalí, Laguna Verde, geysers Sol de Mañana, Laguna Colorada',
      'Alba alle terme, Desierto Dalí, Laguna Verde, geyser Sol de Mañana, Laguna Colorada'],
    'Árbol de Piedra, Andean lagoons, Laguna Negra, Salar de Uyuni sunset': [
      'Árbol de Piedra, lagunas andinas, Laguna Negra, atardecer en el Salar de Uyuni',
      'Árbol de Piedra, lagoas andinas, Laguna Negra, pôr do sol no Salar de Uyuni',
      'Árbol de Piedra, lagunes andines, Laguna Negra, coucher de soleil sur le Salar d’Uyuni',
      'Árbol de Piedra, lagune andine, Laguna Negra, tramonto sul Salar de Uyuni'],
    'Sunrise on the Salar, Incahuasi Island, Ojos de Agua, Train Cemetery': [
      'Amanecer en el salar, Isla Incahuasi, Ojos de Agua, Cementerio de Trenes',
      'Nascer do sol no salar, Isla Incahuasi, Ojos de Agua, Cementerio de Trenes',
      'Lever du soleil sur le salar, île Incahuasi, Ojos de Agua, Cementerio de Trenes',
      'Alba sul salar, isola Incahuasi, Ojos de Agua, Cementerio de Trenes'],
    'San Pablo de Lípez, Relave, Laguna Amarilla, Laguna Celeste at the foot of Uturuncu': [
      'San Pablo de Lípez, Relave, Laguna Amarilla, Laguna Celeste al pie del Uturuncu',
      'San Pablo de Lípez, Relave, Laguna Amarilla, Laguna Celeste aos pés do Uturuncu',
      'San Pablo de Lípez, Relave, Laguna Amarilla, Laguna Celeste au pied de l’Uturuncu',
      'San Pablo de Lípez, Relave, Laguna Amarilla, Laguna Celeste ai piedi dell’Uturuncu'],
    'Hot springs, Laguna Verde, Desierto Dalí, Sol de Mañana Geysers, Laguna Colorada': [
      'Aguas termales, Laguna Verde, Desierto Dalí, géiseres Sol de Mañana, Laguna Colorada',
      'Fontes termais, Laguna Verde, Desierto Dalí, gêiseres Sol de Mañana, Laguna Colorada',
      'Sources chaudes, Laguna Verde, Desierto Dalí, geysers Sol de Mañana, Laguna Colorada',
      'Sorgenti termali, Laguna Verde, Desierto Dalí, geyser Sol de Mañana, Laguna Colorada'],
    'Árbol de Piedra, Laguna Honda, Laguna Hedionda, Laguna Cañapa, Volcán Ollagüe viewpoint': [
      'Árbol de Piedra, Laguna Honda, Laguna Hedionda, Laguna Cañapa, mirador del volcán Ollagüe',
      'Árbol de Piedra, Laguna Honda, Laguna Hedionda, Laguna Cañapa, mirante do vulcão Ollagüe',
      'Árbol de Piedra, Laguna Honda, Laguna Hedionda, Laguna Cañapa, belvédère du volcan Ollagüe',
      'Árbol de Piedra, Laguna Honda, Laguna Hedionda, Laguna Cañapa, belvedere del vulcano Ollagüe'],
    'Uturuncu Volcano summit trek, Laguna Kollpa, Polques hot springs under the stars': [
      'Ascenso a la cumbre del volcán Uturuncu, Laguna Kollpa, termas de Polques bajo las estrellas',
      'Subida ao cume do vulcão Uturuncu, Laguna Kollpa, termas de Polques sob as estrelas',
      'Ascension du volcan Uturuncu, Laguna Kollpa, sources chaudes de Polques sous les étoiles',
      'Salita in vetta al vulcano Uturuncu, Laguna Kollpa, terme di Polques sotto le stelle'],
    'Laguna Kollpa, Polques hot springs, Desierto Dalí, Laguna Verde': [
      'Laguna Kollpa, aguas termales de Polques, Desierto Dalí, Laguna Verde',
      'Laguna Kollpa, fontes termais de Polques, Desierto Dalí, Laguna Verde',
      'Laguna Kollpa, sources chaudes de Polques, Desierto Dalí, Laguna Verde',
      'Laguna Kollpa, sorgenti termali di Polques, Desierto Dalí, Laguna Verde'],
    'Early start, trek to the summit crater, Laguna Verde, Desierto Dalí': [
      'Salida de madrugada, ascenso al cráter de la cumbre, Laguna Verde, Desierto Dalí',
      'Saída de madrugada, subida à cratera do cume, Laguna Verde, Desierto Dalí',
      'Départ avant l’aube, ascension jusqu’au cratère du sommet, Laguna Verde, Desierto Dalí',
      'Partenza prima dell’alba, salita al cratere in vetta, Laguna Verde, Desierto Dalí'],
    'Sol de Mañana Geysers, Laguna Colorada, Árbol de Piedra, Andean lagoons, Laguna Negra': [
      'Géiseres Sol de Mañana, Laguna Colorada, Árbol de Piedra, lagunas andinas, Laguna Negra',
      'Gêiseres Sol de Mañana, Laguna Colorada, Árbol de Piedra, lagoas andinas, Laguna Negra',
      'Geysers Sol de Mañana, Laguna Colorada, Árbol de Piedra, lagunes andines, Laguna Negra',
      'Geyser Sol de Mañana, Laguna Colorada, Árbol de Piedra, lagune andine, Laguna Negra'],
    // Observaciones del dueño del 2026-12-07: Uturuncu duerme en Quetena; Tunupa hace el salar el día 4 y el volcán el día 5.
    'Uturuncu Volcano summit trek, afternoon in Quetena': [
      'Ascenso a la cumbre del volcán Uturuncu, tarde en Quetena',
      'Subida ao cume do vulcão Uturuncu, tarde em Quetena',
      'Ascension du volcan Uturuncu, après-midi à Quetena',
      'Salita in vetta al vulcano Uturuncu, pomeriggio a Quetena'],
    'Sunrise on the Salar, Incahuasi Island, Ojos de Agua, salt flat sunset': [
      'Amanecer en el salar, Isla Incahuasi, Ojos de Agua, atardecer en el salar',
      'Nascer do sol no salar, Isla Incahuasi, Ojos de Agua, pôr do sol no salar',
      'Lever du soleil sur le salar, île Incahuasi, Ojos de Agua, coucher de soleil sur le salar',
      'Alba sul salar, isola Incahuasi, Ojos de Agua, tramonto sul salar'],
    'Tunupa Volcano viewpoint, trek up the volcano, salt flat crossing, Train Cemetery': [
      'Mirador del volcán Tunupa, ascenso al volcán, cruce del salar, Cementerio de Trenes',
      'Mirante do vulcão Tunupa, subida ao vulcão, travessia do salar, Cementerio de Trenes',
      'Belvédère du Tunupa, ascension du volcan, traversée du salar, Cementerio de Trenes',
      'Belvedere del vulcano Tunupa, salita al vulcano, traversata del salar, Cementerio de Trenes'],
    'Early drive to Coquesa, Tunupa Volcano viewpoint, trek up the volcano, salt flat sunset': [
      'Viaje temprano a Coquesa, mirador del volcán Tunupa, ascenso al volcán, atardecer en el salar',
      'Viagem cedo a Coquesa, mirante do vulcão Tunupa, subida ao vulcão, pôr do sol no salar',
      'Route matinale vers Coquesa, belvédère du Tunupa, ascension du volcan, coucher de soleil sur le salar',
      'Trasferimento all’alba a Coquesa, belvedere del vulcano Tunupa, salita al vulcano, tramonto sul salar'],
    'Laguna Kollpa, border crossing, Laguna Cejar, Laguna Tebinquinche': [
      'Laguna Kollpa, cruce de frontera, Laguna Cejar, Laguna Tebinquinche',
      'Laguna Kollpa, travessia da fronteira, Laguna Cejar, Laguna Tebinquinche',
      'Laguna Kollpa, passage de la frontière, Laguna Cejar, Laguna Tebinquinche',
      'Laguna Kollpa, attraversamento del confine, Laguna Cejar, Laguna Tebinquinche'],
    'Sunrise and breakfast at Geysers del Tatio, Valle de la Luna, sunset viewpoint': [
      'Amanecer y desayuno en los Géiseres del Tatio, Valle de la Luna, mirador al atardecer',
      'Nascer do sol e café da manhã nos Gêiseres del Tatio, Valle de la Luna, mirante ao pôr do sol',
      'Lever du soleil et petit-déjeuner aux geysers del Tatio, Valle de la Luna, coucher de soleil',
      'Alba e colazione ai Geyser del Tatio, Valle de la Luna, belvedere al tramonto'],
    'Laguna Verde, Desierto Dalí, hot springs, Sol de Mañana Geysers, Laguna Colorada': [
      'Laguna Verde, Desierto Dalí, aguas termales, géiseres Sol de Mañana, Laguna Colorada',
      'Laguna Verde, Desierto Dalí, fontes termais, gêiseres Sol de Mañana, Laguna Colorada',
      'Laguna Verde, Desierto Dalí, sources chaudes, geysers Sol de Mañana, Laguna Colorada',
      'Laguna Verde, Desierto Dalí, sorgenti termali, geyser Sol de Mañana, Laguna Colorada'],
    'Toroyoj, Cañón del Duende, El Angosto, Entre Ríos viewpoint, La Torre rock': [
      'Toroyoj, Cañón del Duende, El Angosto, mirador de Entre Ríos, roca La Torre',
      'Toroyoj, Cañón del Duende, El Angosto, mirante de Entre Ríos, rocha La Torre',
      'Toroyoj, Cañón del Duende, El Angosto, belvédère d’Entre Ríos, rocher La Torre',
      'Toroyoj, Cañón del Duende, El Angosto, belvedere di Entre Ríos, roccia La Torre'],
    'El Angosto, Entre Ríos viewpoint, La Torre rock, Toroyoj': [
      'El Angosto, mirador de Entre Ríos, roca La Torre, Toroyoj',
      'El Angosto, mirante de Entre Ríos, rocha La Torre, Toroyoj',
      'El Angosto, belvédère d’Entre Ríos, rocher La Torre, Toroyoj',
      'El Angosto, belvedere di Entre Ríos, roccia La Torre, Toroyoj'],
    // Fichas de 3 días, Bolivia y La Paz (2026-12-04).
    'Sunrise on the Salar, Incahuasi Island, Ojos de Agua, northern part of the salt flat': [
      'Amanecer en el salar, Isla Incahuasi, Ojos de Agua, parte norte del salar',
      'Nascer do sol no salar, Isla Incahuasi, Ojos de Agua, parte norte do salar',
      'Lever du soleil sur le salar, île Incahuasi, Ojos de Agua, partie nord du salar',
      'Alba sul salar, isola Incahuasi, Ojos de Agua, parte nord del salar'],
    'Chipaya village, Sakewa lagoon, Río Lauca Chullpares, Macaya lagoon': [
      'Pueblo de Chipaya, laguna Sakewa, chullpares del río Lauca, laguna Macaya',
      'Povoado de Chipaya, lagoa Sakewa, chullpares do rio Lauca, lagoa Macaya',
      'Village de Chipaya, lagune Sakewa, chullpares du Rio Lauca, lagune Macaya',
      'Villaggio di Chipaya, laguna Sakewa, chullpares del Rio Lauca, laguna Macaya'],
    // 3 días Uyuni–La Paz por Sajama, itinerario nuevo del dueño (2026-12-09): noche en Chipaya y el parque el último día.
    'Salar de Uyuni crossing, Tunupa Volcano viewpoint, Salinas de Garci Mendoza, Alcaya, Chipaya village': [
      'Cruce del Salar de Uyuni, mirador del volcán Tunupa, Salinas de Garci Mendoza, Alcaya, pueblo de Chipaya',
      'Travessia do Salar de Uyuni, mirante do vulcão Tunupa, Salinas de Garci Mendoza, Alcaya, povoado de Chipaya',
      'Traversée du Salar d’Uyuni, belvédère du volcan Tunupa, Salinas de Garci Mendoza, Alcaya, village de Chipaya',
      'Traversata del Salar de Uyuni, belvedere del vulcano Tunupa, Salinas de Garci Mendoza, Alcaya, villaggio di Chipaya'],
    'Sakewa lagoon, Río Lauca Chullpares, Macaya lagoon': [
      'Laguna Sakewa, chullpares del río Lauca, laguna Macaya',
      'Lagoa Sakewa, chullpares do rio Lauca, lagoa Macaya',
      'Lagune Sakewa, chullpares du Rio Lauca, lagune Macaya',
      'Laguna Sakewa, chullpares del Rio Lauca, laguna Macaya'],
    'Geysers, Huallaqueri viewpoint, hot springs, queñua forest, Huayna Kota lagoon, Curahuara de Carangas church': [
      'Géiseres, mirador de Huallaqueri, aguas termales, bosque de queñuas, laguna Huayna Kota, iglesia de Curahuara de Carangas',
      'Gêiseres, mirante de Huallaqueri, fontes termais, floresta de queñuas, lagoa Huayna Kota, igreja de Curahuara de Carangas',
      'Geysers, belvédère de Huallaqueri, sources chaudes, forêt de queñuas, lagune Huayna Kota, église de Curahuara de Carangas',
      'Geyser, belvedere di Huallaqueri, sorgenti termali, bosco di queñua, laguna Huayna Kota, chiesa di Curahuara de Carangas'],
    'Salar de Uyuni crossing, Chipaya village, Sakewa lagoon, Río Lauca Chullpares, Macaya lagoon': [
      'Cruce del Salar de Uyuni, pueblo de Chipaya, laguna Sakewa, chullpares del río Lauca, laguna Macaya',
      'Travessia do Salar de Uyuni, povoado de Chipaya, lagoa Sakewa, chullpares do rio Lauca, lagoa Macaya',
      'Traversée du Salar d’Uyuni, village de Chipaya, lagune Sakewa, chullpares du Rio Lauca, lagune Macaya',
      'Traversata del Salar de Uyuni, villaggio di Chipaya, laguna Sakewa, chullpares del Rio Lauca, laguna Macaya'],
    'Geysers, Huallaqueri viewpoint, hot springs, queñua forest, Huayna Kota lagoon': [
      'Géiseres, mirador de Huallaqueri, aguas termales, bosque de queñuas, laguna Huayna Kota',
      'Gêiseres, mirante de Huallaqueri, fontes termais, floresta de queñuas, lagoa Huayna Kota',
      'Geysers, belvédère de Huallaqueri, sources chaudes, forêt de queñuas, lagune Huayna Kota',
      'Geyser, belvedere di Huallaqueri, sorgenti termali, bosco di queñua, laguna Huayna Kota'],
    'Curahuara de Carangas colonial church, Rocas Volcánicas, Chullpares de Pataj Chullpa': [
      'Iglesia colonial de Curahuara de Carangas, Rocas Volcánicas, Chullpares de Pataj Chullpa',
      'Igreja colonial de Curahuara de Carangas, Rocas Volcánicas, Chullpares de Pataj Chullpa',
      'Église coloniale de Curahuara de Carangas, Rocas Volcánicas, Chullpares de Pataj Chullpa',
      'Chiesa coloniale di Curahuara de Carangas, Rocas Volcánicas, Chullpares de Pataj Chullpa'],
    'Patacamaya, Chullpares de Pataj Chullpa, Rocas Volcánicas, Curahuara de Carangas church': [
      'Patacamaya, Chullpares de Pataj Chullpa, Rocas Volcánicas, iglesia de Curahuara de Carangas',
      'Patacamaya, Chullpares de Pataj Chullpa, Rocas Volcánicas, igreja de Curahuara de Carangas',
      'Patacamaya, Chullpares de Pataj Chullpa, Rocas Volcánicas, église de Curahuara de Carangas',
      'Patacamaya, Chullpares de Pataj Chullpa, Rocas Volcánicas, chiesa di Curahuara de Carangas'],
    'Tiwanaku archaeological site, Puerta del Sol, Copacabana Cathedral, the Calvary': [
      'Centro arqueológico de Tiwanaku, Puerta del Sol, Catedral de Copacabana, El Calvario',
      'Centro arqueológico de Tiwanaku, Puerta del Sol, Catedral de Copacabana, o Calvário',
      'Site archéologique de Tiwanaku, Puerta del Sol, cathédrale de Copacabana, le calvaire',
      'Sito archeologico di Tiwanaku, Puerta del Sol, Cattedrale di Copacabana, il Calvario'],
    'Boat to Isla del Sol, Pilkokaina, Yumani steps, Fountain of Youth, return to La Paz': [
      'Bote a la Isla del Sol, Pilkokaina, escalinatas de Yumani, Fuente de la Juventud, regreso a La Paz',
      'Barco até a Isla del Sol, Pilkokaina, escadarias de Yumani, Fonte da Juventude, retorno a La Paz',
      'Bateau jusqu’à l’Isla del Sol, Pilkokaina, escaliers de Yumani, fontaine de Jouvence, retour à La Paz',
      'Barca per l’Isla del Sol, Pilkokaina, scalinata di Yumani, fontana della Giovinezza, ritorno a La Paz'],
    'Lake Titicaca crossing, Pilkokaina, Yumani steps, Fountain of Youth, Inca garden': [
      'Cruce del lago Titicaca, Pilkokaina, escalinatas de Yumani, Fuente de la Juventud, jardín inca',
      'Travessia do lago Titicaca, Pilkokaina, escadarias de Yumani, Fonte da Juventude, jardim inca',
      'Traversée du lac Titicaca, Pilkokaina, escaliers de Yumani, fontaine de Jouvence, jardin inca',
      'Traversata del lago Titicaca, Pilkokaina, scalinata di Yumani, fontana della Giovinezza, giardino inca'],
    'Lake Titicaca crossing, Isla del Sol, Pilkokaina, Yumani steps, Fountain of Youth': [
      'Cruce del lago Titicaca, Isla del Sol, Pilkokaina, escalinatas de Yumani, Fuente de la Juventud',
      'Travessia do lago Titicaca, Isla del Sol, Pilkokaina, escadarias de Yumani, Fonte da Juventude',
      'Traversée du lac Titicaca, Isla del Sol, Pilkokaina, escaliers de Yumani, fontaine de Jouvence',
      'Traversata del lago Titicaca, Isla del Sol, Pilkokaina, scalinata di Yumani, fontana della Giovinezza'],
    'Return to Copacabana, back to La Paz, optional transport on to Puno': [
      'Regreso a Copacabana, vuelta a La Paz, transporte opcional a Puno',
      'Retorno a Copacabana, volta a La Paz, transporte opcional até Puno',
      'Retour à Copacabana puis à La Paz, transport en option jusqu’à Puno',
      'Ritorno a Copacabana, rientro a La Paz, trasferimento facoltativo a Puno'],
    'Road to Potosí, Casa de la Moneda, free time in the colonial city': [
      'Viaje a Potosí, Casa de la Moneda, tiempo libre en la ciudad colonial',
      'Viagem para Potosí, Casa de la Moneda, tempo livre na cidade colonial',
      'Route vers Potosí, Casa de la Moneda, temps libre dans la ville coloniale',
      'Viaggio a Potosí, Casa de la Moneda, tempo libero nella città coloniale'],
    'Cerro Rico mine tour, ore processing, afternoon drive to Sucre': [
      'Tour a las minas del Cerro Rico, procesamiento del mineral, viaje a Sucre por la tarde',
      'Visita à mina do Cerro Rico, processamento do minério, viagem para Sucre à tarde',
      'Visite de la mine du Cerro Rico, traitement du minerai, route vers Sucre l’après-midi',
      'Visita alle miniere del Cerro Rico, lavorazione del minerale, viaggio a Sucre nel pomeriggio'],
    'Cerro Rico mine tour, ore processing, afternoon drive to Tupiza': [
      'Tour a las minas del Cerro Rico, procesamiento del mineral, viaje a Tupiza por la tarde',
      'Visita à mina do Cerro Rico, processamento do minério, viagem para Tupiza à tarde',
      'Visite de la mine du Cerro Rico, traitement du minerai, route vers Tupiza l’après-midi',
      'Visita alle miniere del Cerro Rico, lavorazione del minerale, viaggio a Tupiza nel pomeriggio'],
    'Palacio de la Glorieta, local cemetery, local market, sunset view from La Recoleta': [
      'Palacio de la Glorieta, cementerio local, mercado local, atardecer desde La Recoleta',
      'Palacio de la Glorieta, cemitério local, mercado local, pôr do sol visto de La Recoleta',
      'Palacio de la Glorieta, cimetière local, marché local, coucher de soleil depuis La Recoleta',
      'Palacio de la Glorieta, cimitero locale, mercato locale, tramonto da La Recoleta'],
    'Morning flight to La Paz, Mirador Killi Killi, Plaza Murillo, Mercado de las Brujas, Teleférico': [
      'Vuelo a La Paz por la mañana, Mirador Killi Killi, Plaza Murillo, Mercado de las Brujas, Teleférico',
      'Voo para La Paz pela manhã, Mirador Killi Killi, Plaza Murillo, Mercado de las Brujas, Teleférico',
      'Vol pour La Paz le matin, Mirador Killi Killi, Plaza Murillo, Mercado de las Brujas, Teleférico',
      'Volo per La Paz al mattino, Mirador Killi Killi, Plaza Murillo, Mercado de las Brujas, Teleférico'],
    'Flight from Santa Cruz, arrival in Sucre, transfer to your accommodation': [
      'Vuelo desde Santa Cruz, llegada a Sucre, traslado a tu alojamiento',
      'Voo de Santa Cruz, chegada a Sucre, traslado até a sua hospedagem',
      'Vol depuis Santa Cruz, arrivée à Sucre, transfert jusqu’à votre hébergement',
      'Volo da Santa Cruz, arrivo a Sucre, trasferimento al vostro alloggio'],
    'Puerta del Diablo, Cañón del Inca, Cañón del Duende hike, Toroyoj, Entre Ríos': [
      'Puerta del Diablo, Cañón del Inca, caminata al Cañón del Duende, Toroyoj, Entre Ríos',
      'Puerta del Diablo, Cañón del Inca, caminhada ao Cañón del Duende, Toroyoj, Entre Ríos',
      'Puerta del Diablo, Cañón del Inca, randonnée au Cañón del Duende, Toroyoj, Entre Ríos',
      'Puerta del Diablo, Cañón del Inca, camminata al Cañón del Duende, Toroyoj, Entre Ríos'],
    'Relave, Laguna Amarilla, Laguna Celeste at the foot of Uturuncu Volcano': [
      'Relave, Laguna Amarilla, Laguna Celeste al pie del volcán Uturuncu',
      'Relave, Laguna Amarilla, Laguna Celeste aos pés do vulcão Uturuncu',
      'Relave, Laguna Amarilla, Laguna Celeste au pied du volcan Uturuncu',
      'Relave, Laguna Amarilla, Laguna Celeste ai piedi del vulcano Uturuncu'],
    'Train Cemetery, Colchani, Incahuasi Island, Salar de Uyuni sunset': [
      'Cementerio de Trenes, Colchani, Isla Incahuasi, atardecer en el Salar de Uyuni',
      'Cementerio de Trenes, Colchani, Isla Incahuasi, pôr do sol no Salar de Uyuni',
      'Cementerio de Trenes, Colchani, île Incahuasi, coucher de soleil sur le Salar d’Uyuni',
      'Cementerio de Trenes, Colchani, isola Incahuasi, tramonto sul Salar de Uyuni'],
    'Laguna Negra, Andean lagoons, Siloli Desert, Árbol de Piedra, Laguna Colorada': [
      'Laguna Negra, lagunas andinas, Desierto de Siloli, Árbol de Piedra, Laguna Colorada',
      'Laguna Negra, lagoas andinas, Desierto de Siloli, Árbol de Piedra, Laguna Colorada',
      'Laguna Negra, lagunes andines, Desierto de Siloli, Árbol de Piedra, Laguna Colorada',
      'Laguna Negra, lagune andine, Desierto de Siloli, Árbol de Piedra, Laguna Colorada'],
    'Sunrise at the geysers, hot springs, Desierto Dalí, Laguna Verde, Hito Cajón border': [
      'Amanecer en los géiseres, aguas termales, Desierto Dalí, Laguna Verde, frontera de Hito Cajón',
      'Nascer do sol nos gêiseres, fontes termais, Desierto Dalí, Laguna Verde, fronteira de Hito Cajón',
      'Lever du soleil aux geysers, sources chaudes, Desierto Dalí, Laguna Verde, frontière de Hito Cajón',
      'Alba ai geyser, sorgenti termali, Desierto Dalí, Laguna Verde, confine di Hito Cajón'],
    'Sunrise at the geysers, Polques hot springs, Desierto Dalí, Laguna Verde': [
      'Amanecer en los géiseres, aguas termales de Polques, Desierto Dalí, Laguna Verde',
      'Nascer do sol nos gêiseres, fontes termais de Polques, Desierto Dalí, Laguna Verde',
      'Lever du soleil aux geysers, sources chaudes de Polques, Desierto Dalí, Laguna Verde',
      'Alba ai geyser, sorgenti termali di Polques, Desierto Dalí, Laguna Verde'],
    'Start of the city tour, viewpoint with extraordinary views of La Paz': [
      'Inicio del city tour, mirador con vistas extraordinarias de La Paz',
      'Início do city tour, mirante com vistas extraordinárias de La Paz',
      'Début de la visite, belvédère avec une vue extraordinaire sur La Paz',
      'Inizio del tour della città, belvedere con straordinarie vedute di La Paz'],
    'Center of La Paz, Presidential Palace (Palacio Quemado, the “Burned Palace”)': [
      'Centro de La Paz, Palacio Presidencial (Palacio Quemado)',
      'Centro de La Paz, Palácio Presidencial (Palacio Quemado, o “palácio queimado”)',
      'Centre de La Paz, palais présidentiel (Palacio Quemado, le « palais brûlé »)',
      'Centro di La Paz, Palazzo Presidenziale (Palacio Quemado, il “palazzo bruciato”)'],
    'Urban square, Basilica of San Francisco, San Francisco Museum and Cultural Center': [
      'Atrio urbano, Basílica de San Francisco, Centro Cultural Museo San Francisco',
      'Átrio urbano, Basílica de San Francisco, Centro Cultural Museo San Francisco',
      'Parvis, basilique San Francisco, centre culturel-musée San Francisco',
      'Sagrato urbano, Basilica di San Francisco, Centro Culturale Museo San Francisco'],
    'Witches’ Market on Linares Street, yatiris, potions, dried frogs, medicinal plants': [
      'Mercado de las Brujas en la calle Linares, yatiris, pócimas, ranas disecadas, plantas medicinales',
      'Mercado das Bruxas na rua Linares, yatiris, poções, sapos secos, plantas medicinais',
      'Marché des Sorcières, calle Linares : yatiris, potions, grenouilles séchées, plantes médicinales',
      'Mercato delle Streghe in Calle Linares, yatiris, pozioni, rane essiccate, piante medicinali'],
    'Afternoon cable car round trip to El Alto, views of the city from a different angle': [
      'Por la tarde, ida y vuelta en teleférico a El Alto, vistas de la ciudad desde otra perspectiva',
      'À tarde, ida e volta de teleférico a El Alto, vistas da cidade de outra perspectiva',
      'L’après-midi, aller-retour en téléphérique jusqu’à El Alto, la ville sous un autre angle',
      'Nel pomeriggio, andata e ritorno in funivia a El Alto, la città da una prospettiva diversa'],
    'Afternoon visit to the Moon Valley, clay spires and ravines carved by erosion': [
      'Por la tarde, visita al Valle de la Luna, agujas y quebradas de arcilla talladas por la erosión',
      'À tarde, visita ao Valle de la Luna, pináculos e ravinas de argila esculpidos pela erosão',
      'L’après-midi, visite de la Valle de la Luna, flèches et ravins d’argile sculptés par l’érosion',
      'Nel pomeriggio, visita alla Valle de la Luna, guglie e burroni d’argilla scolpiti dall’erosione'],
  },
};
