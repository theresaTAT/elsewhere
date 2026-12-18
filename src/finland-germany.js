/* IDs are stable because the checklist is included in local saves and JSON backups. */
const backpackRoute = 'trips/finland-germany';
const backpackSections = [
  ['貼身拉鏈袋', [
    ['passport','護照、居留卡（如有）、學生證'],
    ['wallet','手機、銀包、付款卡、少量歐元'],
    ['spare-card','後備付款卡，放另一個內袋'],
    ['bookings','離線車票／船票、住宿確認、地址及入住方法'],
    ['return','回程用嘅 KTH 領匙資料、寄存地點及聯絡資料'],
    ['essentials','紙巾、潤唇膏、搓手液、個人藥物／經期用品']
  ]],
  ['背囊頂層', [
    ['winter','冷帽、頸套、保暖手套'],
    ['night','首晚袋：從衣物袋抽出內褲、乾襪、睡衣，另放牙刷牙膏'],
    ['food','水樽、少量零食'],
    ['commute','耳機、尿袋、一條即用充電線'],
    ['sleep','眼罩、耳塞、震動鬧鐘／手錶及其充電線']
  ]],
  ['衣物袋', [
    ['tops','保暖底衫 2 件'],
    ['long-sleeves','長袖上衣 1–2 件'],
    ['leggings','保暖打底褲 1 條'],
    ['pants','替換長褲 1 條'],
    ['underwear','內褲 5 條、胸圍 2 個（按需要）'],
    ['socks','暖襪 3–4 對'],
    ['pyjamas','輕便睡衣 1 套'],
    ['wear','出發時著：厚外套、保暖中層、長褲、防水步行鞋']
  ]],
  ['電子與旅拍袋', [
    ['camera','Pocket 4、保護套'],
    ['camera-kit','記憶卡、後備卡、鏡頭布、防水袋'],
    ['charging','多口充電頭、歐規轉插、USB-C 線'],
    ['lightning','如帶 iPhone 14，加 Lightning 線'],
    ['liners','如要戴手套操作相機，帶薄觸屏手套']
  ]],
  ['梳洗與化妝袋', [
    ['wash','旅行裝洗頭水、沐浴露、止汗劑'],
    ['skin','面霜、防曬、卸妝、護手霜'],
    ['makeup','遮瑕／氣墊、眉筆、唇頰色、小鏡、髮圈']
  ]],
  ['Hostel 與洗衣袋', [
    ['lock','儲物櫃小鎖'],
    ['shower','浴室拖鞋、快乾毛巾（住宿冇包先帶）'],
    ['laundry','洗衣片、污衣袋、濕物拉鏈袋'],
    ['firstaid','膠布、防磨腳貼']
  ]],
  ['按行程選帶', [
    ['sauna','芬蘭桑拿／游泳：按場地安排帶泳衣、濕泳衣袋'],
    ['lapland','拉普蘭／極光：額外中層、厚連指手套、後備羊毛襪、暖包'],
    ['market','德國市集：摺疊購物袋、散紙包'],
    ['daybag','留低大背囊時用：輕便斜孭袋／日用袋']
  ]]
];

function backpackPage() {
  const packed = new Set(S.prefs.finlandGermanyChecked || []);
  const sections = backpackSections.map(([title, items]) => {
    const count = items.filter(([id]) => packed.has(id)).length;
    const rows = items.map(([id, name]) =>
      `<div class="tripPlace"><label class="kitRow"><input type="checkbox" value="${id}" data-change="backpackPacked" ${packed.has(id) ? 'checked' : ''}><span>${e(name)}</span></label><button type="button" class="packLocation" ${act('backpackSpot',id)}>${e(S.prefs.backpackSpots?.[id]||'放邊度')}</button></div>`
    ).join('');
    return `<section>${section(title, badge(count + ' / ' + items.length))}<div class="simpleList">${rows}</div></section>`;
  }).join('');
  return pagehead('','芬蘭・德國背囊','',btn('go','所有旅程','trips')) +
    '<p class="formNote">冬季 hostel 行程，按每 4–5 日洗一次衫預備。衣物數量已包括首晚袋。</p>' + sections;
}

function backpackLink() {
  return `<button class="quickCard qTrip" ${act('go',backpackRoute)}>${glyph('pack','blue')}<span class="rowLabel"><strong>芬蘭・德國背囊</strong><small>冬季旅行執袋清單</small></span>${navEnd}</button>`;
}

changes.backpackPacked = async input => {
  const id = input.value;
  const checked = input.checked;
  try {
    await change(draft => {
      const packed = new Set(draft.prefs.finlandGermanyChecked || []);
      if (checked) packed.add(id);
      else packed.delete(id);
      draft.prefs.finlandGermanyChecked = [...packed];
    });
    document.querySelector('[data-change="backpackPacked"][value="' + id + '"]')?.focus({preventScroll:true});
  } catch (error) {
    input.checked = !checked;
    throw error;
  }
};

actions.backpackSpot=id=>{
  const row=backpackSections.flatMap(([,items])=>items).find(([key])=>key===id);
  dialog(row[1],field('spot','放邊度',S.prefs.backpackSpots?.[id]||'','text','maxlength="80" placeholder="例如背囊前袋"'),f=>change(s=>{
    s.prefs.backpackSpots??={};
    s.prefs.backpackSpots[id]=pick('spot',f);
  }),'儲存位置');
};
