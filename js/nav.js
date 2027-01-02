// 章節清單、側欄與換頁
const MANUAL_GROUPS = [GROUP_VISUAL, GROUP_IMAGES, GROUP_HOME, GROUP_BLOG, GROUP_MEDIA, GROUP_FORM];

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const FLAT_CHAPTERS = MANUAL_GROUPS.flatMap(g => g.chapters.map((ch, ci) => ({ ...ch, group: g.group, no: `${MANUAL_GROUPS.indexOf(g) + 1}.${ci + 1}`, groupNo: MANUAL_GROUPS.indexOf(g) + 1 })));
let currentId = 'typography';

const sidebarNav = document.getElementById('sidebar-nav');
const chapterView = document.getElementById('chapter-view');
const chapterNav = document.getElementById('chapter-nav');
const sidebar = document.getElementById('sidebar');
const backdrop = document.getElementById('mobile-backdrop');

function renderSidebar() {
  sidebarNav.innerHTML = MANUAL_GROUPS.map((g, gi) => `
    <div class="${gi ? 'border-t border-stone pt-4' : ''}">
      <p class="flex items-center gap-2 px-1 mb-2 font-serif text-[15px] font-bold text-navy">
        <span class="w-6 h-6 rounded-md bg-navy text-surface text-xs font-mono flex items-center justify-center">${gi + 1}</span>${g.group}
      </p>
      <div class="ml-4 border-l border-stone pl-2 space-y-0.5">
        ${g.chapters.map((ch, ci) => `
          <button type="button" data-id="${ch.id}" ${ch.id === currentId ? 'aria-current="page"' : ''} class="w-full flex gap-2 text-left px-2.5 py-1.5 rounded-lg text-[13px] leading-snug transition ${
            ch.id === currentId ? 'bg-accentSoft text-accentHover font-semibold' : 'text-slateInk hover:bg-sand hover:text-navy'
          }"><span class="font-mono text-[11px] leading-[18px] opacity-60">${gi + 1}.${ci + 1}</span><span>${ch.title}</span></button>
        `).join('')}
      </div>
    </div>
  `).join('');

  sidebarNav.querySelectorAll('button[data-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      selectChapter(btn.dataset.id);
      closeMobile();
    });
  });
}

function selectChapter(id) {
  const idx = FLAT_CHAPTERS.findIndex(c => c.id === id);
  if (idx === -1) return;
  const ch = FLAT_CHAPTERS[idx];
  currentId = ch.id;
  try { history.replaceState(null, '', `#${ch.id}`); } catch (e) {}

  chapterView.classList.remove('chapter-enter');
  void chapterView.offsetWidth;
  chapterView.classList.add('chapter-enter');

  chapterView.innerHTML = `
    <header class="pb-5 border-b border-stone space-y-1.5">
      <p class="text-xs font-semibold text-accent">${ch.no}　${ch.group}</p>
      <h1 class="font-serif text-2xl sm:text-3xl font-bold text-navy leading-snug">${ch.title}</h1>
      <p class="text-sm sm:text-base text-muted">${ch.subtitle}</p>
    </header>
    <div class="space-y-5">${ch.render()}</div>
  `;

  const prev = FLAT_CHAPTERS[idx - 1];
  const next = FLAT_CHAPTERS[idx + 1];
  chapterNav.innerHTML = `
    <div>${prev ? `<button type="button" data-nav="${prev.id}" class="w-full sm:w-auto text-left px-4 py-3 rounded-xl border border-stone bg-surface hover:border-accent transition"><span class="block text-[11px] text-muted">← 上一章</span><span class="block text-sm font-semibold text-navy">${prev.title}</span></button>` : ''}</div>
    <div>${next ? `<button type="button" data-nav="${next.id}" class="w-full sm:w-auto text-right px-4 py-3 rounded-xl border border-stone bg-surface hover:border-accent transition"><span class="block text-[11px] text-muted">下一章 →</span><span class="block text-sm font-semibold text-navy">${next.title}</span></button>` : ''}</div>
  `;
  chapterNav.querySelectorAll('button[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => {
      selectChapter(btn.dataset.nav);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  renderSidebar();
  bindChapterInteractions(ch.id);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
