/*! Portfolio template by Alessio Lavigna (https://alessiolavigna.com) — MIT */
// Preloader della home, senza librerie. Tempi e curve presi dal template EDDY:
// lettere 0,9 s expo.out ogni 0,06 s, pausa 0,35 s, secondo giro (uscita 0,6 s expo.in),
// tendina 1,3 s expo.inOut che taglia via schermo e nome.
// Logo, nome coreano, nome inglese in ink bleed; l'ultimo resta fino all'uscita con la tendina.
// Si vede una volta per sessione; con ?intro nell'indirizzo si rivede sempre.
(() => {
  const root = document.documentElement;
  const pre = document.querySelector('.preloader');
  if (!pre || !root.classList.contains('pl')) { pre?.remove(); return; }
  const EASE = { out: 'cubic-bezier(.16,1,.3,1)', in: 'cubic-bezier(.7,0,.84,0)', io: 'cubic-bezier(.87,0,.13,1)' };
  // Logo, then the Korean name, then the English name, then the curtain.
  const P = { rise: 760, stagger: 32, exit: 420, logoHold: 420, nameHold: 520, settle: 380, curtain: 1150, hero: 380 };
  const NAMES = (window.SITE && window.SITE.introNames) || [(window.SITE && window.SITE.name) || document.title];
  const first = pre.querySelector('.preloader__word');

  function build(word, name) {
    const chars = [];
    // One box per word: on phones the first word goes to the top, the second to the bottom.
    let group = null;
    for (const c of name) {
      if (c === ' ') { word.insertAdjacentHTML('beforeend', '<span class="pl-sp"></span>'); group = null; continue; }
      if (!group) { group = document.createElement('span'); group.className = 'pl-w'; word.append(group); }
      const m = document.createElement('span');
      m.className = 'pl-m';
      m.innerHTML = '<span class="pl-ch"><span class="pl-s"></span></span>';
      m.querySelector('.pl-s').textContent = c;
      group.append(m);
      chars.push(m.firstChild);
    }
    return chars;
  }
  const names = NAMES.map((name, i) => {
    const word = i ? first.parentNode.appendChild(first.cloneNode(false)) : first;
    word.style.setProperty('--long', Math.max(...name.split(' ').map(w => w.length)));
    return build(word, name);
  });

  // Forza dell'inchiostro proporzionale alla dimensione del testo
  const fs = parseFloat(getComputedStyle(first).fontSize);
  pre.querySelector('#pl-ink feMorphology').setAttribute('radius', (fs * .002).toFixed(2));
  pre.querySelector('#pl-ink feGaussianBlur').setAttribute('stdDeviation', (fs * .013).toFixed(2));

  const UP = { transform: 'translateY(-115%)' }, DOWN = { transform: 'translateY(115%)' }, IN = { transform: 'translateY(0)' };
  const rise = (el, delay) => el.animate([DOWN, IN], { duration: P.rise, delay, easing: EASE.out, fill: 'forwards' });
  const leave = (el, delay) => el.animate([IN, UP], { duration: P.exit, delay, easing: EASE.in, fill: 'forwards' });

  const logo = pre.querySelector('.pl-logo > div');
  let t = 80;
  // The mask has 12px of padding, so the logo travels further than the letters and is hidden once it is out.
  logo.animate([{ transform: 'translateY(190%)' }, IN], { duration: P.rise, delay: t, easing: EASE.out, fill: 'forwards' });
  t += P.rise + P.logoHold;
  logo.animate([IN, { transform: 'translateY(-190%)' }], { duration: P.exit, delay: t, easing: EASE.in, fill: 'forwards' })
    .finished.then(() => { logo.parentNode.style.visibility = 'hidden'; }, () => {});
  t += P.exit * .7;
  names.forEach((chars, i) => {
    chars.forEach((ch, n) => rise(ch, t + n * P.stagger));
    t += (chars.length - 1) * P.stagger;
    if (i === names.length - 1) { t += P.rise * .6 + P.settle; return; }
    t += P.rise * .6 + P.nameHold;
    chars.forEach((ch, n) => leave(ch, t + n * P.stagger * .6));
    t += P.exit * .8;
  });
  const curtainAt = t;

  // La tendina parte quando la home ha finito di caricare (e non prima della fine del secondo giro).
  const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise(r => addEventListener('load', r, { once: true }));
  // A click, tap or key skips ahead.
  const timeline = new Promise(r => { setTimeout(r, curtainAt); ['pointerdown', 'keydown'].forEach(e => addEventListener(e, r, { once: true })); });
  Promise.all([loaded, timeline]).then(curtain);

  // 3. la tendina sale dal basso e taglia via il fondo grigio e il nome, che resta fermo
  function curtain() {
    pre.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }],
      { duration: P.curtain, easing: EASE.io, fill: 'forwards' });
    setTimeout(() => root.classList.add('pl-reveal'), P.hero);
    setTimeout(finish, P.curtain);
  }

  function finish() {
    root.classList.remove('pl', 'pl-reveal');
    pre.remove();
    try { sessionStorage.setItem('pl-done', '1'); } catch {}
  }
})();
