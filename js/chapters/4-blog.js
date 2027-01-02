// 章節群組：部落格文章教學
const GROUP_BLOG = {
  group: "部落格文章教學",
  chapters: [
    {
      id: "post-tags",
      title: "文章標籤設定（Post Tags）",
      subtitle:
        "文章標籤是系統內建功能，決定文章的類別、首頁區塊的內容，以及關鍵字查詢結果。",
      render: () => `
      ${card('<p><strong>文章下方的關鍵字按鈕須與 Post tags 同步，請參閱 <button type="button" data-goto="blog-tags" class="text-accent underline">文章關鍵字標籤</button>。</p>', "border-l-4 border-l-accent mb-5")}
      ${card(`${h3("一、設定步驟")}<div class="tour" data-tour="tags"></div>
        ${ol(["點選左側選單 <strong>Blog</strong>，於目標文章右側點選設定圖示", "切換至 <strong>Post details</strong> 分頁，找到 <strong>Post tags</strong> 欄位", "直接選取系統中已有的標籤；沒有才輸入名稱並按 Enter 新增。點選標籤旁的 ✕ 可移除", "儲存後重新發布（Republish）文章"])}`)}
      ${card(`${h3("二、使用 Post tags 的首頁區塊")}
        <p>• <button type="button" data-goto="guest-columns" class="text-accent underline">受邀專欄排序</button>：${code("guest-columns-1")}～${code("guest-columns-3")}（英文版加上 ${code("en-")}）<br>• <button type="button" data-goto="healing-essay" class="text-accent underline">嚮癒隨筆區塊</button>：${code("fixed-blog")}</p>`)}`,
    },
    {
      id: "blog-toc",
      title: "文章目錄設定",
      subtitle:
        "透過章節目錄功能，讓讀者可直接前往所需段落，提升長篇文章的閱讀體驗。",
      render: () => `
      ${card("<p><strong>強烈建議：請先自文章範例 Duplicate（複製整篇），再編輯內容。</strong>目錄物件與版面設定將一併複製，可避免設定錯誤。</p>", "border-l-4 border-l-accent")}
      ${card(`${h3("Step 1. 確認目錄區塊")}<p>由範例複製的文章已內含「文章目錄」物件；如缺少該物件，請自範例複製貼上。目錄清單無須手動編輯，系統將依大標題自動更新。</p><div class="flex flex-col md:flex-row md:justify-between items-start gap-4">${fig("images/toc-desktop.png", "桌機版的目錄位置", "w-full md:flex-1 md:max-w-md")}${fig("images/toc-mobile.png", "手機版的目錄位置", "w-full md:flex-1 max-w-xs md:max-w-xs")}</div>`)}
      ${card(`${h3("Step 2. 替大標題加上 Class Name")}
        <p>每個大標題的 Class Name 欄位須包含兩個名稱，編號依 1、2、3 遞增，不可跳號或重複。</p>
        <p class="rounded-lg bg-accentSoft px-3 py-2">👆 <strong>點選橘色框按鈕即可複製文字。</strong>請將兩個名稱分別貼入 Class Name 欄位。</p>
        <div class="flex flex-wrap gap-2 text-xs"><button id="add-toc-row-btn" type="button" title="新增章節" aria-label="新增章節" class="p-2 rounded-lg bg-accent text-white"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg></button><button id="reset-toc-btn" type="button" title="重置" aria-label="重置" class="p-2 rounded-lg border border-stone hover:border-accent hover:text-accent"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/></svg></button></div>
        <div id="toc-inputs" class="space-y-2"></div>
        <div class="rounded-xl border border-stone bg-cream p-4"><p class="text-xs font-bold text-navy mb-2">前台目錄預覽</p><ol id="toc-preview-list" class="list-decimal list-inside text-xs space-y-1"></ol></div>`)}`,
    },
    {
      id: "blog-tags",
      title: "文章關鍵字標籤",
      subtitle:
        "文章下方的可點選標籤。由設計師客製樣式與連結，並與系統的 Post tags 搭配運作。",
      render: () => `
      ${card(`${h3("一、架構與邏輯")}
        <div data-flow>
          <div class="rounded-xl border border-stone bg-surface p-4 text-center">
            <p class="font-bold text-navy">文章下方的關鍵字按鈕</p>
            <p class="text-xs text-muted mt-1">看得見的標籤，需手動放置，文字與連結由按鈕本身設定</p>
            <div class="mt-4 flex justify-center">
              <img data-flow-src src="images/keyword-tags.png" alt="文章下方的關鍵字按鈕" class="w-full max-w-2xl h-auto rounded-lg border border-stone" />
            </div>
          </div>
          <div class="h-20" aria-hidden="true"></div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pr-8 sm:pr-0">
            <div data-flow-to="category" class="w-full rounded-xl border border-stone bg-cream p-4 text-center">
              <p class="font-bold text-navy">文章上方的類別</p>
              <p class="text-xs text-muted mt-1">動態更新為下方關鍵字按鈕的第一個</p>
              <div class="mt-3 flex justify-center">${fig("images/post-theme-tag.png", "文章上方的類別", "w-full max-w-sm")}</div>
            </div>
            <div data-flow-to="search" class="w-full rounded-xl border border-stone bg-cream p-4 text-center">
              <p class="font-bold text-navy">關鍵字查詢頁面</p>
              <p class="text-xs text-muted mt-1">列出帶有該標籤的文章</p>
              <p class="mt-2 text-xs">例如：${link("https://www.arthealforward.com/blog-search?searchTerm=" + encodeURIComponent("職涯選擇"), "搜尋「職涯選擇」")}</p>
              <div class="mt-3 flex justify-center">${fig("images/tag-search-results.jpg", "關鍵字查詢頁面", "w-full max-w-sm")}</div>
            </div>
          </div>
        </div>
        <p class="rounded-lg bg-accentSoft px-3 py-2"><strong>更新原則：</strong>文章下方的關鍵字按鈕與 Post tags 不會自動同步，兩邊都須手動更新為相同的標籤。</p>
      `)}
      <div class="rounded-2xl border-2 border-dashed border-accent bg-accentSoft/50 p-5 sm:p-6 space-y-3 text-sm text-slateInk">
        ${h3("Post tags 順序模擬器")}
        <p>請拖曳下方標籤調整順序，檢視文章上方類別的變化。本區僅供示範，不會變更網站內容。</p>
        <div id="tag-order-list" class="flex flex-wrap gap-3 p-4 rounded-xl border border-stone" style="background:linear-gradient(90deg,#EFD3BC,#F6EEE4 60%,#F4F2EC)"></div>
        <div class="relative rounded-xl overflow-hidden text-white text-center">
          <img src="images/tag-hero-background.jpg" alt="" class="absolute inset-0 w-full h-full object-cover" />
          <div class="relative bg-black/50 px-4 py-10 space-y-4">
            <span id="tag-hero-badge" class="inline-block px-3 py-1 border border-white/70 text-xs"></span>
            <p class="text-lg sm:text-2xl font-bold tracking-wide leading-relaxed">藝術治療是什麼？與心理諮商的差別、<br class="hidden sm:block">適合對象與如何找到合格治療師</p>
            <p class="text-xs text-white/80">September 14, 2026　Patty Chiang｜藝術治療師</p>
          </div>
        </div>
      </div>
      ${card(`${h3("二、日常操作")}
        ${ol(["關鍵字按鈕已由設計師設定完成，自文章範本複製所需的按鈕至文章下方（自範本 Duplicate 整篇建立的文章已包含）", "移除與本篇無關的按鈕", '至 <button type="button" data-goto="post-tags" class="text-accent underline">Post tags</button> 選取相同的標籤；大部分已在系統中，可直接選取，新關鍵字才需新增', "將要作為文章類別的標籤放在第一個", "重新發布，確認上方類別與各按鈕的前往頁面"])}`)}
      <details class="bg-surface rounded-2xl border border-stone p-5 sm:p-6 text-sm text-slateInk leading-relaxed">
        <summary class="cursor-pointer font-serif text-xl font-bold text-navy">三、進階：新增關鍵字按鈕</summary>
        <div class="space-y-3 pt-4">
          <p class="rounded-lg bg-accentSoft px-3 py-2">如需新增關鍵字，建議先洽詢設計師。自行操作時，請依下列步驟；「Edit HTML/CSS」中除 href 外請勿更動。</p>
          <div class="tour" data-tour="kwnew"></div>
          ${ol(["於文章下方複製一個現有的關鍵字按鈕", "點選「⋯」（More actions）→「Edit HTML/CSS」", "將 " + code("href") + " 改為 " + code("/blog-search?searchTerm=關鍵字") + "，空格以 " + code("%20") + " 表示", "點選「Update」", "點選「Manage button」，於「Text on button」欄位填入關鍵字名稱", "至 Post tags 新增同名標籤，名稱須完全一致"])}
          <div class="rounded-xl border border-stone bg-cream p-4 space-y-2">
            <p class="text-xs font-bold text-navy">href 產生器</p>
            <div class="flex flex-wrap gap-2 text-xs">
              <input id="kw-input" type="text" aria-label="關鍵字名稱" placeholder="輸入關鍵字名稱，例如：Self Growth" class="flex-1 min-w-[12rem] px-3 py-2 rounded-lg border border-stone bg-surface" />
              <button type="button" id="kw-copy" class="px-4 py-2 rounded-lg bg-accent text-white font-semibold">複製</button>
            </div>
            <p id="kw-url" class="font-mono text-xs break-all text-muted"></p>
          </div>
        </div>
      </details>
      ${card(`${h3("四、常用關鍵字")}<p>請自<strong>部落格文章範本的標籤專區</strong>複製，以維持分類一致。清單中沒有的關鍵字，建議洽詢設計師。</p>
        <p><strong>大主題類：</strong>藝術治療、自我成長、心理健康、受邀專欄</p>
        <p><strong>讀者痛點類：</strong>助人工作者、情緒感受、自我覺察、創傷、原生家庭、關係與依附、親子與教養、自我照顧、異鄉生活、跨文化、藝術創作練習、職涯選擇</p>
        <p><strong>Major Themes: </strong>Art Therapy, Mental Health, Self Growth, Guest Column</p>
        <p><strong>Reader Pain Points: </strong>Helping Professionals, Emotional Landscapes, Self-Awareness, Trauma & Healing, Family of Origin, Relationships and Attachment, Parenting, Self-Care, Life Abroad, Cross-Cultural, Art Prompts, Career Transitions</p>
        `)}`,
    },
    {
      id: "duda-faq",
      title: "FAQ 手風琴維護",
      subtitle:
        "本章說明如何新增或修改問答內容，並保留收合動畫與版面配置，協助訪客快速取得常見問題的解答。",
      render: () => `
      ${card(`${h3("一、基礎結構")}<img src="images/faq-structure.jpg" alt="手風琴結構：橘框、紅框、綠框" class="block w-full h-auto rounded-xl border border-stone" />
        <ul class="space-y-2">${[
          ["#F5A300", "橘框", "外層 Row", "acc-wrap", "包覆整組問答"],
          ["#E02020", "紅框", "標題區 Inner Column", "acc-header", "置放問題"],
          ["#2BD81B", "綠框", "內文區 Inner Column", "acc-body", "置放解答"],
        ]
          .map(
            ([c, n, el, cls, d]) =>
              `<li class="flex gap-2"><span class="mt-1 w-4 h-4 rounded border-4 shrink-0" style="border-color:${c}"></span><span><strong>${n}</strong>：${el}，class ${code(cls)}，${d}</span></li>`,
          )
          .join("")}</ul>`)}
      ${card(`${h3("二、修改問題與解答")}<p>點選文字後，於文字編輯面板修改。<strong>請勿手動輸入 Q1.、Q2. 等序號</strong>，系統將自動帶入。內文字級、顏色與行距可調整，不影響收合功能。</p>`)}
      ${card(`${h3("三、新增一組問題")}${ol(["選中最外層 " + code("acc-wrap") + "，整組複製貼上", "替換問題與解答文字", "Class Name 無須修改，序號將自動接續"])}`)}
      ${card(`${h3("四、注意事項")}${ol(["請勿刪除或更改 acc-wrap、acc-header、acc-body", "保留 acc-body 預設的 Spacing，額外加 Padding 可能造成錯位", "請勿手動新增 Divider，分隔線將自動產生", "首頁常見問題：「更多常見問題」連結是 Text 物件，可改文字與連結，但請勿移出目前容器", "部落格文章：手風琴底端的 HTML 物件控制開合動畫，請勿刪除"])}`)}`,
    },
    {
      id: "compare-table",
      title: "比較表格 HTML",
      subtitle:
        "輸入表格內容即可產生網站專用的 HTML，無須撰寫程式，即可維持文章比較表樣式的一致性。",
      render: () => `
      ${card(`${h3("使用步驟")}${ol(["於下方表格填寫內容，或自 Excel／Google 試算表複製後貼入任一儲存格", "於「預覽」分頁確認呈現效果", "點選「複製 HTML」，貼至文章的 HTML 物件（建議自文章範例 Duplicate 既有表格物件後替換）"])}`)}
      ${card(`<div class="flex flex-wrap items-center justify-between gap-2">${h3("一、編輯表格")}
          <div class="flex gap-2 text-xs"><button type="button" id="tb-example" title="載入範例" aria-label="載入範例" class="p-2 rounded-lg border border-stone bg-cream hover:border-accent hover:text-accent"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6"/></svg></button><button type="button" id="tb-clear" title="清空" aria-label="清空表格" class="p-2 rounded-lg border border-stone bg-cream hover:border-accent hover:text-accent"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg></button></div></div>
        <p class="text-xs">第一列為表頭，第一欄為項目名稱。點選垃圾桶圖示刪除欄或列，點選右側或下方的 ＋ 新增。</p>
        <div class="overflow-x-auto pb-2"><div id="tb-edit" class="grid gap-1 min-w-max w-full"></div></div>`)}
      ${card(`${h3("二、預覽與原始碼")}
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div role="tablist" class="inline-flex rounded-xl bg-sand p-1 border border-stone text-xs font-semibold">
            <button type="button" role="tab" data-tab="preview" class="px-4 py-1.5 rounded-lg">👁 預覽</button>
            <button type="button" role="tab" data-tab="code" class="px-4 py-1.5 rounded-lg">&lt;/&gt; 原始碼</button>
          </div>
          <button type="button" id="tb-copy" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold">複製 HTML</button>
        </div>
        <div id="tb-preview"></div>
        <pre id="tb-code" class="hidden max-h-96 overflow-auto p-4 rounded-xl bg-navy text-cream font-mono text-xs"></pre>`)}`,
    },
  ],
};
GROUP_BLOG.chapters.push({
  id: 'article-layout',
  title: '文章排序與版面確認',
  subtitle: '調整部落格文章的排列順序，並確認電腦版文章版面。',
  render: () => `
    ${card(`${h3('一、調整文章順序')}<p>部落格文章的排列順序，透過調整文章的<strong>發布日期</strong>進行設定。</p>`)}
    ${card(`${h3('二、電腦版右側區塊高度')}<p>請確認文章頁（電腦版）右側 Section 的 ${code('Min. Height')} 設定為 ${code('0px')}。</p>`)}`
});