/*! Portfolio template by Alessio Lavigna (https://alessiolavigna.com) — MIT */
// Full screen menu: opens in a circle from the Menu button and lists every project.
(() => {
  const menu = document.querySelector('#menu'), panel = document.querySelector('#panel');
  if (!menu || !panel) return;
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const EASE = 'cubic-bezier(.22,1,.36,1)';
  const close = panel.querySelector('.m-close'), clock = panel.querySelector('#mnav-clock'), view = panel.querySelector('.m-view'), list = panel.querySelector('ul');
  const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M4 2v12h17M15 7.5l6.5 6.5-6.5 6.5"/></svg>';
  for (const p of window.SITE?.projects || []) {
    const li = document.createElement('li'), a = document.createElement('a');
    a.className = 'm-item'; a.href = 'index.html?id=' + p.id; a.dataset.id = p.id;
    a.innerHTML = ARROW + '<span></span><sup></sup>';
    a.querySelector('span').textContent = p.title; a.querySelector('sup').textContent = p.label;
    li.append(a); list.append(li);
  }
  panel.querySelector('.m-about').insertAdjacentHTML('afterbegin', ARROW);
  const items = [...panel.querySelectorAll('.m-item')];

  // The picture on the left follows the row under the pointer.
  let shown = null;
  function preview(id) {
    if (!id || shown === id) return;
    const first = !shown; shown = id;
    const img = new Image(); img.alt = ''; img.src = 'assets/images/' + id + '-mockup.webp';
    view.append(img);
    img.decode().catch(() => {}).then(() => {
      if (shown !== id) return img.remove();
      const done = () => { while (view.firstChild && view.firstChild !== img) view.firstChild.remove(); };
      if (first || reduced.matches) return done();
      img.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0)' }], { duration: 420, easing: EASE }).finished.then(done, () => {});
    });
  }
  items.forEach(a => ['pointerenter', 'focus'].forEach(e => a.addEventListener(e, () => preview(a.dataset.id))));

  const time = new Intl.DateTimeFormat('en-GB', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit' });
  const tick = () => { clock.textContent = time.format(new Date()); };
  let timer = 0, circle = null;
  function grow(open) {
    circle?.cancel();
    if (reduced.matches) return Promise.resolve();
    const r = menu.getBoundingClientRect(), x = r.right - 20, y = r.top + r.height / 2, R = Math.hypot(x, innerHeight - y) + 40;
    const f = ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + R + 'px at ' + x + 'px ' + y + 'px)'];
    circle = panel.animate({ clipPath: open ? f : f.reverse() }, { duration: open ? 620 : 440, easing: 'cubic-bezier(.45,0,.2,1)', fill: open ? 'none' : 'forwards' });
    return circle.finished.catch(() => {});
  }
  function state(open) {
    menu.setAttribute('aria-expanded', String(open));
    document.querySelectorAll('main,body > nav,header,footer,#menu').forEach(el => { el.inert = open; });
    clearInterval(timer);
    if (open) { tick(); timer = setInterval(tick, 15000); }
  }
  function show() {
    state(true);
    panel.hidden = false; panel.scrollTop = 0;
    preview(String(window.SITE.projects[Math.max(0, [...document.querySelectorAll('body > nav button')].findIndex(b => b.getAttribute('aria-current') === 'true'))].id));
    grow(true);
    if (!reduced.matches) items.forEach((a, i) => a.animate([{ opacity: 0, transform: 'translateY(.35em)' }, { opacity: 1, transform: 'none' }], { duration: 520, delay: 180 + i * 34, easing: EASE, fill: 'backwards' }));
    close.focus({ preventScroll: true });
  }
  function hide() {
    state(false);
    grow(false).then(() => { if (menu.getAttribute('aria-expanded') === 'false') { panel.hidden = true; circle?.cancel(); } });
    menu.focus({ preventScroll: true });
  }
  menu.onclick = show;
  close.onclick = hide;
  addEventListener('keydown', e => {
    if (panel.hidden) return;
    if (e.key === 'Escape') hide();
    // Keys used by the carousel stay here while the menu is open.
    if (e.key !== 'Tab') e.stopPropagation();
  }, true);
  list.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a || !window.projectOverlay || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    const r = a.getBoundingClientRect();
    state(false); menu.focus({ preventScroll: true });
    window.projectOverlay.open(Number(a.dataset.id), { point: { x: e.clientX || r.left + 40, y: e.clientY || r.top + r.height / 2 } });
    setTimeout(() => { panel.hidden = true; }, reduced.matches ? 0 : 1000);
  });
})();
