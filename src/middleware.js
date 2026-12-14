// Tres retoques que se hacen sobre cada página ya armada, antes de entregarla.
import { defineMiddleware } from 'astro:middleware';

// 1. Vista de pruebas en una subruta: antepone PATH_PREFIX (astro.config.mjs) a todos los enlaces internos, también a los que
//    vienen dentro del contenido de los tours. Con "/" no cambia nada.
const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
//    Un srcset trae varias direcciones separadas por comas: se antepone a cada una.
const inSet = (list) => list.split(',').map((part) => part.replace(/^(\s*)\/(?!\/)/, `$1${BASE}/`)).join(',');
const withBase = (html) => (BASE ? html
  .replace(/(\s(?:href|src)=)(["'])\/(?!\/)/g, `$1$2${BASE}/`)
  .replace(/(\s(?:image)?srcset=)(["'])(.*?)\2/g, (_all, attr, quote, list) => attr + quote + inSet(list) + quote) : html);

// 2. Tipografía francesa: el espacio que va antes de : ; ! ? » y después de « es de no separación,
//    para que el signo no quede solo al empezar una línea. Solo toca el texto visible de las páginas en francés.
const frTypo = (html) => (!/<html[^>]*\blang="fr"/.test(html) ? html
  : html.replace(/(<(script|style)\b[\s\S]*?<\/\2>)|>([^<]+)</g, (all, skip, _tag, text) =>
    (skip ? all : '>' + text.replace(/ ([:;!?»])/g, ' $1').replace(/« /g, '« ') + '<')));

// 3. Los botones de reservar y los de WhatsApp abren en otra pestaña, para que el visitante no pierda la página del tour
//    (pedido del dueño, 2026-12-14). Vale para todo enlace a WhatsApp o al sistema de reservas, venga de una plantilla o del
//    contenido; el que ya dice dónde abrir no se toca.
const newTab = (html) => html.replace(/<a\b[^>]*\bhref=(["'])https:\/\/(?:wa\.me|api\.whatsapp\.com|book\.[^/"']+)\/[^>]*>/g,
  (tag) => (/\starget=/.test(tag) ? tag : tag.replace(/>$/, ' target="_blank" rel="noopener">')));

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  if (!(response.headers.get('content-type') || '').includes('text/html')) return response;
  const html = withBase(frTypo(newTab(await response.text())));
  return new Response(html, { status: response.status, headers: response.headers });
});
