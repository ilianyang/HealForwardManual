// 章節群組：首頁區塊管理
const GROUP_HOME = {
  group: "首頁區塊管理",
  chapters: [
    {
      id: "guest-columns",
      title: "受邀專欄排序",
      subtitle:
        "首頁受邀專欄的三張卡片位置由文章 Tag 決定。本章說明如何調整排序，將重點合作內容配置於最顯著的位置。",
      render: () => `
      ${card('<p><strong>如無必要，無須更改。</strong>如需調整三張卡片的順序，修改文章 Tag 即可（<button type="button" data-goto="post-tags" class="text-accent underline">文章 Tag 設定教學 →</button>）。</p>', "border-l-4 border-l-accent")}
      ${fig("images/home-guest-columns.png", "首頁受邀專欄：1 左側帶圖、2 右上、3 右下")}

        <div class="bg-surface rounded-2xl border border-stone p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-sm font-bold text-navy pb-2">版面位置對應預覽</h3>
              <p class="text-xs text-muted">切換檢視桌機/平板版的三卡版面與手機版的垂直排列（1 → 2 → 3）。</p>
            </div>
            <div class="inline-flex rounded-xl bg-sand p-1 border border-stone">
              <button type="button" data-gc="desktop" class="gc-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-accent text-white">桌機／平板版</button>
              <button type="button" data-gc="mobile" class="gc-btn px-3 py-1.5 rounded-lg text-xs font-semibold text-slateInk">手機版堆疊</button>
            </div>
          </div>
          <div id="gc-preview"></div>
        </div>

        <div class="bg-surface rounded-2xl border border-stone p-6 space-y-2 text-sm text-slateInk">
          <h3 class="text-sm font-bold text-navy">英文語系 Tag 規範</h3>
          <p class="text-xs sm:text-sm">英文版頁面請在 Tag 前加上 <code class="font-mono text-navy">en-</code> 前綴：<code class="font-mono text-accent">en-guest-columns-1</code>、<code class="font-mono text-accent">en-guest-columns-2</code>、<code class="font-mono text-accent">en-guest-columns-3</code>。</p>
        </div>
      `,
    },
    {
      id: "healing-essay",
      title: "嚮癒隨筆區塊",
      subtitle:
        "本區塊固定推薦兩篇文章，並自動帶入一篇最新文章。本章說明篩選設定及需要調整的情況。",
      render: () => `
      ${card("<p><strong>如無必要，無須更改。</strong>左側兩篇固定顯示標記 " + code("fixed-blog") + ' 的文章，右側自動顯示最新文章。<button type="button" data-goto="post-tags" class="text-accent underline">如何設定 Tag →</button></p>', "border-l-4 border-l-accent")}
      ${fig("images/home-essay.png", "首頁嚮癒隨筆區塊")}

        <div class="bg-surface rounded-2xl border border-stone p-6 space-y-4">
          <h3 class="text-sm font-bold text-navy">區塊串聯邏輯示意</h3>
          <div class="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div class="md:col-span-7 rounded-xl border border-stone bg-cream p-4 space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-navy">左半邊（前兩篇）</span>
                <span class="font-mono text-xs px-2 py-0.5 rounded bg-accentSoft text-accent font-semibold">Filter: fixed-blog</span>
              </div>
              <div class="grid grid-cols-2 gap-2">
              <div class="p-3 rounded-lg bg-surface border border-stone text-xs text-slateInk">文章 1：藝術治療是什麼？與心理諮商的差別</div>
              <div class="p-3 rounded-lg bg-surface border border-stone text-xs text-slateInk">文章 2：如何成為藝術治療師？</div>
              </div>
            </div>
            <div class="md:col-span-5 rounded-xl border border-stone bg-cream p-4 space-y-2.5 flex flex-col justify-between">
              <div class="flex justify-between">
                <span class="text-xs font-bold text-navy block">右半邊（第三篇）</span>
                <span class="inline-block mt-1 text-[11px] px-2 py-0.5 rounded bg-slateBlue/15 text-slateBlue font-semibold">自動抓取最新文章</span>
              </div>
              <div class="p-3 rounded-lg bg-surface border border-stone text-xs text-slateInk">文章 3：有你自己在的地方，就是家</div>
            </div>
          </div>
          <p class="text-xs text-muted leading-relaxed">
            註：其他篩選區塊（如 <code class="font-mono text-navy">art-therapy</code>、<code class="font-mono text-navy">mental-health</code>、<code class="font-mono text-navy">self-growth</code>）如無特殊需求無須更改，系統將自動擷取資料。
          </p>
        </div>

      <div class="flex flex-wrap justify-center gap-6 items-start">${fig("images/essay-filter-fixed.jpg", "左側兩篇：Filter by tag 為 fixed-blog", "w-52")}${fig("images/essay-filter-other.jpg", "其他篩選：無須更改", "w-52")}</div>`,
    },
    {
      id: "inward",
      title: "嚮內一問卡片",
      subtitle:
        "首頁「嚮內一問」提供訪客抽取提問卡片的互動體驗。本章說明如何新增、刪除或更換卡片圖片。",
      render: () => `
      ${fig("images/inward-section.png", "首頁嚮內一問區塊：右側信封為 HTML 物件")}
      ${card(`${h3("一、取得圖片路徑")}<div class="tour" data-tour="path"></div>
        ${ol(['於 <strong>CMS → Media Manager</strong> 選取圖片（新圖片請先<button type="button" data-goto="image-optimization" class="text-accent underline">上傳至 INWARD QUESTIONS 資料夾</button>）', "點選右側「Name:」旁的檔案名稱，系統將開啟圖片頁面", "複製該頁面的網址，即為圖片路徑"])}`)}
      ${card(`${h3("二、更新 HTML 物件")}<div class="tour" data-tour="html"></div>
        ${ol(["點選信封物件，再點選「Manage HTML」", "在程式碼上方找到 " + code("window.DB_DATA") + "，卡片依「自己」「關係」「工作」三個主題分組", "<strong>新增：</strong>在該主題<strong>最後一行</strong>結尾加上半形逗號，按 Enter 換行，貼上下方第三項產生的程式碼", "<strong>刪除：</strong>移除該張圖片的整行", "<strong>更換：</strong>僅替換 " + code("img:") + " 引號內的網址", "點選「Update」並關閉視窗，重新發布網站後實際抽卡確認"])}
        <p class="text-xs">每個主題至少須保留一張圖片。請勿修改主題名稱及其他程式碼。</p>`)}
      ${card(`${h3("三、產生卡片程式碼")}
        <div class="flex flex-wrap gap-2 text-xs">
          <select id="card-cat" aria-label="主題" class="border border-stone rounded-lg bg-cream px-2 py-2"><option>自己</option><option>關係</option><option>工作</option><option>Self</option><option>Love</option><option>Work</option></select>
          <input id="card-url" type="url" aria-label="圖片路徑" placeholder="貼上圖片路徑" class="flex-1 min-w-[12rem] px-3 py-2 rounded-lg border border-stone bg-cream" />
          <button type="button" id="card-copy" class="px-4 py-2 rounded-lg bg-accent text-white font-semibold">複製程式碼</button>
        </div>
        <pre id="card-code" class="p-4 rounded-xl bg-navy text-cream font-mono text-xs overflow-x-auto"></pre>`)}`,
    },
  ],
};
