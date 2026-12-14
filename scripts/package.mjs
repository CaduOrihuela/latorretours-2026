// Arma el paquete para publicar el sitio en el hosting (TurboCloud).   Uso: npm run package
//   1. Genera el sitio para el dominio real (sin subruta y sin "noindex") en dist-prod/.
//   2. Le pone la configuración del servidor (deploy/htaccess -> .htaccess) y quita lo que es de otros alojamientos.
//   3. Corre todas las comprobaciones sobre ese resultado; si algo falla, no hay paquete.
//   4. Deja el sitio comprimido en paquete/torre-tours-sitio.zip, listo para subir y descomprimir en public_html.
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import site from '../src/_data/site.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'dist-prod');
const ZIP = join(ROOT, 'paquete', 'torre-tours-sitio.zip');
// El paquete es siempre para el dominio real, aunque la terminal traiga las variables de la vista de pruebas.
const env = { ...process.env, ASTRO_TELEMETRY_DISABLED: '1', OUT_DIR: 'dist-prod', SITE_DIR: OUT };
delete env.PATH_PREFIX;
delete env.NOINDEX;
const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { cwd: ROOT, env, stdio: 'inherit', ...opts });
const step = (text) => console.log(`\n── ${text}`);

step('Generando el sitio para ' + site.origin);
rmSync(OUT, { recursive: true, force: true });
run('npx', ['astro', 'build', '--silent']);
rmSync(join(OUT, '_headers'), { force: true });           // reglas de Cloudflare Pages: aquí no se usan
copyFileSync(join(ROOT, 'deploy', 'htaccess'), join(OUT, '.htaccess'));
// Marca de versión: de qué commit de la fuente salió este sitio y cuándo. Queda en /version.txt del sitio publicado, y con ella
// scripts/publish.mjs sabe desde fuera si el hosting ya tomó la versión nueva.
const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim();
const dirty = git('status', '--porcelain', '--untracked-files=no', '--', 'src', 'content', 'public', 'scripts', 'deploy', 'package.json', 'astro.config.mjs') !== '';
writeFileSync(join(OUT, 'version.txt'), `${git('rev-parse', '--short', 'HEAD')}${dirty ? '+cambios-sin-guardar' : ''} ${new Date().toISOString().slice(0, 16)}Z\n`);

step('Comprobando páginas, enlaces y contenido');
run('node', ['scripts/check-site.mjs']);
run('node', ['scripts/check-content.mjs']);

step('Comprobando el aviso de cookies y la configuración del servidor');
run('node', ['--test', '--test-reporter=dot', 'scripts/tests/']);

step('Comprobando que el paquete es el de publicar');
const files = [];
const walk = (dir) => { for (const e of readdirSync(dir, { withFileTypes: true })) (e.isDirectory() ? walk(join(dir, e.name)) : files.push(join(dir, e.name))); };
walk(OUT);
const problems = [];
for (const file of files.filter((f) => f.endsWith('.html'))) {
  const rel = '/' + relative(OUT, file);
  const html = readFileSync(file, 'utf8');
  if (rel !== '/404.html' && /<meta name="robots" content="noindex/.test(html)) problems.push(`${rel}: pide no salir en buscadores`);
  if (rel !== '/404.html' && !html.includes(`<link rel="canonical" href="${site.origin}/`)) problems.push(`${rel}: su dirección oficial no es la del dominio`);
  if (/latorretours-2026|localhost/.test(html)) problems.push(`${rel}: nombra la vista de pruebas o la vista local`);
}
for (const name of ['.htaccess', '404.html', 'robots.txt', 'sitemap.xml', 'index.html', 'version.txt', 'favicon.ico', 'apple-touch-icon.png', 'llms.txt']) if (!files.includes(join(OUT, name))) problems.push(`falta ${name}`);
if (files.some((f) => /(^|\/)(\.DS_Store|_headers)$/.test(f))) problems.push('hay archivos que no son del sitio (.DS_Store, _headers)');
if (problems.length) { console.log(problems.slice(0, 30).join('\n')); process.exit(1); }
console.log('sin problemas');

step('Comprimiendo');
mkdirSync(dirname(ZIP), { recursive: true });
rmSync(ZIP, { force: true });
run('zip', ['-rqX', ZIP, '.', '-x', '*.DS_Store'], { cwd: OUT });
const mb = (n) => (n / 1048576).toFixed(1) + ' MB';
const pages = files.filter((f) => f.endsWith('index.html')).length;
console.log(`${pages} páginas · ${files.length} archivos · ${mb(files.reduce((sum, f) => sum + statSync(f).size, 0))} sin comprimir`);
console.log(`Paquete: ${relative(ROOT, ZIP)} (${mb(statSync(ZIP).size)})`);
