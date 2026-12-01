// Reúne los textos en inglés que hay que traducir a los idiomas que la web actual no tiene (francés, italiano).
// Uso: node scripts/i18n-export.mjs
// Salida: i18n/source/en-NN.json  (listas de textos únicos, en trozos manejables)

import { readFile, writeFile, mkdir, readdir, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
// Campos con texto visible. El resto (rutas, imágenes, claves) no se traduce.
export const TEXT_KEYS = new Set(['title', 'subtitle', 'text', 'html', 'alt', 'name', 'note', 'period', 'ribbon', 'priceFrom', 'h1', 'sharedIntro', 'privateIntro', 'routeIntro']);
export const LIST_KEYS = new Set(['features']);
export const MAP_KEYS = new Set(['groupLabels', 'modeLabels']);

// Recorre el JSON y llama a fn(texto) en cada texto traducible; devuelve el JSON con lo que fn devuelva.
export function mapText(node, fn, key = '') {
  if (Array.isArray(node)) return node.map((v) => (LIST_KEYS.has(key) && typeof v === 'string' ? fn(v) : mapText(v, fn, key)));
  if (node && typeof node === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(node)) {
      if (typeof v === 'string') out[k] = (TEXT_KEYS.has(k) || MAP_KEYS.has(key)) && v.trim() ? fn(v) : v;
      else out[k] = mapText(v, fn, k);
    }
    return out;
  }
  return node;
}

if (fileURLToPath(import.meta.url) === process.argv[1]) {
  const dir = join(ROOT, 'content', 'en');
  const seen = new Map();
  for (const f of (await readdir(dir)).filter((x) => x.endsWith('.json')).sort()) {
    mapText(JSON.parse(await readFile(join(dir, f), 'utf8')), (s) => { if (!seen.has(s)) seen.set(s, f); return s; });
  }
  const all = [...seen.keys()].filter((s) => /\p{L}{2}/u.test(s));
  const out = join(ROOT, 'i18n', 'source');
  await rm(out, { recursive: true, force: true });
  await mkdir(out, { recursive: true });
  const chunks = [];
  let cur = [], size = 0;
  for (const s of all) { if (size + s.length > 9000 && cur.length) { chunks.push(cur); cur = []; size = 0; } cur.push(s); size += s.length; }
  if (cur.length) chunks.push(cur);
  for (let i = 0; i < chunks.length; i++) await writeFile(join(out, `en-${String(i + 1).padStart(2, '0')}.json`), JSON.stringify(chunks[i], null, 1) + '\n');
  console.log(`textos únicos: ${all.length} · caracteres: ${all.reduce((n, s) => n + s.length, 0)} · trozos: ${chunks.length}`);
  console.log('más largos:', all.map((s) => s.length).sort((a, b) => b - a).slice(0, 5).join(', '));
}
