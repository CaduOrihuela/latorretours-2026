// Funciones que usan las plantillas para armar direcciones, precios y números.
import site from '../_data/site.js';
import { num as formatNum, yearsRunning as countYears } from '../../scripts/format.mjs';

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

// El sitio sale para la temporada 2027: el pie no muestra un año anterior.
export const year = Math.max(2027, new Date().getFullYear());
// Años completos que lleva operando la empresa (desde mayo de 2004), al momento de generar el sitio.
export const yearsRunning = countYears(site);
// Vista de pruebas: NOINDEX=1 pide a los buscadores que no la muestren.
export const noindex = !!process.env.NOINDEX;
