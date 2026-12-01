// Español y portugués salen de la web actual, que dejó textos sin traducir (siguen en inglés).
// Este script los sustituye por las traducciones de i18n/fill/ y avisa de los que falten.
// Uso: node scripts/i18n-fill.mjs          -> aplica i18n/fill/<idioma>.json sobre content/<idioma>
//      node scripts/i18n-fill.mjs pending  -> i18n/fill/pending.json: textos en inglés aún sin traducción
// Cada i18n/fill/<idioma>.json es un objeto { "texto en inglés": "traducción" }.
// Un texto que debe quedar igual (un nombre propio) se anota con la traducción idéntica al inglés.
// i18n/fill/force.json es la lista de textos en inglés cuya traducción se impone aunque ya haya otra.

import { readFile, writeFile, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TEXT_KEYS, LIST_KEYS, MAP_KEYS } from './i18n-export.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const TARGETS = ['es', 'pt'];
const json = async (p) => JSON.parse(await readFile(p, 'utf8'));
const tags = (s) => (s.match(/<\/?[a-z0-9]+/gi) || []).join(' ');
const words = (s) => s.replace(/<[^>]+>/g, ' ').split(/\s+/).filter((w) => /\p{L}{2}/u.test(w)).length;

// Recorre el inglés y la traducción a la vez; fn(en, tr) devuelve el texto que queda en la traducción.
function mapPair(en, tr, fn, key = '') {
  if (Array.isArray(tr)) return tr.map((v, i) => (LIST_KEYS.has(key) && typeof v === 'string' ? (typeof en?.[i] === 'string' ? fn(en[i], v) : v) : mapPair(en?.[i], v, fn, key)));
  if (tr && typeof tr === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(tr)) {
      if (typeof v === 'string') out[k] = (TEXT_KEYS.has(k) || MAP_KEYS.has(key)) && typeof en?.[k] === 'string' ? fn(en[k], v) : v;
      else out[k] = mapPair(en?.[k], v, fn, k);
    }
    return out;
  }
  return tr;
}

const files = (await readdir(join(ROOT, 'content', 'en'))).filter((x) => x.endsWith('.json')).sort();
const dir = join(ROOT, 'i18n', 'fill');
const pendingOnly = process.argv[2] === 'pending';
// force.json: textos en inglés que la web actual tradujo solo a medias (quedaron frases en inglés).
// En esos se sustituye lo que haya por la traducción anotada, aunque no sea idéntico al inglés.
const force = new Set(await json(join(dir, 'force.json')).catch(() => []));
const pending = new Set();
let failed = false;

for (const lang of TARGETS) {
  const dict = await json(join(dir, lang + '.json'));
  const problems = Object.entries(dict).filter(([en, tr]) => typeof tr !== 'string' || !tr.trim() || tags(en) !== tags(tr)).map(([en]) => JSON.stringify(en.slice(0, 60)) + ': vacía o con otras etiquetas HTML');
  let changed = 0;
  for (const f of files) {
    const p = join(ROOT, 'content', lang, f);
    const data = mapPair(await json(join(ROOT, 'content', 'en', f)), await json(p), (en, cur) => {
      const tr = dict[en];
      if (en !== cur && !(force.has(en) && tr !== undefined)) return cur;
      if (tr === undefined) { if (words(en) >= 2) pending.add(en); return cur; }
      if (tr === en || tags(en) !== tags(tr)) return cur;
      // Los enlaces internos del texto pasan al idioma de destino.
      const out = tr.replace(/href="\/(?!assets\/|fr\/|it\/|es\/|pt\/)/g, `href="/${lang}/`);
      if (out !== cur) changed++;
      return out;
    });
    if (!pendingOnly) await writeFile(p, JSON.stringify(data, null, 2) + '\n');
  }
  console.log(`${lang}: ${pendingOnly ? 'sin aplicar' : changed + ' textos sustituidos'} · ${problems.length} problemas`);
  if (problems.length) { console.log('  ' + problems.slice(0, 12).join('\n  ')); failed = true; }
}

console.log(`siguen en inglés y sin traducción anotada: ${pending.size}`);
if (pendingOnly) await writeFile(join(dir, 'pending.json'), JSON.stringify([...pending], null, 1) + '\n');
else if (pending.size) console.log('  ' + [...pending].slice(0, 8).map((s) => JSON.stringify(s.slice(0, 60))).join('\n  '));
process.exit(failed ? 1 : 0);
