// Lee el contenido extraído (content/) y arma lo que usan las plantillas:
// tours, orígenes y una lista de páginas por tipo, cada una en todos los idiomas.

import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { PAGES, NEW_PAGES, LANGS, fileKey } from '../../scripts/pages.mjs';
import ui from './ui.js';
import facts from './facts.js';
import cards from './cards.js';
import dayCards, { LANG_INDEX } from './dayCards.js';
import { bannerOf, bannerMoreOf } from './banners.js';
import { num } from '../../scripts/format.mjs';

// La raíz del proyecto es la carpeta desde la que se genera el sitio (npm run dev / build). No se calcula desde la ubicación de
// este archivo porque Astro lo empaqueta al generar y esa ubicación cambia.
const ROOT = process.cwd();
// El inglés que se muestra es el revisado (content/en-us). El de la web actual (content/en) no se muestra:
// es la clave de las traducciones y de él se leen los importes, que siguen un formato fijo.
const FOLDER = { en: 'en-us' };
const file = (folder, key) => join(ROOT, 'content', folder, key + '.json');
const read = (path) => JSON.parse(readFileSync(path, 'utf8'));
// Un tour nuevo (NEW_PAGES) solo existe en content/en-us: mientras no se traduzca, los demás idiomas muestran ese inglés,
// que también hace de clave donde los tours de la web actual usan content/en.
const load = (lang, key) => { const own = file(FOLDER[lang] || lang, key); return read(existsSync(own) ? own : file('en-us', key)); };
const source = (key) => { const own = file('en', key); return read(existsSync(own) ? own : file('en-us', key)); };
const PREFIX = Object.fromEntries(LANGS.map((l) => [l.code, l.prefix]));
const CODES = LANGS.map((l) => l.code);
// Días compartidos: un día de itinerario que es igual en varias fichas se escribe una sola vez, en content/days/<idioma>.json,
// y cada ficha lo nombra por su clave ({ "day": "siloli-candelaria" }). Al cambiar ese texto, cambia en todas las fichas que lo usan.
// Cada uno trae el recorrido (title), el relato (html) y las notas por versión del final (notes); una ficha con otras notas
// (otro hotel, otra noche anterior) lleva las suyas: { "day": "…", "notes": "…" }; y una cuyo recorrido empieza en otro lugar
// con el mismo relato lleva su título: { "day": "…", "title": "…" }.
// Aquí vuelve a ser un día como los demás, con el número que le toca en esa ficha ("DAY 3: …").
// Los pasa a compartidos scripts/share-days.py, que solo junta los que ya son idénticos en los cinco idiomas.
const DAY_PREFIX = { en: 'DAY {n}: ', es: 'DÍA {n}: ', pt: 'DIA {n}: ', fr: 'JOUR {n} : ', it: 'GIORNO {n}: ' };
const sharedDays = Object.fromEntries(CODES.map((c) => { const f = join(ROOT, 'content', 'days', (FOLDER[c] || c) + '.json'); return [c, existsSync(f) ? read(f) : {}]; }));
function dayOf(s, i, lang, key) {
  if (!s.day) return s;
  const d = sharedDays[lang][s.day];
  if (!d) throw new Error(`${key}: el día compartido "${s.day}" no está en content/days/${FOLDER[lang] || lang}.json`);
  return { title: DAY_PREFIX[lang].replace('{n}', i + 1) + (s.title ?? d.title), html: d.html + (s.notes ?? d.notes ?? '') };
}
const loc = (lang, path) => PREFIX[lang] + path;
const alt = (path) => Object.fromEntries(CODES.map((c) => [c, loc(c, path)]));
const stripLang = (href) => (href || '').replace(/^\/(es|pt|fr|it)(?=\/)/, '');
const plain = (html) => (html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const cut = (s, n = 155) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,;:.]$/, '') + '…');

const hour = (o, lang) => (o ? (lang === 'en' ? o.en : o.x) : '');

// Los títulos llegan con mayúsculas y minúsculas mezcladas; aquí se normalizan.
const SMALL = new Set(['a', 'al', 'and', 'around', 'au', 'aux', 'by', 'com', 'con', 'da', 'dal', 'das', 'de', 'del', 'des', 'di', 'do', 'dos', 'du', 'e', 'ed', 'el', 'em', 'en', 'et', 'from', 'il', 'in', 'la', 'las', 'le', 'les', 'los', 'na', 'no', 'o', 'of', 'or', 'ou', 'para', 'per', 'por', 'the', 'to', 'with', 'y', 'à']);
// En inglés cada palabra del título lleva mayúscula. En español, portugués, francés e italiano solo la
// primera palabra de cada tramo y los nombres propios. COMMON son las palabras corrientes de esos idiomas
// que van en minúscula; lo que no figure aquí se trata como nombre propio, así un lugar nunca queda en minúscula.
const COMMON = new Set(`
  aguas alrededor alrededores amante amantes andinas aventura bella bicicleta buscando básico básicos cabalgatas caballo
  carro categoría cañones cielo ciudades coche compartido completo condiciones contar contáctanos convirtiendo corazón cómo
  desde día días dónde encuentra entero escalada escalando especiales esta está estándar experiencia explora favor grande
  grupo géiseres hasta hacia historias horas hospedaje hospedajes hostal incluido incluye itinerario joya leer listo llegar
  llevar medio minas mundo más naturaleza necesitas noche noches nosotros nuestros paseos personas política populares precios
  privacidad privado quiero reales reservar retorno ruta sal selecciona seleccione si sin sobre sueños tamaño termales tierra
  triatlón tu términos un una ven viaje visitando volcanes vuelo últimos únete
  ao aos arredores até bela bike básica básicas carromeio categoria cavalo chegar cidades como compartilhado condições conosco
  contato coração cânions cânyons céu deseja deserto dia dias encontra entre especiais essa experiência explore fontes
  gêiseres histórias hospedagem hospedagens hostel inclui inteiro joia junte leia levar maior mais mineira natureza nas noite
  noites nos nosso nossos não nós num numa onde paixão partir passeio passeios pela pelas pelo pelos pessoas precisa preços
  privacidade privativo pronto quero reais região rota saindo se selecione seu sonhos sua tamanho termais termos terra
  transformando triathlon triatlo jipe meio mina padrão um uma usa venha viagem voo vulcão vulcões às
  amoureux andines ascension auberge auberges autour avec aventure basique basiques canyons catégorie cette chaudes cheval
  chez ciel cimetière circuit circuits comment complet complète confidentialité contactez cœur dans demi depuis dernière
  désert emporter environs est exception excursion excursions explorer expérience générales grand groupe heures histoires
  hébergement hébergements inclus indiquer itinéraire je jeep jour journée jours joyau lac lagunes là magnifique mine monde
  national nature non notre nous nuit nuits où parc partagé passionnés personnes plus politique populaires pour privé prix
  programme prêts publication que qui raconter rejoignez rencontre rendre retour route réserver rêves sans savoir sel
  souhaitez sources sous spéciaux standard sur sélectionner taille terre trains transformer travers une vers veuillez veux
  ville villes visite voiture vol volcan volcans vos votre vous vélo véritables
  agli ai alla alle allo alloggi alloggio andine arrivare auto avventura bellissimo bici canyon cavallo cimitero città col
  come condiviso condizioni contattateci cosa cuore dalla dalle degli dei della delle dello dintorni distesa dove escursione
  escursioni esperienza esplora gioiello giornata giorni giorno giro incluso incontra informativa intera intorno lago lagune
  mezza miniere mondo natura nei nel nella noi nostri nostro notte notti numero ore ostelli ostello percorso persone più
  portare post preferite prenotare prezzi privacy privato pronti questa raccontare richiesti ritorno sale salita scalate scegliete
  scoprite selezionate semplice semplici sogni sorgenti speciali storie su sui sul sulla termali termini treni ultimo venite
  vere viaggio visita voglio volo vostra vulcani vulcano
`.split(/\s+/).filter(Boolean));
// Nombres que empiezan por artículo: el artículo también va en mayúscula.
const FIXED = ['La Paz', 'El Sillar', 'El Alto', 'La Torre', 'La Poronga', 'La Quiaca'];
const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);
function titleCase(s, lang = 'en') {
  if (!s) return '';
  const local = lang !== 'en';
  const lower = (w) => SMALL.has(w) || (local && COMMON.has(w));
  let first = true; // primera palabra del título o de un tramo (después de ":", "+" o de un guion entre espacios)
  let spaced = false; // el elemento anterior era un espacio
  const out = s.toLowerCase().split(/(\s+|[-/:–+])/).map((w) => {
    if (!w) return w;
    if (!w.trim()) { spaced = true; return w; }
    if (/^[-/:–+]$/.test(w)) { if (w !== '/' && (w !== '-' || spaced)) first = true; spaced = false; return w; }
    const start = first;
    first = false;
    spaced = false;
    // Elisión (d’Uyuni, l’Altiplano, all’Uturuncu): el artículo va en minúscula y lo que sigue se decide aparte.
    const m = local && w.match(/^(\p{L}{1,4})([’'])(.+)$/u);
    if (m) return (start ? cap(m[1]) : m[1]) + m[2] + (lower(m[3]) ? m[3] : cap(m[3]));
    return start || !lower(w) ? cap(w) : w;
  }).join('');
  return FIXED.reduce((t, name) => t.replace(new RegExp('\\b' + name + '\\b', 'gi'), name), out)
    .replace(/\bUsd\b/g, 'USD')
    // Una letra suelta al final es una variante ("Half Day Tour A"), no una preposición.
    .replace(/(\s)([ab])$/, (m, space, letter) => space + letter.toUpperCase());
}

const HTML_LANG = Object.fromEntries(LANGS.map((l) => [l.code, l.code === 'pt' ? 'pt-BR' : l.code]));
// banner: la foto de cabecera de la página (banners.js). bannerMore: las otras fotos, si el banner lleva varias que se turnan.
const page = (lang, path, title, desc, extra = {}) => ({ lang, htmlLang: HTML_LANG[lang], path, url: loc(lang, path), alt: alt(path), title, desc, banner: bannerOf(path), bannerMore: bannerMoreOf(path), ...extra });

// ── Tarjetas que ya existen en las páginas de sección: texto corto e imagen de cada tour ──
const HUB_KEYS = { salar: 'salar-de-uyuni', tupiza: 'tours-in-tupiza', bolivia: 'around-bolivia' };
const cardIndex = {};
for (const code of CODES) {
  cardIndex[code] = {};
  for (const key of Object.values(HUB_KEYS)) for (const c of load(code, key).cards || []) cardIndex[code][stripLang(c.href)] = c;
}

// ── Tours ──
// Hoja de precios del dueño (site.sheetCsv): una fila por precio, con el tour, la clave del precio y el monto.
// El tour es el final de la dirección de la ficha (el de 4 días conserva el nombre que ya tenía en la hoja).
// La clave sale del nombre en inglés de la versión: shared_basic, private_2_comfort (grupo de 2), o private_3_hours
// cuando el tour tiene un solo grupo privado. Si la hoja no tiene un precio, la ficha deja el suyo.
const SHEET_IDS = { 'salar-de-uyuni__4-days-tupiza-uyuni': '4-day-tupiza-uyuni' };
const sheetSlug = (name) => String(name).toLowerCase().replace(/\+/g, ' plus').replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
const sheetKeyOf = (groupKey, privateGroups, planName) => groupKey === 'shared'
  ? `shared_${sheetSlug(planName)}`
  : `private_${privateGroups > 1 ? groupKey + '_' : ''}${sheetSlug(planName)}`;
// Lo que Comfort+ añade a Comfort.
const STARLINK = { en: 'Starlink internet in the car', es: 'Internet Starlink en el vehículo', pt: 'Internet Starlink no veículo', fr: 'Internet Starlink dans le véhicule', it: 'Internet Starlink in auto' };
// Tours compartidos con Comfort+ (igual que Comfort, con 4 por vehículo y Starlink) y su precio.
// Ojo: la hoja de precios (site.sheetCsv) manda sobre este número cuando la ficha se abre; tienen que decir lo mismo.
const COMFORT_PLUS = {
  'salar-de-uyuni__4-days-tupiza-uyuni': 490,
  'salar-de-uyuni__5-days-tupiza-uyuni-ciudad-de-roma-and-laguna-celeste': 590,
  'salar-de-uyuni__6-day-trip-tupiza-uyuni-full-lipez-tour': 690,
  'salar-de-uyuni__5-days-tupiza-uyuni-uturuncu': 590,
  'salar-de-uyuni__5-days-tupiza-uyuni-licancabur': 590,
  'salar-de-uyuni__5-days-tupiza-uyuni-tunupa': 590,
  'salar-de-uyuni__3-days-uyuni-uyuni': 420,
  'salar-de-uyuni__3-days-uyuni-san-pedro': 450,
  'salar-de-uyuni__3-days-san-pedro-uyuni': 470,   // ya estaba en la hoja de precios del dueño (2026-12-04)
  'salar-de-uyuni__6-days-tupiza-san-pedro-atacama-uyuni': 1090,
};
// Tours que solo se hacen en forma privada: la caja de precios lo dice arriba (tour.privateOnly en ui.js). Pedido del dueño, 2026-12-10
// (el de 3 días Uyuni–La Paz, 2026-12-11).
const PRIVATE_ONLY = new Set([
  'salar-de-uyuni__3-days-uyuni-la-paz-sajama',
  'tours-in-la-paz__la-paz-city-tour', 'tours-in-la-paz__2-days-tiwanaku-and-lake-titicaca', 'tours-in-la-paz__2-days-sajama-national-park',
  'around-bolivia__10-days-tupiza-la-paz-altiplano-tour', 'around-bolivia__10-days-tupiza-la-paz-cities-and-nature', 'around-bolivia__18-days-explore-bolivia',
]);
// Etiqueta de la versión más reservada.
const MOST_BOOKED = { en: 'Most booked', es: 'El más reservado', pt: 'O mais reservado', fr: 'Le plus réservé', it: 'Il più prenotato' };

function bookLink(href) {
  if (!href) return null;
  if (/\/wp\/?$/.test(href) || /whatsapp|wa\.me/.test(href)) return { wa: true };
  return { href: href.replace(/^http:/, 'https:') };
}

// Notas del itinerario. En la web actual van como un párrafo más ("<strong>Note 1:</strong> …", "Nota:", "Remarque 2 :",
// "Deluxe option:") y se leen como parte del relato del día. Aquí cada una pasa a un recuadro aparte, con su etiqueta arriba.
// Un texto ya escrito con <aside class="note"> (ficha de 4 días en inglés) queda como está.
const NOTE_LABEL = /^(notes?|notas?|remarques?)\b|\b(options?|opci[oó]n(es)?|op[cç][aã]o|op[cç][oõ]es|opzion[ei]|versions?|versi[oó]n(es)?|vers[aã]o|vers[oõ]es|version[ei])\b/i;
function withNotes(html) {
  return html.replace(/<p>([\s\S]*?)<\/p>/g, (all, inner) => {
    // Varias notas pueden venir en un mismo párrafo, separadas por saltos de línea, y alguna sin la etiqueta en negrita ("Note: …").
    const parts = inner.split(/(?:<br\s*\/?>\s*)+/).map((c) => c.trim()).filter(Boolean)
      .map((c) => c.match(/^<(strong|b)>\s*([^<]{2,60}?)\s*:?\s*<\/\1>\s*:?\s*([\s\S]+)$/) || c.match(/^()((?:notes?|notas?|remarques?)(?:\s*\d+)?)\s*:\s*([\s\S]+)$/i));
    if (!parts.length || !parts.every((m) => m && NOTE_LABEL.test(m[2]))) return all;
    return parts.map((m) => `<aside class="note"><strong class="note-tag">${m[2]}</strong><p>${m[3].trim()}</p></aside>`).join('');
  });
}

// Itinerario: "Day 1: A - B - C" pasa a número 1 y título "A → B → C"; el resumen del día sale de facts.js.
const DAY_RE = /^(day|d[ií]a|jour|giorno)\s*(\d+)\s*[:.\-–]?\s*/i;
function step(s, i, lang, f, tl = lang, options = false) {
  const T = ui[lang].tour;
  let title = titleCase(s.title, tl);
  let n = null;
  const m = title.match(DAY_RE);
  if (m) { n = Number(m[2]); title = title.slice(m[0].length); }
  title = title.split(/\s+-\s+/).join(' → ');
  const d = (f.days && f.days[i]) || null;
  const meta = [];
  if (d) {
    if (d.start) meta.push({ icon: 'clock', text: T.dayStart.replace('{t}', hour(d.start, lang)) });
    if (d.altitude) meta.push({ icon: 'mountain', text: T.maxAlt.replace('{a}', num(d.altitude, lang) + ' m') });
    if (d.night) meta.push({ icon: 'moon', text: T.night.replace('{p}', d.night) });
    if (d.nightNear) meta.push({ icon: 'moon', text: T.nightNear.replace('{p}', d.nightNear) });
    if (d.arrive) meta.push({ icon: 'flag-checkered', text: T.arriveAt.replace('{p}', d.arrive).replace('{t}', hour(d.arriveTime, lang)).trim() });
  }
  // Bloque del día junto al mapa de ruta: título corto, resumen y, al pie, la altura de la noche (o la máxima del día,
  // si ese día no se duerme en ruta). Sin datos en facts.js, el bloque lleva el título del itinerario.
  const E = ui.en.tour;
  // El bloque se escribe en inglés; los demás idiomas usan su propio texto si lo tienen (d.card[lang]) o la traducción
  // de dayCards.js. En los tours de un día (options), el título en otros idiomas es el de la opción en ese idioma.
  const tr = (table, text) => (lang !== 'en' && text && table[text] && table[text][LANG_INDEX[lang]]) || text;
  const enCard = (d && d.card && d.card.en) || [];
  const [cardTitle, cardText] = (d && d.card && d.card[lang]) || [options && lang !== 'en' ? '' : tr(dayCards.titles, enCard[0]), tr(dayCards.texts, enCard[1])];
  const foot = [];
  // nightAbout (facts.js): la altura de la noche es aproximada y lleva "~".
  if (d && d.nightAlt) foot.push({ icon: 'moon', text: (T.nightAt || E.nightAt).replace('{a}', (d.nightAbout ? '~' : '') + num(d.nightAlt, lang) + ' m') });
  else if (d && d.altitude) foot.push({ icon: 'mountain', text: (T.altAt || E.altAt).replace('{a}', num(d.altitude, lang) + ' m') });
  return { n, title, html: withNotes(s.html), meta, card: { title: cardTitle || title, text: cardText || '', foot } };
}

// Datos clave del encabezado: punto de encuentro, llegada y distancia.
function headFacts(p, lang, f) {
  const T = ui[lang].tour;
  const out = [];
  // Un tour que se puede empezar en dos lugares (facts.meets: 3 días Uyuni–Uyuni, desde Tupiza o desde Uyuni) los muestra los dos.
  const at = (time, place) => T.timeIn.replace('{t}', hour(time, lang)).replace('{p}', place);
  if (f.meets) out.push({ icon: 'clock', label: T.meet, value: f.meets.map((m) => at(m.time, m.place)).join(' ' + (T.or || ui.en.tour.or) + ' ') });
  else if (p.start) out.push({ icon: 'clock', label: T.meet, value: f.meetTime ? at(f.meetTime, p.start) : p.start });
  if (p.end) out.push(f.arriveTime ? { icon: 'flag-checkered', label: T.arriveIn.replace('{p}', p.end), value: hour(f.arriveTime, lang) } : { icon: 'flag-checkered', label: T.endsIn, value: p.end });
  if (f.distanceKm) out.push({ icon: 'route', label: T.distance, value: '~' + num(f.distanceKm, lang) + ' km' });
  return out;
}

// "No incluido" y "Qué llevar" llegan como listas; cada punto pasa a ser un bloque.
// "<strong>Entrance fees, USD 32 per person:</strong> texto" -> título, importe y texto.
function extraItems(html) {
  const list = html.match(/<ul>(.*?)<\/ul>/s);
  if (!list) return { items: [], rest: html };
  const items = [...list[1].matchAll(/<li>(.*?)<\/li>/gs)].map((m) => {
    const li = m[1].trim();
    const head = li.match(/^<(strong|b)>(.*?)<\/\1>\s*(.*)$/s);
    if (!head) return { title: '', amount: '', html: li };
    const label = plain(head[2]).replace(/\s*[:：]\s*$/, '');
    // El importe es lo que sigue a la última coma cuando empieza por una moneda: "…, USD 335 per group".
    // La moneda puede ir delante ("USD 20 per group") o detrás ("20 USD par groupe").
    const money = label.match(/^(.*),\s*((?:(?:USD|US\$|\$|Bs)\s*\d|\d[\d.,\s]*(?:USD|US\$|\$|Bs)).*)$/);
    return {
      title: money ? money[1].trim() : label.replace(/[,\s]+$/, ''),
      amount: money ? money[2].trim() : '',
      html: head[3].replace(/^[\s:,]+/, '').replace(/^\p{Ll}/u, (ch) => ch.toUpperCase()),
    };
  });
  return { items, rest: html.replace(list[0], '').trim() };
}

// Tema de cada punto de "no incluido", reconocido por su título en inglés.
function topic(title) {
  const t = (title || '').toLowerCase();
  if (t.includes('entrance fee')) return 'fees';
  if (t.includes('english guide') || t.includes('english-speaking guide')) return 'english';
  if (t.includes('local guide')) return 'localGuide';
  if (t.includes('bathroom') || t.includes('restroom')) return 'bathrooms';
  if (t.includes('shower')) return 'shower';
  if (t.startsWith('tips')) return 'tips';
  if (t.includes('transfer')) return 'transfer';
  if (t.includes('food')) return 'food';
  if (t.includes('insurance')) return 'insurance';
  if (t.includes('snack')) return 'snacks';
  return 'other';
}

// "USD 260 per group" pasa a "USD 260/grupo": la moneda primero y el número después, como en los precios.
// El espacio es de los que no parten línea. Si el importe no es así de simple, se deja el texto del tour.
// El número puede traer separador de miles ("USD 1,400 per group"); en la etiqueta sale con el formato de cada idioma.
const SIMPLE_AMOUNT = /^USD\s*(\d{1,3}(?:[,.]\d{3})+|\d+)\s*(?:extra\s*)?per\s*(person|group)[,.]?$/i;
function badge(enAmount, ownAmount, lang) {
  const m = (enAmount || '').match(SIMPLE_AMOUNT);
  return m ? 'USD\u00a0' + num(Number(m[1].replace(/[,.]/g, '')), lang) + '/' + cards.units[lang][m[2].toLowerCase()] : ownAmount || '';
}

// Seguro de viaje: ningún tour lo incluye. Va en "No incluido" de todas las fichas, siempre al final (pedido del dueño, 2026-12-10).
const insuranceCard = (lang) => ({ icon: cards.icons.insurance, title: cards.insurance.title[lang], text: cards.insurance.text[lang], badge: '', soft: false });

// Tarjetas de "No incluido": el diseño y los iconos son los de la landing; el importe es el de cada tour.
// En las rutas del salar los temas conocidos usan el texto resumido de la landing; el resto, el del tour.
// versions: nombres de las versiones del tour que no son Basic, para la tarjeta de la ducha caliente.
function excludedCards(p, lang, enItems, items, versions = []) {
  const units = cards.units[lang];
  const salar = p.section === 'salar';
  const out = [];
  enItems.forEach((en, i) => {
    const own = items[i] || en;
    const key = topic(en.title);
    // El seguro tiene su propia tarjeta, igual en todas las fichas (insuranceCard).
    if (key === 'insurance') return;
    const known = cards.excluded[key];
    const card = { icon: known ? known.icon : cards.icons[key] || cards.icons.other, title: own.title, text: own.html, badge: badge(en.amount, own.amount, lang), soft: false };
    if (known) card.title = known.title[lang];
    if (known && salar) {
      card.text = known.text[lang];
      if (known.soft) { card.badge = known.soft[lang]; card.soft = true; }
      else if (known.badge) card.badge = known.badge.replace('{use}', units.use);
    }
    if (key === 'shower') {
      // "Comfort, Comfort+, and Deluxe" en inglés; "Comfort, Comfort+ y Deluxe" y sus equivalentes en los demás idiomas.
      const v = new Intl.ListFormat(lang === 'en' ? 'en-US' : lang, { type: 'conjunction' }).format(versions);
      card.text = card.text.replace('{versions}', v || 'every version except Basic');
    }
    if (key === 'fees') {
      // Las entradas son un importe aproximado: "~USD 32/persona". El total en bolivianos va en el texto.
      const m = (en.amount || '').match(SIMPLE_AMOUNT);
      // Rutas que cruzan a Chile: una tarjeta por país, y la de Chile sin el texto sobre bolivianos.
      const byCountry = (en.amount || '').match(/^USD\s*(\d+)\s*per\s*person\s+in\s+(Bolivia|Chile)[,.]?$/i);
      const usd = m && m[2].toLowerCase() === 'person' ? m[1] : byCountry && byCountry[2].toLowerCase() === 'bolivia' ? byCountry[1] : '';
      const bs = usd ? cards.feesBs[usd] : '';
      if (m) card.badge = '~' + card.badge;
      // Con el total en bolivianos, la tarjeta es "Entrance fees and extras": ese total cubre también WiFi, duchas y baños.
      const extras = salar && bs && known.textExtras[lang];
      if (extras) { card.title = known.titleExtras[lang]; card.text = extras.replace('{n}', bs); }
      else if (salar) card.text = card.text.replace('{bs}', bs ? known.bsNote[lang].replace('{n}', bs) : '');
      if (byCountry) {
        const country = byCountry[2].toLowerCase();
        card.title = card.title + ' · ' + cards.countries[country][lang];
        card.badge = '~USD\u00a0' + byCountry[1] + '/' + units.person;
        if (country === 'chile') card.text = '';
      }
    }
    // Un importe que no cabe en una etiqueta corta pasa al texto de la tarjeta.
    if (!card.soft && card.badge.length > 28) {
      card.text = card.badge + (card.text ? '. ' + card.text : '');
      card.badge = '';
    }
    out.push(card);
    if (key === 'bathrooms' && salar) {
      const w = cards.excluded.wifi;
      out.push({ icon: w.icon, title: w.title[lang], text: w.text[lang], badge: w.soft[lang], soft: true });
    }
  });
  return out;
}

// Puntos de "No incluido" en inglés: el tema sale de los títulos de la web actual (content/en, que topic() reconoce), pero
// el importe sale del inglés corregido (content/en-us), para que un precio que cambia el dueño (guía local del Uturuncu,
// USD 100 desde el 2026-12-03) se vea en todos los idiomas. Los dos archivos tienen los mismos puntos, en el mismo orden.
function enExcluded(key, en) {
  const items = extraItems(en.extras[0].html).items;
  const fixed = load('en', key).tour.extras[0];
  const amounts = fixed ? extraItems(fixed.html).items : [];
  return items.map((it, i) => (amounts[i] ? { ...it, amount: amounts[i].amount } : it));
}

// {top}: el punto más alto de la ruta. Son 5.000 m (Sol de Mañana) salvo que la ficha diga otra cosa en facts.js (top).
const bringCards = (lang, top) => cards.bring.map((b) => ({ icon: b.icon, title: b.title[lang], text: b.text[lang].replace('{top}', num(top || 5000, lang) + ' m') }));

// Para comparar niveles: lo común a todos y lo que distingue a cada uno.
// Sección "Included" de la ficha: una tarjeta por cada punto que incluyen TODAS las versiones del tour, compartidas y privadas.
// El ícono sale del texto del punto (en cualquiera de los cinco idiomas); si ninguno calza, lleva un visto.
// El tercer dato, cuando lo hay, es la frase corta que va debajo del título (cards.included).
const INCLUDED_ICONS = [
  [/oxygen|ox[ií]geno|oxig[eê]nio|oxyg[eè]ne|ossigeno/i, 'kit-medical', 'oxygen'],
  [/sleeping bag|bolsas? de dormir|sacos? de dormir|sacs? de couchage|sacc[oh]i? a pelo/i, 'campground', 'sleeping'],
  [/\bmeals?\b|comidas|refei[cç][oõ]es|repas|\bpasti\b/i, 'utensils', 'meals'],
  [/lunch|almuerzo|almo[cç]o|d[ée]jeuner|pranzo/i, 'utensils'],
  [/snack|fruit|fruta|frutta/i, 'apple-whole'],
  [/water|agua|[aá]gua|\beau\b|acqua/i, 'bottle-water'],
  [/driver|ch[oó]fer|conductor|motorista|chauffeur|autista/i, 'id-badge', 'driver'],
  [/guide|gu[ií]a|guida/i, 'id-badge'],
  [/flight|vuelo|\bvoo\b|\bvol\b|\bvolo\b/i, 'plane'],
  [/bike|bici|v[ée]lo/i, 'bicycle'],
  [/horse|caballo|cavalo|cheval|cavall/i, 'horse'],
  [/pick-?up|recojo|recogida|\bbusca\b|prise en charge|ritiro|prelievo/i, 'van-shuttle'],
  [/minivan|minib[uú]s/i, 'van-shuttle'],
  [/land cruiser/i, 'car-side'],
  // La frase de los Land Cruiser (cards.included.transport) va solo donde el punto habla de un 4x4.
  [/4x4|jeep/i, 'car-side', 'transport'],
  [/transport|trasporto/i, 'car-side'],
  [/departure|salida|sa[ií]da|d[ée]part|partenza/i, 'calendar-check'],
  [/cable car|telef[eé]rico|t[ée]l[ée]ph[ée]rique|funivia/i, 'cable-car'],
  [/\bboat\b|\bbote\b|\blancha\b|\bbarco\b|\bbateau\b|\bbarca\b/i, 'ferry'],
  [/entrance|entradas?|ingress[oi]|entr[ée]es?/i, 'ticket-simple'],
  [/shower|ducha|chuveiro|douche|doccia/i, 'shower'],
  [/starlink|wi-?fi|internet/i, 'wifi'],
  [/night|noche|noite|nuit|nott[ei]|hotel|room|habitaci[oó]n|quarto|chambre|camera/i, 'bed'],
];
function includedCards(features, lang) {
  return features.map((f) => {
    // "All meals during the tour, prepared by…" o "Private room (twin or double)": título corto y el detalle debajo.
    const m = f.match(/^(.{6,}?)(?:,\s+|\s+\()(.+?)\)?$/);
    const [title, own] = m ? [m[1], m[2].charAt(0).toUpperCase() + m[2].slice(1).replace(/([^.!?])$/, '$1.')] : [f, ''];
    // El ícono se busca primero en el título: la descripción puede nombrar otras cosas ("Entrance fees (museums, cable car tickets…)").
    const hit = INCLUDED_ICONS.find(([re]) => re.test(title)) || INCLUDED_ICONS.find(([re]) => re.test(f));
    // Los puntos con frase propia (cards.included) la llevan debajo, después de su propio detalle si lo tienen;
    // mientras un idioma no la tenga, sale en inglés.
    const note = hit && hit[2] ? cards.included[hit[2]] : null;
    return { icon: hit ? hit[1] : 'check', title, text: [own, note ? note[lang] || note.en : ''].filter(Boolean).join(' ') };
  });
}

// Viajes largos (Bolivia a medida): primero las tarjetas sin descripción y debajo las que la tienen (pedido del dueño, 2026-12-10).
const plainFirst = (list) => [...list.filter((c) => !c.text), ...list.filter((c) => c.text)];

// base: lo que incluyen todas las versiones del tour. Va en la sección "Included" de la ficha, así que la caja de precios
// no lo repite: cada versión muestra solo lo suyo. Un tour sin nada en común entre todas sus versiones (base vacía)
// conserva la lista plegable "Included in every version" de cada grupo.
// Starlink va siempre primero en las listas de lo que incluye cada versión, en todas las fichas (pedido del dueño, 2026-12-03).
const STARLINK_RE = /starlink/i;
const starlinkFirst = (list) => [...list.filter((x) => STARLINK_RE.test(x)), ...list.filter((x) => !STARLINK_RE.test(x))];
function withDiffs(group, base = []) {
  const lists = group.plans.map((pl) => pl.features);
  group.common = base.length || lists.length < 2 ? [] : starlinkFirst(lists[0].filter((f) => lists.every((l) => l.includes(f))));
  const out = base.length ? base : group.common;
  for (const pl of group.plans) pl.diff = starlinkFirst([...(pl.note ? [pl.note] : []), ...pl.features.filter((f) => !out.includes(f))]);
  // Filas de la tabla comparativa: primero lo que cambia entre niveles, después lo común a todos.
  const seen = new Set();
  const rows = [];
  for (const pl of group.plans) for (const text of pl.diff) {
    if (seen.has(text)) continue;
    seen.add(text);
    rows.push({ text, has: group.plans.map((x) => x.diff.includes(text)) });
  }
  rows.sort((a, b) => STARLINK_RE.test(b.text) - STARLINK_RE.test(a.text));
  if (group.common.length && rows.length) rows.push({ head: true });
  for (const text of group.common) rows.push({ text, has: group.plans.map(() => true) });
  group.rows = rows;
  return group;
}

// Datos de cada bloque del itinerario: los de tourDays.json (el bloque de día de cada ficha: título, resumen y altura
// de la noche; lo escribe scripts/maps/merge.py) más los de facts.js (lo que ha dado el dueño), que mandan.
const tourDays = read(join(ROOT, 'src', '_data', 'tourDays.json'));
function tourFacts(key) {
  const f = facts[key] || {};
  const extra = (tourDays[key] || {}).days;
  if (!extra) return f;
  return { ...f, days: extra.map((d, i) => ({ ...d, ...((f.days || [])[i] || {}) })) };
}

function tourLang(p, lang) {
  const T = ui[lang].tour;
  const key = fileKey(p.path);
  const f = tourFacts(key);
  const data = load(lang, key);
  // Un tour que todavía no tiene archivo en este idioma muestra el inglés: sus títulos llevan las mayúsculas del inglés.
  const tl = existsSync(file(FOLDER[lang] || lang, key)) ? lang : 'en';
  const t = data.tour;
  const en = source(key).tour;
  // La tarjeta sale de la página de sección de la web actual; un tour nuevo trae la suya en su archivo (card).
  const card = cardIndex[lang][p.path] || data.card || {};
  // La clave de cada precio en la hoja usa el nombre en inglés, para que sea la misma en los cinco idiomas.
  const privateGroups = en.groups.filter((g) => g.key !== 'shared').length;
  const enPlans = (g) => (en.groups.find((x) => x.key === g.key) || g).plans;
  const group = (g) => ({
    key: g.key,
    label: titleCase(t.groupLabels[g.key] || '', tl),
    // Las opciones son cantidades de personas ("2 People", "3–6 People"; triatlón, tours de La Paz): la caja dice "Group size" en vez de "Choose your version".
    bySize: enPlans(g).every((pl) => /^\d+(?:\s*[–-]\s*\d+)?\s*people$/i.test(String(pl.name).trim())),
    plans: g.plans.map((pl, i) => ({
      name: titleCase(pl.name, tl),
      note: g.key === 'shared' ? pl.note : '',
      price: pl.price,
      features: pl.features,
      ribbon: titleCase(pl.ribbon, tl),
      sheetKey: sheetKeyOf(g.key, privateGroups, ((en.groups.find((x) => x.key === g.key) || g).plans[i] || pl).name),
    })),
  });
  const shared = t.groups.filter((g) => g.key === 'shared').map(group);
  const priv = t.groups.filter((g) => g.key !== 'shared').map(group);

  // Comfort+ en el compartido (COMFORT_PLUS): igual que Comfort, con 4 por vehículo y Starlink.
  if (COMFORT_PLUS[key] && shared[0] && shared[0].plans[1] && shared[0].plans.length === 2) {
    const comfort = shared[0].plans[1];
    shared[0].plans.push({ ...comfort, name: comfort.name + '+', note: comfort.note.replace('5', '4'), price: COMFORT_PLUS[key], features: [...comfort.features, STARLINK[lang] || STARLINK.en], ribbon: '', sheetKey: 'shared_comfort_plus' });
  }
  // Tour de 4 días: Comfort lleva la etiqueta "Most booked", en compartido y en privado (así lo marca también la hoja de precios del dueño).
  if (p.star) [...shared, ...priv].forEach((g) => { if (g.plans[1]) g.plans[1].ribbon = MOST_BOOKED[lang] || MOST_BOOKED.en; });
  // Lo que incluyen todas las versiones, en compartido y en privado: va en la sección "Included" y sale de la caja de precios.
  const allPlans = [...shared, ...priv].flatMap((g) => g.plans);
  const includedAll = allPlans.length ? starlinkFirst(allPlans[0].features.filter((x) => allPlans.every((pl) => pl.features.includes(x)))) : [];
  shared.forEach((g) => withDiffs(g, includedAll));
  priv.forEach((g) => withDiffs(g, includedAll));

  const modes = [];
  if (shared.length) modes.push({ key: 'shared', label: titleCase(t.modeLabels.shared, tl) || T.shared, intro: t.sharedIntro, groups: shared, book: bookLink(t.book.shared) });
  if (priv.length) modes.push({ key: 'private', label: shared.length ? titleCase(t.modeLabels.private, tl) || T.private : '', intro: shared.length ? t.privateIntro : PRIVATE_ONLY.has(key) ? T.privateOnly || ui.en.tour.privateOnly : '', groups: priv, book: bookLink(t.book.private || t.book.shared) });

  const title = titleCase(t.title, tl);
  const subtitle = titleCase(t.subtitle, tl);
  return {
    title, subtitle,
    name: subtitle ? `${title}: ${subtitle}` : title,
    cardTitle: titleCase(card.title, tl) || title,
    cardSubtitle: titleCase(card.subtitle, tl),
    cardText: card.text || '',
    cardImage: card.image || '',
    // Tour sin precios en su archivo: lo que se lee donde iría el precio. Mientras un idioma no tenga el texto, usa el inglés.
    priceNote: T.onRequest || ui.en.tour.onRequest,
    facts: headFacts(p, lang, f),
    itinerary: t.itinerary.map((s, i) => step(dayOf(s, i, tl, key), i, lang, f, tl, p.section === 'tupiza')),
    gallery: t.gallery,
    routeImage: t.routeImage,
    routeIntro: t.routeIntro,
    modes,
    // Nombre del tour en la hoja de precios (solo si la ficha tiene precios).
    sheetId: modes.length ? SHEET_IDS[key] || p.path.split('/').filter(Boolean).pop() : '',
    included: p.section === 'bolivia' ? plainFirst(includedCards(includedAll, lang)) : includedCards(includedAll, lang),
    // Cantidad de versiones. Un tour cuyas opciones son solo tamaños de grupo (city tour de La Paz, triatlón) tiene una sola,
    // así que su sección "Included" no dice "Every version of this tour comes with".
    versions: [...shared, ...priv].every((g) => g.bySize) ? Math.min(allPlans.length, 1) : allPlans.length,
    excluded: [
      ...(t.extras[0] ? excludedCards(p, lang, enExcluded(key, en), extraItems(t.extras[0].html).items, [...new Set(allPlans.map((pl) => pl.name))].filter((n) => !/^basic$/i.test(n))) : []),
      insuranceCard(lang),
    ],
    // Aviso suelto después de la lista de "No incluido" (pantalones largos en los tours a caballo), en recuadro.
    excludedNote: t.extras[0] ? withNotes(extraItems(t.extras[0].html).rest) : '',
    // "What to bring": la lista propia del tour (cards.bringTours, tours de Tupiza) o la general del Salar.
    bring: cards.bringTours[key]
      ? cards.bringTours[key].map((b) => ({ icon: b.icon, title: b.title[lang] || b.title.en, text: b.text[lang] || b.text.en }))
      : t.extras[1] ? bringCards(lang, f.top) : [],
  };
}

// Mapa de ruta de un tour: sus datos están en public/assets/maps/<clave>.json (tramos y paradas sacados del mapa que el dueño
// dibujó en Google My Maps; el archivo original está en mapas-web/). Un tour sin ese archivo muestra solo su imagen de ruta.
// blocks: el bloque del itinerario de cada tramo, en orden. types: los tipos de parada que tiene, para la clave de íconos.
const STOP_TYPES = ['start', 'sleep', 'summit', 'town', 'stop'];
function routeMap(key) {
  const f = join(ROOT, 'public', 'assets', 'maps', key + '.json');
  if (!existsSync(f)) return null;
  const d = read(f);
  return { blocks: d.segments.map((s) => s.block), types: STOP_TYPES.filter((t) => d.stops.some((s) => s.type === t)) };
}

const tours = [...PAGES, ...NEW_PAGES].filter((p) => p.type === 'tour').map((p) => {
  const i18n = Object.fromEntries(CODES.map((c) => [c, tourLang(p, c)]));
  const prices = i18n.en.modes.flatMap((m) => m.groups.flatMap((g) => g.plans.map((pl) => pl.price)));
  return {
    key: fileKey(p.path), path: p.path, section: p.section, origin: p.origin || null, tag: p.tag || null,
    map: routeMap(fileKey(p.path)),
    group: p.group || null, unlisted: !!p.unlisted,
    days: p.days || null, star: !!p.star,
    // null = sin precios todavía: la ficha y las tarjetas muestran "precio a consultar".
    minPrice: prices.length ? Math.min(...prices) : null,
    image: (cardIndex.en[p.path] || {}).image || i18n.en.cardImage || (i18n.en.gallery[0] || {}).src || '',
    i18n,
  };
});
const star = tours.find((t) => t.star);
// Tours que salen en listados, menús y conteos. Uno marcado como unlisted conserva su ficha, pero no aparece en ellos.
const listed = tours.filter((t) => !t.unlisted);
const bySection = (s) => listed.filter((t) => t.section === s);

// ── Orígenes del salar ──
const GROUPS = ['classic', 'volcano', 'atacama'];
const ORIGINS = [
  { key: 'tupiza', slug: 'from-tupiza' },
  { key: 'uyuni', slug: 'from-uyuni' },
  { key: 'san-pedro', slug: 'from-san-pedro-de-atacama' },
].map((o) => {
  const all = listed.filter((t) => t.section === 'salar' && t.origin === o.key);
  // Un origen con muchos tours los reparte en bloques (group en pages.mjs), en el orden de GROUPS; dentro de cada bloque, el orden de pages.mjs.
  // Cada bloque lleva además sus datos (rutas, días, precio más bajo y foto), que se leen en su fila del acordeón.
  const groups = GROUPS.map((key) => ({ key, tours: all.filter((t) => t.group === key) })).filter((g) => g.tours.length).map((g) => ({ ...g, ...stats(g.tours) }));
  const list = groups.length
    ? groups.flatMap((g) => g.tours)
    : all.sort((a, b) => Number(b.star) - Number(a.star) || a.days - b.days || byPrice(a) - byPrice(b));
  // No tienen página propia: su enlace abre su bloque dentro de la página del salar (el slug es el id del bloque).
  return { ...o, path: `/salar-de-uyuni/#${o.slug}`, tours: list, groups, ...stats(list) };
});
// Para ordenar por precio: un tour sin precio va después de los que lo tienen.
function byPrice(t) { return t.minPrice === null ? Number.MAX_SAFE_INTEGER : t.minPrice; }
// Datos de una lista de tours: cuántos son, el precio más bajo (entre los que tienen precio), el rango de días y la foto del primero.
function stats(list) {
  const ds = [...new Set(list.map((t) => t.days))].sort((a, b) => a - b);
  const prices = list.map((t) => t.minPrice).filter((n) => n !== null);
  return { count: list.length, minPrice: prices.length ? Math.min(...prices) : null, daysMin: ds[0], daysMax: ds[ds.length - 1], image: list[0].image };
}

// "More tours" elegidos por el dueño para una ficha, en el orden en que se muestran.
const MORE_TOURS = {
  'salar-de-uyuni__4-days-tupiza-uyuni': ['tours-in-tupiza__triathlon-in-tupiza', 'tours-in-la-paz__2-days-tiwanaku-and-lake-titicaca', 'salar-de-uyuni__6-days-tupiza-san-pedro-atacama-uyuni'],
  // Pedidos por el dueño el 2026-12-07.
  'salar-de-uyuni__6-day-trip-tupiza-uyuni-full-lipez-tour': ['salar-de-uyuni__4-days-tupiza-uyuni', 'salar-de-uyuni__6-days-tupiza-san-pedro-atacama-uyuni', 'around-bolivia__10-days-tupiza-la-paz-altiplano-tour'],
  'salar-de-uyuni__6-days-tupiza-san-pedro-atacama-uyuni': ['salar-de-uyuni__4-days-tupiza-uyuni', 'tours-in-la-paz__2-days-tiwanaku-and-lake-titicaca', 'around-bolivia__10-days-tupiza-la-paz-cities-and-nature'],
  // Pedidos por el dueño el 2026-12-09 (segunda tanda de observaciones).
  'salar-de-uyuni__3-days-uyuni-uyuni': ['salar-de-uyuni__3-days-uyuni-san-pedro', 'salar-de-uyuni__3-days-uyuni-la-paz-sajama', 'tours-in-la-paz__2-days-tiwanaku-and-lake-titicaca'],
  'salar-de-uyuni__3-days-uyuni-san-pedro': ['salar-de-uyuni__6-days-tupiza-san-pedro-atacama-uyuni', 'salar-de-uyuni__3-days-uyuni-uyuni', 'salar-de-uyuni__3-days-uyuni-la-paz-sajama'],
  'salar-de-uyuni__3-days-uyuni-la-paz-sajama': ['tours-in-la-paz__2-days-tiwanaku-and-lake-titicaca', 'tours-in-la-paz__la-paz-city-tour', 'salar-de-uyuni__4-days-tupiza-uyuni'],
  'salar-de-uyuni__3-days-san-pedro-uyuni': ['salar-de-uyuni__3-days-uyuni-la-paz-sajama', 'tours-in-la-paz__2-days-tiwanaku-and-lake-titicaca', 'tours-in-la-paz__la-paz-city-tour'],
  'tours-in-tupiza__jeep-tours-around-tupiza': ['tours-in-tupiza__horse-tours-around-tupiza', 'tours-in-tupiza__triathlon-in-tupiza', 'salar-de-uyuni__4-days-tupiza-uyuni'],
  'tours-in-tupiza__horse-tours-around-tupiza': ['tours-in-tupiza__jeep-tours-around-tupiza', 'tours-in-tupiza__triathlon-in-tupiza', 'salar-de-uyuni__4-days-tupiza-uyuni'],
  'tours-in-tupiza__triathlon-in-tupiza': ['tours-in-tupiza__jeep-tours-around-tupiza', 'tours-in-tupiza__horse-tours-around-tupiza', 'salar-de-uyuni__4-days-tupiza-uyuni'],
  // Pedidos por el dueño el 2026-12-10 (tercera tanda): La Paz y los tres viajes largos, todos con el de 4 días.
  'tours-in-la-paz__la-paz-city-tour': ['tours-in-la-paz__2-days-tiwanaku-and-lake-titicaca', 'tours-in-la-paz__2-days-sajama-national-park', 'salar-de-uyuni__4-days-tupiza-uyuni'],
  'tours-in-la-paz__2-days-tiwanaku-and-lake-titicaca': ['tours-in-la-paz__la-paz-city-tour', 'tours-in-la-paz__2-days-sajama-national-park', 'salar-de-uyuni__4-days-tupiza-uyuni'],
  'tours-in-la-paz__2-days-sajama-national-park': ['salar-de-uyuni__3-days-uyuni-la-paz-sajama', 'tours-in-la-paz__2-days-tiwanaku-and-lake-titicaca', 'salar-de-uyuni__4-days-tupiza-uyuni'],
  'around-bolivia__10-days-tupiza-la-paz-altiplano-tour': ['around-bolivia__10-days-tupiza-la-paz-cities-and-nature', 'around-bolivia__18-days-explore-bolivia', 'salar-de-uyuni__4-days-tupiza-uyuni'],
  'around-bolivia__10-days-tupiza-la-paz-cities-and-nature': ['around-bolivia__10-days-tupiza-la-paz-altiplano-tour', 'around-bolivia__18-days-explore-bolivia', 'salar-de-uyuni__4-days-tupiza-uyuni'],
  'around-bolivia__18-days-explore-bolivia': ['around-bolivia__10-days-tupiza-la-paz-altiplano-tour', 'around-bolivia__10-days-tupiza-la-paz-cities-and-nature', 'salar-de-uyuni__4-days-tupiza-uyuni'],
  // Tours con volcán: el de 4 días y los otros dos volcanes.
  'salar-de-uyuni__5-days-tupiza-uyuni-uturuncu': ['salar-de-uyuni__4-days-tupiza-uyuni', 'salar-de-uyuni__5-days-tupiza-uyuni-licancabur', 'salar-de-uyuni__5-days-tupiza-uyuni-tunupa'],
  'salar-de-uyuni__5-days-tupiza-uyuni-licancabur': ['salar-de-uyuni__4-days-tupiza-uyuni', 'salar-de-uyuni__5-days-tupiza-uyuni-uturuncu', 'salar-de-uyuni__5-days-tupiza-uyuni-tunupa'],
  'salar-de-uyuni__5-days-tupiza-uyuni-tunupa': ['salar-de-uyuni__4-days-tupiza-uyuni', 'salar-de-uyuni__5-days-tupiza-uyuni-uturuncu', 'salar-de-uyuni__5-days-tupiza-uyuni-licancabur'],
};

// ── Páginas ──
const tourPages = [];
for (const t of tours) for (const lang of CODES) {
  const c = t.i18n[lang];
  const related = listed.filter((x) => x !== t && x.section === t.section && (t.section !== 'salar' || x.origin === t.origin)).slice(0, 3);
  // "More tours": los que el dueño eligió para esa ficha (MORE_TOURS) o, si no eligió, otros tours de su misma sección.
  const chosen = (MORE_TOURS[t.key] || []).map((k) => tours.find((x) => x.key === k)).filter(Boolean);
  const others = chosen.length ? chosen : related.length >= 2 ? related : listed.filter((x) => x !== t && x.section === t.section).slice(0, 3);
  tourPages.push(page(lang, t.path, c.name, cut(c.cardText || plain(c.itinerary[0] && c.itinerary[0].html)), {
    kind: 'tour', tour: t, c, related: others,
    wa: ui[lang].wa.tour.replace('{t}', c.name),
    origin: ORIGINS.find((o) => o.key === t.origin) || null,
  }));
}

// Viajes por Bolivia: privados, salen de La Paz, Sucre, Santa Cruz, Tupiza o Uyuni. En la portada van como cuarto punto de partida.
const boliviaTours = bySection('bolivia');
const boliviaDays = [...new Set(boliviaTours.map((t) => t.days))].sort((a, b) => a - b);
const BOLIVIA = {
  path: '/around-bolivia/', count: boliviaTours.length, minPrice: Math.min(...boliviaTours.map((t) => t.minPrice)),
  daysMin: boliviaDays[0], daysMax: boliviaDays[boliviaDays.length - 1], image: '/assets/img/wp/laguna_colorada_2-444.jpg',
};

// Rutas clásicas de la portada, una por punto de partida. Cada una lleva la misma foto que la tarjeta de ese tour
// en la página del Salar de Uyuni, para que se reconozca como el mismo tour (pedido del dueño).
const CLASSICS = [
  '/salar-de-uyuni/4-days-tupiza-uyuni/',
  '/salar-de-uyuni/3-days-uyuni-uyuni/',
  '/salar-de-uyuni/3-days-san-pedro-uyuni/',
].map((path) => { const tour = tours.find((t) => t.path === path); return { tour, image: tour.image }; });

const homePages = CODES.map((lang) => page(lang, '/', ui[lang].home.title, ui[lang].home.desc, { kind: 'home', star, classics: CLASSICS, origins: ORIGINS, bolivia: BOLIVIA }));
const salarPages = CODES.map((lang) => page(lang, '/salar-de-uyuni/', ui[lang].salar.title, ui[lang].salar.desc, { kind: 'salar', origins: ORIGINS, total: bySection('salar').length }));
const hubPages = [];
for (const [hub, path] of [['tupiza', '/tours-in-tupiza/'], ['bolivia', '/around-bolivia/']]) for (const lang of CODES) {
  const u = ui[lang].hubs[hub];
  hubPages.push(page(lang, path, u.title, u.desc, { kind: 'hub', hub, tours: bySection(hub) }));
}
// La Paz: sus tours con ficha (section lapaz) y, debajo, lo anunciado que todavía no la tiene (tours en ui.js).
// "Our hotels" no tiene fichas: la página resume cada hotel y enlaza a su web (hubs.hotels.list en ui.js). Las dos llevan a WhatsApp.
// Mientras un idioma no tenga su texto, usa el inglés.
for (const [hub, path] of [['lapaz', '/tours-in-la-paz/'], ['hotels', '/our-hotels/']]) for (const lang of CODES) {
  const u = ui[lang].hubs[hub] || ui.en.hubs[hub];
  hubPages.push(page(lang, path, u.title, u.desc, { kind: 'hub', hub, tours: bySection(hub), wa: u.wa }));
}

// Páginas de información: se quita la cabecera genérica y el bloque de contacto repetido.
function infoBlocks(d) {
  const b = d.blocks.slice();
  for (let n = 0; n < 3 && b.length && b[0].type === 'heading'; n++) b.shift();
  if (b.length && b[0].type === 'heading' && b[0].level !== 2) b.shift();
  return b
    .filter((x) => !['icon-box', 'html', 'button'].includes(x.type) && !(x.type === 'slides' && !(x.images || []).length))
    .map((x) => (x.type === 'heading' ? { ...x, text: titleCase(x.text, d.lang) } : x));
}
const infoPages = [];
for (const p of PAGES.filter((x) => x.type === 'info')) for (const lang of CODES) {
  const key = fileKey(p.path);
  const u = ui[lang].info[key];
  infoPages.push(page(lang, p.path, u.title, u.desc, { kind: 'info', key, blocks: infoBlocks(load(lang, key)) }));
}

const contactPages = CODES.map((lang) => page(lang, '/contact-us/', ui[lang].contact.title, ui[lang].contact.desc, { kind: 'contact' }));
const planPages = CODES.map((lang) => page(lang, '/faqs/', ui[lang].plan.title, ui[lang].plan.desc, { kind: 'plan' }));

export default { tours, star, origins: ORIGINS, tourPages, homePages, salarPages, hubPages, infoPages, contactPages, planPages };
