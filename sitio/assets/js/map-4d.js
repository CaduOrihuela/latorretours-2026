// Mapa interactivo del tour de 4 días Tupiza–Uyuni, enlazado con el itinerario.
// Leaflet se carga solo cuando el mapa se acerca a la pantalla, para no frenar el resto de la página.
(() => {
  const el = document.getElementById('route-map');
  if (!el) return;

  const DAYS = [
    { color: '#3B82F6', stops: [
      ['La Torre Tours (Tupiza)', -21.44566, -65.71886], ['El Sillar', -21.45060, -65.81769], ['Ciudad del Encanto', -21.44271, -66.60851],
      ['San Pablo de Lípez', -21.63487, -66.64057], ['San Antonio de Lípez', -21.77386, -66.88633], ['Quetena Chico', -22.19730, -67.35393]] },
    { color: '#F97316', stops: [
      ['Quetena Chico', -22.19730, -67.35393], ['Laguna Hedionda Sur', -22.45945, -67.38521], ['Salar de Chalviri', -22.47374, -67.55934],
      ['Desierto Salvador Dalí', -22.62157, -67.66798], ['Laguna Verde', -22.79534, -67.83611], ['Sol de Mañana', -22.45342, -67.76826], ['Laguna Colorada', -22.20493, -67.75493]] },
    { color: '#D4A000', stops: [
      ['Laguna Colorada', -22.20493, -67.75493], ['Árbol de Piedra', -22.04154, -67.89435], ["Laguna Q'ara", -21.89979, -67.86765],
      ['Julaca', -20.84897, -67.59607], ['Villa Candelaria', -20.63805, -67.60644]] },
    { color: '#22C55E', stops: [
      ['Villa Candelaria', -20.63805, -67.60644], ['Isla Incahuasi', -20.24203, -67.62524], ['Uyuni', -20.46182, -66.82160]] },
  ];
  const LABELLED = new Set(['La Torre Tours (Tupiza)', 'Quetena Chico', 'Laguna Verde', 'Laguna Colorada', 'Villa Candelaria', 'Isla Incahuasi', 'Uyuni']);

  const load = (tag, attrs) => new Promise((resolve, reject) => {
    const n = Object.assign(document.createElement(tag), attrs);
    n.onload = resolve;
    n.onerror = reject;
    document.head.appendChild(n);
  });

  async function init() {
    try {
      await Promise.all([
        load('link', { rel: 'stylesheet', href: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css' }),
        load('script', { src: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js' }),
      ]);
    } catch { return; } // sin Leaflet queda la imagen de la ruta

    el.classList.add('is-ready');
    const L = window.L;
    const map = L.map(el, { scrollWheelZoom: false, dragging: !L.Browser.mobile, tap: false });
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> © <a href="https://carto.com/">CARTO</a>', maxZoom: 14,
    }).addTo(map);

    const lines = DAYS.map((d) => L.polyline(d.stops.map((s) => [s[1], s[2]]), { color: d.color, weight: 5, opacity: 0.9, lineJoin: 'round' }).addTo(map));
    const seen = new Set();
    DAYS.forEach((d) => d.stops.forEach((s) => {
      if (seen.has(s[0])) return;
      seen.add(s[0]);
      const m = L.circleMarker([s[1], s[2]], { radius: 6, color: '#fff', weight: 2, fillColor: d.color, fillOpacity: 1 }).addTo(map).bindPopup(s[0]);
      if (LABELLED.has(s[0])) m.bindTooltip(s[0], { permanent: true, direction: 'right', offset: [8, 0], className: 'map-label' });
    }));

    const all = L.featureGroup(lines).getBounds().pad(0.08);
    map.fitBounds(all);

    // Enlace con el itinerario: abrir un día resalta su tramo; tocar un tramo abre el día.
    const days = [...document.querySelectorAll('.t-itin details.day')];
    const focus = (i) => {
      lines.forEach((ln, j) => ln.setStyle({ opacity: i === -1 || i === j ? 0.95 : 0.25, weight: i === j ? 7 : 5 }));
      days.forEach((d, j) => d.classList.toggle('is-active', i === j));
      map.fitBounds(i === -1 ? all : lines[i].getBounds().pad(0.25));
    };
    days.forEach((d, i) => d.addEventListener('toggle', () => { if (d.open) focus(i); else if (d.classList.contains('is-active')) focus(-1); }));
    lines.forEach((ln, i) => ln.on('click', () => {
      if (days[i]) { days[i].open = true; focus(i); }
    }));
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => { if (entries[0].isIntersecting) { io.disconnect(); init(); } }, { rootMargin: '600px' });
    io.observe(el.parentElement);
  } else init();
})();
