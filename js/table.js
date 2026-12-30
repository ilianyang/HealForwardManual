// 檔案下載與比較表格轉換器
async function saveFile(blob, url, name) {
  if (window.showSaveFilePicker) {
    try {
      const handle = await window.showSaveFilePicker({ suggestedName: name, types: [{ accept: { 'image/webp': ['.webp'] } }] });
      const out = await handle.createWritable();
      await out.write(blob);
      await out.close();
      showToast('已儲存');
      return;
    } catch (e) {
      if (e.name === 'AbortError') return;
    }
  }
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.target = '_blank';
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

// 比較表格 HTML 轉換器
const TABLE_EXAMPLES = {
  ex4: [['比較面向', '藝術治療', '心理諮商', '諮商中使用藝術'],
    ['執行者資格', '藝術治療研究所訓練＋專業認證（TRAT）', '國家考試核發之諮商／臨床心理師證照', '具心理師或助人背景，未完成藝術治療訓練'],
    ['主要媒介', '藝術創作', '語言對話', '語言為主，藝術為輔'],
    ['藝術的角色', '核心媒介，貫穿療程', '通常不使用', '暖身、破冰、放鬆'],
    ['媒材判斷', '能評估媒材對情緒與神經系統的刺激', '不在訓練範圍內', '多憑經驗使用'],
    ['對作品的處理', '回到個案身上共同理解', '不涉及', '較易過度解讀或簡化'],
    ['正確稱呼', '藝術治療', '心理諮商', '藝術融入心理工作、藝術療癒']],
};
let tableData = TABLE_EXAMPLES.ex4.map(r => [...r]);

function tableHtml(rows) {
  const cols = rows[0].length;
  const text = v => escapeHtml(v.trim()).replace(/\n/g, '<br>');
  const body = rows.map((r, i) => `   <div class="ct-row${i ? '' : ' header-row'}">\n` + r.map((v, j) => {
    const side = j === 0 ? ' col-left' : cols === 2 ? ' col-right' : '';
    return `    <div class="ct-cell${side}">\n     ${text(v)}\n    </div>\n`;
  }).join('') + '   </div>\n').join('');
  const open = cols === 2 ? '<div class="custom-table col-2">' : `<div class="custom-table" style="--col-count: ${cols};">`;
  return `${open}\n  <div class="ct-inner">\n${body}  </div>\n </div>`;
}

function setupTable() {
  const edit = document.getElementById('tb-edit');
  const output = () => {
    const html = tableHtml(tableData);
    document.getElementById('tb-code').textContent = html;
    document.getElementById('tb-preview').innerHTML = html;
  };
  const fit = el => { el.style.height = 'auto'; el.style.height = `${el.scrollHeight + 2}px`; };
  const draw = () => {
    const cols = tableData[0].length, rows = tableData.length;
    const del = (attr, i, label, off) => off ? '<span></span>' : `<button type="button" ${attr}="${i}" aria-label="${label}" class="self-center justify-self-center w-6 h-6 rounded-full text-muted hover:bg-accentSoft hover:text-accent flex items-center justify-center"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg></button>`;
    const add = (id, label, style) => `<button type="button" id="${id}" aria-label="${label}" style="${style}" class="rounded-lg border-2 border-dashed border-stone text-accent text-lg hover:border-accent hover:bg-accentSoft">＋</button>`;
    edit.style.gridTemplateColumns = `1.75rem repeat(${cols}, minmax(8rem, 1fr)) 2.5rem`;
    edit.innerHTML = '<span></span>' + tableData[0].map((_, c) => del('data-delc', c, `刪除第 ${c + 1} 欄`, cols <= 2)).join('') + '<span></span>'
      + add('tb-addc', '新增欄', `grid-column:${cols + 2};grid-row:2 / span ${rows}`)
      + tableData.map((r, i) => del('data-delr', i, `刪除第 ${i + 1} 列`, !i || rows <= 2) + r.map((v, j) =>
        `<textarea rows="1" data-r="${i}" data-c="${j}" aria-label="第 ${i + 1} 列第 ${j + 1} 欄" class="resize-none overflow-hidden min-w-0 p-2 rounded-lg border border-stone text-xs ${i && j ? 'bg-surface' : 'bg-sand font-bold'}">${escapeHtml(v)}</textarea>`).join('')).join('')
      + add('tb-addr', '新增列', `grid-column:2 / span ${cols}`);
    edit.querySelectorAll('textarea').forEach(el => {
      const r = Number(el.dataset.r), c = Number(el.dataset.c);
      fit(el);
      el.oninput = () => { tableData[r][c] = el.value; fit(el); output(); };
      el.onpaste = e => {
        const raw = e.clipboardData.getData('text/plain');
        if (!raw.includes('\t')) return;
        e.preventDefault();
        const grid = raw.replace(/\r/g, '').replace(/\n$/, '').split('\n').map(l => l.split('\t'));
        const height = Math.max(tableData.length, r + grid.length);
        const width = Math.max(tableData[0].length, c + Math.max(...grid.map(g => g.length)));
        tableData = Array.from({ length: height }, (_, y) => Array.from({ length: width }, (_, x) => tableData[y]?.[x] ?? ''));
        grid.forEach((g, y) => g.forEach((v, x) => { tableData[r + y][c + x] = v; }));
        draw();
      };
    });
    edit.querySelectorAll('[data-delr]').forEach(b => b.onclick = () => { tableData.splice(Number(b.dataset.delr), 1); draw(); });
    edit.querySelectorAll('[data-delc]').forEach(b => b.onclick = () => { tableData.forEach(r => r.splice(Number(b.dataset.delc), 1)); draw(); });
    document.getElementById('tb-addc').onclick = () => { tableData.forEach(r => r.push('')); draw(); };
    document.getElementById('tb-addr').onclick = () => { tableData.push(tableData[0].map(() => '')); draw(); };
    output();
  };
  const tabs = document.querySelectorAll('[data-tab]');
  const show = name => {
    tabs.forEach(t => {
      const on = t.dataset.tab === name;
      t.setAttribute('aria-selected', on);
      t.classList.toggle('bg-surface', on);
      t.classList.toggle('shadow', on);
    });
    document.getElementById('tb-preview').classList.toggle('hidden', name !== 'preview');
    document.getElementById('tb-code').classList.toggle('hidden', name !== 'code');
  };
  tabs.forEach(t => t.onclick = () => show(t.dataset.tab));
  document.getElementById('tb-example').onclick = () => { tableData = TABLE_EXAMPLES.ex4.map(r => [...r]); draw(); };
  document.getElementById('tb-clear').onclick = () => { tableData = tableData.map(r => r.map(() => '')); draw(); };
  document.getElementById('tb-copy').onclick = () => copyText(tableHtml(tableData), '已複製 HTML');
  show('preview');
  draw();
}
