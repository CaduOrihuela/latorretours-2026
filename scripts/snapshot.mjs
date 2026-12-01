// Guarda una copia del HTML de cada página del sitio actual, en sus tres idiomas.
// Uso: node scripts/snapshot.mjs          (solo descarga las que faltan)
//      node scripts/snapshot.mjs --force  (vuelve a descargar todas)
// Salida: migration/raw/<idioma>/<clave>.html  (no entra en git)

import { mkdir, writeFile, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ORIGIN, SOURCE_LANGS as LANGS, PAGES, fileKey } from './pages.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'migration', 'raw');
const FORCE = process.argv.includes('--force');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const exists = (p) => access(p).then(() => true, () => false);

async function get(url) {
  let last;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (site-migration)' },
        redirect: 'follow',
        signal: AbortSignal.timeout(60000),
      });
      const html = await res.text();
      if (!res.ok || html.length < 5000) throw new Error(`http ${res.status}, ${html.length} bytes`);
      return html;
    } catch (e) {
      last = e;
      await sleep(4000 * attempt);
    }
  }
  throw last;
}

let ok = 0;
let skipped = 0;
const failed = [];
for (const lang of LANGS) {
  await mkdir(join(OUT, lang.code), { recursive: true });
  for (const page of PAGES) {
    const file = join(OUT, lang.code, fileKey(page.path) + '.html');
    if (!FORCE && (await exists(file))) { skipped++; continue; }
    const url = ORIGIN + lang.prefix + page.path;
    try {
      await writeFile(file, await get(url));
      ok++;
      console.log('ok ' + url);
    } catch (e) {
      failed.push(`${url} -> ${e.message}`);
    }
    await sleep(1500);
  }
}
console.log(`descargadas: ${ok} · ya estaban: ${skipped} · total esperado: ${LANGS.length * PAGES.length}`);
if (failed.length) console.log('fallaron:\n' + failed.join('\n'));
