/*! Portfolio template by Alessio Lavigna (https://alessiolavigna.com) — MIT */
(() => {
  const view = document.body.dataset.view;
  if (view !== 'index') {
    const menu=document.querySelector('#menu'), panel=document.querySelector('#panel');
    menu.onclick=()=>{
      panel.hidden=!panel.hidden;
      menu.setAttribute('aria-expanded',String(!panel.hidden));
      menu.textContent=panel.hidden?'Menu':'Close';
    };
  }
  if(view==='legal' || view==='about'){
    // La X torna alla pagina precedente del sito, se c'è; altrimenti alla home.
    const close=document.querySelector('.legal .back, .about-detail .back');
    const fromSite=document.referrer && new URL(document.referrer).origin===location.origin;
    close?.addEventListener('click',e=>{ if(fromSite && history.length>1){ e.preventDefault(); history.back(); } });
    document.addEventListener('keydown',e=>{ if(e.key==='Escape') close?.click(); });
  }
  if(view==='about' || view==='legal') return;

  // Projects come from content.js
  const projects = window.SITE?.projects || [];
  const ids = projects.map(p => p.id);
  // Testi dei progetti: due paragrafi ciascuno; durata della sfida in minuti.
  const texts = Object.fromEntries(projects.map(p => [p.id, p.text]));
  const labels = Object.fromEntries(projects.map(p => [p.id, p.label || '']));
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');

  // Sulla home il dettaglio vive in un overlay sopra il carosello.
  const overlay = view === 'index' ? createOverlay() : null;
  const scope = overlay || document;
  const nav = scope.querySelector('nav');
  const poster = scope.querySelector('#flat');
  const back = scope.querySelector('.back');
  // Mobile: nella pagina di dettaglio i pallini (come in home) indicano a che punto della pagina sei.
  const details = scope.querySelector('.scroll');
  const works = scope.querySelector('.works');
  const phone = matchMedia('(max-width:700px) and (orientation:portrait)');
  let progressFrame = 0;
  const updateProgress = () => {
    progressFrame = 0;
    if (!details) return;
    overlay?.classList.toggle('scrolled', details.scrollTop > 60);
    if (!phone.matches) return;
    const max = details.scrollHeight - details.clientHeight;
    const p = max > 0 ? Math.min(1, details.scrollTop / max) : 0;
    const at = Math.round(p * (dots.length - 1));
    dots.forEach((dot, j) => dot.setAttribute('aria-current', String(j === at)));
  };
  const queueProgress = () => { if (!progressFrame) progressFrame = requestAnimationFrame(updateProgress); };
  details?.addEventListener('scroll', queueProgress, { passive: true });
  addEventListener('resize', queueProgress);
  let index = 0;
  let open = !overlay;
  let closing = false;
  let hideTimer = 0, lastFocus = null;

  const dots=ids.map((id,i)=>{
    const dot=document.createElement('button');
    dot.setAttribute('aria-label',projects[i].title);
    dot.onclick=()=>show(i); nav.append(dot); return dot;
  });

  window.siteMotion?.tilt(poster);
  window.siteMotion?.slide(nav);

  function urlWith(id){
    const query=new URLSearchParams(location.search);
    if(id==null) query.delete('id'); else query.set('id',id);
    const search=query.toString();
    return location.pathname+(search?'?'+search:'')+location.hash;
  }

  function setText(id){
    const box=scope.querySelector('.description'), t=texts[id];
    if(!box || !t) return;
    window.siteMotion?.restore();
    // Niente parole orfane: le ultime due parole di ogni paragrafo restano unite.
    const glue=str=>str.replace(/ (\S+)$/,'\u00a0$1');
    const first=box.querySelector('p');
    let second=box.querySelector('p + p');
    if(first.lastChild?.nodeType===3) first.lastChild.nodeValue=glue(t[0]); else first.append(glue(t[0]));
    if(t[1]){
      if(!second){ second=document.createElement('p'); first.after(second); }
      second.textContent=glue(t[1]);
    } else second?.remove();
    const label=box.querySelector(':scope > span');
    if(label) label.textContent=labels[id];
    // Opening: wait for the circle to reach the text. Switching project: start at once.
    const entering=overlay && !overlay.classList.contains('visible');
    window.siteMotion?.play(box,{delay:entering?280:0,step:entering?24:14});
  }

  function show(i){
    index=(i+ids.length)%ids.length;
    const id=ids[index];
    poster.src='assets/images/'+id+'-poster.webp';
    setText(id);
    if (works) {
      const moving = window.projectWorks.render(works, id, details, scope.querySelector('.pair'));
      overlay.querySelector('h2').textContent = projects[index].title;
      poster.alt = projects[index].title + ', main piece';
      overlay.querySelectorAll('.pause').forEach(b => { b.hidden = !moving; });
      overlay.querySelector('.next strong').textContent = projects[(index+1)%projects.length].title;
    }
    if (details) { details.scrollTop = 0; queueProgress(); }
    dots.forEach((dot,j)=>dot.setAttribute('aria-current',String(j===index)));
    history.replaceState(history.state,'',urlWith(id));
  }

  document.addEventListener('keydown', e => {
    if(!open || closing || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    if(e.key==='Escape'){
      if(overlay) requestClose();
      else location.href=back.href;
    } else {
      if(e.key==='ArrowRight')show(index+1);
      if(e.key==='ArrowLeft')show(index-1);
    }
  });

  const requested = Number(new URLSearchParams(location.search).get('id'));

  if(!overlay){
    if(ids.includes(requested)) index=ids.indexOf(requested);
    show(index);
    return;
  }

  const behind = ['main','body > nav','header','footer','#menu','#panel'].map(s=>document.querySelector(s)).filter(Boolean);

  function openProject(id,{push=true,from=null,point=null}={}){
    if(closing) return;
    overlay.style.clipPath = '';
    overlay.querySelectorAll('.poster-close').forEach(el => el.remove());
    const i=ids.indexOf(id);
    if(i<0) return;
    clearTimeout(hideTimer);
    if(!open){
      lastFocus=document.activeElement;
      if(push) history.pushState({projectOverlay:true},'',urlWith(id));
    }
    open=true;
    overlay.hidden=false;
    document.body.classList.add('project-open');
    behind.forEach(el=>el.inert=true);
    show(i);
    overlay.classList.remove('static-enter');
    overlay.getBoundingClientRect();
    if(from && !reduced.matches) circleOpen(from, point);
    overlay.classList.add('visible');
    back.focus({preventScroll:true});
  }


  // Volo del poster tra la card del carosello e il dettaglio (tecnica FLIP).
  let flight = null;
  function posterBox(){
    const box = poster.getBoundingClientRect();
    const ratio = (poster.naturalWidth || 565) / (poster.naturalHeight || 800);
    let w = box.width, h = box.height || box.width / ratio;
    if (w / h > ratio) w = h * ratio; else h = w / ratio;
    return new DOMRect(box.left, box.top, w, h); // the artwork sits at the top left of its box
  }
  // Apertura: il poster vola dalla card al suo posto, intero e sopra tutto;
  // intorno a lui un cerchio si allarga e rivela il resto del dettaglio, che resta fermo.
  function circleOpen(from, point){
    const to = posterBox();
    const clone = document.createElement('img');
    clone.className = 'poster-flight';
    clone.alt = '';
    clone.src = poster.src;
    document.body.append(clone);
    overlay.classList.add('flying', 'static-enter');
    // Il cerchio nasce nel punto del clic e resta centrato lì (senza clic: centro del poster).
    const ox = point ? point.x : from.left + from.width / 2;
    const oy = point ? point.y : from.top + from.height / 2;
    const R1 = Math.max(...[[0, 0], [innerWidth, 0], [0, innerHeight], [innerWidth, innerHeight]]
      .map(([x, y]) => Math.hypot(x - ox, y - oy)));
    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const lerp = (a, b, t) => a + (b - a) * t;
    const start = performance.now(), DURATION = 760;
    function frame(p){
      const e = ease(p);
      const x = lerp(from.left, to.left, e), y = lerp(from.top, to.top, e);
      const w = lerp(from.width, to.width, e), h = lerp(from.height, to.height, e);
      Object.assign(clone.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
      const r = R1 * Math.pow(p, 1.2);
      overlay.style.clipPath = 'circle(' + r + 'px at ' + ox + 'px ' + oy + 'px)';
    }
    frame(0);
    function step(now){
      if (!open) { clone.remove(); return; }
      const p = Math.min(1, (now - start) / DURATION);
      frame(p);
      if (p < 1) requestAnimationFrame(step);
      else {
        overlay.style.clipPath = '';
        overlay.classList.remove('flying');
        clone.remove();
      }
    }
    requestAnimationFrame(step);
  }

  // Chiusura: un cerchio si stringe sul poster mentre il poster torna nella sua card.
  // Tutto il resto del dettaglio (testo, mockup, barra, velo bianco) resta fermo e viene ritagliato.
  function circleClose(done){
    window.siteMotion?.untilt(poster);
    const to0 = window.galleryPosterRect?.(ids[index]);
    // Scrolled down: the poster is out of sight, so the circle closes on the card itself.
    const away = details.scrollTop > 60 && to0;
    const from = away ? to0 : posterBox();
    const to = window.galleryPosterRect?.(ids[index]) || from;
    const clone = document.createElement('img');
    clone.className = 'poster-close';
    clone.alt = '';
    clone.src = poster.src;
    if (away) clone.style.visibility = 'hidden';
    overlay.append(clone);
    overlay.classList.add('flying');
    const R0 = Math.max(...[[0, 0], [innerWidth, 0], [0, innerHeight], [innerWidth, innerHeight]]
      .map(([x, y]) => Math.hypot(x - (from.left + from.width / 2), y - (from.top + from.height / 2))));
    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const lerp = (a, b, t) => a + (b - a) * t;
    const start = performance.now(), DURATION = 760;
    function step(now){
      const p = Math.min(1, (now - start) / DURATION), e = ease(p);
      const x = lerp(from.left, to.left, e), y = lerp(from.top, to.top, e);
      const w = lerp(from.width, to.width, e), h = lerp(from.height, to.height, e);
      Object.assign(clone.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
      const r = R0 * (1 - (1 - Math.pow(1 - p, 3)));
      overlay.style.clipPath = 'circle(' + r + 'px at ' + (x + w / 2) + 'px ' + (y + h / 2) + 'px)';
      if (p < 1) requestAnimationFrame(step);
      else done(clone);
    }
    requestAnimationFrame(step);
  }

  function hide(){
    if(!open || closing) return;
    if(reduced.matches) return finishHide(null);
    closing = true;
    circleClose(clone => {
      closing = false;
      finishHide(clone);
    });
  }

  function finishHide(clone){
    open=false;
    overlay.classList.remove('visible');
    behind.forEach(el=>el.inert=false);
    const target = lastFocus && lastFocus!==document.body && document.contains(lastFocus) && !lastFocus.closest('.project-overlay') ? lastFocus : behind[0];
    target?.focus({preventScroll:true});
    hideTimer=setTimeout(()=>{
      if(open) return;
      overlay.hidden=true;
      window.projectWorks.clear();
      clone?.remove();
      overlay.classList.remove('flying');
      overlay.style.clipPath = '';
      document.body.classList.remove('project-open');
    }, reduced.matches ? 0 : 450);
  }

  function requestClose(){
    if(history.state?.projectOverlay) history.back();
    else { history.replaceState(null,'',urlWith(null)); hide(); }
  }

  addEventListener('popstate',()=>{
    const id=Number(new URLSearchParams(location.search).get('id'));
    if(ids.includes(id)) openProject(id,{push:false}); else hide();
  });
  back.addEventListener('click',e=>{ e.preventDefault(); requestClose(); });
  overlay.addEventListener('click',e=>{ if(e.target===details && details.scrollTop < 60) requestClose(); });

  overlay.querySelector('.shut').addEventListener('click', requestClose);
  overlay.querySelector('.next').addEventListener('click', () => { show(index+1); back.focus({preventScroll:true}); });
  const pauses = overlay.querySelectorAll('.pause');
  const pauseText = () => pauses.forEach(b => { const word = window.projectWorks.paused ? 'Play' : 'Pause'; if (b.matches('.pause-side')) b.textContent = word; b.dataset.state = word; b.setAttribute('aria-label', word + ' motion'); });
  pauses.forEach(b => b.addEventListener('click', () => { window.projectWorks.toggle(); pauseText(); }));
  pauseText();

  window.projectOverlay = { open: (id, opts) => openProject(id, opts), close: requestClose };
  if(ids.includes(requested)) openProject(requested,{push:false});

  function createOverlay(){
    const el=document.createElement('div');
    el.className='project-overlay';
    el.hidden=true;
    el.setAttribute('role','dialog');
    el.setAttribute('aria-modal','true');
    el.setAttribute('aria-label','Project detail');
    el.innerHTML='<div class="scroll" tabindex="-1"><div class="details"><section class="description"><div class="d-head"><h2></h2><a class="back" href="index.html" aria-label="Close project"><img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0OCIgaGVpZ2h0PSI0OCIgdmlld0JveD0iMCAwIDQ4IDQ4Ij48cGF0aCBkPSJNMTIuNTQ2IDM3LjA1NEwxMC45NDYgMzUuNDU0TDIyLjQgMjRMMTAuOTQ2IDEyLjU0NkwxMi41NDYgMTAuOTQ2TDI0IDIyLjRMMzUuNDU0IDEwLjk0NkwzNy4wNTQgMTIuNTQ2TDI1LjYgMjRMMzcuMDU0IDM1LjQ1NEwzNS40NTQgMzcuMDU0TDI0IDI1LjZMMTIuNTQ2IDM3LjA1NFoiIGZpbGw9IiMxQzFCMUYiLz48L3N2Zz4=" alt=""></a></div><span> </span><p> </p><button type="button" class="pause pause-side">Pause</button></section><div class="flow"><section class="pair" aria-label="Main piece"><img id="flat" alt=""></section><section class="works" aria-label="All work in this project"></section><button type="button" class="next">Next project<strong></strong></button></div></div></div><div class="tools"><button type="button" class="pause pause-icon"></button><button type="button" class="shut" aria-label="Close project"><img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0OCIgaGVpZ2h0PSI0OCIgdmlld0JveD0iMCAwIDQ4IDQ4Ij48cGF0aCBkPSJNMTIuNTQ2IDM3LjA1NEwxMC45NDYgMzUuNDU0TDIyLjQgMjRMMTAuOTQ2IDEyLjU0NkwxMi41NDYgMTAuOTQ2TDI0IDIyLjRMMzUuNDU0IDEwLjk0NkwzNy4wNTQgMTIuNTQ2TDI1LjYgMjRMMzcuMDU0IDM1LjQ1NEwzNS40NTQgMzcuMDU0TDI0IDI1LjZMMTIuNTQ2IDM3LjA1NFoiIGZpbGw9IiMxQzFCMUYiLz48L3N2Zz4=" alt=""></button></div><nav aria-label="Select project"></nav>';
    document.body.append(el);
    return el;
  }
})();
