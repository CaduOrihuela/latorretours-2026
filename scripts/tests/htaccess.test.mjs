// Configuración del servidor (deploy/htaccess): se prueba con un Apache de verdad, el que trae la computadora, sirviendo el
// sitio ya generado. El hosting usa LiteSpeed, que lee estas mismas reglas.
// Uso: SITE_DIR=<carpeta del sitio generado, con su .htaccess> node --test scripts/tests/htaccess.test.mjs   (lo corre "npm run package")
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, writeFileSync, mkdirSync, rmSync, readdirSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import http from 'node:http';

const SITE = resolve(process.env.SITE_DIR || 'dist-prod');
const PORT = 8099;
const DOMAIN = 'latorretours-tupiza.com';
const work = mkdtempSync(join(tmpdir(), 'tt-apache-'));
const conf = join(work, 'httpd.conf');
// El Apache de la computadora no puede leer la carpeta Documentos (protección de macOS): se le sirve una copia temporal.
const docroot = join(work, 'site');
const MODS = ['mpm_prefork', 'authz_core', 'unixd', 'dir', 'mime', 'rewrite', 'headers', 'expires', 'filter', 'deflate', 'setenvif', 'alias'];
const apache = (action) => execFileSync('/usr/sbin/httpd', ['-f', conf, '-k', action], { stdio: 'pipe' });

// Pide una dirección sin seguir redirecciones. host: el nombre de dominio con que "llega" la visita.
const get = (path, { host, gzip } = {}) => new Promise((done, fail) => {
  const headers = { ...(host ? { Host: host } : {}), ...(gzip ? { 'Accept-Encoding': 'gzip' } : {}) };
  http.get({ host: '127.0.0.1', port: PORT, path, headers }, (res) => {
    let body = '';
    res.setEncoding('latin1');
    res.on('data', (chunk) => { body += chunk; });
    res.on('end', () => done({ status: res.statusCode, headers: res.headers, body }));
  }).on('error', fail);
});
const firstFile = (dir, ext) => readdirSync(join(SITE, dir)).find((f) => f.endsWith(ext));

before(async () => {
  assert.ok(existsSync(join(SITE, 'index.html')), `no hay sitio generado en ${SITE}`);
  assert.ok(existsSync(join(SITE, '.htaccess')), `el sitio generado en ${SITE} no trae .htaccess`);
  cpSync(SITE, docroot, { recursive: true });
  // Un archivo de validación como los que pone el hosting para renovar el certificado: tiene que seguir llegando sin redirecciones.
  mkdirSync(join(docroot, '.well-known', 'acme-challenge'), { recursive: true });
  writeFileSync(join(docroot, '.well-known', 'acme-challenge', 'prueba'), 'validacion');
  writeFileSync(conf, [
    'ServerRoot "/usr"', `Listen 127.0.0.1:${PORT}`, 'ServerName localhost', `PidFile "${join(work, 'httpd.pid')}"`, `ErrorLog "${join(work, 'error.log')}"`,
    `Mutex file:${work} default`, ...MODS.map((m) => `LoadModule ${m}_module libexec/apache2/mod_${m}.so`),
    'TypesConfig /private/etc/apache2/mime.types', `DocumentRoot "${docroot}"`, 'DirectoryIndex index.html',
    `<Directory "${docroot}">`, '  AllowOverride All', '  Require all granted', '  Options FollowSymLinks', '</Directory>',
  ].join('\n') + '\n');
  apache('start');
  for (let i = 0; i < 40; i++) { try { await get('/'); return; } catch (e) { await new Promise((r) => setTimeout(r, 150)); } }
  throw new Error('Apache no arrancó: ' + conf);
});
after(() => {
  try { apache('stop'); } catch (e) { /* ya estaba detenido */ }
  rmSync(work, { recursive: true, force: true });
});

test('las páginas se entregan y el navegador siempre pregunta si hay una versión nueva', async () => {
  for (const path of ['/', '/es/', '/fr/salar-de-uyuni/4-days-tupiza-uyuni/']) {
    const res = await get(path);
    assert.equal(res.status, 200, path);
    assert.match(res.headers['content-type'], /^text\/html/, path);
    assert.equal(res.headers['cache-control'], 'no-cache', path);
  }
});

test('hojas de estilo, programas y tipografías se guardan un año (su dirección cambia cuando cambian)', async () => {
  for (const path of ['/assets/css/site.css?v=12345678', '/assets/js/site.js?v=12345678', '/assets/js/consent.js?v=12345678', '/assets/fonts/inter-latin.woff2']) {
    const res = await get(path);
    assert.equal(res.status, 200, path);
    assert.equal(res.headers['cache-control'], 'public, max-age=31536000, immutable', path);
  }
});

test('las fotos se guardan un mes y llegan con su tipo correcto', async () => {
  const banners = '/assets/img/banners/';
  for (const [path, type] of [[banners + firstFile(banners, '.avif'), 'image/avif'], [banners + firstFile(banners, '.jpg'), 'image/jpeg'], ['/assets/img/flags/es.svg', 'image/svg+xml']]) {
    const res = await get(path);
    assert.equal(res.status, 200, path);
    assert.equal(res.headers['content-type'], type, path);
    assert.equal(res.headers['cache-control'], 'public, max-age=2592000', path);
  }
  // El ícono del sitio, donde lo piden los navegadores y los teléfonos aunque la página no lo diga.
  for (const path of ['/favicon.ico', '/apple-touch-icon.png']) {
    const res = await get(path);
    assert.equal(res.status, 200, path);
    assert.equal(res.headers['cache-control'], 'public, max-age=2592000', path);
  }
});

test('los datos de los mapas, el mapa del sitio y robots se guardan solo una hora', async () => {
  for (const [path, type] of [['/assets/maps/' + firstFile('/assets/maps/', '.json'), /json/], ['/sitemap.xml', /xml/], ['/robots.txt', /^text\/plain/]]) {
    const res = await get(path);
    assert.equal(res.status, 200, path);
    assert.match(res.headers['content-type'], type, path);
    assert.equal(res.headers['cache-control'], 'public, max-age=3600', path);
  }
});

test('una dirección que no existe responde 404 con la página de "no encontrada"', async () => {
  for (const path of ['/no-existe/', '/es/tampoco/existe/', '/wp-login.php', '/feed/']) {
    const res = await get(path);
    assert.equal(res.status, 404, path);
    assert.match(res.body, /data-lost="es"/, path);
    assert.equal(res.headers['cache-control'], 'no-cache', path);
  }
});

test('la página de autor de la web anterior lleva a la página de inicio', async () => {
  const res = await get('/author/torretours/');
  assert.equal(res.status, 301);
  assert.equal(new URL(res.headers.location).pathname, '/');
});

test('en el dominio real todo pasa a https y sin www, conservando la dirección pedida', async () => {
  for (const host of [DOMAIN, 'www.' + DOMAIN]) {
    const res = await get('/es/contact-us/?utm_source=x', { host });
    assert.equal(res.status, 301, host);
    assert.equal(res.headers.location, `https://${DOMAIN}/es/contact-us/?utm_source=x`, host);
  }
});

test('la validación del certificado del hosting llega sin redirecciones', async () => {
  const res = await get('/.well-known/acme-challenge/prueba', { host: DOMAIN });
  assert.equal(res.status, 200);
  assert.equal(res.body, 'validacion');
});

test('los archivos de configuración no se pueden leer desde fuera', async () => {
  for (const path of ['/.htaccess', '/.git/config', '/assets/.oculto']) assert.equal((await get(path)).status, 403, path);
});

test('una carpeta pedida sin la barra final lleva a la dirección con barra', async () => {
  const res = await get('/es');
  assert.equal(res.status, 301);
  assert.equal(new URL(res.headers.location).pathname, '/es/');
});

test('las páginas llevan las cabeceras de seguridad básicas y viajan comprimidas', async () => {
  const res = await get('/', { gzip: true });
  assert.equal(res.headers['x-content-type-options'], 'nosniff');
  assert.equal(res.headers['referrer-policy'], 'strict-origin-when-cross-origin');
  assert.equal(res.headers['x-frame-options'], 'SAMEORIGIN');
  assert.equal(res.headers['content-encoding'], 'gzip');
});
