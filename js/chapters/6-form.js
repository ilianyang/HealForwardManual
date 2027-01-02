// 章節群組：聯絡表單
const FORM_TOUR = [
  { img: 'images/form-1-preview.jpg',   box: [84.7, 2, 5, 3.5],        text: '點選右上角「Preview」進入預覽' },
  { img: 'images/form-2-category.jpg',  box: [52, 40.6, 18.7, 13.6],   text: '點選需要調整的類別（例如「藝術治療」）' },
  { img: 'images/form-3-next.jpg',      box: [80, 73.5, 9.8, 5.6],     text: '點選「下一步」，進入要調整的表單步驟' },
  { img: 'images/form-4-back.jpg',      box: [96.5, 1.7, 2.6, 3.6],    text: '點選右上角「×」返回編輯器，畫面會停留在該步驟' },
  { img: 'images/form-5-question.jpg',  box: [54.2, 42.8, 27.6, 10.4], text: '點選要修改的欄位' },
  { img: 'images/form-6-content.jpg',   box: [55.3, 37.3, 6.6, 4.2],   text: '點選工具列的「Content」' },
  { img: 'images/form-7-panel.jpg',     box: [76.8, 33, 20.4, 32],     text: '修改欄位標題、選項或必填設定' },
  { img: 'images/form-7-panel.jpg',     box: [96.4, 20.2, 2.4, 3.6],   text: '點選「×」關閉面板' },
  { img: 'images/form-8-republish.jpg', box: [90, 1.6, 6, 3.8],        text: '點選「Republish」重新發布' },
];

const GROUP_FORM = { group: '聯絡表單', chapters: [
  {
    id: 'contact-form',
    title: '編輯表單步驟',
    subtitle: '調整聯絡表單第二步驟以後的內容。',
    render: () => {
      TOURS.form = FORM_TOUR;
      return `
      ${card(`${h3('操作步驟')}<div class="tour" data-tour="form"></div>
        ${ol([
          '點選「Preview」進入預覽',
          '點選需要調整的類別，再點選「下一步」',
          '點選右上角「×」返回編輯器，畫面會停留在該步驟',
          '點選要修改的欄位，再點選「Content」',
          '修改欄位標題（Field title）、選項（Add option 可新增）或必填設定（Required field），完成後關閉面板',
          '點選「Republish」重新發布，並實際操作表單確認'
        ])}`)}`;
    }
  }
] };
