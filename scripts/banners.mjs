// Versiones livianas de las fotos de banner (public/assets/img/banners/*.jpg), en formato AVIF.
// Uso: npm run banners   (después de añadir o cambiar una foto de banner)
//
// De cada foto salen, junto al original:
//   <nombre>-lg.avif   la foto entera, a su tamaño
//   <nombre>-md.avif   la foto entera a 1400 px de ancho (solo si el original es más ancho)
//   <nombre>-m.avif    para el teléfono: solo la franja de la foto que de verdad se ve en una pantalla angosta
// El banner llena su caja recortando los lados (object-fit: cover). En un teléfono la caja es angosta y alta, así que solo
// se ve una franja de la foto: ese recorte pesa mucho menos y se ve exactamente igual, con la misma nitidez.
// Qué franja se ve lo decide el encuadre de cada foto en site.css (object-position; el primer valor es el horizontal).
// Solo cuentan las reglas escritas al principio de la línea; las de pantallas anchas (dentro de un @media, con sangría) no.
// El recorte se toma en esa misma posición, así el mismo estilo muestra la misma parte de la foto, entera o recortada.
// OJO: si cambia el encuadre horizontal de una foto en site.css, hay que volver a correr este programa
// (scripts/check-site.mjs avisa si los recortes quedaron con un encuadre viejo).
// La página de inicio encuadra distinto (caja más alta, otra posición): lleva su propio recorte, <nombre>-mh.avif.
// AVIF y no WebP: los originales ya vienen muy comprimidos y en WebP salían igual de pesados; en AVIF pesan bastante menos
// sin que se note. El JPG original sigue siendo la foto para los navegadores que no leen AVIF.
// Los tamaños quedan en src/_data/bannerSizes.json, de donde los leen las plantillas (src/lib/helpers.js).

import sharp from 'sharp';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { bannerOf } from '../src/_data/banners.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIR = join(ROOT, 'public', 'assets', 'img', 'banners');
const QUALITY = 55;
const MID = 1400;
// Recorte para el teléfono, como proporción ancho/alto. Las plantillas lo usan en pantallas de hasta 480 px de ancho:
// ahí el banner de una página mide al menos 360 px de alto, y con esta proporción la franja visible siempre cabe.
const PHONE_RATIO = 1024 / 744;
// Página de inicio: el banner mide al menos 580 px de alto, así que la franja visible es más angosta.
const HOME = { name: bannerOf('/').split('/').pop().replace(/\.jpg$/, ''), ratio: 1 };

// Encuadre horizontal de cada foto (0 a 100), leído de site.css. Una foto sin regla va centrada (50).
const css = await readFile(join(ROOT, 'public', 'assets', 'css', 'site.css'), 'utf8');
const framing = Object.fromEntries([...css.matchAll(/^\.page-hero-img\[src\$="\/([\w-]+)\.jpg"\]\s*\{\s*object-position:\s*([\d.]+)%/gm)].map((m) => [m[1], Number(m[2])]));
// El de la página de inicio en pantallas angostas: la primera regla de .hero-img.
const homeX = Number((css.match(/\.hero-img\s*\{[^}]*object-position:\s*([\d.]+)%/) || [0, 50])[1]);

const sizes = {};
const kb = (n) => Math.round(n / 1024);
for (const file of (await readdir(DIR)).filter((f) => f.endsWith('.jpg')).sort()) {
  const name = file.replace(/\.jpg$/, '');
  const src = join(DIR, file);
  const { width: w, height: h } = await sharp(src).metadata();
  const out = (suffix) => join(DIR, `${name}-${suffix}.avif`);
  const x = framing[name] ?? 50;
  const crop = (ratio, pos) => { const cw = Math.min(w, Math.round(h * ratio)); return { left: Math.round((w - cw) * pos / 100), top: 0, width: cw, height: h }; };

  const lg = await sharp(src).avif({ quality: QUALITY, effort: 6 }).toFile(out('lg'));
  const md = w > MID ? await sharp(src).resize({ width: MID }).avif({ quality: QUALITY, effort: 6 }).toFile(out('md')) : null;
  const m = await sharp(src).extract(crop(PHONE_RATIO, x)).avif({ quality: QUALITY, effort: 6 }).toFile(out('m'));
  const mh = name === HOME.name ? await sharp(src).extract(crop(HOME.ratio, homeX)).avif({ quality: QUALITY, effort: 6 }).toFile(out('mh')) : null;

  // x y homeX: el encuadre con el que se hizo cada recorte, para poder avisar si después cambia en site.css.
  sizes[name] = { w, h, md: md ? MID : null, m: m.width, x, ...(mh ? { mh: mh.width, homeX } : {}) };
  console.log(`${name.padEnd(20)} ${w}x${h}  encuadre ${String(x).padStart(3)}%  lg ${kb(lg.size)} KB · md ${md ? kb(md.size) + ' KB' : '—'} · teléfono ${kb(m.size)} KB${mh ? ` · inicio (${homeX}%) ${kb(mh.size)} KB` : ''}`);
}
await writeFile(join(ROOT, 'src', '_data', 'bannerSizes.json'), JSON.stringify(sizes, null, 2) + '\n');
console.log(`${Object.keys(sizes).length} fotos · tamaños en src/_data/bannerSizes.json`);
