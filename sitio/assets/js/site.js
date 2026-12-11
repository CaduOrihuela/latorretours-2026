// La Torre Tours — comportamiento del sitio. Sin dependencias.
(() => {
  const wide = window.matchMedia('(min-width: 1100px)');

  // ── Menú ───────────────────────────────────────────────
  const burger = document.querySelector('.burger');
  const nav = document.getElementById('nav');
  if (burger && nav) {
    const setOpen = (open) => {
      nav.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('menu-open', open);
    };
    burger.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    wide.addEventListener('change', () => setOpen(false));
    // En pantallas anchas el desplegable se abre al pasar o enfocar; el clic no debe cerrarlo.
    nav.querySelectorAll('details.dd > summary').forEach((s) => s.addEventListener('click', (e) => { if (wide.matches) e.preventDefault(); }));
  }

  // ── Páginas con banner (el body lleva has-hero): el menú empieza transparente sobre la foto y se oscurece al bajar ──
  const hdr = document.querySelector('.has-hero .hdr');
  const hero = document.querySelector('.k-home .hero, .page-hero');
  if (hdr && hero) {
    let waiting = false;
    const paint = () => {
      waiting = false;
      // Llega a oscuro del todo cuando se ha bajado algo menos de la mitad del banner.
      const range = Math.max(120, hero.offsetHeight * 0.45);
      hdr.style.setProperty('--hdr-a', Math.min(1, window.scrollY / range).toFixed(3));
    };
    window.addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(paint); } }, { passive: true });
    paint();
  }

  // ── Acordeones: al abrir una fila se cierra la que estaba abierta y todo sube; si el título de la nueva
  //    quedó tapado por el menú o fuera de la vista, la página se acomoda para dejarlo arriba ──
  document.querySelectorAll('details.start-row').forEach((row) => {
    // Solo cuando la abre la persona (clic o teclado), no al cargar la página.
    let byUser = false;
    row.querySelector('summary').addEventListener('click', () => { byUser = true; });
    row.addEventListener('toggle', () => {
      if (!byUser) return;
      byUser = false;
      // Lo que tapa arriba: el menú y, donde lo hay, el sub-menú de pastillas.
      const covered = [document.querySelector('.hdr'), document.querySelector('.pick')].reduce((h, el) => h + (el ? el.offsetHeight : 0), 0);
      if (row.open && row.getBoundingClientRect().top < covered) row.scrollIntoView({ block: 'start' });
    });
  });

  // ── Página del salar: cada pastilla del sub-menú muestra los tours de un punto de partida y oculta los de los otros.
  //    La dirección guarda el elegido (/salar-de-uyuni/#from-uyuni), así un enlace desde otra página abre ese bloque ──
  const pick = document.querySelector('.pick');
  const links = pick ? [...pick.querySelectorAll('a[href^="#"]')] : [];
  const panels = links.map((a) => document.getElementById(a.hash.slice(1)));
  if (links.length && panels.every(Boolean)) {
    const show = (i, scroll) => {
      links.forEach((a, n) => { if (n === i) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      panels.forEach((p, n) => p.classList.toggle('on', n === i));
      if (scroll) panels[i].scrollIntoView({ block: 'start' });
    };
    const fromHash = () => links.findIndex((a) => a.hash === window.location.hash);
    links.forEach((a, i) => a.addEventListener('click', (e) => {
      e.preventDefault();
      // Si ya se había bajado por la lista (el bloque a la vista pasa por debajo de la barra), el nuevo se muestra desde su inicio.
      const seen = panels.find((p) => p.classList.contains('on'));
      const scrolled = seen && seen.getBoundingClientRect().top < pick.getBoundingClientRect().bottom - 1;
      show(i, scrolled);
      window.history.replaceState(null, '', a.hash);
    }));
    window.addEventListener('hashchange', () => { const i = fromHash(); if (i >= 0) show(i, true); });
    const first = fromHash();
    if (first >= 0) show(first, true);
  }

  // ── Idioma: el desplegable se cierra al tocar fuera o con Escape ──
  const lang = document.querySelector('details.lang');
  if (lang) {
    document.addEventListener('click', (e) => { if (lang.open && !lang.contains(e.target)) lang.open = false; });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lang.open = false; });
  }

  // ── Precios y reserva ──────────────────────────────────
  // El mismo formato que el filtro usd de eleventy.config.js: "USD 297", con un espacio que no parte línea.
  const usd = (n) => 'USD\u00a0' + Number(n).toLocaleString('en-US');
  const box = document.querySelector('[data-booking]');
  if (box) {
    const totalEl = box.querySelector('[data-total]');
    // Botones de reserva: el de la caja y el de la barra fija del teléfono, que además muestra el nivel elegido y su precio.
    const bookBtns = [box.querySelector('[data-book-btn]'), document.querySelector('[data-bar-book]')].filter(Boolean);
    const barTotal = document.querySelector('[data-bar-total]');
    const barPlan = document.querySelector('[data-bar-plan]');

    const refresh = () => {
      const mode = box.querySelector('.mode.on');
      const group = mode.querySelector('.group.on');
      const plan = group.querySelector('input:checked') || group.querySelector('input');
      // Al elegir un nivel se muestra lo que lo distingue de los demás.
      group.querySelectorAll('.level-panel').forEach((p) => p.classList.toggle('on', p.dataset.level === plan.dataset.i));
      // Si la versión no suma nada a lo de Included, el enlace dice "Everything included…" en vez de "Plus everything…".
      group.classList.toggle('no-diff', !group.querySelector('.level-panel.on'));
      // En la variante de tabla comparativa se resalta la columna del nivel elegido.
      const cmp = group.querySelector('.cmp');
      if (cmp) cmp.dataset.sel = plan.dataset.i;
      totalEl.textContent = usd(plan.value);
      if (barTotal) barTotal.textContent = usd(plan.value);
      if (barPlan && plan.dataset.name) barPlan.textContent = plan.dataset.name;
      // El botón nombra el tipo de tour elegido y lleva a su reserva en línea; si ese tour no la tiene, abre WhatsApp con el pedido escrito.
      const detail = [box.dataset.tour, mode.dataset.label, group.dataset.label, plan.dataset.name].filter(Boolean).join(' · ');
      const href = mode.dataset.book || 'https://wa.me/' + box.dataset.wa + '?text=' + encodeURIComponent(box.dataset.waText.replace('{t}', detail));
      bookBtns.forEach((b) => { b.href = href; b.textContent = mode.dataset.bookLabel; });
    };

    const pick = (buttons, panels, key) => {
      buttons.forEach((b) => { const on = (b.dataset.mode || b.dataset.group) === key; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
      panels.forEach((p) => p.classList.toggle('on', p.dataset.key === key));
    };

    // Al cambiar de grupo (2, 3 o 4 personas) o de tipo de tour, queda elegida la misma versión que antes
    // (Deluxe sigue en Deluxe), si el grupo nuevo la tiene; si no, el grupo conserva la suya.
    const chosen = () => { const i = box.querySelector('.mode.on .group.on input:checked'); return i ? i.dataset.name : ''; };
    const keep = (name) => {
      const same = [...box.querySelectorAll('.mode.on .group.on input')].find((i) => i.dataset.name === name);
      if (same) same.checked = true;
    };
    box.addEventListener('click', (e) => {
      const m = e.target.closest('[data-mode]');
      const g = !m && e.target.closest('[data-group]');
      if (!m && !g) return;
      const was = chosen();
      if (m) pick(box.querySelectorAll('[data-mode]'), box.querySelectorAll(':scope > .mode'), m.dataset.mode);
      else { const mode = g.closest('.mode'); pick(mode.querySelectorAll('[data-group]'), mode.querySelectorAll('.group'), g.dataset.group); }
      keep(was);
      refresh();
    });
    box.addEventListener('change', refresh);
    refresh();

    // Precios desde la hoja de cálculo (solo los tours que están en ella). Si falla, quedan los de la página.
    if (box.dataset.sheet && box.dataset.sheetUrl) {
      fetch(box.dataset.sheetUrl).then((r) => (r.ok ? r.text() : '')).then((csv) => {
        const prices = {};
        csv.split(/\r?\n/).forEach((line) => {
          const [tour, key, price] = line.split(',').map((x) => x.trim());
          if (tour === box.dataset.sheet && Number(price) > 0) prices[key] = Number(price);
        });
        box.querySelectorAll('input[data-sheet-key]').forEach((input) => {
          const p = prices[input.dataset.sheetKey];
          if (!p) return;
          input.value = p;
          const label = input.closest('label').querySelector('[data-price]');
          if (label) label.textContent = usd(p);
        });
        refresh();
      }).catch(() => {});
    }
  }

  // La barra inferior se esconde mientras la caja de precios está a la vista
  // (también la de un tour sin precios cargados, que no lleva data-booking).
  const bar = document.querySelector('[data-bar]');
  const priceBox = document.getElementById('book');
  if (bar && priceBox && 'IntersectionObserver' in window) {
    // Lo que queda tapado por el menú y el submenú fijos no cuenta como "a la vista".
    const sub = document.querySelector('[data-tnav]');
    const cover = document.querySelector('.hdr').offsetHeight + (sub ? sub.offsetHeight : 0);
    // is-hidden la esconde en el teléfono; is-on la muestra en computadora, donde de entrada no se ve.
    new IntersectionObserver(([entry]) => {
      bar.classList.toggle('is-hidden', entry.isIntersecting);
      bar.classList.toggle('is-on', !entry.isIntersecting);
    }, { rootMargin: `-${cover}px 0px -80px 0px` }).observe(priceBox);
  }

  // ── Submenú de la ficha: marca la parte de la página que se está viendo ──
  const tnav = document.querySelector('[data-tnav]');
  if (tnav) {
    const list = tnav.querySelector('.tnav-links');
    const links = [...list.querySelectorAll('a')];
    const targets = links.map((a) => document.getElementById(a.hash.slice(1)));
    let current = -1;
    const mark = (i) => {
      if (i === current) return;
      current = i;
      links.forEach((a, n) => { if (n === i) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      // En el teléfono los enlaces se deslizan de lado: el marcado se trae al centro.
      if (links[i] && list.scrollWidth > list.clientWidth) {
        const r = links[i].getBoundingClientRect();
        const lr = list.getBoundingClientRect();
        list.scrollBy({ left: r.left - lr.left - (lr.width - r.width) / 2, behavior: 'smooth' });
      }
    };
    // La parte que se está viendo es la que cruza la línea justo bajo el submenú (con un margen, para que no se apague
    // en el espacio entre dos partes). En una parte sin enlace, como las fotos o las reseñas, no se marca ninguna.
    // La caja de precios no cuenta mientras va fija a la derecha (computadora), porque siempre está a la vista.
    const spy = () => {
      const line = tnav.getBoundingClientRect().bottom + 24;
      let best = -1;
      targets.forEach((el, i) => {
        if (!el || getComputedStyle(el).position === 'sticky') return;
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom + 40 > line) best = i;
      });
      mark(best);
    };
    let waiting = false;
    const onScroll = () => { if (waiting) return; waiting = true; requestAnimationFrame(() => { waiting = false; spy(); }); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    spy();
    // "Prices" con la caja ya a la vista (escritorio): la página no se mueve, así que la caja parpadea para que se vea.
    links.forEach((a, i) => a.addEventListener('click', () => {
      const el = targets[i];
      if (!el || getComputedStyle(el).position !== 'sticky') return;
      el.classList.remove('is-flash');
      void el.offsetWidth;
      el.classList.add('is-flash');
    }));
  }

  // ── Itinerario: solo un día abierto a la vez ──
  // Los navegadores recientes ya lo hacen con el atributo name; esto cubre a los demás
  // y evita que el día recién abierto quede fuera de la pantalla al cerrarse el anterior.
  // En el teléfono (una sola columna), el día que la persona abre sube siempre al tope, justo bajo el submenú.
  const days = [...document.querySelectorAll('.days details.day')];
  const oneColumn = window.matchMedia('(max-width: 999px)');
  days.forEach((d) => {
    // Solo cuando lo abre la persona (toque o teclado), no el primer día abierto al cargar la página.
    let byUser = false;
    d.querySelector('summary').addEventListener('click', () => { byUser = true; });
    d.addEventListener('toggle', () => {
      const tapped = byUser;
      byUser = false;
      if (!d.open) return;
      days.forEach((o) => { if (o !== d) o.open = false; });
      requestAnimationFrame(() => {
        // Si es el mapa de ruta quien abrió el día, la página se queda donde está, en el mapa (route-map.js).
        if (document.documentElement.dataset.quietItinerary) return;
        // Lo que tapa por arriba: el menú y, debajo, el submenú de la ficha.
        const cover = tnav ? tnav.getBoundingClientRect().bottom : 70;
        const top = d.closest('.dayx').getBoundingClientRect().top;
        if (top < cover || (tapped && oneColumn.matches)) window.scrollBy({ top: top - cover - 14, behavior: 'auto' });
      });
    });
  });

  // ── Carrusel (fotos de Our hotels y bloques de día de los tours de más de cuatro bloques): flechas para pasar de uno a otro;
  //    también se desliza con el dedo ──
  // Sin JavaScript no hay flechas y la fila de fotos se sigue pudiendo deslizar.
  document.querySelectorAll('[data-carousel]').forEach((box) => {
    const strip = box.querySelector('[data-strip], .gal');
    const slides = strip ? [...strip.children] : [];
    if (slides.length < 2) return;
    // Los textos de las flechas son los de las fotos, salvo que la caja traiga los suyos (bloques de día de un tour largo).
    const L = { ...document.body.dataset, ...box.dataset };
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    const step = () => slides[1].offsetLeft - slides[0].offsetLeft;
    const button = (cls, label, sign, dir) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'car-btn ' + cls;
      b.setAttribute('aria-label', label);
      b.textContent = sign;
      b.addEventListener('click', () => strip.scrollBy({ left: dir * step(), behavior }));
      box.appendChild(b);
      return b;
    };
    const prev = button('car-prev', L.prev || 'Previous', '‹', -1);
    const next = button('car-next', L.next || 'Next', '›', 1);
    // En la primera foto no hay flecha de volver; en la última, no hay de seguir.
    const sync = () => {
      prev.hidden = strip.scrollLeft < 4;
      next.hidden = strip.scrollLeft > strip.scrollWidth - strip.clientWidth - 4;
    };
    strip.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  });

  // ── Galería: visor para recorrer las fotos con flechas, teclado o deslizando ──
  const galleries = document.querySelectorAll('[data-gallery]');
  if (galleries.length) {
    const L = document.body.dataset;
    const lb = document.createElement('div');
    lb.className = 'lb';
    lb.hidden = true;
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.innerHTML =
      '<img class="lb-img" alt="">' +
      '<p class="lb-cap"><span></span><small></small></p>' +
      `<button type="button" class="lb-btn lb-close" aria-label="${L.close || 'Close'}">×</button>` +
      `<button type="button" class="lb-btn lb-prev" aria-label="${L.prev || 'Previous'}">‹</button>` +
      `<button type="button" class="lb-btn lb-next" aria-label="${L.next || 'Next'}">›</button>`;
    document.body.appendChild(lb);
    const img = lb.querySelector('.lb-img');
    const cap = lb.querySelector('.lb-cap span');
    const count = lb.querySelector('.lb-cap small');
    let items = [];
    let at = 0;
    let opener = null;

    const show = (i) => {
      at = (i + items.length) % items.length;
      const a = items[at];
      img.src = a.href;
      img.alt = a.dataset.caption || '';
      cap.textContent = a.dataset.caption || '';
      count.textContent = `${at + 1} / ${items.length}`;
      lb.querySelector('.lb-prev').hidden = lb.querySelector('.lb-next').hidden = items.length < 2;
    };
    const open = (list, i, from) => { items = list; opener = from; lb.hidden = false; document.body.classList.add('lb-open'); show(i); lb.querySelector('.lb-close').focus(); };
    const close = () => { lb.hidden = true; document.body.classList.remove('lb-open'); img.removeAttribute('src'); if (opener) opener.focus(); };

    galleries.forEach((g) => {
      const list = [...g.querySelectorAll('a[href]')];
      list.forEach((a, i) => a.addEventListener('click', (e) => { e.preventDefault(); open(list, i, a); }));
    });
    lb.addEventListener('click', (e) => {
      if (e.target.closest('.lb-prev')) show(at - 1);
      else if (e.target.closest('.lb-next')) show(at + 1);
      else if (e.target.closest('.lb-close') || e.target === lb) close();
    });
    document.addEventListener('keydown', (e) => {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') show(at - 1);
      else if (e.key === 'ArrowRight') show(at + 1);
    });
    let x0 = null;
    lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 45) show(dx < 0 ? at + 1 : at - 1);
    });
  }
})();

// Widgets de terceros (reseñas): su programa se pide recién cuando el bloque se acerca a la pantalla, no al abrir la página.
(() => {
  const load = (el) => { const s = document.createElement('script'); s.src = el.dataset.widgetSrc; s.async = true; document.head.appendChild(s); };
  const boxes = [...document.querySelectorAll('[data-widget-src]')];
  if (!boxes.length) return;
  if (!('IntersectionObserver' in window)) { boxes.forEach(load); return; }
  const io = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e) => { io.unobserve(e.target); load(e.target); });
  }, { rootMargin: '1200px' });
  boxes.forEach((el) => io.observe(el));
})();

// Banner con varias fotos que se turnan (pedido del dueño, 2026-12-07): la primera se ve al abrir; las demás se piden cuando
// la página ya cargó y después cada foto queda SHOW ms a la vista antes de dar paso a la siguiente, con un fundido (site.css).
// Con "reducir movimiento" activado en el sistema, el banner se queda quieto en la primera foto.
(() => {
  const SHOW = 5000;
  const hero = document.querySelector('.page-hero[data-rotate]');
  if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const next = [...hero.querySelectorAll('.page-hero-next')];
  const start = () => {
    next.forEach((img) => {
      img.parentNode.querySelectorAll('source[data-srcset]').forEach((s) => { s.srcset = s.dataset.srcset; });
      img.src = img.dataset.src;
    });
    // Recién cuando todas llegaron empieza el turno: así nunca aparece una foto a medio cargar.
    Promise.all(next.map((img) => (img.decode ? img.decode() : Promise.resolve()).catch(() => {}))).then(() => {
      let at = 0;   // 0 = la primera foto; n = la foto n de las que siguen
      setInterval(() => {
        if (document.hidden) return;
        at = (at + 1) % (next.length + 1);
        next.forEach((img, i) => img.classList.toggle('is-on', i < at));
      }, SHOW);
    });
  };
  const idle = () => (window.requestIdleCallback ? requestIdleCallback(start, { timeout: 3000 }) : setTimeout(start, 600));
  if (document.readyState === 'complete') idle(); else window.addEventListener('load', idle);
})();
