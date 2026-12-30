// 步驟教學播放器
const CURSOR = '<svg viewBox="0 0 24 24" class="w-full h-full"><path d="M4 2l16 11.5h-7.2l4 7.8-3.6 1.8-4-7.9L4 20.5z" fill="#fff" stroke="#111" stroke-width="1.5" stroke-linejoin="round"/></svg>';
const EDIT = location.search.includes('edit');

function setupTour(el) {
  const steps = TOURS[el.dataset.tour];
  const imgs = [...new Set(steps.flatMap(s => s.after ? [s.img, s.after] : [s.img]))];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const btn = 'shrink-0 w-8 h-8 rounded-full flex items-center justify-center';
  el.innerHTML = `
    <div data-card class="tour-card rounded-xl border border-stone bg-cream overflow-hidden">
      <div data-frame class="relative w-full overflow-hidden bg-sand select-none" style="aspect-ratio:16/9">
        ${imgs.map(src => `<img src="${src}" data-src="${src}" alt="" draggable="false" class="tour-img absolute inset-0 w-full h-full" />`).join('')}
        <div data-marquee class="tour-marquee absolute"></div>
        <span data-typed class="tour-typed absolute"></span>
        <div data-box class="tour-box absolute"></div>
        <div data-cur class="tour-cur absolute" style="left:50%;top:60%">
          <span data-ripple class="tour-ripple"></span>${CURSOR}
          <span data-chip class="tour-chip"></span>
        </div>
      </div>
      <div class="h-1 bg-stone/60"><div data-bar class="h-full bg-accent" style="width:0"></div></div>
      <div class="flex flex-wrap items-center gap-2 px-3 py-2">
        <button type="button" data-prev aria-label="上一步" class="${btn} border border-stone hover:border-accent">‹</button>
        <button type="button" data-play class="${btn} bg-accent text-white text-xs"></button>
        <button type="button" data-next aria-label="下一步" class="${btn} border border-stone hover:border-accent">›</button>
        <p data-text aria-live="polite" class="flex-1 min-w-[12rem] text-xs sm:text-sm text-navy font-semibold"></p>
        <div class="flex gap-1.5">${steps.map((_, i) => `<button type="button" data-step="${i}" aria-label="第 ${i + 1} 步" class="w-2.5 h-2.5 rounded-full"></button>`).join('')}</div>
        <button type="button" data-full aria-label="放大檢視" title="放大檢視" class="${btn} border border-stone hover:border-accent"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>
      </div>
    </div>`;
  const q = sel => el.querySelector(sel);
  const frame = q('[data-frame]'), box = q('[data-box]'), cur = q('[data-cur]'), ripple = q('[data-ripple]'), chip = q('[data-chip]'), bar = q('[data-bar]'), play = q('[data-play]');
  const marquee = q('[data-marquee]'), typed = q('[data-typed]');
  let at = 0, playing = !calm, visible = false, next = null, timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, calm ? 0 : ms));
  const image = src => el.querySelectorAll('.tour-img').forEach(img => {
    const on = img.dataset.src === src;
    img.style.opacity = on ? 1 : 0;
    if (on) { img.complete ? fit(img) : (img.onload = () => fit(img)); }
  });

  const fit = img => {
    if (!img.naturalWidth) return;
    frame.style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`;
    el.style.setProperty('--r', img.naturalWidth / img.naturalHeight);
  };

  const show = i => {
    at = (i + steps.length) % steps.length;
    const s = steps[at], [x, y, w, h] = s.box;
    timers.forEach(clearTimeout);
    timers = [];
    image(s.img);
    box.classList.remove('is-on');
    ripple.classList.remove('is-on');
    marquee.classList.remove('is-on');
    cur.style.transitionDuration = '';
    chip.textContent = s.drag || '';
    chip.classList.toggle('is-on', Boolean(s.drag));
    const t = s.type;
    typed.textContent = '';
    if (t) Object.assign(typed.style, { left: `${t.left}%`, top: `${t.top}%`, width: `${t.width}%` });

    const point = (px, py) => { cur.style.left = `${px}%`; cur.style.top = `${py}%`; };
    const click = () => {
      Object.assign(box.style, { left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` });
      box.classList.add('is-on');
      void ripple.offsetWidth;
      ripple.classList.add('is-on');
      if (s.key) { chip.textContent = s.key; chip.classList.add('is-on'); }
    };

    if (s.marquee) {
      // 框選：游標移至右下角，按住拖曳至左上角
      const [mx, my, mw, mh] = s.marquee;
      point(mx + mw, my + mh);
      later(() => {
        Object.assign(marquee.style, { transition: 'none', left: `${mx + mw}%`, top: `${my + mh}%`, width: '0%', height: '0%' });
        void marquee.offsetWidth;
        marquee.style.transition = '';
        marquee.classList.add('is-on');
        Object.assign(marquee.style, { left: `${mx}%`, top: `${my}%`, width: `${mw}%`, height: `${mh}%` });
        cur.style.transitionDuration = '1.2s';
        point(mx, my);
      }, 1000);
      later(() => { image(s.after); marquee.classList.remove('is-on'); click(); }, 2350);
    } else {
      point(...(s.cursor || [x + w / 2, y + h / 2]));
      later(click, 950);
      if (t) [...t.text].forEach((_, n) => later(() => { typed.textContent = t.text.slice(0, n + 1); }, 1300 + n * 70));
    }
    q('[data-text]').textContent = `${at + 1}. ${s.text}`;
    el.querySelectorAll('[data-step]').forEach((d, n) => d.style.background = n === at ? '#D96B27' : '#D8D0C0');
  };

  // 僅於教學出現在畫面中時自動播放
  const tick = () => {
    clearTimeout(next);
    bar.style.transition = 'none';
    bar.style.width = '0';
    play.textContent = playing ? '❚❚' : '▶';
    play.setAttribute('aria-label', playing ? '暫停' : '播放');
    if (!playing || !visible || EDIT) return;
    void bar.offsetWidth;
    const ms = steps[at].marquee || steps[at].type ? 4800 : 3400;
    bar.style.transition = `width ${ms}ms linear`;
    bar.style.width = '100%';
    next = setTimeout(() => { if (!el.isConnected) return; show(at + 1); tick(); }, ms);
  };
  const jump = i => { playing = false; show(i); tick(); };
  play.onclick = () => { playing = !playing; if (playing) show(at); tick(); };
  q('[data-prev]').onclick = () => jump(at - 1);
  q('[data-next]').onclick = () => jump(at + 1);
  el.querySelectorAll('[data-step]').forEach(d => d.onclick = () => jump(Number(d.dataset.step)));

  const full = on => {
    el.classList.toggle('tour-full', on);
    document.body.style.overflow = on ? 'hidden' : '';
  };
  q('[data-full]').onclick = () => full(!el.classList.contains('tour-full'));
  el.onclick = e => { if (e.target === el) full(false); };
  el.tabIndex = -1;
  el.onkeydown = e => { if (e.key === 'Escape') full(false); };

  if (EDIT) {
    let from = null;
    const pos = e => { const r = frame.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100]; };
    const area = e => { const [x, y] = pos(e); return [Math.min(x, from[0]), Math.min(y, from[1]), Math.abs(x - from[0]), Math.abs(y - from[1])].map(n => Math.round(n * 10) / 10); };
    frame.style.cursor = 'crosshair';
    frame.style.touchAction = 'none';
    frame.onpointerdown = e => { from = pos(e); frame.setPointerCapture(e.pointerId); };
    frame.onpointermove = e => {
      if (!from) return;
      const [x, y, w, h] = area(e);
      Object.assign(box.style, { left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`, transition: 'none' });
      box.classList.add('is-on');
    };
    frame.onpointerup = e => {
      const b = area(e), text = `box: [${b.join(', ')}]`;
      from = null;
      if (b[2] < .5) return;
      steps[at].box = b;
      show(at);
      navigator.clipboard?.writeText(text).catch(() => {});
      showToast(`第 ${at + 1} 步 ${text}`);
    };
  }

  show(0);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; tick(); }, { threshold: .4 }).observe(frame);
}
