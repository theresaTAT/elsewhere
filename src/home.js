
const glyph=(k,tone='blue')=>`<span aria-hidden="true" class="glyph ${tone}">${ic(k)}</span>`;
const toneFor=b=>({'背囊':'blue','隨身小袋':'peach','手提行李':'mint','寄艙行李':'purple','寄存箱':'peach','宿舍':'mint'}[b.type]||'blue');
const navEnd='<span class="disclosure" aria-hidden="true"></span>';
function luggageRow(b){const z=EW.bagStats(S,b.id),over=z.remaining!==null&&z.remaining<0;
const complete=z.q>0&&z.p===z.q,sub=z.q?`已執 ${z.p} / ${z.q} 件`:'未放入物品';
let mass=over?'超出 '+kg(-z.remaining*1000):z.q||b.tare!==null?(z.unknown===z.q&&z.tareUnknown?'重量待填':(z.estimated||z.unknown||z.tareUnknown?'約 ':'')+kg(z.grams)):'';
return `<button type="button" class="luggageRow" ${act('bag',b.id)}>${glyph(bagIcon(b.type),toneFor(b))}<span class="rowLabel"><strong>${e(b.name)}</strong>${z.q?`<small class="${complete?'successText':''}">${e(sub)}</small>`:''}</span>${mass?`<span class="${over?'alertText':'rowMass'}">${e(mass)}</span>`:''}${navEnd}</button>`}
function nextTask(){
 const rows=EW.audit(S,EW_RULES.find(r=>r.id==='first'),portable()).filter(r=>!r.extra),n=rows.length,done=rows.filter(q=>q.p>=q.min).length,missing=rows.filter(q=>q.q<q.min);
 const base={done,n,stage:'第一晚隨身袋'};
 if(!portable().length)return {...base,title:'先加一個隨身袋',detail:'選擇下船時會留在身邊的行李。',action:'bagEdit',cta:'新增行李'};
 if(missing.length&&missing.some(q=>q.matches.length))return {...base,title:'首晚隨身袋',detail:'下船、領匙、入住，要用嘅嘢放埋一袋。',action:'kit',cta:missing.length===n?'揀選首晚用品':'分配餘下用品'};
 if(missing.length)return {...base,title:'補回清單欠缺的用品',detail:'有些必需品未有對應物品，打開清單便可查看。',action:'firstAudit',cta:'查看欠缺項目'};
 if(done<n)return {...base,title:'逐件放入隨身袋',detail:'用品已分好袋。放入實物後，逐項勾選。',action:'kitCheck',cta:'核對袋內物品'};
 if(!['已確認可入閘','已存放行李','已取回行李'].includes(S.prefs.storage))return {...base,title:'確認寄存安排',detail:'首晚用品已執好。查看入閘狀態和後備地點。',action:'arrivalCard',cta:'打開抵達卡'};
 return {...base,title:'首晚隨身袋已執好',detail:'出發前，隨時重看抵達當日的安排。',action:'arrivalCard',cta:'查看抵達安排'};
}
actions.firstAudit=()=>{V.audit='first';V.auditB=null;go('audit')};
actions.kitCheck=()=>{const rows=EW.audit(S,EW_RULES.find(r=>r.id==='first'),portable()).filter(q=>!q.extra);
 dialog('核對首晚隨身袋',`<p class="formNote">實物已放入袋後，點一下確認。</p><div class="simpleList">${rows.map((r,j)=>{
 const placed=r.matches.map(it).filter(Boolean).flatMap(i=>i.alloc.filter(a=>portable().includes(a.bag)).map(a=>({i,a})));
 return `<div class="verifyLine">${glyph(r.p>=r.min?'check':'bag',r.p>=r.min?'mint':'blue')}<div class="rowLabel"><strong>${e(r.label)}</strong><small>${e(placed.map(x=>x.i.name+' · '+bag(x.a.bag).name).join('、')||'未分配')}</small></div>${r.p>=r.min?badge('已執好','green'):placed.length?btn('kitTick','已放入',String(j)):btn('kit','分袋')}</div>`}).join('')}</div>`)}
actions.kitTick=j=>{const rule=EW_RULES.find(r=>r.id==='first'),r=EW.audit(S,rule,portable()).filter(q=>!q.extra)[Number(j)];if(!r||r.p>=r.min)return;return change(s=>{let left=r.min-r.p;for(const id of r.matches){const i=s.items.find(x=>x.id===id);if(!i)continue;for(const a of i.alloc){if(!portable().includes(a.bag))continue;let add=Math.min(left,a.qty-a.packed);a.packed+=add;left-=add;if(add)i.own='已有';if(!left)return}}},()=>actions.kitCheck(),'')};
views.desk=()=>{const a=nextTask(),bags=S.bags.slice().sort((x,y)=>Number(EW.bagStats(S,y.id).q>0)-Number(EW.bagStats(S,x.id).q>0)),shown=V.allBags?bags:bags.slice(0,3);
return `<div class="homeHead"><div><div class="overline"><span class="locationPin">${ic('pin')}</span> 斯德哥爾摩交換</div><h1>出發準備</h1></div><button type="button" class="homeDate" aria-haspopup="dialog" ${act('homeDate')}>${ic('calendar')}<span>${S.prefs.arrival?e(S.prefs.arrival.replaceAll('-',' / ')):'抵達日期'}</span><span class="sr">，選擇日期</span></button></div>
<section class="hero focusHero"><div class="focusWords"><div class="taskTag">${a.done===a.n?'首晚準備完成':'現在可以做'}</div><h2>${e(a.title)}</h2><p>${e(a.detail)}</p><div class="focusProgress"><div class="softCount"><b>${a.done}</b><span> / ${a.n}</span></div><div class="miniTrack" role="progressbar" aria-label="首晚必需品" aria-valuenow="${a.done}" aria-valuemin="0" aria-valuemax="${a.n}"><i style="width:${ratio(a.done,a.n)}%"></i></div><small>已執好</small></div><div class="focusActions">${btn(a.action,a.cta,'','primary')}</div></div><div class="bagStill" aria-hidden="true"></div></section>
<div class="deskColumns"><section class="bagBlock"><div class="sectionhead"><h2>我的行李</h2>${link('weighAll','重量總覽')}</div><div class="simpleList">${shown.map(luggageRow).join('')}${bags.length>3?`<button class="listFoot" ${act('toggleBags')} aria-expanded="${!!V.allBags}">${e(V.allBags?'收起其他位置':'查看全部 '+bags.length+' 個位置')}</button>`:''}</div>${link('bagEdit','＋ 新增行李位置')}</section>
<section class="shortcutBlock"><div class="sectionhead"><h2>旅程工具</h2></div><div class="quickCards">${backpackLink()}<button class="quickCard qArrival" ${act('arrivalCard')}>${glyph('pin','peach')}<span class="rowLabel"><strong>抵達日離線卡</strong><small>${e(S.prefs.storage)}</small></span>${navEnd}</button><button class="quickCard qTrip" ${act(S.trips.length?'go':'gen',S.trips.length?'trips':'')}>${glyph('trip','purple')}<span class="rowLabel"><strong>${e(S.trips.length?'我的旅程清單':'規劃週末短遊')}</strong><small>${e(S.trips.length?S.trips.at(-1).name:'按日數和住宿生成清單')}</small></span>${navEnd}</button></div></section></div>`};
actions.toggleBags=()=>{V.allBags=!V.allBags;draw();document.querySelector('[data-a=toggleBags]')?.focus({preventScroll:true})};

