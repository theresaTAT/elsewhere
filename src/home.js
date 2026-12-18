
const glyph=(k,tone='blue')=>`<span aria-hidden="true" class="glyph ${tone}">${ic(k)}</span>`;
const toneFor=b=>({'背囊':'blue','隨身小袋':'peach','手提行李':'mint','寄艙行李':'purple','寄存箱':'peach','宿舍':'mint'}[b.type]||'blue');
const navEnd='<span class="disclosure" aria-hidden="true"></span>';
function luggageRow(b){
  const z=EW.bagStats(S,b.id);
  const subtitle=[isStored(b)?'已寄存':'',z.q?'已執 '+z.p+' / '+z.q+' 件':'未放入物品'].filter(Boolean).join(' · ');
  return `<button type="button" class="luggageRow" ${act('bag',b.id)}>${glyph(bagIcon(b.type),toneFor(b))}<span class="rowLabel"><strong>${e(b.name)}</strong><small>${subtitle}</small></span>${navEnd}</button>`;
}
actions.firstAudit=()=>{V.audit='first';V.auditB=null;go('audit')};
actions.kitCheck=()=>{const rows=EW.audit(S,EW_RULES.find(r=>r.id==='first'),portable()).filter(q=>!q.extra);
 dialog('核對首晚隨身袋',`<p class="formNote">實物已放入袋後，點一下確認。</p><div class="simpleList">${rows.map((r,j)=>{
 const placed=r.matches.map(it).filter(Boolean).flatMap(i=>i.alloc.filter(a=>portable().includes(a.bag)).map(a=>({i,a})));
 return `<div class="verifyLine">${glyph(r.p>=r.min?'check':'bag',r.p>=r.min?'mint':'blue')}<div class="rowLabel"><strong>${e(r.label)}</strong><small>${e(placed.map(x=>x.i.name+' · '+bag(x.a.bag).name).join('、')||'未分配')}</small></div>${r.p>=r.min?badge('已執好','green'):placed.length?btn('kitTick','已放入',String(j)):btn('kit','分袋')}</div>`}).join('')}</div>`)}
actions.kitTick=j=>{const rule=EW_RULES.find(r=>r.id==='first'),r=EW.audit(S,rule,portable()).filter(q=>!q.extra)[Number(j)];if(!r||r.p>=r.min)return;return change(s=>{let left=r.min-r.p;for(const id of r.matches){const i=s.items.find(x=>x.id===id);if(!i)continue;for(const a of i.alloc){if(!portable().includes(a.bag))continue;let add=Math.min(left,a.qty-a.packed);a.packed+=add;left-=add;if(add)i.own='已有';if(!left)return}}},()=>actions.kitCheck(),'')};
views.desk=()=>{
const items=S.items.filter(planned);
const n=items.length,done=items.filter(donePacking).length;
const a={n,done,title:n?(done===n?'全部執好！':'仲有 '+(n-done)+' 款未執'):'今日執邊個袋？',
 detail:'',action:'resumePack',cta:n&&done<n?'繼續執行李':'揀個袋'};
const bags=S.bags.filter(b=>['pack','checked','store'].includes(b.id));
return `<div class="homeHead"><div><div class="overline"><span class="locationPin">${ic('pin')}</span> 斯德哥爾摩交換</div><h1>出發準備</h1></div><button type="button" class="homeDate" aria-haspopup="dialog" ${act('homeDate')}>${ic('calendar')}<span>${S.prefs.arrival?e(S.prefs.arrival.replaceAll('-',' / ')):'抵達日期'}</span><span class="sr">，選擇日期</span></button></div>
<section class="hero focusHero"><div class="focusWords"><div class="taskTag">我的執袋進度</div><h2>${e(a.title)}</h2><div class="focusProgress"><div class="softCount"><b>${a.done}</b><span> / ${a.n}</span></div><div class="miniTrack" role="progressbar" aria-label="已選帶物品" aria-valuenow="${a.done}" aria-valuemin="0" aria-valuemax="${a.n}"><i style="width:${ratio(a.done,a.n)}%"></i></div><small>已執好</small></div><div class="focusActions">${btn(a.action,a.cta,'','primary')}</div></div><div class="bagStill" aria-hidden="true"></div></section>
<div class="packShortcuts">
<button ${act('resumePack')}><strong>${n-done}</strong>未執好</button>
<button ${act('go','shop')}><strong>${S.items.filter(i=>i.buy==='待購').length}</strong>未買</button>
<button ${act('suggestions')}><strong>${suggestions().length}</strong>容易遺漏</button></div>
<div class="deskColumns"><section class="bagBlock">${section('我的行李',link('go','全部行李','bags'))}<div class="simpleList">${bags.map(luggageRow).join('')}</div></section>
<section class="shortcutBlock">${section('旅程工具')}<div class="quickCards">${backpackLink()}
${navs.filter(([id])=>S.prefs.pins?.includes(id)).map(([id,title,icon])=>`<button class="quickCard" ${act('go',id)}>${glyph(icon)}<strong>${e(title)}</strong>${navEnd}</button>`).join('')}
<button class="quickCard" ${act('kit')}>${glyph('pouch','peach')}<strong>首晚用品</strong>${navEnd}</button>
<button class="quickCard" ${act('arrivalCard')}>${glyph('pin','mint')}<strong>抵達日離線卡</strong>${navEnd}</button></div></section></div>`;
};
actions.resumePack=()=>S.items.some(i=>planned(i)&&!donePacking(i))?actions.openList('已選帶'):go('bags');
function suggestions(){
  const chosen=S.items.filter(planned);
  const text=chosen.map(i=>i.name+' '+i.tags).join(' ');
  const ids=new Set();
  const pairs=[
    [/pocket ?4|相機|camera/i,['sdcard','datacable']],
    [/手機|iphone/i,['datacable','sparelead']],
    [/化妝|粉底|眼線|makeup/i,['remover']],
    [/青旅|hostel|耳塞|床頭/i,['lock','earplugs','slides']],
    [/泳衣|泳褲|swim/i,['wetbag']],
    [/隱形眼鏡|隱形眼球|contact lens/i,['glasses']]
  ];
  for(const [condition,extras] of pairs)if(condition.test(text))extras.forEach(id=>ids.add(id));
  if(S.trips.some(t=>t.stay==='青年旅舍'))['lock','earplugs','slides'].forEach(id=>ids.add(id));
  const candidates=S.items.slice();
  if(/iphone\s*14/i.test(text)&&!/lightning/i.test(text)){
    const cable=S.items.find(i=>/lightning/i.test(i.name))||EW.item({id:'extra-lightning',name:'Lightning 充電線',cat:'電子與攝影',tags:'charge'});
    if(!S.items.includes(cable))candidates.push(cable);
    ids.add(cable.id);
  }
  return candidates.filter(i=>ids.has(i.id)&&!planned(i)&&i.decision!=='不帶'&&!S.prefs.dismissed?.includes(i.id));
}
actions.suggestions=()=>{
  const rows=suggestions();
  dialog('容易遺漏',rows.map(i=>`<div class="itemrow"><div class="grow">${e(i.name)}</div>${btn('suggestAdd','加入',i.id,'primary')}${link('suggestSkip','略過',i.id)}</div>`).join('')||empty('暫時冇新建議')+btn('go','情境檢查','audit'));
};
actions.suggestAdd=id=>change(s=>{
  const item=s.items.find(i=>i.id===id);
  if(item)chooseItem(item);
  else s.items.unshift({...suggestions().find(i=>i.id===id),bring:true});
},actions.suggestions);
actions.suggestSkip=id=>change(s=>{(s.prefs.dismissed??=[]).push(id)},actions.suggestions);
