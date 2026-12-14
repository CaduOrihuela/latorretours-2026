// Aviso de cookies y medición (public/assets/js/consent.js): qué pasa según lo que elige el visitante.
// Se corre el archivo real dentro de una página de mentira con lo mínimo que usa.  Uso: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const CODE = readFileSync(fileURLToPath(new URL('../../public/assets/js/consent.js', import.meta.url)), 'utf8');
const PROD = 'latorretours-tupiza.com';
const DAY = 86400000;
const NOW = Date.UTC(2027, 0, 15);
const GTM_URL = 'https://www.googletagmanager.com/gtm.js?id=GTM-TEST123';

// Un elemento con lo justo: oculto o no, datos, clics y foco.
const element = (init = {}) => ({
  hidden: false, dataset: {}, focused: false, handlers: [], ...init,
  addEventListener(type, fn) { if (type === 'click') this.handlers.push(fn); },
  click() { this.handlers.forEach((fn) => fn({ preventDefault() {} })); },
  focus() { this.focused = true; },
  setAttribute() {}, removeAttribute() {},
});

// Abre "la página": hostname, lo guardado de una visita anterior, cookies que ya había y si el navegador deja guardar.
function visit({ hostname = PROD, saved = null, cookies = '', storage = true } = {}) {
  const banner = element({ hidden: true, dataset: { gtm: 'GTM-TEST123', host: PROD } });
  const accept = element(), reject = element(), open = element();
  const scripts = [], cookieWrites = [];
  const box = new Map(saved ? [['tt-consent', JSON.stringify(saved)]] : []);
  const refuse = () => { throw new Error('el navegador no deja guardar'); };
  const window = { dataLayer: undefined };
  const sandbox = {
    window,
    document: {
      querySelector: (sel) => ({ '[data-consent]': banner, '[data-consent-accept]': accept, '[data-consent-reject]': reject })[sel] || null,
      querySelectorAll: (sel) => (sel === '[data-consent-open]' ? [open] : []),
      createElement: (tag) => ({ tag }),
      head: { appendChild: (node) => scripts.push(node) },
      get cookie() { return cookies; },
      set cookie(value) { cookieWrites.push(value); },
    },
    location: { hostname },
    localStorage: storage
      ? { getItem: (k) => (box.has(k) ? box.get(k) : null), setItem: (k, v) => box.set(k, String(v)), removeItem: (k) => box.delete(k) }
      : { getItem: refuse, setItem: refuse, removeItem: refuse },
    Date: { now: () => NOW },
    JSON,
  };
  vm.runInNewContext(CODE, sandbox);
  const stored = () => (box.has('tt-consent') ? JSON.parse(box.get('tt-consent')) : null);
  // Lo que se le dijo a Google sobre el permiso: [['default', {...}], ['update', {...}]]
  // (La página de mentira tiene sus propios Array y Object: se copian a los de aquí para poder compararlos.)
  const dataLayer = () => Array.from(window.dataLayer || []);
  const consentCalls = () => dataLayer().filter((e) => e && e[0] === 'consent').map((e) => [e[1], { ...e[2] }]);
  return { banner, accept, reject, open, scripts, cookieWrites, stored, consentCalls, dataLayer };
}

const GRANTED = { ad_storage: 'granted', analytics_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' };
const DENIED = { ad_storage: 'denied', analytics_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };

test('primera visita: se muestra el aviso y no se carga ninguna medición', () => {
  const page = visit();
  assert.equal(page.banner.hidden, false);
  assert.equal(page.scripts.length, 0);
  assert.equal(page.stored(), null);
});

test('al aceptar en el dominio real: se guarda la elección, se oculta el aviso y se carga Tag Manager con el permiso dado', () => {
  const page = visit();
  page.accept.click();
  assert.equal(page.banner.hidden, true);
  assert.deepEqual(page.stored(), { v: 'granted', t: NOW });
  assert.deepEqual(page.scripts.map((s) => [s.tag, s.src, s.async]), [['script', GTM_URL, true]]);
  assert.deepEqual(page.consentCalls(), [['default', GRANTED]]);
  // El permiso va antes que el arranque de Tag Manager.
  const events = page.dataLayer();
  assert.ok(events.findIndex((e) => e && e[0] === 'consent') < events.findIndex((e) => e && e.event === 'gtm.js'));
});

test('al aceptar fuera del dominio real (vista local o de pruebas): se guarda la elección pero no se mide', () => {
  for (const hostname of ['localhost', 'caduorihuela.github.io', 'book.latorretours-tupiza.com', 'latorretours-tupiza.com.example.org']) {
    const page = visit({ hostname });
    page.accept.click();
    assert.equal(page.banner.hidden, true, hostname);
    assert.equal(page.stored().v, 'granted', hostname);
    assert.equal(page.scripts.length, 0, hostname);
  }
});

test('al rechazar: se guarda la elección, se oculta el aviso y no se carga nada', () => {
  const page = visit();
  page.reject.click();
  assert.equal(page.banner.hidden, true);
  assert.deepEqual(page.stored(), { v: 'denied', t: NOW });
  assert.equal(page.scripts.length, 0);
  assert.deepEqual(page.dataLayer(), []);
});

test('quien ya aceptó vuelve: no ve el aviso y la medición se carga sola', () => {
  const page = visit({ saved: { v: 'granted', t: NOW - 30 * DAY } });
  assert.equal(page.banner.hidden, true);
  assert.deepEqual(page.scripts.map((s) => s.src), [GTM_URL]);
});

test('quien ya rechazó vuelve: no ve el aviso y no se carga nada', () => {
  const page = visit({ saved: { v: 'denied', t: NOW - 30 * DAY } });
  assert.equal(page.banner.hidden, true);
  assert.equal(page.scripts.length, 0);
});

test('pasados seis meses se vuelve a preguntar, haya aceptado o rechazado', () => {
  for (const v of ['granted', 'denied']) {
    const page = visit({ saved: { v, t: NOW - 181 * DAY } });
    assert.equal(page.banner.hidden, false, v);
    assert.equal(page.scripts.length, 0, v);
  }
});

test('un dato guardado que no se entiende cuenta como primera visita', () => {
  for (const saved of [{ v: 'maybe', t: NOW }, { v: 'granted' }, 'granted', 7]) {
    const page = visit({ saved });
    assert.equal(page.banner.hidden, false, JSON.stringify(saved));
    assert.equal(page.scripts.length, 0, JSON.stringify(saved));
  }
});

test('el enlace "Cookies" del pie vuelve a mostrar el aviso', () => {
  const page = visit({ saved: { v: 'denied', t: NOW - DAY } });
  page.open.click();
  assert.equal(page.banner.hidden, false);
  assert.equal(page.banner.focused, true);
});

test('quien aceptó y luego rechaza: se avisa a Google, se borran las cookies de medición y queda guardado el rechazo', () => {
  const page = visit({ saved: { v: 'granted', t: NOW - DAY }, cookies: '_ga=GA1.1.1; _ga_ENP5GFY7FH=GS1.1; _fbp=fb.1.2; _gcl_au=1.1; otra=1' });
  page.open.click();
  page.reject.click();
  assert.equal(page.stored().v, 'denied');
  assert.deepEqual(page.consentCalls(), [['default', GRANTED], ['update', DENIED]]);
  const cleared = (name) => page.cookieWrites.some((w) => w.startsWith(name + '=;') && /expires=Thu, 01 Jan 1970/i.test(w));
  for (const name of ['_ga', '_ga_ENP5GFY7FH', '_fbp', '_gcl_au']) assert.ok(cleared(name), 'no se borró ' + name);
  assert.equal(cleared('otra'), false);
  assert.equal(page.scripts.length, 1);   // no se vuelve a cargar nada
});

test('quien rechazó y luego acepta desde el pie: recién entonces se carga la medición, una sola vez', () => {
  const page = visit({ saved: { v: 'denied', t: NOW - DAY } });
  page.open.click();
  page.accept.click();
  page.open.click();
  page.accept.click();
  assert.equal(page.stored().v, 'granted');
  assert.deepEqual(page.scripts.map((s) => s.src), [GTM_URL]);
});

test('si el navegador no deja guardar la elección, el aviso funciona igual en esa página', () => {
  const page = visit({ storage: false });
  assert.equal(page.banner.hidden, false);
  page.accept.click();
  assert.equal(page.banner.hidden, true);
  assert.deepEqual(page.scripts.map((s) => s.src), [GTM_URL]);
});
