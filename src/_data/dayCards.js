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
  },
};
