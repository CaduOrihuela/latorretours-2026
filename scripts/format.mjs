// Formato de números según el idioma: 1,300 (en) · 1.300 (es, pt, it) · 1 300 (fr)
export function num(n, lang) {
  const s = String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return lang === 'en' ? s : lang === 'fr' ? s.replace(/,/g, ' ') : s.replace(/,/g, '.');
}

// Años completos que lleva operando la empresa, contados desde su mes de inicio (site.since y site.sinceMonth).
export function yearsRunning(site, now = new Date()) {
  return now.getFullYear() - site.since - (now.getMonth() + 1 < site.sinceMonth ? 1 : 0);
}
