// Convierte el HTML guardado del sitio actual (WordPress + Elementor) en JSON limpio.
// Uso: node scripts/extract.mjs
// Entrada: migration/raw/<idioma>/<clave>.html   Salida: content/<idioma>/<clave>.json

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';
import { ORIGIN, SOURCE_LANGS as LANGS, PAGES, fileKey } from './pages.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const RAW = join(ROOT, 'migration', 'raw');
const OUT = join(ROOT, 'content');

const ALLOWED = new Set(['p', 'ul', 'ol', 'li', 'strong', 'b', 'em', 'i', 'a', 'h3', 'h4', 'table', 'thead', 'tbody', 'tr', 'td', 'th']);
const SKIP_TAGS = new Set(['script', 'style', 'svg', 'noscript', 'iframe', 'img']);
const MARKERS = /^(shared-box|private-box|private-\dpax|click-(shared|private|\dpax)|col_trip|find_us_on_bloque)$/;

const norm = (s) => (s || '').replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Enlaces internos pasan a ruta relativa; el resto se deja igual.
function localHref(href) {
  if (!href) return '';
  if (href.startsWith(ORIGIN)) return href.slice(ORIGIN.length) || '/';
  return href;
}

function cleanHtml($, node) {
  let out = '';
  $(node).contents().each((_, n) => {
    if (n.type === 'text') { out += esc(n.data.replace(/ /g, ' ')); return; }
    if (n.type !== 'tag') return;
    const tag = n.name.toLowerCase();
    if (SKIP_TAGS.has(tag)) return;
    if (tag === 'br') { out += '<br>'; return; }
    const inner = cleanHtml($, n);
    if (!ALLOWED.has(tag)) { out += inner; return; }
    if (tag === 'a') {
      const href = localHref($(n).attr('href'));
      out += href ? `<a href="${esc(href)}">${inner}</a>` : inner;
      return;
    }
    if (!norm(inner.replace(/<[^>]+>/g, '')) && tag !== 'td' && tag !== 'th') return;
    out += `<${tag}>${inner}</${tag}>`;
  });
  return out.replace(/\s+/g, ' ').replace(/> </g, '><').trim();
}

function imgSrc($, img) {
  const el = $(img);
  const srcset = (el.attr('data-srcset') || el.attr('srcset') || '').split(',')[0].trim().split(' ')[0];
  const cands = [el.attr('data-src'), el.attr('data-lazy-src'), el.attr('src'), srcset];
  return cands.find((u) => u && !u.startsWith('data:')) || '';
}

// Clases propias del sitio (no de Elementor) en el widget y sus ancestros, hasta la raíz de la página.
function context($, el, root) {
  const found = new Set();
  let cur = $(el);
  while (cur.length && cur[0] !== root[0]) {
    for (const c of (cur.attr('class') || '').split(/\s+/)) {
      if (MARKERS.test(c)) found.add(c);
      else if (c && !/^(elementor|e-|swiper|animated|fadeIn|wp-|page|has-)/.test(c) && !MARKERS.test(c)) found.add('x:' + c);
    }
    cur = cur.parent();
  }
  return [...found];
}

function headingParts($, el) {
  const h = $(el).find('.elementor-heading-title').first();
  const level = Number((h.prop('tagName') || 'H2').replace(/\D/g, '')) || 2;
  const parts = (h.html() || '').split(/<br\s*\/?>/i).map((p) => norm(cheerio.load(`<i>${p}</i>`)('i').text())).filter(Boolean);
  return { level, text: norm(h.text()), parts };
}

function plan($, el) {
  const q = (c) => norm($(el).find(c).first().text());
  const price = Number((q('.elementor-price-table__integer-part') || '').replace(/[^\d.]/g, ''));
  return {
    name: q('.elementor-price-table__heading'),
    note: q('.elementor-price-table__subheading'),
    currency: q('.elementor-price-table__currency'),
    price: Number.isFinite(price) ? price : null,
    period: q('.elementor-price-table__period'),
    features: $(el).find('.elementor-price-table__features-list li').map((_, li) => norm($(li).text())).get().filter(Boolean),
    ribbon: q('.elementor-price-table__ribbon-inner'),
  };
}

function widgets($, root) {
  const items = [];
  const css = $('style').map((_, st) => $(st).text()).get().join('\n');
  root.find('[data-widget_type]').each((_, el) => {
    const type = $(el).attr('data-widget_type').replace(/\..*$/, '');
    const ctx = context($, el, root);
    const base = { type, ctx };
    if (type === 'heading') items.push({ ...base, ...headingParts($, el) });
    else if (type === 'text-editor') {
      const html = cleanHtml($, $(el).find('.elementor-widget-container').first().length ? $(el).find('.elementor-widget-container').first() : el);
      if (norm(html.replace(/<[^>]+>/g, ''))) items.push({ ...base, html });
    } else if (type === 'icon-box') {
      items.push({ ...base, title: norm($(el).find('.elementor-icon-box-title').text()), text: norm($(el).find('.elementor-icon-box-description').text()), href: localHref($(el).find('a').first().attr('href')) });
    } else if (type === 'icon-list') {
      items.push({ ...base, items: $(el).find('li').map((_, li) => ({ text: norm($(li).text()), href: localHref($(li).find('a').attr('href')) })).get().filter((i) => i.text) });
    } else if (type === 'image') {
      const img = $(el).find('img').first();
      items.push({ ...base, src: imgSrc($, img), alt: norm(img.attr('alt')), href: localHref($(el).find('a').first().attr('href')) });
    } else if (type === 'image-carousel') {
      const seen = new Set();
      const images = [];
      $(el).find('.swiper-slide').each((_, s) => {
        const a = $(s).find('a').first().attr('href');
        const src = a && /\.(webp|jpe?g|png)(\?|$)/i.test(a) ? a : imgSrc($, $(s).find('img').first());
        if (!src || seen.has(src)) return;
        seen.add(src);
        images.push({ src, alt: norm($(s).find('figcaption').text()) || norm($(s).find('img').attr('alt')) });
      });
      items.push({ ...base, images });
    } else if (type === 'slides') {
      // Las fotos de estas diapositivas no están en el HTML sino en reglas CSS por widget.
      const id = $(el).attr('data-id');
      const images = [];
      for (const m of css.matchAll(/([^{}]+)\{[^{}]*background-image:\s*url\(([^)]+)\)[^{}]*\}/g)) {
        const src = m[2].replace(/["']/g, '');
        if (m[1].includes('elementor-element-' + id) && m[1].includes('swiper-slide-bg') && !images.some((i) => i.src === src)) images.push({ src, alt: '' });
      }
      items.push({ ...base, images, items: $(el).find('.swiper-slide').map((_, s) => ({ title: norm($(s).find('.elementor-slide-heading').text()), text: norm($(s).find('.elementor-slide-description').text()) })).get().filter((s) => s.title || s.text) });
    } else if (type === 'button') {
      const a = $(el).find('a').first();
      items.push({ ...base, text: norm(a.text()), href: localHref(a.attr('href')) });
    } else if (type === 'toggle' || type === 'accordion') {
      items.push({ ...base, type: 'toggle', items: $(el).find('.elementor-toggle-item, .elementor-accordion-item').map((_, it) => ({ title: norm($(it).find('.elementor-toggle-title, .elementor-accordion-title').first().text()), html: cleanHtml($, $(it).find('.elementor-tab-content').first()) })).get() });
    } else if (type === 'tabs') {
      const titles = $(el).find('.elementor-tab-desktop-title').map((_, t) => norm($(t).text())).get();
      const bodies = $(el).find('.elementor-tab-content').map((_, c) => cleanHtml($, c)).get();
      items.push({ ...base, items: titles.map((title, i) => ({ title, html: bodies[i] || '' })) });
    } else if (type === 'price-table') items.push({ ...base, plan: plan($, el) });
    else if (type === 'html') {
      const elf = ($(el).html() || '').match(/elfsight-app-([a-f0-9-]{20,})/);
      const iframe = $(el).find('iframe').attr('src') || $(el).find('iframe').attr('data-src');
      if (elf) items.push({ ...base, embed: 'elfsight', id: elf[1] });
      else if (iframe) items.push({ ...base, embed: 'iframe', src: iframe });
    }
  });
  return items;
}

// Quita insignias comunes de cabecera, el bloque de TripAdvisor y el pie repetidos en todas las páginas.
function trim(items) {
  let trust = 0;
  const out = [];
  const isTA = (it) => it && it.type === 'image' && /tripadvisor/i.test(it.src);
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    if (it.ctx.includes('find_us_on_bloque')) continue;
    if (it.type === 'icon-box' && trust < 4 && !it.href) { trust++; continue; }
    if (isTA(it) || it.embed === 'elfsight') continue;
    if (it.type === 'heading' && isTA(items[i + 1])) continue;
    out.push(it);
  }
  return out;
}

// Varios widgets del lado privado conservan la clase "shared-box" de cuando se duplicaron: manda el contenedor privado.
const modeOf = (ctx) => (ctx.includes('private-box') || ctx.some((c) => /^private-\dpax$/.test(c)) ? 'private' : ctx.includes('shared-box') ? 'shared' : '');
const groupKey = (ctx) => (ctx.find((c) => /^private-\dpax$/.test(c)) || '').replace(/\D/g, '') || (ctx.includes('shared-box') ? 'shared' : '');

function tourData(items) {
  const t = { title: '', subtitle: '', routeImage: null, routeIntro: '', itinerary: [], itineraryKind: '', gallery: [], groups: [], groupLabels: {}, modeLabels: {}, sharedIntro: '', privateIntro: '', book: {}, extras: [] };
  const h1 = items.find((i) => i.type === 'heading' && i.level === 1);
  if (h1) { t.title = h1.parts[0] || h1.text; t.subtitle = h1.parts.slice(1).join(' '); }
  let seenItinerary = false;
  let seenPrices = false;
  for (const it of items) {
    const g = groupKey(it.ctx);
    if (it.type === 'heading') {
      const click = it.ctx.find((c) => c.startsWith('click-'));
      if (click === 'click-shared') t.modeLabels.shared = it.text;
      else if (click === 'click-private') t.modeLabels.private = it.text;
      else if (click) t.groupLabels[click.replace(/\D/g, '')] = it.text;
    } else if (it.type === 'image' && !t.routeImage && !seenItinerary && it.src) t.routeImage = { src: it.src, alt: it.alt };
    else if (it.type === 'toggle' || it.type === 'tabs') {
      if (!seenItinerary) { t.itinerary = it.items; t.itineraryKind = it.type; seenItinerary = true; }
    } else if (it.type === 'image-carousel') t.gallery = it.images;
    else if (it.type === 'price-table') {
      seenPrices = true;
      let grp = t.groups.find((x) => x.key === g);
      if (!grp) { grp = { key: g, plans: [] }; t.groups.push(grp); }
      grp.plans.push(it.plan);
    } else if (it.type === 'button') {
      const k = modeOf(it.ctx) || 'private';
      if (it.href && !t.book[k]) t.book[k] = it.href;
    } else if (it.type === 'text-editor') {
      if (modeOf(it.ctx) === 'private') t.privateIntro = it.html;
      else if (modeOf(it.ctx) === 'shared') t.sharedIntro = it.html;
      else if (!seenItinerary) t.routeIntro = it.html;
      else if (seenPrices || seenItinerary) {
        const m = it.html.match(/^<p>(?:<(?:b|strong)>)?([^<]{2,60})(?:<\/(?:b|strong)>)?<\/p>/);
        t.extras.push({ title: m ? norm(m[1]) : '', html: m ? it.html.slice(m[0].length) : it.html });
      }
    }
  }
  return t;
}

function cards($, root) {
  const out = [];
  root.find('.col_trip').each((_, c) => {
    const heads = $(c).find('.elementor-widget-heading').map((_, h) => headingParts($, h)).get();
    const cat = context($, c, root).filter((x) => x.startsWith('x:')).map((x) => x.slice(2));
    out.push({
      title: heads[0]?.parts[0] || heads[0]?.text || '',
      subtitle: heads[0]?.parts.slice(1).join(' ') || '',
      priceFrom: heads[1]?.text || '',
      text: norm($(c).find('.elementor-widget-text-editor').first().text()),
      href: localHref($(c).find('.elementor-button, a.elementor-button-link').first().attr('href') || $(c).find('a').first().attr('href')),
      image: imgSrc($, $(c).find('img').first()),
      cat,
    });
  });
  return out;
}

const blocks = (items) => items.map(({ ctx, parts, ...rest }) => rest);

let n = 0;
const warn = [];
for (const lang of LANGS) {
  await mkdir(join(OUT, lang.code), { recursive: true });
  for (const page of PAGES) {
    const key = fileKey(page.path);
    const html = await readFile(join(RAW, lang.code, key + '.html'), 'utf8');
    const $ = cheerio.load(html);
    const root = $('[data-elementor-type="wp-page"]').first();
    if (!root.length) { warn.push(`${lang.code}/${key}: sin contenido de página`); continue; }
    const all = widgets($, root);
    const items = trim(all);
    const data = {
      key, path: page.path, lang: lang.code, type: page.type, section: page.section || null,
      meta: { title: norm($('title').first().text()).replace(/\s*[–-]\s*La Torre Tours\s*$/, '') },
      h1: norm((items.find((i) => i.type === 'heading' && i.level === 1) || {}).text),
      reviewsEmbed: (all.find((i) => i.embed === 'elfsight') || {}).id || null,
      blocks: blocks(items),
    };
    if (page.type === 'tour') data.tour = tourData(items);
    const cs = cards($, root);
    if (cs.length) data.cards = cs;
    await writeFile(join(OUT, lang.code, key + '.json'), JSON.stringify(data, null, 2) + '\n');
    n++;
  }
}
console.log(`extraídas: ${n} de ${LANGS.length * PAGES.length}`);
if (warn.length) console.log('avisos:\n' + warn.join('\n'));
