// 圖片轉 WebP：全部在瀏覽器內完成
function setupConverter() {
  const $ = id => document.getElementById(id);
  const orig = $('webp-img-original'), comp = $('webp-img-compressed'), list = $('conv-list');
  const kb = n => n >= 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.round(n / 1024)} KB`;
  const saving = (a, b) => b < a ? `減少 ${Math.max(1, Math.round((1 - b / a) * 100))}%` : `增加 ${Math.round((b / a - 1) * 100)}%`;
  const move = () => {
    const v = $('webp-slider').value;
    comp.style.clipPath = `inset(0 0 0 ${v}%)`;
    $('webp-divider').style.left = `${v}%`;
  };
  $('webp-slider').oninput = move;
  move();

  const compare = (before, after, ratio, sizeBefore, sizeAfter) => {
    $('cmp-before').textContent = `原始檔案 ${kb(sizeBefore)}`;
    $('cmp-after').textContent = `WebP ${kb(sizeAfter)}（${saving(sizeBefore, sizeAfter)}）`;
    $('webp-stage').style.maxWidth = `calc(55vh * ${ratio})`;
    orig.src = before;
    comp.src = after;
    $('cmp-diff-box').classList.add('hidden');
  };

  // 逐像素相減，亮處代表兩個檔案不同
  $('cmp-diff').onclick = async () => {
    const box = $('cmp-diff-box');
    if (!box.classList.toggle('hidden')) {
      const b = await load(comp.src), a = await load(orig.src);
      const c = $('cmp-canvas'), x = c.getContext('2d', { willReadFrequently: true });
      c.width = b.naturalWidth;
      c.height = b.naturalHeight;
      x.drawImage(a, 0, 0, c.width, c.height);
      const da = x.getImageData(0, 0, c.width, c.height);
      x.drawImage(b, 0, 0);
      const db = x.getImageData(0, 0, c.width, c.height);
      let changed = 0;
      for (let i = 0; i < da.data.length; i += 4) {
        let diff = false;
        for (let k = 0; k < 3; k++) {
          const d = Math.abs(da.data[i + k] - db.data[i + k]);
          if (d) diff = true;
          db.data[i + k] = Math.min(255, d * 20);
        }
        db.data[i + 3] = 255;
        if (diff) changed++;
      }
      x.putImageData(db, 0, 0);
      $('cmp-stat').textContent = `與原檔不同的像素：${(changed / (c.width * c.height) * 100).toFixed(1)}%。黑色代表相同，亮處代表差異。`;
    }
  };

  const load = src => new Promise((ok, fail) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = fail;
    img.src = src;
  });

  const encode = (img, maxW, q) => new Promise(ok => {
    const scale = maxW && img.naturalWidth > maxW ? maxW / img.naturalWidth : 1;
    const c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * scale);
    c.height = Math.round(img.naturalHeight * scale);
    const ctx = c.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, c.width, c.height);
    c.toBlob(ok, 'image/webp', q);
  });

  let files = [], run = 0;
  const convert = async () => {
    const mine = ++run;
    list.innerHTML = '';
    for (const [i, file] of files.entries()) {
      const li = document.createElement('li');
      li.className = 'flex flex-wrap items-center gap-2 rounded-xl border border-stone bg-cream p-3 text-xs';
      try {
        if (file.type === 'image/webp' || /\.webp$/i.test(file.name)) {
          li.textContent = `${file.name}（${kb(file.size)}）：已是 WebP 格式，無須轉檔，可直接上傳。`;
          list.appendChild(li);
          continue;
        }
        const src = URL.createObjectURL(file);
        const img = await load(src);
        const blob = await encode(img, Number($('conv-width').value), $('conv-quality').value / 100);
        if (mine !== run) return;
        if (!blob || blob.type !== 'image/webp') {
          li.textContent = '目前瀏覽器不支援 WebP 轉檔，請改用 Chrome 或 Edge。';
          list.appendChild(li);
          return;
        }
        const url = URL.createObjectURL(blob);
        const name = file.name.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `image-${i + 1}`;
        li.innerHTML = `
          <input type="text" value="${name}" aria-label="檔名" class="flex-1 min-w-[8rem] border border-stone rounded px-2 py-1 bg-surface" /><span>.webp</span>
          <span class="font-mono">${kb(file.size)} → ${kb(blob.size)}　<strong class="${blob.size < file.size ? 'text-accent' : ''}">${saving(file.size, blob.size)}</strong>${blob.size >= file.size ? '，建議使用原檔' : ''}</span>
          <button type="button" data-act="view" class="px-2 py-1 rounded border border-stone">比對</button>
          <button type="button" data-act="save" class="px-3 py-1 rounded bg-navy text-surface">下載</button>`;
        const field = li.querySelector('input');
        li.querySelector('[data-act="save"]').onclick = () => saveFile(blob, url, `${field.value.trim() || name}.webp`);
        const ratio = img.naturalWidth / img.naturalHeight;
        li.querySelector('[data-act]').onclick = () => compare(src, url, ratio, file.size, blob.size);
        list.appendChild(li);
        if (list.querySelectorAll('[data-act=\"view\"]').length === 1) compare(src, url, ratio, file.size, blob.size);
      } catch (e) {
        li.textContent = `${file.name}：無法讀取此圖片`;
        list.appendChild(li);
      }
    }
  };

  $('conv-files').onchange = e => { files = [...e.target.files]; convert(); };
  $('conv-width').onchange = convert;
  $('conv-quality').oninput = e => $('conv-q').textContent = e.target.value;
  $('conv-quality').onchange = convert;

  // 預設示意圖（更換方式：覆蓋 images/demo.jpg）
  const demo = 'images/demo.jpg';
  Promise.all([load(demo), fetch(demo).then(r => r.blob())]).then(async ([img, original]) => {
    const blob = await encode(img, 0, 0.75);
    if (!files.length) compare(demo, URL.createObjectURL(blob), img.naturalWidth / img.naturalHeight, original.size, blob.size);
  }).catch(() => {
    // 直接雙擊開啟檔案時，瀏覽器不允許讀取資料夾內的圖片內容
    if (!files.length) $('cmp-before').textContent = '請選擇圖片以檢視比對（示意圖僅於網站上顯示）';
  });
}
