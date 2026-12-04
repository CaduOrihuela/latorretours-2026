// Configuración de Eleventy: src/ -> dist/
import { readFileSync } from 'node:fs';
import { EleventyHtmlBasePlugin } from '@11ty/eleventy';
import site from './src/_data/site.js';
import { num, yearsRunning } from './scripts/format.mjs';

const PREFIX = Object.fromEntries(site.langs.map((l) => [l.code, l.prefix]));

// Iconos de Font Awesome Free (los mismos de la landing), reunidos en una hoja de símbolos
// que se incrusta en las páginas que los usan. Para añadir uno, ponlo en esta lista.
const ICONS = ['hat-cowboy', 'glasses', 'person-swimming', 'vest', 'clock', 'flag-checkered', 'route', 'mountain', 'moon', 'star', 'bed', 'check', 'circle-plus', 'ticket-simple', 'language', 'restroom', 'wifi', 'shower', 'hand-holding-heart', 'person-hiking', 'van-shuttle', 'utensils', 'shield-halved', 'mitten', 'shoe-prints', 'sun', 'camera', 'toilet-paper', 'pills', 'kit-medical', 'campground', 'apple-whole', 'bottle-water', 'id-badge', 'plane', 'bicycle', 'horse', 'car-side', 'calendar-check', 'cable-car', 'ferry'];
function iconSprite() {
  const dir = new URL('./node_modules/@fortawesome/fontawesome-free/svgs/solid/', import.meta.url);
  const symbols = ICONS.map((name) => {
    const svg = readFileSync(new URL(name + '.svg', dir), 'utf8');
    const viewBox = svg.match(/viewBox="([^"]+)"/)[1];
    const path = svg.match(/<path[^>]*\/>/)[0];
    return '<symbol id="i-' + name + '" viewBox="' + viewBox + '">' + path + '</symbol>';
  }).join('');
  return '<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true"><!-- Icons: Font Awesome Free (fontawesome.com), CC BY 4.0 -->' + symbols + '</svg>';
}

// Íconos de contacto y redes, incrustados uno a uno: los del pie de página (va en todas las páginas)
// y los de la página de contacto, que además usa el de teléfono y el de dirección.
const SOCIAL = { whatsapp: 'brands/whatsapp', email: 'solid/envelope', instagram: 'brands/instagram', facebook: 'brands/facebook-f', tiktok: 'brands/tiktok', youtube: 'brands/youtube', google: 'brands/google', phone: 'solid/phone', address: 'solid/location-dot' };
function socialIcons() {
  const dir = new URL('./node_modules/@fortawesome/fontawesome-free/svgs/', import.meta.url);
  return Object.fromEntries(Object.entries(SOCIAL).map(([name, file]) => {
    const svg = readFileSync(new URL(file + '.svg', dir), 'utf8');
    const viewBox = svg.match(/viewBox="([^"]+)"/)[1];
    const path = svg.match(/<path[^>]*\/>/)[0];
    return [name, '<svg viewBox="' + viewBox + '" aria-hidden="true">' + path + '</svg>'];
  }));
}

export default function (cfg) {
  cfg.addPassthroughCopy({ 'src/assets': 'assets' });
  cfg.addPassthroughCopy({ 'src/_headers': '_headers' });
  cfg.addWatchTarget('content/');
  // El sitio sale para la temporada 2027: el pie no muestra un año anterior.
  cfg.addGlobalData('year', Math.max(2027, new Date().getFullYear()));
  cfg.addGlobalData('socialIcons', socialIcons());
  // Años completos que lleva operando la empresa (desde mayo de 2004), al momento de generar el sitio.
  cfg.addGlobalData('yearsRunning', yearsRunning(site));

  // Vista de pruebas en una subruta (por ejemplo GitHub Pages):
  //   PATH_PREFIX=/latorretours-2026/ NOINDEX=1 OUT_DIR=dist-preview npx eleventy
  // El plugin antepone PATH_PREFIX a todos los enlaces internos; con "/" no cambia nada.
  cfg.addPlugin(EleventyHtmlBasePlugin);
  cfg.addGlobalData('noindex', !!process.env.NOINDEX);
  cfg.addGlobalData('iconSprite', iconSprite());

  // Ruta en el idioma de la página: {{ '/contact-us/' | loc(p.lang) }}
  cfg.addFilter('loc', (path, lang) => (PREFIX[lang] || '') + path);
  // Precio: "USD 297". El espacio es de los que no parten línea, para que USD y el importe no se separen.
  cfg.addFilter('usd', (n) => 'USD\u00a0' + Number(n).toLocaleString('en-US'));
  // Números con el formato de cada idioma: {{ 2307 | num(p.lang) }} y {{ 4.8 | dec(p.lang) }}
  cfg.addFilter('num', (n, lang) => num(n, lang));
  cfg.addFilter('dec', (n, lang) => (lang === 'en' ? String(n) : String(n).replace('.', ',')));
  cfg.addFilter('fill', (s, map) => Object.entries(map || {}).reduce((out, [k, v]) => out.replaceAll(`{${k}}`, v), s || ''));
  cfg.addFilter('wa', (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text || '')}`);
  cfg.addFilter('json', (v) => JSON.stringify(v).replace(/</g, '\\u003c'));

  // Tipografía francesa: el espacio que va antes de : ; ! ? » y después de « es de no separación,
  // para que el signo no quede solo al empezar una línea. Solo toca el texto visible de las páginas en francés.
  cfg.addTransform('fr-typo', function (content) {
    if (!(this.page.outputPath || '').endsWith('.html') || !/<html[^>]*\blang="fr"/.test(content)) return content;
    return content.replace(/(<(script|style)\b[\s\S]*?<\/\2>)|>([^<]+)</g, (all, skip, _tag, text) =>
      skip ? all : '>' + text.replace(/ ([:;!?»])/g, ' $1').replace(/« /g, '« ') + '<');
  });

  return {
    pathPrefix: process.env.PATH_PREFIX || '/',
    dir: { input: 'src', output: process.env.OUT_DIR || 'dist', includes: '_includes', data: '_data' },
    templateFormats: ['njk'],
    htmlTemplateEngine: 'njk',
  };
}
