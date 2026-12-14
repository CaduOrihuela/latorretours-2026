// Comprueba el sitio generado en dist/.
// Uso: npm run build && node scripts/check-site.mjs

import { readFile, readdir, access } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';
import sharp from 'sharp';
import { LANGS, PAGES, NEW_PAGES } from './pages.mjs';
import { yearsRunning } from './format.mjs';
import site from '../src/_data/site.js';

// OUT_DIR puede ser una ruta completa (por ejemplo, una carpeta temporal fuera del proyecto).
const DIST = resolve(dirname(fileURLToPath(import.meta.url)), '..', process.env.OUT_DIR || 'dist');
// Si el sitio se generó para una subruta, los enlaces internos empiezan por ella.
const BASE = (process.env.PATH_PREFIX || '/').replace(/\/$/, '');
const exists = (p) => access(p).then(() => true, () => false);
// Las cifras de años que mostraba la web actual (15, 18, 22) están vetadas si quedan escritas a mano.
// La que se calcula sola desde mayo de 2004 sí puede aparecer: hoy coincide con una de ellas y dejará de hacerlo al cumplir años.
const STALE_YEARS = [15, 18, 22].filter((n) => n !== yearsRunning(site)).join('|');
const FORBIDDEN = [/best price/i, /mejor precio garantizado/i, /847/, /vaccinat|vacunad|vacinad/i, /48 hours|48 horas/i, /24\/7/, new RegExp(`\\b(${STALE_YEARS})\\+? (years|años|anos)\\b`, 'i')];
const errors = [];

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.isDirectory()) out.push(...(await walk(join(dir, e.name))));
    else if (e.name.endsWith('.html')) out.push(join(dir, e.name));
  }
  return out;
}

// Una ruta interna existe si hay archivo o carpeta con index.html.
async function resolves(url) {
  let path = decodeURIComponent(url.split('#')[0].split('?')[0]);
  if (!path) return true;
  if (BASE) { if (!path.startsWith(BASE + '/') && path !== BASE) return false; path = path.slice(BASE.length) || '/'; }
  return (await exists(join(DIST, path, 'index.html'))) || (/\.[a-z0-9]+$/i.test(path) && (await exists(join(DIST, path))));
}

// 1. Las rutas del sitio actual siguen existiendo en los tres idiomas.
let legacy = 0;
for (const lang of LANGS) for (const page of PAGES) {
  if (await exists(join(DIST, lang.prefix, page.path, 'index.html'))) legacy++;
  else errors.push(`falta la ruta ${lang.prefix}${page.path}`);
}

// 1b. Los recortes de las fotos de banner para teléfono se hicieron con el encuadre que hoy tiene cada foto en site.css.
//     Si alguien cambia el encuadre y no vuelve a generar los recortes, en el teléfono se vería otra parte de la foto.
{
  const made = JSON.parse(readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), '..', 'src', '_data', 'bannerSizes.json'), 'utf8'));
  const css = await readFile(join(DIST, 'assets', 'css', 'site.css'), 'utf8').catch(() => '');
  const now = Object.fromEntries([...css.matchAll(/^\.page-hero-img\[src\$="\/([\w-]+)\.jpg"\]\s*\{\s*object-position:\s*([\d.]+)%/gm)].map((m) => [m[1], Number(m[2])]));
  const homeNow = Number((css.match(/\.hero-img\s*\{[^}]*object-position:\s*([\d.]+)%/) || [0, 50])[1]);
  for (const [name, s] of Object.entries(made)) {
    if ((now[name] ?? 50) !== s.x) errors.push(`banner ${name}: el encuadre en site.css es ${now[name] ?? 50}% y su recorte para teléfono se hizo con ${s.x}%; corre "npm run banners"`);
    if (s.mh && homeNow !== s.homeX) errors.push(`banner ${name} (página de inicio): el encuadre en site.css es ${homeNow}% y su recorte se hizo con ${s.homeX}%; corre "npm run banners"`);
  }
}

// 2. Cada página, una por una.
const files = await walk(DIST);
const linkCache = new Map();
const HOST = new URL(site.origin).hostname;
// Fichas retiradas (unlisted): su página existe, pero no se anuncia a buscadores ni lleva ficha de datos.
const RETIRED = new Set([...PAGES, ...NEW_PAGES].filter((page) => page.unlisted).flatMap((page) => LANGS.map((lang) => lang.prefix + page.path)));
const flat = (text) => String(text || '').replace(/[\u00a0\u202f]/g, ' ').replace(/\s+/g, ' ').trim();
const shareSizes = new Map();      // foto para compartir -> su tamaño real
const shareTexts = JSON.parse(readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), '..', 'src', '_data', 'shareTexts.json'), 'utf8'));   // qué texto lleva cada foto
const consentTexts = new Map();   // idioma -> los textos distintos del aviso de cookies que se encontraron
for (const file of files) {
  const rel = file.slice(DIST.length).replace(/index\.html$/, '');
  const is404 = rel === '/404.html';   // la página de "no encontrada": una sola, sin versiones por idioma
  const html = await readFile(file, 'utf8');
  const $ = cheerio.load(html);
  if ($('h1').length !== 1) errors.push(`${rel}: ${$('h1').length} títulos h1`);
  if (!$('meta[name="viewport"]').length) errors.push(`${rel}: sin meta viewport`);
  if (!$('title').text().trim() || !$('meta[name="description"]').attr('content')) errors.push(`${rel}: sin título o descripción`);
  if (!is404 && $('link[rel="alternate"][hreflang]').length !== LANGS.length + 1) errors.push(`${rel}: hreflang incompleto`);
  if (html.includes('wp-content')) errors.push(`${rel}: referencia a wp-content`);
  const text = $('body').text();
  for (const re of FORBIDDEN) { const m = text.match(re); if (m) errors.push(`${rel}: texto vetado "${m[0]}"`); }
  // Foto al compartir el enlace (WhatsApp, Facebook…): cada página tiene la suya, en su idioma: su banner con el título y las
  // etiquetas encima, de 1200 × 630 (python3 scripts/share.py). Tiene que existir, medir eso y llevar el mismo texto que hoy
  // muestra el banner de la página: si alguien cambia un título y no vuelve a generar las fotos, aquí se avisa.
  {
    const sl = site.langs.find((l) => l.html === $('html').attr('lang')) || site.langs[0];
    const pagePath = rel.slice(sl.prefix.length);
    const key = is404 ? 'en/index' : `${sl.code}/${pagePath.replace(/^\/|\/$/g, '').replace(/\//g, '__') || 'index'}`;
    const og = $('meta[property="og:image"]').attr('content') || '';
    const want = `${site.origin}/assets/img/share/${key}.jpg`;
    if (og !== want) errors.push(`${rel}: la foto para compartir debe ser ${want.slice(site.origin.length)} y es ${og.slice(site.origin.length)}`);
    else {
      const file = join(DIST, og.slice(site.origin.length));
      if (!shareSizes.has(file)) shareSizes.set(file, await sharp(file).metadata().then((m) => `${m.width}x${m.height} ${m.format}`, () => 'no existe'));
      if (shareSizes.get(file) !== '1200x630 jpeg') errors.push(`${rel}: la foto para compartir es "${shareSizes.get(file)}" y debe ser un JPG de 1200 × 630; corre "npm run share"`);
    }
    if ($('meta[property="og:image:width"]').attr('content') !== '1200' || $('meta[property="og:image:height"]').attr('content') !== '630') errors.push(`${rel}: falta decir el tamaño de la foto para compartir`);
    if ($('meta[name="twitter:card"]').attr('content') !== 'summary_large_image') errors.push(`${rel}: falta pedir la vista previa grande (twitter:card)`);
    if (!is404) {
      const h1 = $('h1').first().clone();
      const eyebrow = flat(h1.find('.eyebrow').text()), sub = flat(h1.find('.h1-sub').text());
      h1.find('.eyebrow, .h1-sub').remove();
      const shown = { eyebrow, title: flat(h1.text()), sub, chips: $('.page-hero .chip').map((_, c) => flat($(c).text())).get().join(' | '), banner: (($('.page-hero-img, .hero-img').first().attr('src') || '').match(/([\w-]+)\.jpg$/) || [])[1] || '' };
      const made = shareTexts[key] || {};
      const told = { eyebrow: flat(made.eyebrow), title: flat(made.title), sub: flat(made.sub), chips: (made.chips || []).map((c) => flat(c[0])).join(' | '), banner: made.banner || '' };
      if (JSON.stringify(shown) !== JSON.stringify(told)) errors.push(`${rel}: su foto para compartir dice otra cosa que el banner (${Object.keys(shown).filter((k) => shown[k] !== told[k]).join(', ')}); corre "npm run share"`);
    }
  }
  // Datos estructurados: una ficha escondida (JSON-LD) que dice a buscadores e IAs qué es cada cosa. En todas las páginas, la
  // empresa; en cada ficha de tour, el tour con sus días y su precio "desde"; en las preguntas frecuentes, cada pregunta con su
  // respuesta, iguales a las que se ven; en la página de inicio, el nombre del sitio.
  {
    const ld = $('script[type="application/ld+json"]');
    let graph = null;
    if (is404) { if (ld.length) errors.push(`${rel}: la página de "no encontrada" no lleva datos estructurados`); }
    else if (ld.length !== 1) errors.push(`${rel}: ${ld.length} fichas de datos estructurados`);
    else { try { graph = JSON.parse(ld.html())['@graph']; } catch (e) { errors.push(`${rel}: los datos estructurados no se pueden leer`); } }
    if (graph) {
      const one = (type) => graph.filter((node) => node['@type'] === type);
      const canonical = $('link[rel="canonical"]').attr('href');
      if (/La Torre Tours/.test(ld.html())) errors.push(`${rel}: los datos estructurados dicen "La Torre Tours"`);
      const agency = one('TravelAgency')[0];
      if (!agency || agency.name !== 'Torre Tours' || agency.url !== site.origin + '/' || !agency.address || agency.address.addressLocality !== 'Tupiza' || !agency.telephone || !(agency.sameAs || []).length) errors.push(`${rel}: falta la ficha de la empresa o está incompleta`);
      const body = $('body').attr('class') || '';
      const trips = one('TouristTrip');
      if (/\bk-tour\b/.test(body) && !RETIRED.has(rel)) {
        const trip = trips[0];
        if (trips.length !== 1) errors.push(`${rel}: ${trips.length} fichas de tour`);
        else {
          if (trip.url !== canonical || flat(trip.name) !== flat($('meta[property="og:title"]').attr('content')) || !trip.description || trip.image !== $('meta[property="og:image"]').attr('content')) errors.push(`${rel}: a la ficha del tour le falta nombre, descripción, foto o dirección`);
          if ((trip.itinerary || {}).numberOfItems !== $('.t-itin details.day').length) errors.push(`${rel}: la ficha del tour no nombra los mismos días que el itinerario`);
          if (!trip.provider || trip.provider['@id'] !== agency['@id']) errors.push(`${rel}: la ficha del tour no dice quién lo ofrece`);
          const offer = trip.offers;
          if (!offer || offer.priceCurrency !== 'USD' || !(Number(offer.lowPrice) > 0)) errors.push(`${rel}: la ficha del tour no trae su precio "desde" en USD`);
        }
      } else if (trips.length) errors.push(`${rel}: lleva una ficha de tour y no corresponde`);
      const faq = one('FAQPage')[0];
      if (/\bk-plan\b/.test(body)) {
        const shown = $('.faq-item .faq-q').map((_, q) => flat($(q).text())).get();
        const told = faq ? (faq.mainEntity || []).map((q) => flat(q.name)) : [];
        if (!shown.length || shown.join('|') !== told.join('|')) errors.push(`${rel}: las preguntas de los datos estructurados no son las que se ven`);
        else if (faq.mainEntity.some((q) => !q.acceptedAnswer || !flat(q.acceptedAnswer.text))) errors.push(`${rel}: hay preguntas sin respuesta en los datos estructurados`);
      } else if (faq) errors.push(`${rel}: lleva preguntas frecuentes en los datos y no corresponde`);
      if (/\bk-home\b/.test(body) && (one('WebSite')[0] || {}).name !== 'Torre Tours') errors.push(`${rel}: falta el nombre del sitio en los datos estructurados`);
    }
  }
  // Ícono del sitio (el flamenco de la marca): el clásico favicon.ico para la pestaña, uno grande para Google y Android, y el
  // de los teléfonos de Apple. El logo horizontal ya no se usa como ícono: en una pestaña no se distingue.
  const icons = $('link[rel="icon"]').map((_, l) => $(l).attr('href')).get();
  if (!icons.includes(`${BASE}/favicon.ico`) || !icons.includes(`${BASE}/assets/img/icons/icon-192.png`)) errors.push(`${rel}: faltan los íconos del sitio (favicon.ico e icon-192.png)`);
  if ($('link[rel="apple-touch-icon"]').attr('href') !== `${BASE}/apple-touch-icon.png`) errors.push(`${rel}: falta el ícono para teléfonos de Apple`);
  if ($('link[rel="icon"][type="image/svg+xml"]').length) errors.push(`${rel}: el logo horizontal sigue puesto como ícono`);
  // Los botones de reservar y los de WhatsApp abren en otra pestaña, para que el visitante no pierda la página del tour
  // (pedido del dueño, 2026-12-14). Vale para todo enlace a WhatsApp o al sistema de reservas, esté donde esté.
  $('a[href*="//wa.me/"], a[href*="//api.whatsapp.com/"], a[href*="//book."]').each((_, a) => {
    if ($(a).attr('target') !== '_blank' || !/\bnoopener\b/.test($(a).attr('rel') || '')) errors.push(`${rel}: el enlace "${$(a).text().replace(/\s+/g, ' ').trim().slice(0, 40)}" (${$(a).attr('href').slice(0, 40)}…) no abre en otra pestaña`);
  });
  // Aviso de cookies: está en la página, oculto hasta que el programa decide mostrarlo, con los dos botones, el enlace a la
  // política de privacidad en el idioma de la página y el enlace del pie para cambiar la elección. Las herramientas de
  // medición no vienen en la página: las carga consent.js y solo si el visitante acepta.
  const pageLang = site.langs.find((l) => l.html === $('html').attr('lang')) || site.langs[0];
  const consent = $('[data-consent]');
  if (consent.length !== 1) errors.push(`${rel}: ${consent.length} avisos de cookies`);
  else {
    if (consent.attr('hidden') === undefined) errors.push(`${rel}: el aviso de cookies no empieza oculto`);
    if (!site.gtm || consent.attr('data-gtm') !== site.gtm) errors.push(`${rel}: el aviso de cookies no lleva el código de Tag Manager de site.js`);
    if (consent.attr('data-host') !== HOST) errors.push(`${rel}: el aviso de cookies no lleva el dominio real (${HOST})`);
    if (!$('[data-consent-accept]').text().trim() || !$('[data-consent-reject]').text().trim()) errors.push(`${rel}: al aviso de cookies le falta un botón`);
    const policy = `${BASE}${pageLang.prefix}/privacy-policy/`;
    if (!consent.find(`a[href="${policy}"]`).length) errors.push(`${rel}: el aviso de cookies no enlaza a ${policy}`);
    const said = consent.text().replace(/\s+/g, ' ').trim();
    consentTexts.set(pageLang.code, (consentTexts.get(pageLang.code) || new Set()).add(said));
  }
  if (!$('.ftr [data-consent-open]').length) errors.push(`${rel}: falta en el pie el enlace para cambiar la elección de cookies`);
  if (!$('script[src*="/assets/js/consent.js"]').length) errors.push(`${rel}: no carga consent.js`);
  if (/googletagmanager|google-analytics|connect\.facebook/.test(html)) errors.push(`${rel}: carga herramientas de medición sin esperar el permiso`);
  // Hojas de estilo y programas propios llevan su versión en la dirección (?v=…): así el servidor puede decirle al navegador
  // que los guarde un año sin que nadie se quede con un archivo viejo.
  $('link[rel="stylesheet"][href^="/"], script[src^="/"]').each((_, e) => {
    const ref = $(e).attr('href') || $(e).attr('src');
    if (!/\?v=[0-9a-f]{8}$/.test(ref)) errors.push(`${rel}: ${ref} va sin versión`);
  });
  // Ficha con mapa de ruta: sus datos existen, hay un bloque de día por cada bloque del itinerario y, si la ficha tenía
  // imagen de ruta, sigue ahí como respaldo.
  const mapBox = $('[data-route-map]');
  if (mapBox.length) {
    if (!(await exists(join(DIST, 'assets', 'maps', mapBox.attr('data-key') + '.json')))) errors.push(`${rel}: faltan los datos del mapa de ruta`);
    if ($('.route-img').length && !$('.map-fallback').length) errors.push(`${rel}: la imagen de ruta no quedó como respaldo del mapa`);
    const blocks = $('.t-itin details.day').length;
    const dayCards = $('[data-day-cards] [data-block]');
    if (dayCards.length !== blocks) errors.push(`${rel}: hay ${dayCards.length} bloques de día y ${blocks} bloques en el itinerario`);
    dayCards.each((_, b) => { if (!(Number($(b).attr('data-block')) <= blocks)) errors.push(`${rel}: un bloque de día del mapa nombra un día que no está en el itinerario`); });
  }
  // Direcciones dentro de un srcset ("/a.avif 1400w, /b.avif 2048w"): las fotos en varios tamaños y sus precargas.
  const inSets = $('source[srcset], img[srcset], link[imagesrcset]').map((_, e) => ($(e).attr('srcset') || $(e).attr('imagesrcset')).split(',').map((part) => part.trim().split(/\s+/)[0])).get().filter((u) => u.startsWith('/'));
  const refs = new Set([...$('a[href^="/"]').map((_, a) => $(a).attr('href')).get(), ...$('img[src^="/"], script[src^="/"], link[rel="stylesheet"][href^="/"], link[rel="preload"][href^="/"], link[rel="icon"][href^="/"], link[rel="apple-touch-icon"][href^="/"]').map((_, e) => $(e).attr('src') || $(e).attr('href')).get(), ...inSets]);
  for (const ref of refs) {
    if (!linkCache.has(ref)) linkCache.set(ref, await resolves(ref));
    if (!linkCache.get(ref)) errors.push(`${rel}: enlace o archivo que no existe: ${ref}`);
  }
}

// 3. El aviso de cookies dice lo mismo en todas las páginas de un idioma y está traducido (cinco textos distintos).
for (const lang of LANGS) {
  const texts = consentTexts.get(lang.code) || new Set();
  if (texts.size !== 1) errors.push(`aviso de cookies en ${lang.code}: ${texts.size} textos distintos`);
}
if (new Set([...consentTexts.values()].flatMap((set) => [...set])).size !== LANGS.length) errors.push('aviso de cookies: hay idiomas con el mismo texto (falta traducir)');

// 4. Los archivos de ícono son lo que dicen ser: un .ico con varios tamaños y dos PNG cuadrados del tamaño justo.
{
  const ico = await readFile(join(DIST, 'favicon.ico')).catch(() => null);
  if (!ico) errors.push('falta favicon.ico');
  else if (ico.readUInt16LE(0) !== 0 || ico.readUInt16LE(2) !== 1 || ico.readUInt16LE(4) < 3) errors.push('favicon.ico no es un ícono con al menos tres tamaños');
  for (const [file, size] of [['apple-touch-icon.png', 180], ['assets/img/icons/icon-192.png', 192]]) {
    const png = await readFile(join(DIST, file)).catch(() => null);
    if (!png) errors.push(`falta ${file}`);
    else if (png.toString('latin1', 1, 4) !== 'PNG' || png.readUInt32BE(16) !== size || png.readUInt32BE(20) !== size) errors.push(`${file} no es un PNG de ${size} × ${size}`);
  }
}

// 4b. llms.txt: el resumen del sitio para asistentes de IA (formato de llmstxt.org). Nombra la empresa, trae cada tour que
//      se ofrece con su precio "desde" y no nombra los retirados; todos sus enlaces son del dominio real y existen.
{
  const llms = await readFile(join(DIST, 'llms.txt'), 'utf8').catch(() => null);
  if (llms === null) errors.push('falta llms.txt');
  else {
    if (!llms.startsWith('# Torre Tours\n') || !/^> .+/m.test(llms)) errors.push('llms.txt: debe empezar con el nombre y un resumen');
    if (/La Torre Tours/.test(llms)) errors.push('llms.txt dice "La Torre Tours"');
    const links = [...llms.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map((m) => m[1]);
    for (const url of links) {
      if (!url.startsWith(site.origin + '/')) errors.push(`llms.txt: enlace fuera del dominio: ${url}`);
      else if (!(await exists(join(DIST, url.slice(site.origin.length), 'index.html')))) errors.push(`llms.txt: enlace a una página que no existe: ${url}`);
    }
    for (const page of [...PAGES, ...NEW_PAGES].filter((pg) => pg.type === 'tour')) {
      const url = site.origin + page.path;
      const line = llms.split('\n').find((l) => l.includes(`](${url})`));
      if (page.unlisted) { if (line) errors.push(`llms.txt nombra un tour retirado: ${page.path}`); }
      else if (!line) errors.push(`llms.txt: falta el tour ${page.path}`);
      else {
        const html = await readFile(join(DIST, page.path, 'index.html'), 'utf8').catch(() => '');
        const low = (html.match(/"lowPrice":(\d+)/) || [])[1];
        if (low && !line.includes(`USD ${Number(low).toLocaleString('en-US')}`)) errors.push(`llms.txt: el precio de ${page.path} no es el de su ficha (USD ${low})`);
      }
    }
  }
}

// 5. Lo que leen los buscadores y la página de "no encontrada".
{
  const robots = await readFile(join(DIST, 'robots.txt'), 'utf8').catch(() => null);
  if (robots === null) errors.push('falta robots.txt');
  else {
    if (!/^User-agent: \*$/m.test(robots)) errors.push('robots.txt: falta "User-agent: *"');
    if (/^Disallow: \/$/m.test(robots)) errors.push('robots.txt cierra todo el sitio a los buscadores');
    if (!robots.includes(`Sitemap: ${site.origin}/sitemap.xml`)) errors.push('robots.txt no anuncia el mapa del sitio');
  }
  // El mapa del sitio nombra cada página que sale en listados, en sus cinco idiomas, con la dirección del dominio real.
  const sitemap = await readFile(join(DIST, 'sitemap.xml'), 'utf8').catch(() => null);
  if (sitemap === null) errors.push('falta sitemap.xml');
  else {
    const hidden = new Set([...PAGES, ...NEW_PAGES].filter((page) => page.unlisted).flatMap((page) => LANGS.map((lang) => lang.prefix + page.path)));
    const want = new Set(files.filter((f) => f.endsWith('index.html')).map((f) => f.slice(DIST.length).replace(/index\.html$/, '')).filter((rel) => !hidden.has(rel)).map((rel) => site.origin + rel));
    const got = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    for (const url of want) if (!got.includes(url)) errors.push(`sitemap.xml: falta ${url}`);
    for (const url of got) if (!want.has(url)) errors.push(`sitemap.xml: sobra ${url}`);
    if (new Set(got).size !== got.length) errors.push('sitemap.xml: hay direcciones repetidas');
    const urls = sitemap.split('<url>').slice(1);
    if (urls.some((u) => (u.match(/<xhtml:link /g) || []).length !== LANGS.length + 1)) errors.push('sitemap.xml: a alguna página le faltan sus otros idiomas');
  }
  const lost = await readFile(join(DIST, '404.html'), 'utf8').catch(() => null);
  if (lost === null) errors.push('falta 404.html');
  else {
    const $ = cheerio.load(lost);
    if (!/noindex/.test($('meta[name="robots"]').attr('content') || '')) errors.push('404.html: debe pedir a los buscadores que no la muestren');
    for (const lang of site.langs) {
      const box = $(`[data-lost="${lang.code}"]`);
      if (box.length !== 1 || !box.text().trim()) errors.push(`404.html: falta el mensaje en ${lang.code}`);
      else if (!box.find(`a[href="${BASE}${lang.prefix}/"]`).length) errors.push(`404.html: el mensaje en ${lang.code} no enlaza a su página de inicio`);
    }
    if (new Set(site.langs.map((lang) => $(`[data-lost="${lang.code}"]`).text().replace(/\s+/g, ' ').trim())).size !== site.langs.length) errors.push('404.html: hay mensajes sin traducir');
  }
}

console.log(`rutas de la web actual en ${LANGS.length} idiomas: ${legacy} de ${LANGS.length * PAGES.length} · páginas revisadas: ${files.length} · enlaces y archivos distintos: ${linkCache.size}`);
if (errors.length) {
  const shown = errors.slice(0, 40);
  console.log(`problemas (${errors.length}):\n` + shown.join('\n') + (errors.length > shown.length ? `\n… y ${errors.length - shown.length} más` : ''));
  process.exit(1);
}
console.log('sin problemas');
