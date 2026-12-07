// Descarga al repositorio todas las imágenes que usa el contenido extraído y reescribe sus rutas.
// Uso: node scripts/images.mjs   (después de scripts/extract.mjs)
// Salida: public/assets/img/wp/<nombre> y content/ con rutas /assets/img/wp/<nombre>

import { readFile, writeFile, mkdir, readdir, access } from 'node:fs/promises';
import { dirname, join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ORIGIN, LANGS } from './pages.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DEST = join(ROOT, 'public', 'assets', 'img', 'wp');
const PUBLIC = '/assets/img/wp/';
const EXTRA = [ORIGIN + '/wp-content/uploads/2023/04/Logo_LaTorre_transparente.svg'];
const exists = (p) => access(p).then(() => true, () => false);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const map = new Map(); // url remota -> nombre local
const taken = new Map(); // nombre local -> url remota
function localName(url) {
  if (map.has(url)) return map.get(url);
  let name = decodeURIComponent(basename(new URL(url).pathname));
  if (taken.has(name) && taken.get(name) !== url) name = new URL(url).pathname.split('/').slice(-3, -1).join('-') + '-' + name;
  map.set(url, name);
  taken.set(name, url);
  return name;
}

// Recorre el JSON y cambia toda cadena que sea una imagen remota del sitio.
function rewrite(node) {
  if (Array.isArray(node)) return node.map(rewrite);
  if (node && typeof node === 'object') return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, rewrite(v)]));
  if (typeof node === 'string' && node.startsWith(ORIGIN + '/wp-content/') && /\.(webp|jpe?g|png|svg|gif)$/i.test(node)) return PUBLIC + localName(node);
  return node;
}

await mkdir(DEST, { recursive: true });
for (const url of EXTRA) localName(url);
for (const { code } of LANGS) {
  const dir = join(ROOT, 'content', code);
  if (!(await exists(dir))) continue;
  for (const f of (await readdir(dir)).filter((x) => x.endsWith('.json'))) {
    const data = JSON.parse(await readFile(join(dir, f), 'utf8'));
    await writeFile(join(dir, f), JSON.stringify(rewrite(data), null, 2) + '\n');
  }
}

let got = 0;
const failed = [];
for (const [url, name] of map) {
  const file = join(DEST, name);
  if (await exists(file)) continue;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (site-migration)' }, signal: AbortSignal.timeout(60000) });
    if (!res.ok) throw new Error('http ' + res.status);
    await writeFile(file, Buffer.from(await res.arrayBuffer()));
    got++;
    await sleep(300);
  } catch (e) { failed.push(`${url} -> ${e.message}`); }
}
console.log(`imágenes: ${map.size} en uso · ${got} descargadas ahora · ${failed.length} pendientes`);
if (failed.length) { console.log(failed.join('\n')); process.exit(1); }
