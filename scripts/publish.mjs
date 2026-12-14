// Publica el sitio en el dominio real.   Uso: node scripts/publish.mjs          (publica lo que está guardado y subido en sitio-2027)
//                                             node scripts/publish.mjs --check  (solo compara el dominio con la última versión subida)
// Cómo llega al hosting: este programa genera el sitio (npm run package) y lo sube a GitHub, a la rama "produccion" (carpeta
// sitio/ más .cpanel.yml). En el hosting, una tarea programada revisa esa rama cada 10 minutos y copia lo nuevo a la carpeta
// pública (~/actualizar-sitio.sh). Aquí se espera a que el dominio muestre la versión nueva y se compara archivo por archivo.
// Todo se genera en una carpeta temporal fuera del proyecto: dentro de Documentos, iCloud borra y duplica archivos generados.
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import site from '../src/_data/site.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CHECK_ONLY = process.argv.includes('--check');
const UA = 'Mozilla/5.0 (compatible; site-check)';
const git = (args, opts = {}) => (execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', ...opts }) || '').trim();
const step = (text) => console.log(`\n── ${text}`);
const stop = (text) => { console.error('No se publica: ' + text); process.exit(1); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const text = async (url) => { const res = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'manual' }); return res.ok ? res.text() : null; };

// Compara el dominio con una carpeta del sitio generado: páginas y archivos de texto, byte a byte; fotos, una de cada seis por tamaño.
async function compare(built) {
  const files = [];
  const walk = (dir) => { for (const e of readdirSync(dir, { withFileTypes: true })) (e.isDirectory() ? walk(join(dir, e.name)) : files.push(join(dir, e.name))); };
  walk(built);
  const url = (file) => site.origin + '/' + relative(built, file).replace(/(^|\/)index\.html$/, '$1');
  const problems = [];
  const texts = files.filter((f) => /\.(html|css|js|json|xml|txt|svg|woff2)$/.test(f)).sort();
  for (const file of texts) {
    const res = await fetch(url(file), { headers: { 'User-Agent': UA } }).catch(() => null);
    const same = res && Buffer.from(await res.arrayBuffer()).equals(readFileSync(file));
    if (!same) problems.push('distinto: ' + url(file));
  }
  const photos = files.filter((f) => /\.(avif|jpg|webp|png)$/.test(f)).sort().filter((_, i) => i % 6 === 0);
  for (const file of photos) {
    const res = await fetch(url(file), { headers: { 'User-Agent': UA } }).catch(() => null);
    const size = res && res.ok ? (await res.arrayBuffer()).byteLength : -1;
    if (size !== statSync(file).size) problems.push('foto distinta: ' + url(file));
  }
  console.log(`páginas y archivos de texto: ${texts.length} · fotos revisadas: ${photos.length} · versión: ${readFileSync(join(built, 'version.txt'), 'utf8').trim()}`);
  if (problems.length) { console.log(problems.slice(0, 30).join('\n')); throw new Error(`${problems.length} archivos del dominio no coinciden`); }
  console.log('el dominio coincide');
}

// Solo comparar: el dominio contra la última versión subida a la rama "produccion" (lo que el hosting tiene que estar mostrando).
if (CHECK_ONLY) {
  step(`Comparando ${site.origin} con la última versión subida a "produccion"`);
  git(['fetch', '-q', 'origin']);
  console.log(git(['log', '--oneline', '-1', 'origin/produccion']));
  const out = mkdtempSync(join(tmpdir(), 'tt-comparar-'));
  let ok = true;
  try {
    execFileSync('sh', ['-c', `git archive origin/produccion sitio | tar -x -C "${out}"`], { cwd: ROOT });
    await compare(join(out, 'sitio'));
  } catch (e) { ok = false; console.error('\nFALLA: ' + e.message); }
  rmSync(out, { recursive: true, force: true });
  process.exit(ok ? 0 : 1);
}

// 1. Solo se publica lo que ya está guardado y subido en la rama del sitio.
step('Revisando qué se va a publicar');
if (git(['branch', '--show-current']) !== 'sitio-2027') stop('hay que estar en la rama sitio-2027');
if (git(['status', '--porcelain', '--untracked-files=no', '--', 'src', 'content', 'public', 'scripts', 'deploy', 'package.json', 'astro.config.mjs']) !== '') stop('hay cambios del sitio sin guardar (commit)');
git(['fetch', '-q', 'origin']);
const head = git(['rev-parse', 'HEAD']);
if (head !== git(['rev-parse', 'origin/sitio-2027'])) stop('la rama sitio-2027 tiene commits sin subir');
console.log(`fuente: ${git(['log', '--oneline', '-1'])}`);

// 2. Generar el sitio en una carpeta temporal, desde ese commit, con todas las comprobaciones.
const work = mkdtempSync(join(tmpdir(), 'tt-publicar-'));
const src = join(work, 'fuente');
const clean = () => { try { git(['worktree', 'remove', '--force', src]); } catch (e) { /* no llegó a crearse */ } rmSync(work, { recursive: true, force: true }); };
let failed = false;
try {
  step('Generando el sitio');
  git(['worktree', 'add', '--detach', src, head], { stdio: 'pipe' });
  symlinkSync(join(ROOT, 'node_modules'), join(src, 'node_modules'));
  execFileSync('npm', ['run', '--silent', 'package'], { cwd: src, stdio: 'inherit' });
  const built = join(src, 'dist-prod');
  const version = readFileSync(join(built, 'version.txt'), 'utf8').trim();

  {
    // 3. La rama "produccion": el sitio generado en sitio/ y las instrucciones para cPanel. El commit nuevo cuelga del anterior,
    //    así GitHub recibe solo lo que cambió.
    step('Subiendo a GitHub (rama produccion)');
    const stage = join(work, 'rama');
    cpSync(built, join(stage, 'sitio'), { recursive: true });
    cpSync(join(ROOT, 'deploy', 'cpanel.yml'), join(stage, '.cpanel.yml'));
    // Se arma con un índice aparte, sin tocar la rama ni los archivos del proyecto.
    const env = { ...process.env, GIT_DIR: git(['rev-parse', '--absolute-git-dir']), GIT_INDEX_FILE: join(work, 'index'), GIT_WORK_TREE: stage };
    git(['add', '-A', '.'], { env, cwd: stage });
    const tree = git(['write-tree'], { env, cwd: stage });
    const parent = git(['rev-parse', 'origin/produccion']);
    const message = `Sitio publicado: ${git(['log', '-1', '--format=%s'])}\n\nGenerado desde la rama sitio-2027 (${head.slice(0, 7)}) con "npm run package".\n\nCo-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>\n`;
    const commit = git(['commit-tree', tree, '-p', parent, '-F', '-'], { input: message });
    git(['push', '-q', 'origin', `${commit}:refs/heads/produccion`], { stdio: 'inherit' });
    console.log(`subido: ${commit.slice(0, 7)} · versión ${version}`);

    // 4. Esperar a que el hosting la tome (revisa cada 10 minutos).
    step(`Esperando a que ${site.origin} muestre la versión nueva (hasta 15 minutos)`);
    let live = null;
    for (let i = 0; i < 46 && live !== version; i++) {
      if (i) await sleep(20000);
      live = ((await text(`${site.origin}/version.txt?t=${Date.now()}`).catch(() => null)) || '').trim();
    }
    if (live !== version) throw new Error(`el dominio sigue en "${live || 'sin marca de versión'}"; la tarea programada del hosting no tomó la versión ${version}`);
    console.log('el dominio ya muestra ' + version);
  }

  // 5. Comparar el dominio con lo generado.
  step(`Comparando ${site.origin} con lo generado`);
  await compare(built);
} catch (e) {
  failed = true;
  console.error('\nFALLA: ' + e.message);
} finally {
  clean();
}
process.exit(failed ? 1 : 0);
