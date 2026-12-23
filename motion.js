// Three small transitions, no libraries: text reveal, artwork tilt, sliding page dot.
// One curve for all of them: cubic-bezier(.22,1,.36,1).
(() => {
  const EASE = 'cubic-bezier(.22,1,.36,1)';
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');

  /* 1. Text reveal: each line rises 12px and sharpens. The close button never moves. */
  let running = [];
  const blocks = box => [...box.querySelectorAll('p'), ...box.querySelectorAll(':scope > span')];
  function restore() {
    running.forEach(r => { r.anims.forEach(a => a.cancel()); r.holder.replaceWith(r.text); });
    running = [];
  }
  function split(text) {
    const range = document.createRange(), lines = [];
    let top = null;
    for (const m of text.nodeValue.matchAll(/[^ ]+/g)) {
      range.setStart(text, m.index); range.setEnd(text, m.index + m[0].length);
      const y = range.getClientRects()[0]?.top;
      if (y == null) return [];
      if (top === null || Math.abs(y - top) > 4) { lines.push(m[0]); top = y; }
      else lines[lines.length - 1] += ' ' + m[0];
    }
    return lines;
  }
  function play(box, { delay = 0, step = 24 } = {}) {
    restore();
    if (reduced.matches || !box) return;
    const parts = blocks(box).map(el => el.lastChild).filter(n => n?.nodeType === 3 && n.nodeValue.trim());
    const measured = parts.map(text => ({ text, lines: split(text) })).filter(p => p.lines.length);
    let i = 0;
    for (const { text, lines } of measured) {
      const holder = document.createElement('span');
      holder.className = 'reveal-text';
      const anims = [];
      lines.forEach((line, n) => {
        if (n) holder.append(document.createElement('br'));
        const el = document.createElement('span');
        el.className = 'reveal-line';
        el.textContent = line;
        holder.append(el);
      });
      text.replaceWith(holder);
      for (const el of holder.querySelectorAll('.reveal-line')) {
        anims.push(el.animate(
          [{ opacity: 0, transform: 'translateY(12px)', filter: 'blur(3px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }],
          { duration: 500, delay: delay + step * i++, easing: EASE, fill: 'backwards' }));
      }
      running.push({ holder, text, anims });
    }
    const mine = running;
    Promise.all(mine.flatMap(r => r.anims.map(a => a.finished))).then(() => { if (running === mine) restore(); }, () => {});
  }
  addEventListener('resize', restore);

  /* 2. Artwork tilt: mouse only, five degrees at most, so the work stays readable. */
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  function tilt(img) {
    if (!img) return;
    const flat = () => {
      img.style.transition = 'transform 1000ms ' + EASE;
      img.style.transform = '';
    };
    img.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || !fine.matches || reduced.matches) return;
      const w = img.offsetWidth, h = img.offsetHeight, r = img.parentElement.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, (e.clientX - r.left - img.offsetLeft + img.parentElement.offsetLeft - w / 2) / (w / 2)));
      const y = Math.max(-1, Math.min(1, (e.clientY - r.top - img.offsetTop + img.parentElement.offsetTop - h / 2) / (h / 2)));
      img.style.transition = 'transform 400ms ' + EASE;
      img.style.transform = 'perspective(1000px) scale(.97) rotateX(' + (-y * 5).toFixed(2) + 'deg) rotateY(' + (x * 5).toFixed(2) + 'deg)';
    });
    img.addEventListener('pointerleave', flat);
  }
  const untilt = img => { if (img) { img.style.transition = 'none'; img.style.transform = ''; } };

  /* 3. Sliding dot: one black dot glides to the current project. */
  function slide(nav) {
    if (!nav || nav.querySelector('.nav-dot')) return;
    const dot = document.createElement('i');
    dot.className = 'nav-dot';
    dot.setAttribute('aria-hidden', 'true');
    nav.append(dot);
    let placed = false;
    const place = animate => {
      const on = nav.querySelector('button[aria-current="true"]');
      if (!on || !on.offsetWidth) { placed = false; nav.classList.remove('sliding'); return; }
      dot.style.transition = animate && placed && !reduced.matches ? '' : 'none';
      dot.style.transform = 'translate(' + (on.offsetLeft + on.offsetWidth / 2 - 4) + 'px,' + (on.offsetTop + on.offsetHeight / 2 - 4) + 'px)';
      placed = true;
      nav.classList.add('sliding');
    };
    new MutationObserver(() => place(true)).observe(nav, { subtree: true, attributes: true, attributeFilter: ['aria-current'] });
    new ResizeObserver(() => place(false)).observe(nav);
    place(false);
  }

  window.siteMotion = { play, restore, tilt, untilt, slide };

  slide(document.querySelector('body > nav'));
  if (document.body.dataset.view === 'about') {
    play(document.querySelector('.description'), { delay: 260 });
    tilt(document.querySelector('#flat'));
  }
})();
