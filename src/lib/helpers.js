// Funciones que usan las plantillas para armar direcciones, precios y números.
import site from '../_data/site.js';
import bannerSizes from '../_data/bannerSizes.json';
import { num as formatNum, yearsRunning as countYears } from '../../scripts/format.mjs';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const PREFIX = Object.fromEntries(site.langs.map((l) => [l.code, l.prefix]));

// Ruta en el idioma de la página: loc('/contact-us/', p.lang)
export const loc = (path, lang) => (PREFIX[lang] || '') + path;
// Precio: "USD 297". El espacio es de los que no parten línea, para que USD y el importe no se separen.
export const usd = (n) => 'USD ' + Number(n).toLocaleString('en-US');
// Números con el formato de cada idioma: num(2307, p.lang) y dec(4.8, p.lang)
export const num = (n, lang) => formatNum(n, lang);
export const dec = (n, lang) => (lang === 'en' ? String(n) : String(n).replace('.', ','));
// Rellena los huecos de una frase: fill('Tours from {p}', { p: 'Tupiza' })
export const fill = (s, map) => Object.entries(map || {}).reduce((out, [k, v]) => out.replaceAll(`{${k}}`, v), s || '');
// Enlace de WhatsApp con el mensaje ya escrito.
export const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text || '')}`;
// Primera letra en mayúscula y el resto en minúscula: "day" -> "Day".
export const capitalize = (s) => { const v = String(s || '').toLowerCase(); return v.charAt(0).toUpperCase() + v.slice(1); };
// "4" si el mínimo y el máximo coinciden; si no, "4–6".
export const span = (min, max) => (min === max ? String(min) : `${min}–${max}`);
// En francés va un espacio de no separación antes de los dos puntos.
export const colon = (lang) => (lang === 'fr' ? ' ' : '') + ': ';

// Versiones livianas (AVIF) de una foto de banner, que genera scripts/banners.mjs junto al JPG original:
//   phone  el recorte que se ve en un teléfono (pantallas de hasta 480 px de ancho); el de la página de inicio es otro (home)
//   wide   la foto entera en uno o dos anchos, para que el navegador elija según la pantalla
//   sizes  el ancho con que se muestra la foto, para que el navegador elija bien entre las de "wide"
// Devuelve null si la foto no tiene versiones (entonces la página usa solo el JPG).
export const PHONE_MAX = 480;
// Alto mínimo de la caja del banner en site.css (con el menú encima): en pantallas angostas y desde 760 px de ancho.
// La foto llena la caja a lo alto y se recorta por los lados, así que se muestra más ancha que la pantalla: ese ancho
// (alto de la caja por la proporción de la foto) es el que cuenta para elegir la versión, no el de la pantalla.
const BOX = { page: [360, 452], home: [580, 692] };
export function bannerSet(src, home = false) {
  const name = (src || '').split('/').pop().replace(/\.jpg$/, '');
  const size = bannerSizes[name];
  if (!size || (home && !size.mh)) return null;
  const base = src.replace(/\.jpg$/, '');
  const wide = (size.md ? `${base}-md.avif ${size.md}w, ` : '') + `${base}-lg.avif ${size.w}w`;
  const [narrow, desk] = (home ? BOX.home : BOX.page).map((boxHeight) => Math.ceil(boxHeight * size.w / size.h));
  const sizes = `(min-width: ${Math.max(desk, 760)}px) 100vw, (min-width: 760px) ${desk}px, ${narrow}px`;
  return { phone: `${base}-${home ? 'mh' : 'm'}.avif`, wide, sizes, phoneMedia: `(max-width: ${PHONE_MAX}px)`, wideMedia: `(min-width: ${PHONE_MAX + 1}px)` };
}

// El sitio sale para la temporada 2027: el pie no muestra un año anterior.
export const year = Math.max(2027, new Date().getFullYear());
// Años completos que lleva operando la empresa (desde mayo de 2004), al momento de generar el sitio.
export const yearsRunning = countYears(site);
// Foto para compartir de una página: su banner con el título y las etiquetas, en su idioma, de 1200 × 630 (las genera
// "npm run share", scripts/share.py). La página de "no encontrada" usa la de la página de inicio.
export const shareImage = (p) => (p.kind === 'lost' ? '/assets/img/share/en/index.jpg' : `/assets/img/share/${p.lang}/${p.path.replace(/^\/|\/$/g, '').replace(/\//g, '__') || 'index'}.jpg`);
// Dirección de una hoja de estilo o un programa propio con su versión: asset('/assets/css/site.css') -> '/assets/css/site.css?v=1a2b3c4d'.
// La versión sale del contenido del archivo: si cambia, cambia la dirección, y el servidor puede pedirle al navegador que lo guarde
// un año (deploy/htaccess) sin que nadie se quede con una copia vieja.
export const asset = (path) => `${path}?v=${createHash('sha1').update(readFileSync(join(process.cwd(), 'public', path))).digest('hex').slice(0, 8)}`;
// Vista de pruebas: NOINDEX=1 pide a los buscadores que no la muestren.
export const noindex = !!process.env.NOINDEX;
