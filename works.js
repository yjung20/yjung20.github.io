// The full project page: every piece, one after another, some of them moving.
(() => {
  const EASE = 'cubic-bezier(.22,1,.36,1)';
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const path = n => 'assets/works/' + n + '.webp';
  const make = (tag, cls, parent) => { const el = document.createElement(tag); if (cls) el.className = cls; parent?.append(el); return el; };
  const picture = (n, parent, alt = '') => { const i = make('img', '', parent); i.loading = 'lazy'; i.decoding = 'async'; i.alt = alt; i.src = path(n); return i; };
  const every = (ms, fn) => { let t = 0; return { start() { if (!t) t = setInterval(fn, ms); }, stop() { clearInterval(t); t = 0; } }; };
  const looped = list => ({ start: () => list().forEach(a => a.play()), stop: () => list().forEach(a => a.pause()) });

  const kinds = {
    video(box, w) {
      const v = make('video', '', box);
      Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'none', poster: path(w.src) });
      v.setAttribute('aria-hidden', 'true');
      v.src = 'assets/works/' + w.src + '.mp4';
      return { start: () => v.play().catch(() => {}), stop: () => v.pause() };
    },
    // Pages in sequence, cut one after another.
    flip(box, w) {
      const imgs = w.frames.map(n => picture(n, box));
      imgs.forEach((el, i) => { el.loading = i < 3 ? 'eager' : 'lazy'; el.style.visibility = i ? 'hidden' : ''; });
      let at = 0;
      return every(w.ms, () => {
        const next = (at + 1) % imgs.length;
        if (!imgs[next].complete) { imgs[next].loading = 'eager'; return; }
        imgs[next].style.visibility = ''; imgs[at].style.visibility = 'hidden'; at = next;
        imgs[(at + 1) % imgs.length].loading = 'eager';
      });
    },
    // A book on a table: the right page lifts, turns over and becomes the left page.
    turn(box, w) {
      const half = side => { const h = make('div', 'w-half w-' + side); make('img', '', h).alt = ''; return h; };
      const left = half('l'), right = half('r'), leaf = make('div', 'w-leaf'), front = half('r'), back = half('l');
      leaf.append(front, back); box.append(left, right, leaf);
      const put = (h, n) => { h.firstChild.src = path(w.frames[n]); };
      let at = 0;
      const rest = () => { put(left, at); put(right, at); leaf.style.visibility = 'hidden'; const pre = new Image(); pre.src = path(w.frames[(at + 1) % w.frames.length]); };
      rest();
      return every(w.ms, () => {
        const next = (at + 1) % w.frames.length;
        put(front, at); put(back, next);
        Promise.all([front, back].map(h => h.firstChild.decode())).then(() => {
          leaf.style.visibility = '';
          put(right, next);
          leaf.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(-180deg)' }], { duration: 820, easing: 'cubic-bezier(.65,0,.35,1)' })
            .finished.then(() => { at = next; rest(); }, () => {});
        }, () => {});
      });
    },
    // The three posters change while their own dots travel to the next position.
    dots(box, w) {
      const sheets = w.frames.map(n => picture(n, box));
      const place = (el, [x, y]) => { el.style.transform = 'translate(' + x + 'cqw,' + y + 'cqh) translate(-50%,-50%)'; };
      const big = w.dots[0].big.map(() => make('i', 'w-dot', box)), small = w.dots[0].small.map(() => make('i', 'w-dot w-dot-s', box));
      let at = 0;
      const show = () => {
        big.forEach((el, i) => place(el, w.dots[at].big[i]));
        small.forEach((el, i) => place(el, w.dots[at].small[i]));
      };
      sheets.forEach((s, i) => { s.style.zIndex = i ? 0 : 1; });
      show();
      return every(2400, () => {
        const from = at; at = (at + 1) % sheets.length;
        sheets.forEach((s, i) => { s.style.zIndex = i === at ? 2 : i === from ? 1 : 0; });
        sheets[at].animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0)' }], { duration: 800, easing: EASE });
        show();
      });
    },
    // A long email scrolls through its own window.
    scroll(box, w) {
      const img = picture(w.src, box);
      img.style.aspectRatio = w.ir; img.style.height = 'auto';
      const shift = (1 - w.ir / w.r) * 100;
      const a = img.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(0)', offset: .12 }, { transform: 'translateY(-' + shift + '%)', offset: .88 }, { transform: 'translateY(-' + shift + '%)' }],
        { duration: 11000, iterations: Infinity, direction: 'alternate', easing: 'cubic-bezier(.65,0,.35,1)' });
      a.pause();
      return looped(() => [a]);
    },
    strips(box, w) {
      const anims = w.frames.map((n, i) => {
        const col = make('div', 'w-strip', box);
        picture(n, col); picture(n, col);
        const a = col.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-50%)' }],
          { duration: 26000 + i * 2500, iterations: Infinity, direction: i % 2 ? 'reverse' : 'normal' });
        a.pause(); return a;
      });
      return looped(() => anims);
    },
    // Six screens that can be tapped through. It plays by itself until someone takes over.
    proto(box) {
      box.setAttribute('role', 'group');
      const phone = make('div', 'w-phone', box), track = make('div', 'w-screens', phone);
      const NEXT = [[74.4, 7], [90.2, 5.8], [90.1, 5.8], [90.1, 5.8], [90.2, 5.8], [90.2, 5.8]];
      const names = ['Request a crit', 'Continue', 'Continue', 'Continue with Mara', 'Send request', 'Back to home'];
      for (let i = 1; i <= 6; i++) picture('hone-app-' + i, track).alt = '';
      const go = make('button', 'w-tap', phone), back = make('button', 'w-tapback', phone), press = make('i', 'w-press', phone);
      go.type = back.type = 'button'; back.setAttribute('aria-label', 'Previous screen');
      let at = 0, held = 0;
      const show = () => {
        track.style.transform = 'translateX(' + -at * 100 / 6 + '%)';
        go.style.top = press.style.top = NEXT[at][0] + '%'; go.style.height = press.style.height = NEXT[at][1] + '%';
        go.setAttribute('aria-label', names[at]); back.hidden = !at || at === 5;
      };
      const step = d => { at = (at + d + 6) % 6; show(); };
      const tap = () => press.animate([{ opacity: 0 }, { opacity: .35, offset: .3 }, { opacity: 0 }], { duration: 420 });
      go.onclick = () => { held = Date.now(); tap(); step(1); };
      back.onclick = () => { held = Date.now(); step(-1); };
      show();
      return every(2600, () => { if (Date.now() - held < 15000 || phone.contains(document.activeElement) && phone.querySelector(':focus-visible')) return; tap(); setTimeout(() => step(1), 260); });
    },
    // Tickets and text blocks slide from one composition to the next, one per painting.
    kinetic(box) {
      // ground, title block, small blocks | title, relation | active ticket x | title x,y | relation x,y | museum x,y
      const S = [
        ['#ef3a34', '#51171f', '#f6dfbd', 'Untitled', 'Warm', 0, 18.75, 39, 18.75, 32.6, 73.5, 0],
        ['#1b4998', '#00626c', '#a0b4dc', 'Gettin’ Religion', 'Cold', 81.25, 0, 0, 0, 17.1, 54.7, 49.85],
        ['#a6bcdd', '#18335b', '#e8ecf7', 'It Was Blue and Green', 'Monochromatic', 40.6, 59.35, 0, 59.35, 17.1, 0, 49.85],
        ['#fec932', '#65366f', '#f7efd6', 'Landscape with Column', 'Complementary', 18.75, 37.5, 39.15, 37.5, 32.75, 73.5, 0],
        ['#3e848d', '#1e2d3a', '#84bbab', 'Sea Change', 'Analogous', 62.5, 0, 39, 0, 32.6, 36, 0],
        ['#f1c43a', '#1c4694', '#f5ecd8', 'Girl with Ball', 'Triadic', 0, 18.75, 0, 18.75, 17.1, 73.5, 49.85]
      ];
      const ROW = [[68.75, 37.5], [0, 37.5], [0, 0], [37.5, 0], [0, 0], [68.75, 0]];
      const cards = S.map((_, i) => { const c = make('div', 'k-card', box); picture('ticket-front-' + (i + 1), c).loading = 'eager'; return c; });
      const title = make('div', 'k-title', box), rel = make('div', 'k-small', box), mus = make('div', 'k-small k-mus', box);
      mus.textContent = 'Whitney Museum of American Art';
      const put = (el, x, y, s) => { el.style.transform = 'translate(' + x + 'cqw,' + y + 'cqw)' + (s ? ' scale(' + s + ')' : ''); };
      let at = 0;
      const show = () => {
        const [g, a, b, t, r, cx, tx, ty, rx, ry, mx, my] = S[at];
        box.style.backgroundColor = g;
        // The five waiting tickets form a row of small ones beside the large one.
        const [from, y] = ROW[at];
        let k = 0;
        cards.forEach((c, i) => { c.style.zIndex = i === at ? 2 : 1; if (i === at) put(c, cx, 0, 1); else { const n = k++; put(c, from + n * 6.25, y, 1 / 3); } });
        title.textContent = t; rel.textContent = r;
        title.style.background = a; title.style.color = b;
        rel.style.background = b; rel.style.color = a; mus.style.background = a; mus.style.color = b;
        put(title, tx, ty); put(rel, rx, ry); put(mus, mx, my);
      };
      show();
      return every(2300, () => { at = (at + 1) % S.length; show(); });
    },
    // The idea of the book: one ring, one stem, four letters.
    letters(box) {
      const C = ['#f7861a', '#d2dcf4'], POS = [[0, 0], [1, 0], [1, 1], [0, 1]], cells = [];
      for (let i = 0; i < 12; i++) {
        const cell = make('div', 'w-letter', box);
        cell.style.color = C[(i + (i / 4 | 0)) % 2];
        make('i', 'w-ring', cell);
        const stem = make('i', 'w-stem', cell);
        cells.push({ stem, at: (i * 3 + (i / 4 | 0)) % 4 });
      }
      const show = c => { const [x, y] = POS[c.at]; c.stem.style.transform = 'translate(' + x * 100 * (1 / .26 - 1) + '%,' + (y ? 38.4 : 0) + '%)'; };
      cells.forEach(show);
      let n = 0;
      return every(260, () => { const c = cells[(n * 5) % 12]; n++; c.at = (c.at + 1) % 4; show(c); });
    }
  };

  let players = [], observer = null, paused = reduced.matches;
  function sync() { players.forEach(p => p.near && !paused ? p.start() : p.stop()); }
  function clear() { observer?.disconnect(); observer = null; players.forEach(p => p.stop()); players = []; }

  function move(box, w) {
    box.setAttribute('role', 'img'); box.setAttribute('aria-label', w.alt);
    const player = { near: false, ...kinds[w.kind](box, w) };
    box.player = player; players.push(player); observer.observe(box);
  }

  function render(host, id, scroller, pair) {
    clear();
    host.replaceChildren();
    pair.querySelector('.w-hero')?.remove();
    observer = new IntersectionObserver(es => {
      es.forEach(e => { e.target.player.near = e.isIntersecting; });
      sync();
    }, { root: scroller, rootMargin: '10% 0px' });
    const hero = window.SITE.projects.find(p => p.id === id)?.hero;
    if (hero) {
      const box = make('div', 'w-box w-hero w-' + hero.kind, pair);
      box.style.setProperty('--r', hero.r);
      move(box, hero);
    }
    for (const row of window.WORKS?.[id] || []) {
      const line = make('div', 'w-row' + (row.end ? ' w-end' : ''), host);
      line.style.setProperty('--sum', row.items.reduce((s, w) => s + w.r, 0).toFixed(3));
      if (row.items.filter(w => w.r <= 1.02).length % 2) line.classList.add('w-lead');
      for (const w of row.items) {
        const fig = make('figure', w.r < .45 ? 'w-thin' : w.r <= 1.02 ? 'w-tall' : '', line);
        fig.style.setProperty('--r', w.r);
        if (w.kind) move(make('div', 'w-box w-' + w.kind, fig), w);
        else {
          const box = make('button', 'w-box w-zoom' + (w.mat ? ' w-mat' : ''), fig);
          box.type = 'button';
          box.setAttribute('aria-label', 'Enlarge: ' + w.alt);
          picture(w.src, box, w.alt);
          box.onclick = () => zoom(w, box);
        }
        if (w.cap) make('figcaption', '', fig).textContent = w.cap;
      }
    }
    return players.length;
  }

  // Click a piece to see it as large as the screen allows.
  let dialog = null;
  function zoom(w, from) {
    dialog = make('dialog', 'zoom', document.body);
    dialog.setAttribute('aria-label', w.alt);
    const button = make('button', 'zoom-in', dialog);
    button.type = 'button'; button.setAttribute('aria-label', 'Close enlarged view');
    const img = picture(w.src, button, w.alt); img.loading = 'eager';
    button.onclick = () => dialog.close();
    dialog.addEventListener('close', () => { dialog.remove(); dialog = null; from.focus({ preventScroll: true }); });
    dialog.showModal();
    if (!reduced.matches) img.animate([{ opacity: 0, transform: 'scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: EASE });
  }
  // While enlarged, the keys belong to the enlarged view, not to the project behind it.
  addEventListener('keydown', e => { if (dialog && ['Escape', 'ArrowLeft', 'ArrowRight'].includes(e.key)) { e.stopImmediatePropagation(); if (e.key === 'Escape') { e.preventDefault(); dialog.close(); } } }, true);

  // Home: the name of the project at the front of the carousel.
  const now = document.querySelector('.now'), nav = document.querySelector('body > nav');
  if (now && nav) {
    const say = () => {
      const i = [...nav.querySelectorAll('button')].findIndex(b => b.getAttribute('aria-current') === 'true');
      const t = window.SITE.projects[i]?.title;
      if (!t || t === now.textContent) return;
      now.textContent = t;
      if (!reduced.matches) now.animate([{ opacity: 0, transform: 'translateY(8px)', filter: 'blur(3px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 420, easing: EASE });
    };
    new MutationObserver(say).observe(nav, { subtree: true, attributes: true, childList: true, attributeFilter: ['aria-current'] });
    say();
  }

  window.projectWorks = {
    render, clear,
    get paused() { return paused; },
    toggle() { paused = !paused; sync(); return paused; }
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden) players.forEach(p => p.stop()); else sync(); });
})();
