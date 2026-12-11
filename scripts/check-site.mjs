// Comprueba el sitio generado en dist/.
// Uso: npm run build && node scripts/check-site.mjs

import { readFile, readdir, access } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';
import { LANGS, PAGES } from './pages.mjs';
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
for (const file of files) {
  const rel = file.slice(DIST.length).replace(/index\.html$/, '');
  const html = await readFile(file, 'utf8');
  const $ = cheerio.load(html);
  if ($('h1').length !== 1) errors.push(`${rel}: ${$('h1').length} títulos h1`);
  if (!$('meta[name="viewport"]').length) errors.push(`${rel}: sin meta viewport`);
  if (!$('title').text().trim() || !$('meta[name="description"]').attr('content')) errors.push(`${rel}: sin título o descripción`);
  if ($('link[rel="alternate"][hreflang]').length !== LANGS.length + 1) errors.push(`${rel}: hreflang incompleto`);
  if (html.includes('wp-content')) errors.push(`${rel}: referencia a wp-content`);
  const text = $('body').text();
  for (const re of FORBIDDEN) { const m = text.match(re); if (m) errors.push(`${rel}: texto vetado "${m[0]}"`); }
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
  const refs = new Set([...$('a[href^="/"]').map((_, a) => $(a).attr('href')).get(), ...$('img[src^="/"], script[src^="/"], link[rel="stylesheet"][href^="/"], link[rel="preload"][href^="/"]').map((_, e) => $(e).attr('src') || $(e).attr('href')).get(), ...inSets]);
  for (const ref of refs) {
    if (!linkCache.has(ref)) linkCache.set(ref, await resolves(ref));
    if (!linkCache.get(ref)) errors.push(`${rel}: enlace o archivo que no existe: ${ref}`);
  }
}

console.log(`rutas de la web actual en ${LANGS.length} idiomas: ${legacy} de ${LANGS.length * PAGES.length} · páginas revisadas: ${files.length} · enlaces y archivos distintos: ${linkCache.size}`);
if (errors.length) {
  const shown = errors.slice(0, 40);
  console.log(`problemas (${errors.length}):\n` + shown.join('\n') + (errors.length > shown.length ? `\n… y ${errors.length - shown.length} más` : ''));
  process.exit(1);
}
console.log('sin problemas');
