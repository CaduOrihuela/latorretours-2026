// Genera el contenido de cada idioma a partir del inglés de la web actual (content/en) y de los textos de i18n/.
// Uso: node scripts/i18n-apply.mjs
// Cada i18n/<idioma>/en-NN.json es una lista alineada con i18n/source/en-NN.json: el texto i de un archivo
// es la versión, en ese idioma, del texto i del otro. Para cambiar un texto del sitio se edita ahí.
//   en              -> content/en-us   inglés revisado (americano)
//   es, pt, fr, it  -> content/<idioma>
// content/en no se edita a mano: es el inglés tal como salió de la web actual y la clave de todos los demás.

import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mapText } from './i18n-export.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const TARGETS = [['en', 'en-us'], ['es', 'es'], ['pt', 'pt'], ['fr', 'fr'], ['it', 'it']];
const json = async (p) => JSON.parse(await readFile(p, 'utf8'));
// Dos negritas seguidas (</b><b>) cuentan como una: al traducir es normal unirlas.
const tags = (s) => (s.replace(/<\/(b|strong)>\s*<\1>/gi, '').match(/<\/?[a-z0-9]+/gi) || []).join(' ');
let failed = false;

for (const [lang, folder] of TARGETS) {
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
  await mkdir(join(ROOT, 'content', folder), { recursive: true });
  const files = (await readdir(join(ROOT, 'content', 'en'))).filter((x) => x.endsWith('.json'));
  for (const f of files) {
    const data = mapText(await json(join(ROOT, 'content', 'en', f)), (s) => {
      let out = dict.get(s);
      if (out === undefined) { if (/\p{L}{2}/u.test(s)) missing.add(s); out = s; }
      // Los enlaces internos del texto pasan al idioma de destino.
      return lang === 'en' ? out : out.replace(/href="\/(?!assets\/|fr\/|it\/|es\/|pt\/)/g, `href="/${lang}/`);
    });
    data.lang = lang;
    await writeFile(join(ROOT, 'content', folder, f), JSON.stringify(data, null, 2) + '\n');
  }
  console.log(`${lang}: ${files.length} páginas · ${dict.size} textos · ${missing.size} sin versión · ${problems.length} problemas`);
  if (problems.length) console.log('  ' + problems.slice(0, 12).join('\n  '));
  if (missing.size) console.log('  sin versión (se dejan como en la web actual): ' + [...missing].slice(0, 5).map((s) => JSON.stringify(s.slice(0, 50))).join(', '));
  if (problems.length || missing.size) failed = true;
}
process.exit(failed ? 1 : 0);
