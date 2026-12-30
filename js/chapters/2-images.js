// 章節群組：圖片規範
const GROUP_IMAGES = {
  group: "圖片規範",
  chapters: [
    {
      id: "image-optimization",
      title: "圖片壓縮與上傳",
      subtitle:
        "圖片上傳前應先調整尺寸並轉為 WebP 格式，上傳後填寫替代文字，以提升網頁載入速度、搜尋引擎能見度與無障礙體驗。",
      render: () => `
      ${card(`${h3("一、圖片轉檔壓縮工具")}
        <p>選擇圖片後，系統將自動壓縮並轉換為 WebP 格式，確認後即可下載；已是 WebP 的檔案將自動略過。圖片僅於本機瀏覽器處理，不會上傳至任何伺服器。</p>
        <div class="flex flex-wrap items-center gap-3 text-xs">
          <label class="cursor-pointer px-4 py-2 rounded-lg bg-accent hover:bg-accentHover text-white font-semibold">選擇圖片（可多張）<input id="conv-files" type="file" multiple accept="image/jpeg,image/png,image/webp" class="sr-only" /></label>
          <label>最大寬度 <select id="conv-width" class="border border-stone rounded-lg bg-cream px-2 py-1.5"><option value="1920">1920px（全版 Banner）</option><option value="1200">1200px（一般／文章圖）</option><option value="0">不縮小</option></select></label>
          <label class="flex items-center gap-2">品質 <input id="conv-quality" type="range" min="50" max="90" value="75" /><span id="conv-q" class="font-mono w-6">75</span></label>
        </div>
        <details class="text-xs"><summary class="cursor-pointer text-accent">瀏覽器轉檔原理與品質說明</summary>
          <p class="mt-2">現行瀏覽器內建 WebP 編碼器，轉檔可於本機完成，無須透過伺服器。經以 Chrome 引擎、品質 75 測試 4 張圖片，其檔案大小與畫質指標（PSNR）與 Google libwebp 幾近相同。TinyPNG 等線上服務採用自有的最佳化方式，結果可能有所差異，重要圖片建議比較後選用。轉檔將移除拍攝資訊（EXIF），且不適用於動態 GIF。</p></details>
        <p class="text-xs text-muted">建議檔名使用小寫英文、數字與連字號，例如 ${code("hero-banner-2026.webp")}；下載前可直接修改。</p>
        <ul id="conv-list" class="space-y-2"></ul>
        <div class="border-t border-stone pt-4 space-y-3">
          <h4 class="font-bold text-navy">壓縮前後比對</h4>
          <p class="text-xs text-muted">左側為原始檔案，右側為實際轉檔產生的 WebP 檔案。品質設定 75 時肉眼差異通常甚微；選擇圖片後，比對內容將隨之更新。</p>
          <div id="webp-stage" class="relative w-full mx-auto rounded-xl overflow-hidden border border-stone select-none bg-sand">
            <img id="webp-img-original" alt="原圖" class="block w-full h-auto" />
            <img id="webp-img-compressed" alt="WebP 壓縮後" class="absolute inset-0 w-full h-full" />
            <div id="webp-divider" class="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-accent pointer-events-none"></div>
            <input id="webp-slider" type="range" min="0" max="100" value="50" aria-label="比對滑桿" class="compare-range absolute inset-y-0 h-full cursor-ew-resize z-10" style="left:-17px;width:calc(100% + 34px);margin:0" />
          </div>
          <div class="flex justify-between gap-3 text-xs font-mono"><span id="cmp-before"></span><span id="cmp-after" class="text-accent text-right"></span></div>
          <button type="button" id="cmp-diff" class="px-3 py-1.5 rounded-lg border border-stone bg-cream text-xs hover:border-accent">顯示像素差異（放大 20 倍）</button>
          <div id="cmp-diff-box" class="hidden space-y-1"><canvas id="cmp-canvas" class="block w-full h-auto rounded-xl mx-auto" style="max-height:55vh;object-fit:contain"></canvas><p id="cmp-stat" class="text-xs text-muted"></p></div>
        </div>`)}
      ${card(`${h3("二、其他線上工具")}
        <p>• ${link("https://tinypng.com/", "TinyPNG")}：支援多張圖片批次壓縮，可透過 Convert to WebP 轉檔下載。<br>• ${link("https://cloudconvert.com/", "CloudConvert")}：支援多種格式轉換，上傳後將輸出格式設為 WebP。</p>
        <p class="text-xs text-muted">Logo、Icon 等向量圖形請保留 SVG 格式，無須轉為 WebP。</p>`)}
      ${card(`${h3("三、上傳圖片至 Media Manager")}<div class="tour" data-tour="upload"></div>`)}
      ${card(`${h3("四、上傳後填寫 Alt Text")}<div class="tour" data-tour="alt"></div>
        ${ol(["於編輯器點選圖片本身", "點選上方工具列的「Manage image」", "於「Image alt text tag」欄位以一句話描述圖片內容", "重新發布（Republish）網站，使變更生效"])}
        <p class="text-[11px] text-muted border-t border-stone pt-2">※ 批次設定：可從左側欄 <strong>AEO/SEO → Optimization center → Image alt text</strong> 這邊設定。</p>`)}`,
    },
  ],
};
