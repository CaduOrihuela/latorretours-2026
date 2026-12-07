// Mapa de ruta de una ficha de tour. Lo manejan los bloques de día; leer el itinerario no lo mueve.
// Los datos (tramos y paradas) están en /assets/maps/<clave del tour>.json y salen del mapa que el dueño dibujó en
// Google My Maps (cada archivo dice en "source" si algún tramo se corrigió después).
// Los bloques de día (el resumen de cada día, debajo del mapa) y la clave de íconos ya vienen escritos en la página
// (tour.njk); aquí solo se dibuja el mapa y se enlaza con ellos y con el itinerario.
// Leaflet y los datos se cargan cuando la página ya terminó de cargar y el mapa se acerca a la pantalla, para no competir
// con lo primero que se ve (la foto del banner y el texto).
// El lugar del mapa está reservado desde el inicio (site.css), así que al llegar no mueve nada.
// Si algo no carga (Leaflet, los datos o el fondo), la caja se marca con "is-failed" y la ficha muestra la imagen de ruta de siempre.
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

  // Sin mapa: se retira su recuadro y queda la imagen de la ruta.
  const fail = () => { box.classList.remove('is-ready'); box.classList.add('is-failed'); };

  async function init() {
    let data;
    // Si Leaflet o los datos tardan demasiado, se muestra la imagen de la ruta mientras tanto; si después llegan, vuelve el mapa.
    const slow = setTimeout(fail, 8000);
    try {
      const [, , res] = await Promise.all([
        load('link', { rel: 'stylesheet', href: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css' }),
        load('script', { src: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js' }),
        fetch(dataUrl),
      ]);
      if (!res.ok) throw new Error('sin datos');
      data = await res.json();
    } catch { clearTimeout(slow); fail(); return; } // sin Leaflet o sin datos queda la imagen de la ruta

    clearTimeout(slow);
    box.classList.remove('is-failed');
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
      if (!loaded && failed >= 4 && !gone) { gone = true; map.remove(); fail(); }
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

    // Centro de la ruta: el promedio de sus tramos según su largo. "Afuera" es el lado contrario a este punto.
    const midLL = (() => {
      let x = 0;
      let y = 0;
      let len = 0;
      data.segments.forEach((sg) => sg.lines.forEach((ln) => ln.forEach((ll, i) => {
        if (!i) return;
        const a = map.project(ln[i - 1], 8);
        const b = map.project(ll, 8);
        const d = a.distanceTo(b);
        x += ((a.x + b.x) / 2) * d;
        y += ((a.y + b.y) / 2) * d;
        len += d;
      })));
      return len ? map.unproject([x / len, y / len], 8) : L.latLng(data.stops[0].ll);
    })();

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

    // Botón para ocultar los nombres (pedido del dueño, 2026-12-04): algunos son largos y, con muchos, tapan la ruta.
    // El mapa empieza siempre con los nombres a la vista. Con ellos ocultos, tocar una parada sigue mostrando el suyo.
    // Los textos del botón vienen de la página (tour.njk), en el idioma de la ficha.
    let namesOn = true;
    const label = { hide: box.dataset.namesHide || 'Hide names', show: box.dataset.namesShow || 'Show names' };
    const NamesButton = L.Control.extend({
      options: { position: 'topright' },
      onAdd() {
        const b = L.DomUtil.create('button', 'map-names-btn');
        b.type = 'button';
        b.textContent = label.hide;
        L.DomEvent.disableClickPropagation(b);
        L.DomEvent.on(b, 'click', () => {
          namesOn = !namesOn;
          box.classList.toggle('names-off', !namesOn);
          b.textContent = namesOn ? label.hide : label.show;
          if (namesOn) placeNames(); // mientras estaban ocultos no se recolocaron
        });
        return b;
      },
    });
    map.addControl(new NamesButton());

    // Lado de afuera de cada parada (pedido del dueño, 2026-12-04: los nombres van del lado externo del recorrido).
    // Es el costado de la ruta, al pasar por la parada, que mira en sentido contrario al centro del recorrido: en un
    // tramo que baja por el oeste, la izquierda; en uno que cruza por el sur, abajo. Una parada apartada de la línea
    // mira hacia donde se aleja de ella. Donde la ruta no tiene una dirección clara (un cruce, una curva cerrada) o el
    // centro queda justo en la prolongación del tramo (los extremos), vale la dirección contraria al centro.
    // proj: de coordenadas a puntos del mapa. Devuelve también los puntos de la ruta (uno cada 7 px) y el centro.
    const outside = (proj) => {
      const route = [];
      data.segments.forEach((sg) => sg.lines.forEach((ln) => ln.forEach((ll, i) => {
        if (!i) return;
        const a = proj(ln[i - 1]);
        const b = proj(ll);
        const n = Math.max(1, Math.ceil(a.distanceTo(b) / 7));
        for (let k = 0; k <= n; k++) route.push({ x: a.x + ((b.x - a.x) * k) / n, y: a.y + ((b.y - a.y) * k) / n });
      })));
      const mid = proj(midLL);
      const out = new Map();
      stops.forEach((s) => {
        const p = proj(s.ll);
        const away = { x: p.x - mid.x, y: p.y - mid.y };
        let ang = Math.atan2(away.y, away.x);
        const local = route.filter((q) => Math.abs(q.x - p.x) < 45 && Math.abs(q.y - p.y) < 45);
        if (local.length < 4) {
          let near = null;
          let best = Infinity;
          route.forEach((q) => { const d = (q.x - p.x) ** 2 + (q.y - p.y) ** 2; if (d < best) { best = d; near = q; } });
          if (near && best > 64) ang = Math.atan2(p.y - near.y, p.x - near.x);
        } else {
          // Dirección de la ruta junto a la parada: el eje en que más se reparten sus puntos cercanos.
          const mx = local.reduce((t, q) => t + q.x, 0) / local.length;
          const my = local.reduce((t, q) => t + q.y, 0) / local.length;
          let xx = 0;
          let xy = 0;
          let yy = 0;
          local.forEach((q) => { xx += (q.x - mx) ** 2; xy += (q.x - mx) * (q.y - my); yy += (q.y - my) ** 2; });
          const th = 0.5 * Math.atan2(2 * xy, xx - yy);
          const spread = Math.sqrt(Math.max(0, ((xx + yy) / 2) ** 2 - (xx * yy - xy * xy)));
          const straight = (xx + yy) / 2 + spread > 0 && ((xx + yy) / 2 - spread) / ((xx + yy) / 2 + spread) < 0.35;
          const nx = -Math.sin(th);
          const ny = Math.cos(th);
          const side = (away.x * nx + away.y * ny) / (Math.hypot(away.x, away.y) || 1);
          if (straight && Math.abs(side) >= 0.25) ang = Math.atan2(ny * Math.sign(side), nx * Math.sign(side));
        }
        out.set(s, ang);
      });
      return { route, mid, out };
    };

    // Coloca cada nombre junto a su parada: prueba ocho lados y se queda con el que menos tapa (otros nombres,
    // otras paradas y la ruta). Entre los lados libres prefiere el de afuera del recorrido (outside, arriba), para que
    // los nombres no llenen el interior ni tapen la línea.
    // Un nombre que no cabe sin encimarse o sin salirse del mapa se oculta: la parada sigue a la vista y al tocarla
    // aparece su nombre.
    // Los pesos se probaron en ocho mapas (4 días, Full Lípez, 3 días, Licancabur, 18 días, Sajama, jeep y city tour), en
    // pantalla ancha y de teléfono: con estos quedan más nombres afuera, menos ocultos y menos ruta tapada que antes.
    const OUTSIDE = 10;  // costo por cada 45° que un lado se aparta del de afuera (el de adentro cuesta 40)
    const ROUTE = 35;    // costo por cada punto de la ruta que el nombre taparía: antes adentro que encima de la línea
    const FAR = 10;      // segunda vuelta de lados, estos píxeles más lejos de la parada
    const HALF = 3;      // lo que cuesta un lado a medio paso: se prefiere el nombre centrado en su costado
    const PASSES = 3;    // intentos de acomodo (ver abajo)
    const BLOCKED = 400; // un lado que dejaría el nombre oculto solo se elige si no hay otro
    const Q = Math.PI / 4;
    const turn = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
    const overlap = (a, b) => Math.max(0, Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1)) * Math.max(0, Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1));
    function placeNames() {
      if (gone || !namesOn) return;
      const pt = (ll) => map.latLngToLayerPoint(ll);
      const size = map.getSize();
      const nw = map.containerPointToLayerPoint([0, 0]);
      const se = map.containerPointToLayerPoint([size.x, size.y]);
      const icons = stops.map((s) => { const p = pt(s.ll); const r = s.size / 2 + 1; return { s, x1: p.x - r, y1: p.y - r, x2: p.x + r, y2: p.y + r }; });
      const { route, out: outOf } = outside(pt);
      // Los botones del mapa (zoom, ocultar nombres) y el crédito del fondo también ocupan sitio: ningún nombre se pone encima.
      const frame = el.getBoundingClientRect();
      const controls = [...el.querySelectorAll('.leaflet-control')].map((c) => {
        const r = c.getBoundingClientRect();
        const a = map.containerPointToLayerPoint([r.left - frame.left - 3, r.top - frame.top - 3]);
        const b = map.containerPointToLayerPoint([r.right - frame.left + 3, r.bottom - frame.top + 3]);
        return { x1: a.x, y1: a.y, x2: b.x, y2: b.y };
      });
      stops.forEach((s) => { s.name.hidden = false; }); // un nombre oculto mide cero: hay que mostrarlo antes de medirlo
      // Lados posibles de cada nombre. Una parada que quedó fuera de la vista no lleva nombre.
      // Cada lado lleva su ángulo visto desde la parada (0 = derecha, 90° = abajo), para compararlo con el de afuera.
      // Son dieciséis: los ocho de siempre (centrado a cada costado, arriba, abajo y las cuatro esquinas) y ocho a medio
      // paso (a un costado pero subido o bajado; arriba o abajo pero corrido), para que un nombre entre en el hueco que
      // dejan otros dos (pedido del dueño, 2026-12-04: Laguna Colorada a la izquierda, bajo Árbol de Piedra).
      // Se prueban pegados a la parada y también un poco más lejos (FAR): así un nombre que quedaría encimado por un
      // par de píxeles encuentra sitio en vez de ocultarse.
      const todo = [];
      stops.forEach((s) => {
        const p = pt(s.ll);
        if (p.x < nw.x || p.x > se.x || p.y < nw.y || p.y > se.y) { s.name.hidden = true; return; }
        const w = s.name.offsetWidth;
        const h = s.name.offsetHeight;
        s.w = w; // el encuadre (fit) usa este ancho para saber si el nombre cabe del lado de afuera
        const out = outOf.get(s);
        const reach = s.size / 2 + 5 + FAR + 4;
        const near = route.filter((q) => Math.abs(q.x - p.x) < w + reach && Math.abs(q.y - p.y) < h + reach);
        const tries = [];
        [0, FAR].forEach((far) => {
          const g = s.size / 2 + 5 + far;
          const k = g * 0.72;
          [[p.x + g, p.y - h / 2, 0], [p.x - g - w, p.y - h / 2, 4 * Q], [p.x - w / 2, p.y - g - h, -2 * Q], [p.x - w / 2, p.y + g, 2 * Q],
            [p.x + k, p.y - k - h, -Q], [p.x + k, p.y + k, Q], [p.x - k - w, p.y - k - h, -3 * Q], [p.x - k - w, p.y + k, 3 * Q],
            [p.x + g, p.y - h, -0.5 * Q, HALF], [p.x + g, p.y, 0.5 * Q, HALF], [p.x - g - w, p.y - h, -3.5 * Q, HALF], [p.x - g - w, p.y, 3.5 * Q, HALF],
            [p.x, p.y - g - h, -1.5 * Q, HALF], [p.x - w, p.y - g - h, -2.5 * Q, HALF], [p.x, p.y + g, 1.5 * Q, HALF], [p.x - w, p.y + g, 2.5 * Q, HALF]].forEach(([x, y, side, half = 0], i) => {
            const r = { x1: x, y1: y, x2: x + w, y2: y + h };
            // Lo que no depende de los demás nombres: primero el lado de afuera y pegado a la parada (a igualdad, la derecha),
            // sin tapar la ruta ni otras paradas y sin salirse del mapa.
            let cost = i * 0.05 + (turn(side, out) / Q) * OUTSIDE + far * 0.6 + half;
            let bad = r.x1 < nw.x + 2 || r.x2 > se.x - 2 || r.y1 < nw.y + 2 || r.y2 > se.y - 2 || controls.some((c) => overlap(r, c) > 0);
            near.forEach((q) => { if (q.x > r.x1 - 2 && q.x < r.x2 + 2 && q.y > r.y1 - 2 && q.y < r.y2 + 2) cost += ROUTE; });
            icons.forEach((c) => { if (c.s === s) return; const o = overlap(r, c); cost += o * 3; if (o > w * h * 0.2) bad = true; });
            cost += (Math.max(0, nw.x + 4 - r.x1) + Math.max(0, r.x2 - se.x + 4) + Math.max(0, nw.y + 4 - r.y1) + Math.max(0, r.y2 - se.y + 4)) * 40;
            tries.push({ r, cost: cost + (bad ? BLOCKED : 0), bad });
          });
        });
        todo.push({ s, tries });
      });
      // Un acomodo: cada nombre, en orden, toma su mejor lado entre los que dejaron libres los anteriores.
      const arrange = (order) => {
        const taken = [];
        const lost = [];
        let total = 0;
        const at = new Map();
        order.forEach((t) => {
          let best = null;
          let bestCost = Infinity;
          let hide = true;
          t.tries.forEach((c) => {
            let cost = c.cost;
            let bad = c.bad;
            taken.forEach((q) => { const o = overlap(c.r, q); if (o > 0) { cost += o * 4; if (!bad) { bad = true; cost += BLOCKED; } } });
            if (cost < bestCost) { bestCost = cost; best = c.r; hide = bad; }
          });
          at.set(t.s, { r: best, hide });
          total += bestCost;
          // Cada nombre colocado reserva un píxel más a su alrededor, para que dos nombres apilados no se toquen.
          if (hide) lost.push(t); else taken.push({ x1: best.x1 - 1, y1: best.y1 - 1, x2: best.x2 + 1, y2: best.y2 + 1 });
        });
        return { at, lost, total };
      };
      // El primer acomodo va por importancia (inicio y fin, dónde se duerme, cumbre, pueblo, parada). Si algún nombre se
      // quedó sin sitio, se prueba otra vez dándole el turno antes que a los demás de su mismo tipo (nunca antes que a uno
      // más importante), y vale el acomodo que deja menos nombres ocultos (a igualdad, el de menor costo).
      let plan = arrange(todo);
      let last = plan;
      for (let n = 1; n < PASSES && last.lost.length; n++) {
        const first = new Set(last.lost);
        last = arrange([...todo].sort((a, b) => (ORDER[a.s.type] || 0) - (ORDER[b.s.type] || 0) || first.has(b) - first.has(a)));
        if (last.lost.length < plan.lost.length || (last.lost.length === plan.lost.length && last.total < plan.total)) plan = last;
      }
      plan.at.forEach(({ r, hide }, s) => {
        s.name.hidden = hide;
        s.name.style.transform = `translate(${Math.round(r.x1)}px,${Math.round(r.y1)}px)`;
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
    // Es el encuadre de fitBounds, con un añadido: si a un nombre de la orilla le falta sitio del lado de afuera y del
    // otro lado sobra, la vista se corre hacia donde sobra (pedido del dueño, 2026-12-04: Laguna Negra a la izquierda).
    // La ruta no cambia de tamaño: solo se mueve unos píxeles.
    const widthOf = (s) => { if (!s.w && s.name.offsetWidth) s.w = s.name.offsetWidth; return s.w || 0; };
    const fit = (bounds) => {
      const size = map.getSize();
      const tl = L.point(Math.min(70, size.x * 0.07), 30);
      const br = L.point(Math.min(90, size.x * 0.09), 30);
      const zoom = Math.min(map.getMaxZoom(), map.getBoundsZoom(bounds, false, tl.add(br)));
      const c = map.project(bounds.getSouthWest(), zoom).add(map.project(bounds.getNorthEast(), zoom)).divideBy(2).add(br.subtract(tl).divideBy(2));
      if (namesOn) {
        const at = (ll) => map.project(ll, zoom).subtract(c).add(size.divideBy(2)); // dónde quedará en el mapa
        const outOf = outside(at).out;
        let left = -Infinity; // cuánto le falta (o, en negativo, le sobra) al nombre más justo de cada costado
        let right = -Infinity;
        stops.forEach((s) => {
          const p = at(s.ll);
          const w = widthOf(s);
          if (!w || p.x < 0 || p.x > size.x || p.y < 0 || p.y > size.y) return;
          const out = outOf.get(s);
          const reach = s.size / 2 + 5 + w + 6;
          if (turn(out, Math.PI) < 1.4 * Q) left = Math.max(left, reach - p.x);
          if (turn(out, 0) < 1.4 * Q) right = Math.max(right, p.x + reach - size.x);
        });
        // Corre el contenido a la derecha (dx > 0) o a la izquierda, sin acercar la ruta a menos de 12 px del borde.
        let dx = 0;
        if (left > 0 && right < 0) dx = Math.min(left, -right, br.x - 12);
        else if (right > 0 && left < 0) dx = -Math.min(right, -left, tl.x - 12);
        if (Number.isFinite(dx)) c.x -= Math.round(dx);
      }
      map.setView(map.unproject(c, zoom), zoom);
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

  // El mapa espera a que la página termine de cargar y el navegador esté libre; recién ahí, si está cerca de la pantalla, empieza.
  const start = () => {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => { if (entries[0].isIntersecting) { io.disconnect(); init(); } }, { rootMargin: '600px' });
      io.observe(box.parentElement);
    } else init();
  };
  const whenFree = () => ('requestIdleCallback' in window ? window.requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 200));
  if (document.readyState === 'complete') whenFree();
  else window.addEventListener('load', whenFree, { once: true });
})();
