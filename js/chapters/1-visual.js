// 章節群組：視覺系統
const GROUP_VISUAL = { group: '視覺系統', chapters: [
  {
    id: 'typography',
    title: '字體與字級',
    subtitle: '本章彙整全站主題字體與各裝置字級規範，供新增或修改頁面時依循，以維持一致的閱讀層級與品牌風格。',
    render: () => `
      ${card(`${h3('一、主題字體（依序套用）')}
        ${ol([`${code('ten-mincho')} Adobe Fonts <button type="button" id="goto-kit" class="text-accent underline">（已設定完成，Kit ID：qul7odk）</button>`, `${code('Shippori Mincho')} 用於遞補 ten-mincho 缺字及呈現粗體字`, `${code('Noto Serif TC')} 用於遞補繁體中文字元`, `${code('serif')} 系統預設備援字體（fallback）`])}`)}
      <div class="bg-surface rounded-2xl border border-stone p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="text-sm font-bold text-navy">二、互動式響應式字體預覽器</h3>
              <p class="text-xs text-muted">切換裝置斷點，檢視 Display、H1、H2、H3、Sub-L、Body 與 Caption 之尺寸比例。</p>
            </div>
            <div id="bp-switcher" class="inline-flex rounded-xl bg-sand p-1 border border-stone">
              <button type="button" data-bp="desktop" class="bp-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-accent text-white">Desktop ≥1024px</button>
              <button type="button" data-bp="tablet" class="bp-btn px-3 py-1.5 rounded-lg text-xs font-semibold text-slateInk">Tablet 768–1023px</button>
              <button type="button" data-bp="mobile" class="bp-btn px-3 py-1.5 rounded-lg text-xs font-semibold text-slateInk">Mobile &lt;768px</button>
            </div>
          </div>
          <div id="typo-specimen" class="rounded-xl border border-stone bg-cream p-6 space-y-2 transition-all"></div>
        </div>

        <!-- 完整對照表 -->
        <div class="bg-surface rounded-2xl border border-stone overflow-hidden">
          <div class="px-6 py-4 border-b border-stone">
            <h3 class="text-sm font-bold text-navy">三、字級對照表</h3>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="bg-sand/80 text-navy border-b border-stone text-xs">
                  <th class="px-4 py-3 font-semibold">階層</th>
                  <th class="px-4 py-3 font-semibold">Desktop (≥1024px)</th>
                  <th class="px-4 py-3 font-semibold">Tablet (768–1023px)</th>
                  <th class="px-4 py-3 font-semibold">Mobile (&lt;768px)</th>
                  <th class="px-4 py-3 font-semibold">建議使用場景</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-stone text-slateInk text-xs sm:text-sm">
                <tr class="hover:bg-accent/10 transition-colors"><td class="px-4 py-3 font-semibold text-navy">Display（主視覺）</td><td class="px-4 py-3 font-mono">64px</td><td class="px-4 py-3 font-mono">48px</td><td class="px-4 py-3 font-mono">36px</td><td class="px-4 py-3">品牌門面大標</td></tr>
                <tr class="hover:bg-accent/10 transition-colors"><td class="px-4 py-3 font-semibold text-navy">H1（頁面主標）</td><td class="px-4 py-3 font-mono">48px</td><td class="px-4 py-3 font-mono">38px</td><td class="px-4 py-3 font-mono">30px</td><td class="px-4 py-3">文章內頁大標</td></tr>
                <tr class="hover:bg-accent/10 transition-colors"><td class="px-4 py-3 font-semibold text-navy">H2（區塊標題）</td><td class="px-4 py-3 font-mono">36px</td><td class="px-4 py-3 font-mono">30px</td><td class="px-4 py-3 font-mono">26px</td><td class="px-4 py-3">區塊標題</td></tr>
                <tr class="hover:bg-accent/10 transition-colors"><td class="px-4 py-3 font-semibold text-navy">H3（卡片標題）</td><td class="px-4 py-3 font-mono">28px</td><td class="px-4 py-3 font-mono">26px</td><td class="px-4 py-3 font-mono">23px</td><td class="px-4 py-3">卡片標題</td></tr>
                <tr class="hover:bg-accent/10 transition-colors"><td class="px-4 py-3 font-semibold text-navy">Sub-L（引言/副標）</td><td class="px-4 py-3 font-mono">20px</td><td class="px-4 py-3 font-mono">18px</td><td class="px-4 py-3 font-mono">17px</td><td class="px-4 py-3">主標下方副標</td></tr>
                <tr class="hover:bg-accent/10 transition-colors"><td class="px-4 py-3 font-semibold text-navy">Body（正文）</td><td class="px-4 py-3 font-mono">18px</td><td class="px-4 py-3 font-mono">17px</td><td class="px-4 py-3 font-mono">16px</td><td class="px-4 py-3">卡片內文、文章段落、目錄列表</td></tr>
                <tr class="hover:bg-accent/10 transition-colors"><td class="px-4 py-3 font-semibold text-navy">Caption（輔助字）</td><td class="px-4 py-3 font-mono">15px</td><td class="px-4 py-3 font-mono">14px</td><td class="px-4 py-3 font-mono">13px</td><td class="px-4 py-3">小標籤、日期、圖說、按鈕</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="bg-surface rounded-2xl border border-stone p-6 space-y-2.5">
          <h3 class="text-sm font-bold text-navy">四、維護與編輯注意事項</h3>
          <ul class="text-sm text-slateInk space-y-2 list-disc list-inside leading-relaxed">
            <li><strong>優先使用系統預設階層：</strong>請選用 H1、H2、H3、Body 等系統階層，避免手動輸入固定像素值而影響響應式縮放。</li>
            <li><strong>手機版字體下限：</strong>如需手動調整手機版尺寸，Body 建議不小於 <code class="font-mono text-xs text-navy">15px–16px</code>。</li>
            <li><strong>場景與 SEO 結構：</strong>日期、標籤、圖說與按鈕統一使用 Caption；章節標題應依序使用 H2、H3，避免自 H1 直接跳至 H3。</li>
          </ul>
        </div>

      <details id="kit-guide" class="scroll-mt-20 bg-surface rounded-2xl border border-stone p-5 sm:p-6">
        <summary class="cursor-pointer text-sm font-bold text-navy">Adobe Fonts 字體專案移轉教學（目前已設定完成，無須操作）</summary>
        <div class="mt-4 space-y-4 text-sm text-slateInk leading-relaxed">
          <p>為確保字體授權合規，並避免開發帳號異動導致網站字體失效，網站使用的 Ten Mincho（貂明朝）網頁字體專案需由公司的 Adobe 帳號管理。</p>
          ${h3('Step 1. 登入 Adobe Fonts')}
          <p>使用公司維護網站或設計資產的 Adobe 帳號（需具有效的 Creative Cloud 訂閱）登入 ${link('https://fonts.adobe.com/', 'Adobe Fonts 官網')}。</p>
          ${h3('Step 2. 搜尋並新增字體至 Web Project')}
          ${ol(['搜尋 Ten Mincho（或中文「貂明朝」）', '點擊右上角「&lt;/&gt; Add to Web Project」'])}
          ${fig('images/font-1-add-to-project.jpg', '字體頁右上角的 Add to Web Project')}
          ${ol(['選擇建立新專案（Create a new project）', '專案名稱輸入便於辨識的名稱，例如 HealForward-Website', '勾選所有可用字重，再按「建立」'])}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 items-start">${fig('images/font-2-new-project.jpg', '建立新專案')}${fig('images/font-3-weights.jpg', '勾選字重')}</div>
          ${h3('Step 3. 取得並提供 Kit ID')}
          <p>建立完成後，畫面會顯示嵌入碼與 7 碼 Kit ID，複製整段程式碼回傳給開發端。</p>
          ${fig('images/font-4-embed-code.jpg', '嵌入碼畫面（圖中 Kit ID 為示範用）', 'max-w-md')}
          ${h3('注意事項')}
          <p>• <strong>授權權益：</strong>該 Adobe 帳號維持訂閱，網站即可持續顯示 Ten Mincho。<br>• <strong>安全性：</strong>只需提供公用 Kit ID，不需要提供帳號密碼。</p>
        </div>
      </details>`
  }
]};
