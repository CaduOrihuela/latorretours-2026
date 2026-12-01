// Lee el contenido extraído (content/) y arma lo que usan las plantillas:
// tours, orígenes y una lista de páginas por tipo, cada una en sus tres idiomas.

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGES, LANGS, fileKey } from '../../scripts/pages.mjs';
import ui from './ui.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const load = (lang, key) => JSON.parse(readFileSync(join(ROOT, 'content', lang, key + '.json'), 'utf8'));
const PREFIX = Object.fromEntries(LANGS.map((l) => [l.code, l.prefix]));
const CODES = LANGS.map((l) => l.code);
const loc = (lang, path) => PREFIX[lang] + path;
const alt = (path) => Object.fromEntries(CODES.map((c) => [c, loc(c, path)]));
const stripLang = (href) => (href || '').replace(/^\/(es|pt)(?=\/)/, '');
const plain = (html) => (html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const cut = (s, n = 155) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,;:.]$/, '') + '…');

// Los títulos llegan con mayúsculas y minúsculas mezcladas; aquí se normalizan.
const SMALL = new Set(['a', 'al', 'and', 'around', 'by', 'com', 'con', 'da', 'das', 'de', 'del', 'do', 'dos', 'e', 'el', 'em', 'en', 'from', 'in', 'la', 'las', 'los', 'na', 'no', 'o', 'of', 'or', 'ou', 'para', 'por', 'the', 'to', 'with', 'y']);
function titleCase(s) {
  if (!s) return '';
  return s.toLowerCase().split(/(\s+|-|\/|:)/).map((w, i) => {
    if (!w.trim() || /^[-/:]$/.test(w)) return w;
    if (i > 0 && SMALL.has(w)) return w;
    return w.charAt(0).toUpperCase() + w.slice(1);
  }).join('').replace(/\bUsd\b/g, 'USD');
}

const HTML_LANG = Object.fromEntries(LANGS.map((l) => [l.code, l.code === 'pt' ? 'pt-BR' : l.code]));
const page = (lang, path, title, desc, extra = {}) => ({ lang, htmlLang: HTML_LANG[lang], path, url: loc(lang, path), alt: alt(path), title, desc, ...extra });

// ── Tarjetas que ya existen en las páginas de sección: texto corto e imagen de cada tour ──
const HUB_KEYS = { salar: 'salar-de-uyuni', tupiza: 'tours-in-tupiza', bolivia: 'around-bolivia' };
const cardIndex = {};
for (const code of CODES) {
  cardIndex[code] = {};
  for (const key of Object.values(HUB_KEYS)) for (const c of load(code, key).cards || []) cardIndex[code][stripLang(c.href)] = c;
}

// ── Tours ──
const SHEET_PLANS = { shared: ['shared_basic', 'shared_comfort', 'shared_comfort_plus'], private: ['basic', 'comfort', 'deluxe'] };
const NEW_2027 = { en: 'New for 2027', es: 'Nuevo 2027', pt: 'Novo 2027' };

function bookLink(href) {
  if (!href) return null;
  if (/\/wp\/?$/.test(href) || /whatsapp|wa\.me/.test(href)) return { wa: true };
  return { href: href.replace(/^http:/, 'https:') };
}

function tourLang(p, lang) {
  const T = ui[lang].tour;
  const t = load(lang, fileKey(p.path)).tour;
  const card = cardIndex[lang][p.path] || {};
  const group = (g) => ({
    key: g.key,
    label: titleCase(t.groupLabels[g.key] || ''),
    plans: g.plans.map((pl, i) => ({
      name: titleCase(pl.name),
      note: g.key === 'shared' ? pl.note : '',
      price: pl.price,
      features: pl.features,
      ribbon: titleCase(pl.ribbon),
      sheetKey: p.star ? (g.key === 'shared' ? SHEET_PLANS.shared[i] : `private_${g.key}_${SHEET_PLANS.private[i]}`) : '',
    })),
  });
  const shared = t.groups.filter((g) => g.key === 'shared').map(group);
  const priv = t.groups.filter((g) => g.key !== 'shared').map(group);

  // Tour de 4 días: Comfort+ es la propuesta nueva para 2027 (450). Igual que Comfort, con 4 por vehículo.
  if (p.star && shared[0] && shared[0].plans[1] && shared[0].plans.length === 2) {
    const comfort = shared[0].plans[1];
    shared[0].plans.push({ ...comfort, name: comfort.name + '+', note: comfort.note.replace('5', '4'), price: 450, ribbon: NEW_2027[lang], sheetKey: 'shared_comfort_plus' });
  }

  const modes = [];
  if (shared.length) modes.push({ key: 'shared', label: titleCase(t.modeLabels.shared) || T.shared, intro: t.sharedIntro, groups: shared, book: bookLink(t.book.shared) });
  if (priv.length) modes.push({ key: 'private', label: shared.length ? titleCase(t.modeLabels.private) || T.private : '', intro: shared.length ? t.privateIntro : '', groups: priv, book: bookLink(t.book.private || t.book.shared) });

  const title = titleCase(t.title);
  const subtitle = titleCase(t.subtitle);
  return {
    title, subtitle,
    name: subtitle ? `${title}: ${subtitle}` : title,
    cardTitle: titleCase(card.title) || title,
    cardSubtitle: titleCase(card.subtitle),
    cardText: card.text || '',
    itinerary: t.itinerary.map((s) => ({ title: titleCase(s.title), html: s.html })),
    gallery: t.gallery,
    routeImage: t.routeImage,
    routeIntro: t.routeIntro,
    modes,
    extras: t.extras.map((e, i) => ({ title: i === 0 ? T.notIncluded : T.bring, html: e.html })),
  };
}

const tours = PAGES.filter((p) => p.type === 'tour').map((p) => {
  const i18n = Object.fromEntries(CODES.map((c) => [c, tourLang(p, c)]));
  const prices = i18n.en.modes.flatMap((m) => m.groups.flatMap((g) => g.plans.map((pl) => pl.price)));
  return {
    key: fileKey(p.path), path: p.path, section: p.section, origin: p.origin || null, tag: p.tag || null,
    days: p.days || null, star: !!p.star,
    minPrice: Math.min(...prices),
    image: (cardIndex.en[p.path] || {}).image || (i18n.en.gallery[0] || {}).src || '',
    i18n,
  };
});
const star = tours.find((t) => t.star);
const bySection = (s) => tours.filter((t) => t.section === s);

// ── Orígenes del salar ──
const ORIGINS = [
  { key: 'tupiza', slug: 'from-tupiza' },
  { key: 'uyuni', slug: 'from-uyuni' },
  { key: 'san-pedro', slug: 'from-san-pedro-de-atacama' },
].map((o) => {
  const list = tours.filter((t) => t.section === 'salar' && t.origin === o.key).sort((a, b) => Number(b.star) - Number(a.star) || a.days - b.days || a.minPrice - b.minPrice);
  const ds = [...new Set(list.map((t) => t.days))].sort((a, b) => a - b);
  return { ...o, path: `/salar-de-uyuni/${o.slug}/`, tours: list, count: list.length, minPrice: Math.min(...list.map((t) => t.minPrice)), daysMin: ds[0], daysMax: ds[ds.length - 1], image: list[0].image };
});

// ── Páginas ──
const tourPages = [];
for (const t of tours) for (const lang of CODES) {
  const c = t.i18n[lang];
  const related = tours.filter((x) => x !== t && x.section === t.section && (t.section !== 'salar' || x.origin === t.origin)).slice(0, 3);
  const others = related.length >= 2 ? related : tours.filter((x) => x !== t && x.section === t.section).slice(0, 3);
  tourPages.push(page(lang, t.path, c.name, cut(c.cardText || plain(c.itinerary[0] && c.itinerary[0].html)), {
    kind: 'tour', tour: t, c, related: others,
    wa: ui[lang].wa.tour.replace('{t}', c.name),
    origin: ORIGINS.find((o) => o.key === t.origin) || null,
  }));
}

const homePages = CODES.map((lang) => page(lang, '/', ui[lang].home.title, ui[lang].home.desc, { kind: 'home', star, origins: ORIGINS }));
const salarPages = CODES.map((lang) => page(lang, '/salar-de-uyuni/', ui[lang].salar.title, ui[lang].salar.desc, { kind: 'salar', origins: ORIGINS, tours: bySection('salar') }));
const originPages = [];
for (const o of ORIGINS) for (const lang of CODES) {
  const u = ui[lang].origins[o.key];
  originPages.push(page(lang, o.path, u.title, u.lead, { kind: 'origin', origin: o, origins: ORIGINS }));
}
const hubPages = [];
for (const [hub, path] of [['tupiza', '/tours-in-tupiza/'], ['bolivia', '/around-bolivia/']]) for (const lang of CODES) {
  const u = ui[lang].hubs[hub];
  hubPages.push(page(lang, path, u.title, u.desc, { kind: 'hub', hub, tours: bySection(hub) }));
}

// Páginas de información: se quita la cabecera genérica y el bloque de contacto repetido.
function infoBlocks(d) {
  const b = d.blocks.slice();
  for (let n = 0; n < 3 && b.length && b[0].type === 'heading'; n++) b.shift();
  if (b.length && b[0].type === 'heading' && b[0].level !== 2) b.shift();
  return b
    .filter((x) => !['icon-box', 'html', 'button'].includes(x.type) && !(x.type === 'slides' && !(x.images || []).length))
    .map((x) => (x.type === 'heading' ? { ...x, text: titleCase(x.text) } : x));
}
const infoPages = [];
for (const p of PAGES.filter((x) => x.type === 'info')) for (const lang of CODES) {
  const key = fileKey(p.path);
  const u = ui[lang].info[key];
  infoPages.push(page(lang, p.path, u.title, u.desc, { kind: 'info', key, blocks: infoBlocks(load(lang, key)) }));
}

const contactPages = CODES.map((lang) => page(lang, '/contact-us/', ui[lang].contact.title, ui[lang].contact.desc, { kind: 'contact' }));
const planPages = CODES.map((lang) => page(lang, '/plan-your-trip/', ui[lang].plan.title, ui[lang].plan.desc, { kind: 'plan', extras: star.i18n[lang].extras }));
const reviewsPages = CODES.map((lang) => page(lang, '/reviews/', ui[lang].reviews.title, ui[lang].reviews.desc, { kind: 'reviews' }));
const aboutPages = CODES.map((lang) => page(lang, '/about-us/', ui[lang].about.title, ui[lang].about.desc, { kind: 'about' }));
const agenciesPages = CODES.map((lang) => page(lang, '/agencies/', ui[lang].agencies.title, ui[lang].agencies.desc, { kind: 'agencies' }));

export default { tours, star, origins: ORIGINS, tourPages, homePages, salarPages, originPages, hubPages, infoPages, contactPages, planPages, reviewsPages, aboutPages, agenciesPages };
