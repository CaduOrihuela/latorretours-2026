// Íconos de Font Awesome Free (los mismos de la landing), leídos de node_modules al generar el sitio.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const SVGS = join(process.cwd(), 'node_modules', '@fortawesome', 'fontawesome-free', 'svgs');
const parts = (file) => {
  const svg = readFileSync(join(SVGS, file + '.svg'), 'utf8');
  return { viewBox: svg.match(/viewBox="([^"]+)"/)[1], path: svg.match(/<path[^>]*\/>/)[0] };
};

// Íconos de las fichas de tour, reunidos en una hoja de símbolos que se incrusta en las páginas que los usan
// (src/layouts/Base.astro). Para añadir uno, ponlo en esta lista.
const ICONS = ['hat-cowboy', 'glasses', 'person-swimming', 'vest', 'clock', 'flag-checkered', 'route', 'mountain', 'moon', 'star', 'bed', 'check', 'circle-plus', 'ticket-simple', 'language', 'restroom', 'wifi', 'shower', 'hand-holding-heart', 'person-hiking', 'van-shuttle', 'utensils', 'shield-halved', 'mitten', 'shoe-prints', 'sun', 'camera', 'toilet-paper', 'pills', 'kit-medical', 'campground', 'apple-whole', 'bottle-water', 'id-badge', 'plane', 'bicycle', 'horse', 'car-side', 'calendar-check', 'cable-car', 'ferry'];
export const iconSprite = '<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true"><!-- Icons: Font Awesome Free (fontawesome.com), CC BY 4.0 -->'
  + ICONS.map((name) => { const { viewBox, path } = parts('solid/' + name); return '<symbol id="i-' + name + '" viewBox="' + viewBox + '">' + path + '</symbol>'; }).join('')
  + '</svg>';

// Un ícono de la hoja de símbolos: icon('bed'). Se escribe en la página con set:html.
export const icon = (name) => `<svg class="ico" aria-hidden="true"><use href="#i-${name}"></use></svg>`;

// Íconos de contacto y redes, incrustados uno a uno: los del pie de página (va en todas las páginas)
// y los de la página de contacto, que además usa el de teléfono y el de dirección.
const SOCIAL = { whatsapp: 'brands/whatsapp', email: 'solid/envelope', instagram: 'brands/instagram', facebook: 'brands/facebook-f', tiktok: 'brands/tiktok', youtube: 'brands/youtube', google: 'brands/google', phone: 'solid/phone', address: 'solid/location-dot' };
export const socialIcons = Object.fromEntries(Object.entries(SOCIAL).map(([name, file]) => {
  const { viewBox, path } = parts(file);
  return [name, '<svg viewBox="' + viewBox + '" aria-hidden="true">' + path + '</svg>'];
}));
