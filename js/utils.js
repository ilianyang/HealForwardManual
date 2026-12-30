// 共用小工具與版面元件（card、h3、fig…）、主題色票
// ---------------------------------------------------------
// 工具函式：複製文字與 Toast 提示
// ---------------------------------------------------------
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('opacity-0', 'translate-y-2');
  el.classList.add('opacity-100', 'translate-y-0');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    el.classList.add('opacity-0', 'translate-y-2');
    el.classList.remove('opacity-100', 'translate-y-0');
  }, 2000);
}

function copyText(text, label = '已複製') {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
    showToast(`${label}：${text.slice(0, 36)}${text.length > 36 ? '...' : ''}`);
  } catch (e) {
    fallbackCopy(text);
    showToast(`${label}`);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
}

// [色號, 使用處]　← 修改色票請改這裡
const THEME_COLORS = [
  ['#2C3342', '標題與主要文字、深色區塊底色'],
  ['#D96B27', '主要按鈕（CTA）、連結、重點標示'],
  ['#4D6D8A', '次要標籤、輔助強調'],
  ['#5C6755', '輔助強調、狀態提示'],
  ['#B68365', '裝飾線條、邊框點綴'],
  ['#F7F4EE', '全站頁面底色'],
];

const card = (html, extra = '') => `<div class="bg-surface rounded-2xl border border-stone p-5 sm:p-6 space-y-3 text-sm text-slateInk leading-relaxed mb-5 ${extra}">${html}</div>`;
const h3 = t => `<h3 class="text-sm font-bold text-navy">${t}</h3>`;
const fig = (src, cap, cls = '') => `<figure class="space-y-1.5 ${cls}"><img src="${src}" alt="${cap}" loading="lazy" class="block w-full h-auto rounded-xl border border-stone" /><figcaption class="text-xs text-muted">${cap}</figcaption></figure>`;
const ol = items => `<ol class="list-decimal pl-5 space-y-1">${items.map(t => `<li>${t}</li>`).join('')}</ol>`;
const code = t => `<code class="font-mono text-[12px] px-1.5 py-0.5 rounded bg-sand text-navy">${t}</code>`;
const link = (url, t) => `<a href="${url}" target="_blank" rel="noopener noreferrer" class="text-accent underline break-all">${t}</a>`;
