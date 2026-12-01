// Genera content/fr y content/it a partir de content/en y de las traducciones de i18n/.
// Uso: node scripts/i18n-apply.mjs
// Cada i18n/<idioma>/en-NN.json es una lista alineada con i18n/source/en-NN.json.

import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mapText } from './i18n-export.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const TARGETS = ['fr', 'it'];
const json = async (p) => JSON.parse(await readFile(p, 'utf8'));
// Dos negritas seguidas (</b><b>) cuentan como una: al traducir es normal unirlas.
const tags = (s) => (s.replace(/<\/(b|strong)>\s*<\1>/gi, '').match(/<\/?[a-z0-9]+/gi) || []).join(' ');
let failed = false;

for (const lang of TARGETS) {
  const dict = new Map();
  const problems = [];
  for (const f of (await readdir(join(ROOT, 'i18n', 'source'))).filter((x) => x.endsWith('.json')).sort()) {
    const src = await json(join(ROOT, 'i18n', 'source', f));
    let tr;
    try { tr = await json(join(ROOT, 'i18n', lang, f)); } catch { problems.push(`${f}: falta la traducción`); continue; }
    if (tr.length !== src.length) { problems.push(`${f}: ${tr.length} traducciones para ${src.length} textos`); continue; }
    src.forEach((s, i) => {
      if (typeof tr[i] !== 'string' || !tr[i].trim()) problems.push(`${f}[${i}]: traducción vacía`);
      else if (tags(s) !== tags(tr[i])) problems.push(`${f}[${i}]: las etiquetas HTML no coinciden`);
      else dict.set(s, tr[i]);
    });
  }

  const missing = new Set();
  await mkdir(join(ROOT, 'content', lang), { recursive: true });
  const files = (await readdir(join(ROOT, 'content', 'en'))).filter((x) => x.endsWith('.json'));
  for (const f of files) {
    const data = mapText(await json(join(ROOT, 'content', 'en', f)), (s) => {
      let out = dict.get(s);
      if (out === undefined) { if (/\p{L}{2}/u.test(s)) missing.add(s); out = s; }
      // Los enlaces internos del texto pasan al idioma de destino.
      return out.replace(/href="\/(?!assets\/|fr\/|it\/|es\/|pt\/)/g, `href="/${lang}/`);
    });
    data.lang = lang;
    await writeFile(join(ROOT, 'content', lang, f), JSON.stringify(data, null, 2) + '\n');
  }
  console.log(`${lang}: ${files.length} páginas · ${dict.size} textos traducidos · ${missing.size} sin traducir · ${problems.length} problemas`);
  if (problems.length) console.log('  ' + problems.slice(0, 12).join('\n  '));
  if (missing.size) console.log('  sin traducir (se dejan en inglés): ' + [...missing].slice(0, 5).map((s) => JSON.stringify(s.slice(0, 50))).join(', '));
  if (problems.length || missing.size) failed = true;
}
process.exit(failed ? 1 : 0);
