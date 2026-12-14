// Torre Tours — aviso de cookies y medición. Sin dependencias.
// Las herramientas de medición (Google Tag Manager, que trae Analytics y los píxeles de anuncios) no vienen en la página:
// se cargan desde aquí y solo si el visitante acepta. La elección se guarda seis meses en su navegador; pasado ese tiempo
// se vuelve a preguntar. Fuera del dominio real (vista local o de pruebas) el aviso se ve igual, pero no se mide nada.
(() => {
  const banner = document.querySelector('[data-consent]');
  if (!banner) return;
  const KEY = 'tt-consent';
  const KEEP = 180 * 86400000;   // seis meses
  const SIGNALS = ['ad_storage', 'analytics_storage', 'ad_user_data', 'ad_personalization'];
  const all = (value) => Object.fromEntries(SIGNALS.map((s) => [s, value]));
  const live = [banner.dataset.host, 'www.' + banner.dataset.host].includes(location.hostname);
  let loaded = false;

  // Lo guardado: "granted", "denied" o nada (primera visita, dato viejo o que no se entiende, o navegador que no deja guardar).
  const read = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      return saved && ['granted', 'denied'].includes(saved.v) && Date.now() - saved.t < KEEP ? saved.v : null;
    } catch (e) { return null; }
  };
  const save = (v) => { try { localStorage.setItem(KEY, JSON.stringify({ v, t: Date.now() })); } catch (e) { /* sin memoria: vale para esta página */ } };

  // Los avisos de permiso tienen que entrar a la cola de Google con esta forma exacta (el objeto "arguments").
  function gtag() { window.dataLayer.push(arguments); }

  const measure = () => {
    if (loaded || !live || !banner.dataset.gtm) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    gtag('consent', 'default', all('granted'));
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + banner.dataset.gtm;
    document.head.appendChild(s);
  };

  // Al retirar el permiso: se avisa a las herramientas ya cargadas y se borran sus cookies (las de Analytics, Ads y Meta).
  const forget = () => {
    if (loaded) gtag('consent', 'update', all('denied'));
    const host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((name) => /^(_ga|_gid|_gat|_gcl|_fbp|_fbc)/.test(name)).forEach((name) => {
      ['', '; domain=' + host, '; domain=.' + host].forEach((domain) => { document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + domain; });
    });
  };

  const choose = (v) => {
    save(v);
    banner.hidden = true;
    if (v === 'granted') measure(); else forget();
  };
  document.querySelector('[data-consent-accept]').addEventListener('click', () => choose('granted'));
  document.querySelector('[data-consent-reject]').addEventListener('click', () => choose('denied'));
  // El enlace del pie deja cambiar la elección cuando se quiera.
  document.querySelectorAll('[data-consent-open]').forEach((el) => el.addEventListener('click', (e) => { e.preventDefault(); banner.hidden = false; banner.focus(); }));

  const saved = read();
  if (saved === 'granted') measure();
  else if (!saved) banner.hidden = false;
})();
