// 手機選單、色票視窗與啟動
// 手機選單與色票 Modal
function openMobile() { sidebar.classList.remove('-translate-x-full'); backdrop.classList.remove('hidden'); }
function closeMobile() { sidebar.classList.add('-translate-x-full'); backdrop.classList.add('hidden'); }
document.getElementById('mobile-open-btn').addEventListener('click', openMobile);
document.getElementById('mobile-close-btn').addEventListener('click', closeMobile);
backdrop.addEventListener('click', closeMobile);

const swatchModal = document.getElementById('swatch-modal');
const toggleSwatch = open => {
  swatchModal.classList.toggle('hidden', !open);
  swatchModal.classList.toggle('flex', open);
};
const icon = d => `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICON_ADJUST = icon('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>');
const ICON_RESET = icon('<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/>');
const ICON_COPY = icon('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/>');
const grid = document.getElementById('swatch-grid');
grid.classList.add('items-start');
grid.innerHTML = THEME_COLORS.map(([hex, use]) => `
  <div class="rounded-xl border border-stone bg-cream p-3" data-base="${hex}">
    <div class="flex items-center gap-2.5">
      <button type="button" data-chip title="點一下複製色號" aria-label="複製色號" class="group w-10 h-10 rounded-lg border border-stone shrink-0 flex items-center justify-center" style="background:${hex}"><span class="p-0.5 rounded bg-surface/90 text-navy opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition">${ICON_COPY}</span></button>
      <div class="min-w-0 flex-1"><button type="button" data-hex class="font-mono text-sm font-semibold text-navy hover:text-accent">${hex}</button><p class="text-[11px] text-muted">${use}</p></div>
      <button type="button" data-toggle aria-expanded="false" title="調整顏色" aria-label="調整顏色" class="shrink-0 p-2 rounded-lg text-accent hover:bg-accentSoft">${ICON_ADJUST}</button>
    </div>
    <div class="swatch-panel"><div class="overflow-hidden">
      <div class="pt-3 space-y-2 text-[11px] font-mono">
        ${['R', 'G', 'B'].map(n => `<label class="flex items-center gap-2"><span class="w-3">${n}</span><input type="range" min="0" max="255" class="flex-1 min-w-0" /><span class="w-7 text-right"></span></label>`).join('')}
        <div class="flex justify-end"><button type="button" data-reset title="還原 ${hex}" aria-label="還原原始色號" class="p-1.5 rounded-lg text-muted hover:bg-sand hover:text-accent">${ICON_RESET}</button></div>
      </div>
    </div></div>
  </div>`).join('');
grid.querySelectorAll('[data-base]').forEach(box => {
  const base = box.dataset.base;
  const inputs = [...box.querySelectorAll('input')];
  const label = box.querySelector('[data-hex]'), chip = box.querySelector('[data-chip]');
  const update = () => {
    const hex = '#' + inputs.map(i => Number(i.value).toString(16).padStart(2, '0')).join('').toUpperCase() + base.slice(7);
    label.textContent = hex;
    chip.style.background = hex;
    inputs.forEach(i => i.nextElementSibling.textContent = i.value);
  };
  const reset = () => { inputs.forEach((el, n) => el.value = parseInt(base.slice(1 + n * 2, 3 + n * 2), 16)); update(); };
  inputs.forEach(el => el.oninput = update);
  box.querySelector('[data-reset]').onclick = reset;
  box.querySelector('[data-toggle]').onclick = e => e.currentTarget.setAttribute('aria-expanded', box.querySelector('.swatch-panel').classList.toggle('is-open'));
  chip.onclick = label.onclick = () => copyText(label.textContent, '已複製色號');
  reset();
});
document.getElementById('open-swatch-btn').addEventListener('click', () => { closeMobile(); toggleSwatch(true); });
document.getElementById('close-swatch-btn').addEventListener('click', () => toggleSwatch(false));
swatchModal.addEventListener('click', e => { if (e.target === swatchModal) toggleSwatch(false); });

['dragover', 'drop'].forEach(t => window.addEventListener(t, e => {
  if (e.dataTransfer && e.dataTransfer.types.includes('Files')) e.preventDefault();
}));

// 章節內連結
document.addEventListener('click', e => {
  const go = e.target.closest('[data-goto]');
  if (go) selectChapter(go.dataset.goto);
});
// <details> 平滑展開／收合
document.addEventListener('click', e => {
  const sum = e.target.closest('summary');
  if (!sum || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  e.preventDefault();
  const d = sum.parentElement;
  const from = d.offsetHeight;
  const closing = d.open && d.dataset.closing !== '1';
  d.getAnimations().forEach(a => a.cancel());
  d.open = !closing;
  const to = d.offsetHeight;
  d.open = true;
  d.dataset.closing = closing ? '1' : '';
  d.style.overflow = 'hidden';
  const anim = d.animate({ height: [`${from}px`, `${to}px`] }, { duration: 320, easing: 'ease' });
  anim.onfinish = () => { d.open = !closing; d.style.overflow = ''; d.dataset.closing = ''; };
});

const fromHash = location.hash.slice(1);
selectChapter(FLAT_CHAPTERS.some(c => c.id === fromHash) ? fromHash : currentId);