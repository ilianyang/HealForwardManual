// ───── 動態步驟教學設定 ─────
// 更換圖片：以相同檔名覆蓋 images 資料夾中的檔案即可。
// 若按鈕位置不同，請調整 box: [左, 上, 寬, 高]（單位為圖片的百分比）。
// 於網址的 .html 後面加上 ?edit 開啟本頁，可直接在教學圖片上拖曳框選，座標會自動複製。
const TOURS = {
  upload: [
    { img: "images/upload-1-cms.jpg", box: [0.3, 39.3, 3.2, 7.2], text: "點選左側選單「CMS」" },
    { img: "images/upload-2-media-manager.jpg", box: [4.5, 36.4, 9, 4.4], text: "點選「Media Manager」" },
    { img: "images/upload-3-folder.jpg", box: [41, 27.5, 8.6, 18.5], text: "開啟目標資料夾，例如「INWARD QUESTIONS」" },
    { img: "images/upload-4-subfolder.jpg", box: [22.7, 22.5, 8.5, 18.5], text: "開啟子資料夾，例如「work」" },
    { img: "images/upload-5a-before.jpg", box: [55.3, 22.7, 40.5, 31.5], text: "在電腦中按住滑鼠拖曳，框選欲上傳的圖片（本例為 8 個檔案）", marquee: [54.3, 29, 41.1, 20], after: "images/upload-5-selected.jpg", key: "已選取 8 個檔案" },
    { img: "images/upload-5-selected.jpg", box: [22, 21, 18, 45], text: "將圖片拖曳至 Media Manager 視窗中", drag: "8 個檔案" },
    { img: "images/upload-7-close.jpg", box: [56.5, 65.2, 6.2, 4.4], text: "等待檔案上傳完成後，點選右下角「Close」" },
    { img: "images/upload-7-done.jpg", box: [63.4, 0.5, 33.7, 12.5], text: "出現「Your files have been uploaded」即完成" },
  ],
  path: [
    { img: "images/url-1-select.jpg", box: [50.5, 34.8, 8.4, 11.8], text: "於 Media Manager 選取圖片" },
    { img: "images/url-2-name.jpg", box: [72.5, 49.8, 9, 2.4], text: "點選右側「Name:」旁的檔案名稱" },
    { img: "images/url-3-address.jpg", box: [11.3, 5.7, 29, 3.2], text: "於新分頁點選網址列，選取完整網址" },
    { img: "images/url-4-copy.jpg", box: [19.6, 28.7, 24.5, 3.2], text: "按右鍵選擇「Copy」，即取得圖片路徑", key: "Ctrl + C" },
  ],
  html: [
    { img: "images/card-1-manage-html.jpg", box: [53, 30, 39.5, 60], text: "點選信封物件" },
    { img: "images/card-1-manage-html.jpg", box: [54.6, 23.8, 7.2, 3.8], text: "點選「Manage HTML」" },
    { img: "images/card-2-editor.jpg", box: [30.4, 33, 45, 48], text: "找到 window.DB_DATA，確認要新增的主題" },
    { img: "images/card-3-line-end.jpg", box: [45, 65, 18, 3.2], text: "在該主題最後一行結尾加上半形逗號，按 Enter 換行", key: ", ＋ Enter" },
    { img: "images/card-4-new-line.jpg", box: [34, 66.8, 40, 3], text: "於新的空白行按右鍵" },
    { img: "images/card-5-paste.jpg", box: [48, 28, 16.5, 3.4], text: "選擇「Paste」貼上卡片程式碼", key: "Ctrl + V" },
    { img: "images/card-6-update.jpg", box: [70.5, 84, 5.8, 4.4], text: "點選「Update」" },
    { img: "images/card-7-close.jpg", box: [74.9, 5.8, 1.9, 3.8], text: "按右上角「×」關閉視窗" },
  ],
  alt: [
    { img: "images/alt-1-image.jpg", box: [42.4, 15.7, 53.5, 81], text: "於編輯器點選圖片本身" },
    { img: "images/alt-1-image.jpg", box: [51.4, 10.1, 11.3, 5.8], text: "點選工具列的「Manage image」" },
    { img: "images/alt-1-image.jpg", box: [4.2, 76, 33, 15.4], text: "於「Image alt text tag」欄位以一句話描述圖片內容", type: {"text": "紐約藝術治療師 Patty Chiang 個人形象照", "left": 5.6, "top": 82.4, "width": 28}, cursor: [30, 88.5] },
  ],
  kwnew: [
    { img: "images/tag-kw-1-button.jpg", box: [5.4, 57, 21.4, 22], text: "於文章下方的關鍵字區塊，點選任一個關鍵字按鈕" },
    { img: "images/tag-kw-1-button.jpg", box: [66, 35, 3.6, 10], text: "點選複製圖示，複製一個按鈕" },
    { img: "images/tag-kw-1-button.jpg", box: [80.6, 35, 3.8, 10], text: "選取複製出的按鈕，點選「⋯」（More actions）" },
    { img: "images/tag-kw-2-menu.jpg", box: [55.6, 39.4, 30.6, 11], text: "選擇「Edit HTML/CSS」" },
    { img: "images/tag-kw-3-html.jpg", box: [25.5, 34, 42.6, 4.3], text: "修改 href：等號後填入關鍵字名稱，空格寫成 %20" },
    { img: "images/tag-kw-3-html.jpg", box: [82, 88.2, 16.2, 8.4], text: "點選「Update」" },
    { img: "images/tag-kw-1-button.jpg", box: [9.6, 34.5, 15.6, 11], text: "點選「Manage button」，修改「Text on button」欄位" },
  ],
  tags: [
    { img: "images/tag-1-blog.jpg", box: [0.2, 59, 4.4, 8.4], text: "點選左側選單「Blog」" },
    { img: "images/tag-1-blog.jpg", box: [91.4, 48.4, 3.4, 5.7], text: "於目標文章右側點選設定圖示（Settings）" },
    { img: "images/tag-2-post-tags.jpg", box: [45.5, 12.3, 9.2, 4.2], text: "切換至「Post details」分頁" },
    { img: "images/tag-2-post-tags.jpg", box: [0.4, 60, 66.3, 15.6], text: "於「Post tags」欄位輸入標籤，按 Enter 建立", key: "Enter" },
  ],
};
