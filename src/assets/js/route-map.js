// Mapa de ruta de una ficha de tour. Lo manejan los bloques de día; leer el itinerario no lo mueve.
// Los datos (tramos y paradas) están en /assets/maps/<clave del tour>.json y salen del mapa que el dueño dibujó en
// Google My Maps (cada archivo dice en "source" si algún tramo se corrigió después).
// Los bloques de día (el resumen de cada día, debajo del mapa) y la clave de íconos ya vienen escritos en la página
// (tour.njk); aquí solo se dibuja el mapa y se enlaza con ellos y con el itinerario.
// Leaflet y los datos se cargan cuando el mapa se acerca a la pantalla, para no frenar el resto de la página.
// Si algo no carga (Leaflet, los datos o el fondo), la ficha muestra la imagen de ruta de siempre.
(() => {
  const box = document.querySelector('[data-route-map]');
  if (!box) return;
  const el = box.querySelector('.map');
  // La dirección de los datos se arma a partir de la de este archivo, para que funcione también en la vista de pruebas (subruta).
  const here = document.currentScript ? document.currentScript.src : window.location.href;
  const dataUrl = new URL('../maps/' + box.dataset.key + '.json', here).href;

  // Tamaño en pantalla de cada tipo de parada y su ícono (los del juego que ya usa el sitio; el pueblo de paso es un aro).
  const SIZE = { start: 30, sleep: 26, summit: 26, stop: 24, town: 14 };
  const ICON = { start: 'star', sleep: 'bed', summit: 'mountain', stop: 'camera' };
  // Quién elige primero el sitio de su nombre: inicio y fin, dónde se duerme, cumbre, pueblo de paso y parada.
  const ORDER = { start: 0, sleep: 1, summit: 2, town: 3, stop: 4 };

  // Los bloques de día hacen de leyenda: cada uno lleva el color de su día y, al tocarlo, lo resalta en el mapa.
  const legend = [...document.querySelectorAll('[data-day-cards] [data-block]')];
  const blocks = [...document.querySelectorAll('.t-itin details.day')];
  // Mientras el mapa no esté listo (o si no carga), tocar un bloque abre ese día en el itinerario y baja hasta él.
  let onPick = (block) => {
    const day = blocks[block - 1];
    if (!day) return;
    day.open = true;
    day.closest('.dayx').scrollIntoView({ block: 'start' });
  };
  legend.forEach((b) => b.addEventListener('click', () => onPick(Number(b.dataset.block))));
  const kinds = {};
  box.querySelectorAll('.map-key [data-type]').forEach((li) => { kinds[li.dataset.type] = li.textContent.trim(); });
  const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  const load = (tag, attrs) => new Promise((resolve, reject) => {
    const n = Object.assign(document.createElement(tag), attrs);
    n.onload = resolve;
    n.onerror = reject;
    document.head.appendChild(n);
  });

  async function init() {
    let data;
    try {
      const [, , res] = await Promise.all([
        load('link', { rel: 'stylesheet', href: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css' }),
        load('script', { src: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js' }),
        fetch(dataUrl),
      ]);
      if (!res.ok) return;
      data = await res.json();
    } catch { return; } // sin Leaflet o sin datos queda la imagen de la ruta

    box.classList.add('is-ready');
    const L = window.L;
    // En el teléfono, arrastrar con un dedo desplaza la página y no el mapa, y no hay botones de zoom: el mapa se acerca
    // con los botones de los días o con dos dedos. La rueda del ratón tampoco hace zoom.
    const phone = L.Browser.mobile;
    const map = L.map(el, { scrollWheelZoom: false, dragging: !phone, zoomControl: !phone, tap: false, zoomSnap: 0.25, zoomDelta: 0.5 });
    map.attributionControl.setPrefix(false);

    // Fondo. Si no llega ningún cuadro, se retira el mapa y vuelve la imagen.
    let gone = false;
    let loaded = 0;
    let failed = 0;
    const tiles = L.tileLayer(box.dataset.tiles, {
      attribution: `<a href="${esc(box.dataset.creditUrl)}" target="_blank" rel="noopener">${esc(box.dataset.credit)}</a>`, maxZoom: 19,
    });
    tiles.on('tileload', () => { loaded += 1; });
    tiles.on('tileerror', () => {
      failed += 1;
      if (!loaded && failed >= 4 && !gone) { gone = true; map.remove(); box.classList.remove('is-ready'); }
    });
    tiles.addTo(map);

    // Tramos: el color de cada uno es el de su día en el itinerario (lo lleva su bloque de día), con borde blanco.
    const colorOf = (block) => {
      const b = legend.find((x) => Number(x.dataset.block) === block);
      return (b && getComputedStyle(b).getPropertyValue('--dc').trim()) || '#3B82F6';
    };
    // Se dibujan en el orden del archivo (el último queda encima). Un bloque puede tener varios segmentos; uno con
    // "flight": true es un vuelo y va en línea fina de puntos, sin borde.
    const segs = data.segments.map((s) => {
      const w = s.flight ? 3 : 5;
      const casing = L.polyline(s.lines, { color: '#fff', weight: s.flight ? 0 : 9, opacity: 0.95, lineJoin: 'round', lineCap: 'round', interactive: false }).addTo(map);
      const line = L.polyline(s.lines, { color: colorOf(s.block), weight: w, opacity: 1, lineJoin: 'round', lineCap: 'round', dashArray: s.flight ? '2 9' : null }).addTo(map);
      // Un vuelo lleva un avión en medio de su línea (pedido del dueño): del color de su día y apuntando hacia donde va.
      // El punto medio y el giro se calculan sobre el mapa plano, donde la línea del vuelo es una recta.
      let plane = null;
      if (s.flight) {
        const ln = s.lines[0];
        const a = map.project(ln[0], 6);
        const b = map.project(ln[ln.length - 1], 6);
        const turn = Math.round((Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI);
        plane = L.marker(map.unproject([(a.x + b.x) / 2, (a.y + b.y) / 2], 6), {
          icon: L.divIcon({ className: '', html: `<span class="stop stop--flight" style="width:28px;height:28px;color:${colorOf(s.block)}"><svg class="ico" aria-hidden="true" style="transform:rotate(${turn}deg)"><use href="#i-plane"></use></svg></span>`, iconSize: [28, 28], iconAnchor: [14, 14] }),
          interactive: false, keyboard: false, zIndexOffset: 50,
        }).addTo(map);
      }
      return { block: s.block, casing, line, w, plane };
    });

    // Paradas y sus nombres. Los nombres van en una capa propia, por encima de las paradas.
    map.createPane('names').style.zIndex = 620;
    const namesPane = map.getPane('names');
    const stops = data.stops.map((s) => {
      const size = SIZE[s.type] || SIZE.stop;
      const svg = ICON[s.type] ? `<svg class="ico" aria-hidden="true"><use href="#i-${ICON[s.type]}"></use></svg>` : '';
      const marker = L.marker(s.ll, {
        icon: L.divIcon({ className: '', html: `<span class="stop stop--${s.type}" style="width:${size}px;height:${size}px">${svg}</span>`, iconSize: [size, size], iconAnchor: [size / 2, size / 2] }),
        title: s.name, zIndexOffset: (5 - (ORDER[s.type] || 0)) * 100,
      }).addTo(map).bindPopup(`<div class="map-pop"><b>${esc(s.name)}</b><small>${esc(kinds[s.type] || '')}</small></div>`);
      const name = document.createElement('span');
      name.className = `map-name map-name--${s.type} leaflet-zoom-hide`;
      name.textContent = s.name;
      namesPane.appendChild(name);
      return { ...s, size, marker, name };
    }).sort((a, b) => (ORDER[a.type] || 0) - (ORDER[b.type] || 0));

    // Coloca cada nombre junto a su parada: prueba ocho lados y se queda con el que menos tapa (otros nombres,
    // otras paradas y la ruta). Un nombre que no cabe sin encimarse o sin salirse del mapa se oculta:
    // la parada sigue a la vista y al tocarla aparece su nombre.
    const overlap = (a, b) => Math.max(0, Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1)) * Math.max(0, Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1));
    function placeNames() {
      if (gone) return;
      const pt = (ll) => map.latLngToLayerPoint(ll);
      const size = map.getSize();
      const nw = map.containerPointToLayerPoint([0, 0]);
      const se = map.containerPointToLayerPoint([size.x, size.y]);
      const icons = stops.map((s) => { const p = pt(s.ll); const r = s.size / 2 + 1; return { s, x1: p.x - r, y1: p.y - r, x2: p.x + r, y2: p.y + r }; });
      const route = [];
      data.segments.forEach((sg) => sg.lines.forEach((ln) => ln.forEach((ll, i) => {
        if (!i) return;
        const a = pt(ln[i - 1]);
        const b = pt(ll);
        const n = Math.max(1, Math.ceil(a.distanceTo(b) / 7));
        for (let k = 0; k <= n; k++) route.push({ x: a.x + ((b.x - a.x) * k) / n, y: a.y + ((b.y - a.y) * k) / n });
      })));
      // Los botones de zoom y el crédito del fondo también ocupan sitio: ningún nombre se pone encima.
      const frame = el.getBoundingClientRect();
      const placed = [...el.querySelectorAll('.leaflet-control')].map((c) => {
        const r = c.getBoundingClientRect();
        const a = map.containerPointToLayerPoint([r.left - frame.left - 3, r.top - frame.top - 3]);
        const b = map.containerPointToLayerPoint([r.right - frame.left + 3, r.bottom - frame.top + 3]);
        return { x1: a.x, y1: a.y, x2: b.x, y2: b.y };
      });
      stops.forEach((s) => { s.name.hidden = false; }); // un nombre oculto mide cero: hay que mostrarlo antes de medirlo
      stops.forEach((s) => {
        const p = pt(s.ll);
        // Una parada que quedó fuera de la vista no lleva nombre.
        if (p.x < nw.x || p.x > se.x || p.y < nw.y || p.y > se.y) { s.name.hidden = true; return; }
        const w = s.name.offsetWidth;
        const h = s.name.offsetHeight;
        const g = s.size / 2 + 5;
        const k = g * 0.72;
        const tries = [[p.x + g, p.y - h / 2], [p.x - g - w, p.y - h / 2], [p.x - w / 2, p.y - g - h], [p.x - w / 2, p.y + g],
          [p.x + k, p.y - k - h], [p.x + k, p.y + k], [p.x - k - w, p.y - k - h], [p.x - k - w, p.y + k]];
        let best = null;
        let bestCost = Infinity;
        tries.forEach(([x, y], i) => {
          const r = { x1: x, y1: y, x2: x + w, y2: y + h };
          let cost = i * 0.5; // a igualdad, se prefiere la derecha
          placed.forEach((q) => { cost += overlap(r, q) * 4; });
          icons.forEach((q) => { if (q.s !== s) cost += overlap(r, q) * 3; });
          route.forEach((q) => { if (q.x > r.x1 - 2 && q.x < r.x2 + 2 && q.y > r.y1 - 2 && q.y < r.y2 + 2) cost += 14; });
          cost += (Math.max(0, nw.x + 4 - r.x1) + Math.max(0, r.x2 - se.x + 4) + Math.max(0, nw.y + 4 - r.y1) + Math.max(0, r.y2 - se.y + 4)) * 40;
          if (cost < bestCost) { bestCost = cost; best = r; }
        });
        const cut = best.x1 < nw.x + 2 || best.x2 > se.x - 2 || best.y1 < nw.y + 2 || best.y2 > se.y - 2;
        const crowded = placed.some((q) => overlap(best, q) > 0) || icons.some((q) => q.s !== s && overlap(best, q) > w * h * 0.2);
        s.name.hidden = cut || crowded;
        s.name.style.transform = `translate(${Math.round(best.x1)}px,${Math.round(best.y1)}px)`;
        if (!s.name.hidden) placed.push(best);
      });
    }

    // La vista general encierra la ruta y todas las paradas, también las que quedan a un lado de la línea.
    // La vista de un día encierra su tramo y las paradas que están sobre él (a menos de 5 km).
    const all = L.featureGroup(segs.map((s) => s.line)).getBounds();
    stops.forEach((s) => all.extend(s.ll));
    const boundsOf = (block) => {
      const mine = data.segments.filter((sg) => sg.block === block);
      if (!mine.length) return all;
      const b = L.latLngBounds(mine.flatMap((sg) => sg.lines.flat()));
      stops.forEach((s) => { if (mine.some((sg) => sg.lines.some((ln) => ln.some((ll) => map.distance(ll, s.ll) < 5000)))) b.extend(s.ll); });
      return b;
    };
    // Margen para que quepan los nombres de los extremos; en el teléfono se reduce para no achicar la ruta.
    const fit = (bounds) => {
      const w = map.getSize().x;
      map.fitBounds(bounds, { paddingTopLeft: [Math.min(70, w * 0.07), 30], paddingBottomRight: [Math.min(90, w * 0.09), 30] });
    };
    fit(all);
    // El acercamiento se limita a unos tres niveles sobre la vista general: las líneas están dibujadas a mano y de cerca cortan curvas.
    const overview = map.getZoom();
    map.setMinZoom(Math.floor(overview) - 1);
    map.setMaxZoom(Math.ceil(overview) + 3);
    map.on('zoomend moveend viewreset resize', placeNames);
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(placeNames);
    placeNames();

    // Resaltar un día: su tramo se engrosa, los demás se atenúan y el mapa se acerca a él. 0 = la ruta entera.
    let active = 0;
    const show = (block) => {
      if (gone) return;
      active = block;
      segs.forEach((s) => {
        const on = !active || s.block === active;
        s.line.setStyle({ opacity: on ? 1 : 0.28, weight: s.block === active ? s.w + 2 : s.w });
        s.casing.setStyle({ opacity: on ? 0.95 : 0.3 });
        if (s.plane) s.plane.setOpacity(on ? 1 : 0.35);
        if (s.block === active) { s.casing.bringToFront(); s.line.bringToFront(); }
      });
      legend.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.block) === active)));
      // En el teléfono los bloques van en una fila que se desliza de lado: el del día elegido se trae a la vista.
      const on = legend.find((b) => Number(b.dataset.block) === active);
      const row = on && on.closest('[data-day-cards]');
      if (row && row.scrollWidth > row.clientWidth) row.scrollTo({ left: on.parentElement.offsetLeft - row.offsetLeft - 16, behavior: 'smooth' });
      blocks.forEach((d, i) => d.classList.toggle('is-active', i + 1 === active));
      fit(active ? boundsOf(active) : all);
    };

    // Enlace con el itinerario: va en un solo sentido, del mapa al itinerario. Abrir o cerrar un día al leer el itinerario
    // NO mueve el mapa (así lo pidió el dueño): el mapa solo cambia con los bloques de día o con sus tramos.
    // Tocar un bloque de día, o su tramo en el mapa, lo resalta y abre ese día. Tocarlo otra vez vuelve a la ruta entera.
    // La página no baja al itinerario, que está debajo del mapa: se queda donde está.
    const root = document.documentElement;
    const pick = (block, reveal) => {
      const next = active === block ? 0 : block;
      const day = blocks[next - 1];
      if (day && !day.open) {
        root.dataset.quietItinerary = '1'; // site.js no mueve la página mientras dure
        day.open = true;
        setTimeout(() => { delete root.dataset.quietItinerary; }, 250);
      }
      show(next);
      // Los bloques de día van debajo del mapa: si al tocar uno el mapa quedó tapado por arriba, la página sube hasta él
      // (el salto ya deja libre el alto del menú y del submenú, ver scroll-padding-top).
      if (reveal) {
        const bar = document.querySelector('[data-tnav]') || document.querySelector('.hdr');
        if (el.getBoundingClientRect().top < (bar ? bar.getBoundingClientRect().bottom : 0)) el.scrollIntoView({ block: 'start' });
      }
    };
    onPick = (block) => pick(block, true);
    segs.forEach((s) => s.line.on('click', () => pick(s.block)));
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => { if (entries[0].isIntersecting) { io.disconnect(); init(); } }, { rootMargin: '600px' });
    io.observe(box.parentElement);
  } else init();
})();
