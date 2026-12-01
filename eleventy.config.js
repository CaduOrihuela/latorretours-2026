// Configuración de Eleventy: src/ -> dist/
import { EleventyHtmlBasePlugin } from '@11ty/eleventy';
import site from './src/_data/site.js';
import { num } from './scripts/format.mjs';

const PREFIX = Object.fromEntries(site.langs.map((l) => [l.code, l.prefix]));

export default function (cfg) {
  cfg.addPassthroughCopy({ 'src/assets': 'assets' });
  cfg.addPassthroughCopy({ 'src/_headers': '_headers' });
  cfg.addWatchTarget('content/');
  cfg.addGlobalData('year', new Date().getFullYear());

  // Vista de pruebas en una subruta (por ejemplo GitHub Pages):
  //   PATH_PREFIX=/latorretours-2026/ NOINDEX=1 OUT_DIR=dist-preview npx eleventy
  // El plugin antepone PATH_PREFIX a todos los enlaces internos; con "/" no cambia nada.
  cfg.addPlugin(EleventyHtmlBasePlugin);
  cfg.addGlobalData('noindex', !!process.env.NOINDEX);

  // Ruta en el idioma de la página: {{ '/contact-us/' | loc(p.lang) }}
  cfg.addFilter('loc', (path, lang) => (PREFIX[lang] || '') + path);
  cfg.addFilter('usd', (n) => 'US$' + Number(n).toLocaleString('en-US'));
  // Números con el formato de cada idioma: {{ 2307 | num(p.lang) }} y {{ 4.8 | dec(p.lang) }}
  cfg.addFilter('num', (n, lang) => num(n, lang));
  cfg.addFilter('dec', (n, lang) => (lang === 'en' ? String(n) : String(n).replace('.', ',')));
  cfg.addFilter('fill', (s, map) => Object.entries(map || {}).reduce((out, [k, v]) => out.replaceAll(`{${k}}`, v), s || ''));
  cfg.addFilter('wa', (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text || '')}`);
  cfg.addFilter('json', (v) => JSON.stringify(v).replace(/</g, '\\u003c'));

  return {
    pathPrefix: process.env.PATH_PREFIX || '/',
    dir: { input: 'src', output: process.env.OUT_DIR || 'dist', includes: '_includes', data: '_data' },
    templateFormats: ['njk'],
    htmlTemplateEngine: 'njk',
  };
}
