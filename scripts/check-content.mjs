// Comprueba el contenido extraído: que esté completo y que los tres idiomas tengan la misma forma.
// Uso: node scripts/check-content.mjs [--tabla]

import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SOURCE_LANGS as LANGS, PAGES, fileKey } from './pages.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const load = async (lang, key) => JSON.parse(await readFile(join(ROOT, 'content', lang, key + '.json'), 'utf8'));
const errors = [];
const rows = [];
let files = 0;

for (const page of PAGES) {
  const key = fileKey(page.path);
  const byLang = {};
  for (const { code } of LANGS) {
    // Las páginas de información en inglés que se muestran son las de content/en-us, y a ellas se comparan los otros idiomas
    // (content/en es la web anterior: "Cómo llegar" no tenía la sección "Desde Uyuni").
    const folder = code === 'en' && page.type === 'info' ? 'en-us' : code;
    try { byLang[code] = await load(folder, key); files++; } catch { errors.push(`${code}/${key}: falta el archivo`); }
  }
  const en = byLang.en;
  if (!en) continue;
  if (!en.h1) errors.push(`${key}: sin título`);
  if (page.type === 'tour') {
    const shape = (d) => d && d.tour ? `${d.tour.itinerary.length} pasos, grupos ${d.tour.groups.map((g) => `${g.key || '-'}:${g.plans.length}`).join(' ')}` : 'sin tour';
    const prices = en.tour.groups.flatMap((g) => g.plans.map((p) => p.price));
    if (!en.tour.itinerary.length) errors.push(`${key}: sin itinerario`);
    if (!prices.length || prices.some((p) => !(p > 0))) errors.push(`${key}: precio no numérico`);
    if (!en.tour.book.shared && !en.tour.book.private) errors.push(`${key}: sin enlace de reserva`);
    for (const { code } of LANGS) if (shape(byLang[code]) !== shape(en)) errors.push(`${key}: ${code} tiene otra forma (${shape(byLang[code])}) que en (${shape(en)})`);
    rows.push(`${key.padEnd(66)} ${shape(en)} | desde ${Math.min(...prices)} | galería ${en.tour.gallery.length} | extras ${en.tour.extras.map((e) => e.title || '?').join(', ')} | reserva ${Object.keys(en.tour.book).join('+')}`);
  } else {
    for (const { code } of LANGS) {
      const d = byLang[code];
      if (d && d.blocks.length !== en.blocks.length) errors.push(`${key}: ${code} tiene ${d.blocks.length} bloques y en tiene ${en.blocks.length}`);
      if (d && (d.cards || []).length !== (en.cards || []).length) errors.push(`${key}: ${code} tiene otro número de tarjetas`);
    }
    rows.push(`${key.padEnd(66)} ${en.blocks.length} bloques${en.cards ? `, ${en.cards.length} tarjetas` : ''}`);
  }
}

if (process.argv.includes('--tabla')) console.log(rows.join('\n'));
console.log(`archivos: ${files} de ${PAGES.length * LANGS.length}`);
if (errors.length) { console.log(`problemas (${errors.length}):\n` + errors.join('\n')); process.exit(1); }
console.log('contenido completo y con la misma forma en los tres idiomas');
