// 章節群組：影音元件
const GROUP_MEDIA = { group: '影音元件', chapters: [
  {
    id: 'podcast',
    title: '新增 Podcast 集數',
    subtitle: '於後台新增節目集數，供訪客直接於網站收聽。本章說明各欄位填寫方式及音檔網址的取得方法。',
    render: () => `
      ${card(`${h3('一、欄位填寫說明')}
        ${ol([
          `${code('Item name or URL')} 後台識別名稱，依序建立：podcast-01、podcast-02`,
          `${code('num')} 集數序號：1、2、3`,
          `${code('artwork')} 單集封面圖（建議 WebP）`,
          `${code('title')} 完整單集標題`,
          `${code('channel')} 節目頻道名稱`,
          `${code('desc')} 簡介或訪談摘要`,
          `${code('audio_url')} 音檔直接播放網址。如無現成網址，請參閱 <button type="button" id="goto-rss" class="text-accent underline">自 RSS 取得音檔網址 ↓</button>`,
          `${code('duration')} 總時長，格式 時:分:秒`,
          `${code('seconds')} 總秒數（用下方工具換算）`
        ])}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 items-start">${fig('images/podcast-fields-1.jpg', '後台畫面：名稱、序號、封面、標題、頻道')}${fig('images/podcast-fields-2.jpg', '後台畫面：簡介、音檔網址、時長、秒數')}</div>`)}
      ${card(`${h3('二、時長換算秒數')}
        <div class="flex flex-wrap items-end gap-2">
          ${[['dur-h', '時', 1], ['dur-m', '分', 19], ['dur-s', '秒', 53]].map(([id, label, v], i) => `${i ? '<span class="pb-2 text-xl font-bold">:</span>' : ''}<label class="text-xs">${label}<input id="${id}" type="number" min="0" ${i ? 'max="59"' : ''} value="${v}" inputmode="numeric" class="block w-20 px-3 py-2 rounded-xl border border-stone bg-cream font-mono text-base text-navy" /></label>`).join('')}
        </div>
        <div class="flex flex-wrap gap-2 text-xs"><span class="self-center">點選即可複製秒數：</span><button type="button" id="out-seconds" class="font-mono px-3 py-1.5 rounded-full border-2 border-accent"></button></div>`)}
      <div id="rss-guide" class="scroll-mt-20 space-y-5">
        ${card(`${h3('三、從 RSS 取得音檔網址')}
          <p><strong>Step 1.</strong> 在 Firstory、SoundOn、Apple Podcasts 或 Spotify 創作者後台找到頻道的 RSS Feed 網址。</p>${fig('images/podcast-rss-icon.jpg', '平台上的 RSS 圖示')}
          <p><strong>Step 2.</strong> 以瀏覽器開啟 RSS 網址，即可檢視 XML 資料。</p>${fig('images/podcast-rss-xml.jpg', 'RSS XML 畫面')}
          <p><strong>Step 3.</strong> 搜尋該集標題以定位其 ${code('&lt;item&gt;')} 區塊，複製 ${code('&lt;enclosure url="..."&gt;')} 引號內的完整網址，貼到 audio_url。</p>${fig('images/podcast-rss-enclosure.jpg', 'enclosure 的 url')}`)}
      </div>`
  }
]};
