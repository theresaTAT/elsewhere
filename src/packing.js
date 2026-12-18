
const bagIcon=t=>({'背囊':'pack','隨身小袋':'pouch','手提行李':'case','寄艙行李':'case','寄存箱':'box','宿舍':'home','其他':'bag'})[t]||'bag';
const portable=()=>S.bags.filter(b=>['背囊','隨身小袋','手提行李'].includes(b.type)).map(b=>b.id);
const pct=(p,q)=>`<div class="bar" aria-hidden="true"><i style="width:${ratio(p,q)}%"></i></div>`;
const allStats=()=>S.items.reduce((r,i)=>{r.assigned+=EW.allocated(i);r.packed+=EW.packed(i);return r},{assigned:0,packed:0});
function filterItems(){let dup=new Set(EW.duplicates(S));return S.items.filter(i=>(!V.q||[i.name,...i.alloc.map(locationLabel),itemCategory(i),i.cat,i.sub,i.note,i.tags,i.detail.brand,i.detail.shade].join(' ').toLocaleLowerCase().includes(V.q.toLocaleLowerCase()))&&(!V.cat||itemCategory(i)===V.cat)&&(!V.bag||i.alloc.some(a=>a.bag===V.bag))&&(!V.itemTag||EW.tag(i,V.itemTag))&&(!V.scope||({'已選帶':planned(i)&&!donePacking(i),'唔帶':i.decision==='不帶','未全分配':i.qty>EW.allocated(i),'已執好':EW.packed(i)===i.qty,'待執':EW.packed(i)<i.qty,'待購':i.buy==='待購','已擁有':i.own==='已有','可能重複':dup.has(i.id)})[V.scope]))}
const fi=(key,label,arr,v)=>`<select aria-label="${e(label)}" data-change="filter" data-key="${key}">${opts([['',label],...arr],v)}</select>`;

function inventoryFilters(){const count=[V.cat,V.scope,V.bag,V.itemTag].filter(Boolean).length;
 return `<div class="searchTools"><label class="searchBox">${ic('search')}<input type="search" aria-label="搜尋物品" id="searchInv" placeholder="搜尋物品、袋或位置" value="${e(V.q)}"></label><button class="btn ${count?'activeFilter':''}" ${act('filterOpen')}>${ic('filter')}篩選${count?' · '+count:''}</button></div>${count?`<div class="filterChips">${[V.cat,V.scope,bag(V.bag)?.name,V.itemTag].filter(Boolean).map(x=>badge(x)).join('')}${link('filterClear','清除篩選')}</div>`:''}`}
actions.selectMode=()=>{V.selecting=!V.selecting;if(!V.selecting){V.selection.clear();V.targetBag=''};draw()};
actions.filterOpen=()=>dialog('篩選物品',grid(select('cat','類別',[['','全部類別'],...Object.keys(itemCategories)],V.cat),select('scope','狀態',[['','全部狀態'],'已選帶','唔帶','未全分配','待執','已執好','待購','已擁有','可能重複'],V.scope),select('bag','位置',[['','全部位置'],...bagOpts()],V.bag)),f=>{for(const k of ['cat','scope','bag'])V[k]=pick(k,f);V.pg=0;closeD();draw()},'套用篩選');
actions.filterClear=()=>{V.cat=V.scope=V.bag=V.itemTag='';V.pg=0;draw()};


document.addEventListener('input',ev=>{if(ev.target.id==='searchInv'){V.q=ev.target.value;V.pg=0;$('#results').innerHTML=listResults()}});
changes.filter=t=>{V[t.dataset.key]=t.value;V.pg=0;draw()};actions.clearTag=()=>{V.itemTag='';draw()};
const bagOpts=()=>S.bags.map(b=>[b.id,b.name]);
actions.split=id=>{let i=it(id),left=i.qty-EW.allocated(i),available=[...(left?[['',`未分配（${left}）`]]:[]),...i.alloc.map(a=>[a.bag,`${bag(a.bag).name}（${a.qty}）`])];if(!i.alloc.length&&i.qty===1)return actions.move(id);dialog('分袋與執拾 · '+i.name,`<p class="hint">共有 ${i.qty} 件 · ${left} 件未分配。移動只會改變所選數量的位置。</p>${i.alloc.length?block('各袋已執件數',i.alloc.map(a=>`<div class="tick"><span>${e(bag(a.bag).name)} · ${a.packed}/${a.qty}</span>${btn('qtyPacked','修改件數',id+'|'+a.bag)}</div>`).join('')):''}${block('移動物品',grid(select('from','由哪裡移出',available,available[0]?.[0]),select('to','移至',[...bagOpts(),['','取消分配']],(V.targetBag&&V.targetBag!==available[0]?.[0]?V.targetBag:bagOpts().find(b=>b[0]!==available[0]?.[0])?.[0])||''),field('qty','移動件數',1,'number','min="1" step="1" required')))}`,f=>change(s=>EW.move(s.items.find(x=>x.id===id),pick('from',f),pick('to',f),nval('qty',f)),null,'已移動物品'),'移動')};
actions.qtyPacked=id=>{let [k,b]=id.split('|'),i=it(k),a=i.alloc.find(a=>a.bag===b);dialog('已執件數',field('qty',`${i.name} · ${bag(b).name}`,a.packed,'number',`required min="0" max="${a.qty}" step="1"`),f=>change(s=>{const j=s.items.find(i=>i.id===k),p=nval('qty',f);EW.assign(j,b,a.qty,p);if(p)j.own='已有'},()=>actions.split(k)))};
const itemCategories = {
  '文件與學習': ['證件與行政','校園與文具','退宿與回程'],
  '衣物與配件': ['冬衣與分層','穿搭與場合','內衣與貼身配件','修補與衣物保養'],
  '個人護理': ['化妝與妝容','護膚與卸妝','頭髮與造型','美甲與飾物','衛生與經期','健康與應急'],
  '電子與攝影': ['攝影與 Pocket 4','電子與電源'],
  '住宿與飲食': ['青旅與睡眠','宿舍與家居','煮食與亞洲食材'],
  '活動與其他': ['戶外與運動','社交、手作與手帳']
};
function itemCategory(item) {
  return Object.keys(itemCategories).find(key=>key===item.cat || itemCategories[key].includes(item.cat)) || '活動與其他';
}
actions.deleteSelected=()=>{
  const ids=[...V.selection];
  if(!ids.length)return;
  confirmD('刪除所選 '+ids.length+' 款物品？','相關分袋、旅程及造型連結亦會移除。',()=>change(s=>{
    for(const id of ids)EW.drop(s,id);
  },()=>{V.selection.clear();V.selecting=false;draw()},'已刪除 '+ids.length+' 款物品'),'確認刪除');
};
actions.deleteItem=id=>confirmD('刪除「'+it(id).name+'」？','這會一併移除各袋的分配、旅程清單及造型中對它的連結。',()=>change(s=>EW.drop(s,id),()=>{V.selection.delete(id);draw()}),'刪除物品');

actions.resetSearch=()=>{V.q='';actions.filterClear()};

const planned=i=>i.decision!=='不帶' && (i.bring || i.alloc.length>0);
const donePacking=i=>EW.packed(i)===i.qty;
const locationLabel=a=>[bag(a.bag)?.name,a.pocket].filter(Boolean).join(' · ');
const isStored=b=>b.type==='寄艙行李' && (b.stored??S.prefs.storage==='已存放行李');
const categories=Object.keys(itemCategories);

function changeCategory(i,cat){
  i.cat=cat;
  i.group=({'衣物與配件':'wear','個人護理':'beauty','電子與攝影':'camera'})[cat]||'general';
}
function guessCategory(name){
  const match=S.items.find(i=>i.name===name);
  if(match)return itemCategory(match);
  const patterns=[/護照|證件|卡片|票|筆記|文件|passport|ticket/i,/襪|褲|衣|衫|裙|鞋|帽|手套|圍巾|sock|shirt/i,/眼鏡|妝|霜|唇|牙|洗|護膚|藥|面膜|lens|cream/i,/手機|耳機|充電|尿袋|相機|記憶卡|轉插|線|iphone|usb|dji|pocket|cable/i,/枕|被|床|毛巾|鎖|耳塞|食|杯|水樽|零食|towel/i];
  return categories[patterns.findIndex(r=>r.test(name))]||categories.at(-1);
}
function chooseItem(i){
  i.bring=true;
  if(i.decision==='不帶')i.decision='香港帶';
}
function putIn(i,id,pocket=''){
  const packed=EW.packed(i);
  const old=i.alloc.find(a=>a.bag===id);
  i.alloc=[{bag:id,qty:i.qty,packed,pocket:pocket||old?.pocket||''}];
  chooseItem(i);
}
function addLines(s,text,destination){
  let count=0;
  for(const raw of text.split(/\r?\n/)){
    const line=raw.replace(/^\s*(?:[-*•☐]+|\d+[.)、])?\s*(?:\[ \])?\s*/,'').trim();
    if(!line)continue;
    const match=line.match(/^(.+?)\s*[x×*]\s*(\d+)\s*(?:件|對|條)?$/i);
    const name=(match?.[1]||line).trim(),qty=Number(match?.[2]||1);
    if(!Number.isSafeInteger(qty)||qty<1||name.length>160)throw Error('請檢查名稱及件數');
    const exact=s.items.find(i=>i.name===name&&!planned(i)&&!i.alloc.length);
    const i=exact||EW.item({name});
    i.qty=qty;
    if(!exact){changeCategory(i,guessCategory(name));s.items.unshift(i)}
    chooseItem(i);
    if(destination)putIn(i,destination);
    count++;
  }
  if(!count)throw Error('請輸入物品名稱');
}
function quickEntry(){
  return `<div class="quickEntry"><textarea id="addLines" rows="1" aria-label="加入物品" placeholder="加入物品或貼上清單，每行一款"></textarea>${btn('addLines','加入','','primary')}</div>`;
}
actions.addLines=async()=>{
  const text=$('#addLines').value;
  await change(s=>addLines(s,text,V.bag),()=>{
    V.q=V.cat=V.scope=V.itemTag='';
    draw();
    $('#addLines').focus({preventScroll:true});
  },'已加入');
};
document.addEventListener('keydown',ev=>{
  if(ev.target.id==='addLines'&&ev.key==='Enter'&&!ev.shiftKey&&!ev.isComposing){
    ev.preventDefault();
    if(!busy)actions.addLines().catch(fail);
  }
});
actions.item=id=>{
  if(!id)return dialog('快速加入',area('lines','每行一款，例如「暖襪 × 3」'),f=>change(s=>addLines(s,pick('lines',f),V.page==='items'?V.bag:'')),'加入');
  const i=it(id);
  const fields=grid(field('name','物品名稱',i.name,'text','required maxlength="160"'),
    select('cat','分類',categories,itemCategory(i)),field('qty','總件數',i.qty,'number','min="1" step="1" required'));
  const position=i.alloc.map(locationLabel).join('、')||'揀個袋';
  dialog('編輯物品',fields+`<div class="actions">${btn('move','放邊度 · '+position,id)}${btn('bring',planned(i)?'唔帶':'加入行李清單',id)}${btn('deleteItem','刪除此物品',id,'danger')}</div>`,f=>change(s=>{
    const x=s.items.find(row=>row.id===id);
    x.name=pick('name',f);
    if(!x.name)throw Error('請填寫物品名稱');
    const cat=pick('cat',f);
    if(cat!==itemCategory(x))changeCategory(x,cat);
    setQuantity(x,nval('qty',f));
  }));
};
function setQuantity(i,n){
  if(!Number.isSafeInteger(n)||n<1)throw Error('最少一件');
  if(i.alloc.length===1&&EW.allocated(i)===i.qty){
    const a=i.alloc[0];
    a.qty=n;
    a.packed=Math.min(n,a.packed);
  }
  if(EW.allocated(i)>n)throw Error('請先調整各袋件數');
  i.qty=n;
}
actions.quantity=id=>{
  const i=it(id);
  dialog(i.name,`<div class="stepper">${btn('step','−','-1')}${field('qty','件數',i.qty,'number','required min="1" step="1"')}${btn('step','＋','1')}</div>`,f=>change(s=>setQuantity(s.items.find(x=>x.id===id),nval('qty',f))));
};
actions.step=delta=>{
  const input=$('#form input[name=qty]');
  input.value=Math.max(1,Number(input.value)+Number(delta));
};
function placeItems(ids,pack=false){
  const one=ids.length===1?it(ids[0]):null;
  const current=one?.alloc.length===1?one.alloc[0]:null;
  const destinations=S.bags.slice().sort((a,b)=>Number(b.id===V.targetBag)-Number(a.id===V.targetBag));
  const locations=destinations.map(b=>`<button type="button" class="chooseBag" ${act('placeHere',b.id)}>${glyph(bagIcon(b.type),toneFor(b))}<b>${e(b.name)}</b>${current?.bag===b.id?ic('check'):navEnd}</button>`).join('');
  const pockets=one?.alloc.map(a=>field('spot_'+a.bag,bag(a.bag).name+' · 放邊格',a.pocket||'','text','maxlength="60" placeholder="例如前袋、左邊網袋"')).join('')||'';
  const details=one&&(one.alloc.length||one.qty>1)?`<div class="actions">${btn('split','分開幾個袋／移出',one.id)}</div>`:'';
  const warning=ids.some(id=>it(id).alloc.length)?'<p class="hint">揀新位置會將所選物品嘅全部件數移到同一個袋。</p>':'';
  dialog(one?one.name+' · 放邊度？':'放邊度？',(pockets||field('newPocket','放邊格（可略過）','','text','maxlength="60" placeholder="例如前袋，填完再揀袋"'))+warning+`<div class="simpleList">${locations}</div>`+details,
    pockets?f=>change(s=>{
      const i=s.items.find(x=>x.id===one.id);
      for(const a of i.alloc)a.pocket=pick('spot_'+a.bag,f);
    }):null,'儲存位置');
  actions.placeHere=dest=>change(s=>{
    for(const i of s.items.filter(i=>ids.includes(i.id))){
      putIn(i,dest,$('#form input[name=newPocket]')?.value?.trim()||'');
      if(pack)markPacked(i,true);
    }
  },()=>{
    if(V.selecting){
      V.selection.clear();
      V.selecting=false;
      if(V.targetBag)actions.bag(dest);else draw();
    }
  },pack?'已執好':'已放入'+bag(dest).name);
}
actions.move=id=>placeItems([id]);
actions.multi=()=>placeItems([...V.selection]);
function markPacked(i,value,dest=''){
  chooseItem(i);
  for(const a of i.alloc)if(!dest||a.bag===dest)a.packed=value?a.qty:0;
  if(value)i.own='已有';
}
function rowDone(i){
  const a=i.alloc.find(a=>a.bag===V.bag);
  return a?a.packed===a.qty:donePacking(i);
}
actions.tickItem=id=>{
  const item=it(id);
  if(!item.alloc.some(a=>a.bag===V.bag)&&EW.allocated(item)<item.qty){
    if(!item.alloc.length)return placeItems([id],true);
    return actions.split(id);
  }
  const done=rowDone(item);
  return change(s=>markPacked(s.items.find(i=>i.id===id),!done,V.bag),null,done?'已取消勾選':'已執好');
};
function leaveBehind(i){
  i.bring=false;
  i.decision='不帶';
  i.alloc=[];
}
actions.bring=id=>change(s=>{
  const i=s.items.find(x=>x.id===id);
  if(planned(i))leaveBehind(i);else chooseItem(i);
});
function inventoryRow(i){
  const done=rowDone(i);
  const selector=V.selecting?`<label class="selectHit"><input type="checkbox" data-change="sel" aria-label="選取${e(i.name)}" value="${e(i.id)}" ${V.selection.has(i.id)?'checked':''}></label>`:
    `<button class="tickCircle" aria-pressed="${done}" aria-label="執好${e(i.name)}" ${act('tickItem',i.id)}><span>${done?ic('check'):''}</span></button>`;
  const places=i.alloc.map(a=>locationLabel(a)+(i.alloc.length>1||a.qty<i.qty?' ×'+a.qty:'')).join('、');
  const status=i.decision==='不帶'?'唔帶':planned(i)?'已選帶 · '+itemCategory(i):itemCategory(i);
  return `<div class="packRow">${selector}<button class="packName" ${act(V.selecting?'selectRow':'item',i.id)}>${e(i.name)}<small>${e(status)}</small></button><button class="packQty" ${act('quantity',i.id)}>×${i.qty}</button><button class="packLocation" ${act('move',i.id)}>${e(places||'放邊度')}</button></div>`;
}
function selectionTools(){
  const n=V.selection.size;
  const tools=[['multi','分袋'],['packMany','執好'],['skipMany','唔帶'],['recategorize','分類'],['deleteSelected','刪除']];
  return `<div class="actions">${link('selectResults','全選結果')}${link('invertResults','反選')}${link('clearSelection','清空')}</div><div class="batchBar"><strong>已選 ${n} 款</strong>${tools.map(([a,t])=>`<button type="button" ${act(a)} ${n?'':'disabled'}>${t}</button>`).join('')}</div>`;
}
function listResults(){
  const rows=filterItems();
  const waiting=rows.filter(i=>!rowDone(i)),done=rows.filter(rowDone);
  const limit=V.showCount||25;
  return `<div class="resultHead"><h2>物品 <span>${rows.length}</span></h2>${btn('selectMode',V.selecting?'完成選取':'選取多款','','quiet')}</div>
  ${V.selecting?selectionTools():''}<div class="simpleList">${waiting.slice(0,limit).map(inventoryRow).join('')}</div>
  ${waiting.length>limit?btn('moreRows','再睇 '+Math.min(25,waiting.length-limit)+' 款'):''}
  ${done.length?`<details class="packedList" ${V.packedOpen?'open':''}><summary>已執好 · ${done.length}</summary>${done.map(inventoryRow).join('')}</details>`:''}
  ${rows.length?'':empty(V.bag?'可以直接喺上面加入物品，或者從物品庫揀選。':'暫時未有物品')}`;
}
document.addEventListener('toggle',ev=>{if(ev.target.matches?.('.packedList'))V.packedOpen=ev.target.open},true);
actions.moreRows=()=>{V.showCount=(V.showCount||25)+25;draw()};
function refreshSelection(){
  $('#results').innerHTML=listResults();
}
actions.selectRow=id=>{
  if(V.selection.has(id))V.selection.delete(id);else V.selection.add(id);
  refreshSelection();
};
changes.sel=t=>actions.selectRow(t.value);
actions.selectResults=()=>{for(const i of filterItems())V.selection.add(i.id);refreshSelection()};
actions.invertResults=()=>{
  for(const i of filterItems()){
    if(V.selection.has(i.id))V.selection.delete(i.id);else V.selection.add(i.id);
  }
  refreshSelection();
};
actions.clearSelection=()=>{V.selection.clear();refreshSelection()};
function batchChange(fn){
  return change(s=>{
    for(const i of s.items)if(V.selection.has(i.id))fn(i);
  },()=>{V.selection.clear();V.selecting=false;draw()});
}
actions.skipMany=()=>batchChange(leaveBehind);
actions.packMany=()=>{
  const missing=[...V.selection].filter(id=>!it(id).alloc.some(a=>a.bag===V.bag)&&EW.allocated(it(id))<it(id).qty);
  if(!missing.length)return batchChange(i=>markPacked(i,true,V.bag));
  dialog('未分袋嘅物品放邊度？',select('bag','剩餘件數放入',bagOpts(),V.bag),f=>batchChange(i=>{
    const left=i.qty-EW.allocated(i);
    if(left)EW.move(i,'',pick('bag',f),left);
    markPacked(i,true);
  }),'分袋並執好');
};
actions.recategorize=()=>dialog('更改分類',select('cat','分類',categories),f=>batchChange(i=>changeCategory(i,pick('cat',f))));
actions.bagEdit=id=>{
  const b=bag(id)||{name:'',type:'其他'};
  const types=EW.bagTypes.filter(t=>t!=='寄存箱'||b.type===t);
  dialog(id?'編輯行李':'新增行李',grid(field('name','名稱',b.name,'text','required maxlength="100"'),select('type','類型',types,b.type)),f=>change(s=>{
    const name=pick('name',f),type=pick('type',f);
    if(!name)throw Error('請填寫名稱');
    if(id)Object.assign(s.bags.find(x=>x.id===id),{name,type});
    else s.bags.push({id:EW.uid(),name,type,limit:null,tare:null});
  }));
};
actions.openList=(scope='',dest='')=>{
  Object.assign(V,{bag:dest,q:'',cat:'',scope,itemTag:'',showCount:25,selecting:false,targetBag:''});
  go('items');
};
actions.allItems=()=>actions.openList();
actions.bag=id=>actions.openList('',id);
actions.bagItems=id=>{
  actions.openList();
  V.targetBag=id;
  V.selecting=true;
  draw();
};
actions.storeBag=id=>change(s=>{
  const b=s.bags.find(x=>x.id===id);
  b.stored=!isStored(b);
});
views.bags=()=>pagehead('','行李','',btn('bagEdit','新增行李','','primary','plus'))+
  '<div class="simpleList">'+S.bags.map(luggageRow).join('')+'</div>';
views.items=()=>{
  const b=bag(V.bag);
  const controls=b?'<div class="actions">'+link('bagItems','從物品庫揀',b.id)+link('bagEdit','編輯',b.id)+
    (b.type==='寄艙行李'?link('storeBag',isStored(b)?'已取回':'標記已寄存',b.id):'')+'</div>':'';
  return pagehead('',b?.name||'物品庫','',b?btn('allItems','全部物品'):btn('go','我的行李','bags'))+
    controls+quickEntry()+inventoryFilters()+'<div id="results">'+listResults()+'</div>';
};
