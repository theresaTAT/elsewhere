
'use strict';
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)];
const esc=x=>String(x??'').replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
const icons={home:'M3 11 12 4l9 7 M6 10v10h12V10 M10 20v-6h4v6',bag:'M6 9h12a2 2 0 0 1 2 2v9H4v-9a2 2 0 0 1 2-2z M8 9V7a4 4 0 0 1 8 0v2 M8 13h8',list:'M9 6h12 M9 12h12 M9 18h12 M3 6l1 1 2-3 M3 12l1 1 2-3 M3 18l1 1 2-3',audit:'m12 2 8 4v6c0 5-5 8-8 10-3-2-8-5-8-10V6z M8 12l3 3 5-6',trip:'m3 5 6-2 6 3 6-2v15l-6 2-6-3-6 2z M9 3v15 M15 6v15',ward:'M10 6a2 2 0 1 1 4 0c0 2-2 2-2 4v1l9 6q1 2-1 2H4q-2 0-1-2l9-6',beauty:'M7 21h7v-9H7z M8 12V6l5-3v9 M17 21h3v-6h-3z',shop:'M4 8h16l-1 13H5z M8 9V6a4 4 0 0 1 8 0v3',coin:'M3 7h17v13H3z M4 7V5l13-3v5 M15 12h6v4h-6z',life:'M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3z M12 7v13',cam:'M3 7h4l2-3h6l2 3h4v13H3z M15 13a3 3 0 1 1-6 0 3 3 0 0 1 6 0',more:'M3 6h18 M3 12h18 M3 18h18',settings:'M4 6h16 M4 12h16 M4 18h16 M8 3v6 M16 9v6 M10 15v6',plus:'M12 4v16 M4 12h16',check:'m4 12 5 5L20 6',close:'m5 5 14 14 M19 5 5 19',cloud:'M3 16a5 5 0 0 1 4-5 6 6 0 0 1 12-1 4 4 0 0 1 0 8H5 M9 13l2 2 4-4',book:'M5 3h14v18H5z M8 7h8 M8 11h6',compass:'M12 2a10 10 0 1 0 .1 0 M16 7l-3 7-6 3 3-7z',box:'M3 7l9-4 9 4-9 4z M3 7v11l9 4 9-4V7 M12 11v11',pack:'M7 7V5a5 5 0 0 1 10 0v2 M6 7h12l2 4v10H4V11z M7 14h10v4H7z',case:'M4 7h16v13H4z M9 7V4h6v3 M7 20v2 M17 20v2 M8 10v7 M16 10v7',pouch:'m2 9 4-3h12l4 4-4 9H6z M5 10h13',pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13z M14 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0',edit:'m4 16 11-11 4 4L8 20l-5 1z M13 7l4 4',sun:'M12 1v3 M12 20v3 M1 12h3 M20 12h3 M5 5l2 2 M17 17l2 2 M5 19l2-2 M17 7l2-2 M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',star:'m12 2 2.8 6.5 7.2.6-5.5 4.7 1.7 7-6.2-3.8-6.2 3.8 1.7-7L2 9l7.2-.5z'};
Object.assign(icons,{calendar:'M4 5h16v16H4z M4 10h16 M8 3v4 M16 3v4 M8 14h2 M14 14h2',device:'M6 4h12v12H6z M3 20h18 M10 10l2 2 3-4',search:'M15.5 15.5 21 21 M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0',filter:'M3 5h18 M6 12h12 M9 19h6',choice:'M4 4h16v16H4z M7 12l3 3 6-7'});
const ic=k=>`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]||icons.book}"/></svg>`;
const logo=`<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><rect x="2" y="2" width="36" height="36" rx="11" stroke="currentColor"/><path d="M7 25l9-15 6 10 4-6 7 11H7zm0 5c5-3 8 3 13 0s7 3 13 0" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
const navs=[['desk','出發準備','home'],['items','物品庫','list'],['audit','情境檢查','audit'],['trips','旅程清單','trip'],['ward','衣櫥與美妝','ward'],['shop','採購與記帳','shop'],['life','交換生活','life'],['photo','旅拍與回憶','cam'],['settings','資料與設定','settings'],['bags','行李','bag']];
let S, V={page:'desk',q:'',cat:'',scope:'',bag:'',pg:0,audit:'first',auditB:null,trip:'',ward:'wear',shop:'採購',life:'全部',photo:'全部',selection:new Set(),studioFilter:'',itemTag:''}, busy=false,formFn=null,timer,focusBack,openView,dbFailed=false;
const actions={},changes={},views={};
const e=esc,attr=(k,v)=>` ${k}="${e(v)}"`,act=(a,id='')=>`${attr('data-a',a)}${attr('data-id',id)}`;
const btn=(a,t,id='',cls='',icon='')=>`<button type="button" class="btn ${cls}" ${act(a,id)}>${icon?ic(icon):''}${e(t)}</button>`;
const link=(a,t,id='')=>`<button type="button" class="linkbtn" ${act(a,id)}>${e(t)}</button>`;
const badge=(t,cl='')=>`<span class="badge ${cl}">${e(t)}</span>`;
const pagehead=(en,title,note,cta='')=>`<div class="pagehead"><div class="titleLine"><span class="moduleMark" aria-hidden="true">${ic(navs.find(n=>n[0]===V.page)?.[2]||'book')}</span><h1>${e(title)}</h1></div>${cta}</div>`;
const section=(title,side='')=>`<div class="sectionhead"><h2>${e(title)}</h2>${side}</div>`;
const empty=t=>`<div class="empty">${e(t)}</div>`;
const option=(v,label,sel)=>`<option value="${e(v)}"${v===sel?' selected':''}>${e(label)}</option>`;
const opts=(arr,v)=>arr.map(x=>Array.isArray(x)?option(x[0],x[1],v):option(x,x,v)).join('');
const field=(name,title,val='',type='text',extra='')=>type==='date'?softDateField(name,title,val,extra):`<label class="field">${e(title)}<input name="${e(name)}" type="${type}" value="${e(val)}" ${extra}></label>`;
const select=(name,title,arr,v)=>`<label class="field">${e(title)}<select name="${e(name)}">${opts(arr,v)}</select></label>`;
const area=(n,l,v='')=>`<label class="field wide">${e(l)}<textarea name="${e(n)}">${e(v)}</textarea></label>`;
const checks=(n,arr,vals=[])=>`<div class="choicegrid">${arr.map(([k,l])=>`<label class="check"><input type="checkbox" name="${e(n)}" value="${e(k)}" ${vals.includes(k)?'checked':''}>${e(l)}</label>`).join('')}</div>`;
const grid=(...s)=>`<div class="fieldgrid">${s.join('')}</div>`, block=(title,body)=>`<section class="fieldgroup"><h3>${e(title)}</h3>${body}</section>`,details=(title,body)=>`<details><summary>${e(title)}</summary>${body}</details>`;
const pick=(n,f)=>f.get(n)?.toString().trim()||'', nval=(n,f)=>pick(n,f)===''?null:Number(pick(n,f)), today=()=>{let d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const kg=g=>Number((g/1000).toFixed(3)).toLocaleString('zh-HK',{maximumFractionDigits:3})+' kg', ratio=(a,b)=>b?Math.round(a/b*100):0;
const it=id=>S.items.find(i=>i.id===id),bag=id=>S.bags.find(b=>b.id===id),trip=id=>S.trips.find(t=>t.id===id),uniq=xs=>[...new Set(xs)];
function toast(t){clearTimeout(timer);$('#toast').textContent=t;$('#toast').className='on';timer=setTimeout(()=>$('#toast').className='',3700)}
function closeD(){if($('#modal').open)$('#modal').close();formFn=null}
function dialog(title,body,fn=null,submit='儲存'){const d=$('#modal');if(!d.open)focusBack=document.activeElement;d.innerHTML=`<form id="form"><header class="dtop"><h2 id="dtitle">${e(title)}</h2><button class="iconbtn" type="button" aria-label="關閉" data-a="close">${ic('close')}</button></header><div class="dbody">${body}</div><div class="error" role="alert" id="err"></div>${fn?`<div class="dfoot">${btn('close','取消')}<button class="btn primary" type="submit">${e(submit)}</button></div>`:''}</form>`;d.setAttribute('aria-labelledby','dtitle');formFn=fn;if(!d.open)d.showModal();d.scrollTop=0;}
function confirmD(title,msg,cb,ok='確定'){dialog(title,`<p>${e(msg)}</p>`,async()=>{await cb()},ok)}
function fail(err){const m=err.message||String(err);if($('#modal').open&&$('#err')){const el=$('#err');el.textContent=m;el.scrollIntoView({block:'nearest'})}else toast(m)}
async function change(fn,after,msg=''){if(busy)throw Error('正在儲存，請稍後。');busy=true;try{const draft=EW.copy(S);await fn(draft);await EW_STORE.save(draft);const previous=S;S=draft;closeD();draw();if(after)after();if(msg)toast(msg);if(V.page==='items'||V.page==='bags'||V.backpack)offerUndo(previous,msg)}finally{busy=false}}
function go(route,record=true){V.backpack=route===backpackRoute;let p=V.backpack?'trips':route;if(!navs.some(n=>n[0]===p))p='desk';closeD();if(V.page==='items'&&p!=='items'){V.selecting=false;V.targetBag=''}V.page=p;V.selection.clear();if(record&&location.hash!=='#'+route)history.pushState(null,'','#'+route);draw();window.scrollTo(0,0);$('#main').focus({preventScroll:true})}
window.addEventListener('popstate',()=>{if(S)go(location.hash.slice(1)||'desk',false)});
function draw(){if(!S)return;const page=navs.find(n=>n[0]===V.page)||navs[0];document.documentElement.dataset.theme=S.prefs.theme==='auto'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):S.prefs.theme;document.documentElement.dataset.textsize=S.prefs.textSize==='large'?'large':'standard';document.querySelector('meta[name=theme-color]').content=document.documentElement.dataset.theme==='dark'?'#252329':'#fff7df';document.body.dataset.page=V.page;document.title=page[1]+' · Elsewhere';
 const navrow=n=>`<button ${act('go',n[0])} class="${V.page===n[0]?'on':''}" ${V.page===n[0]?'aria-current="page"':''}>${ic(n[2])}${e(n[1])}</button>`;
 $('#rail').innerHTML=`<div class="logo"><span class="brandStamp">${logo}</span>Elsewhere</div><div class="rail-label">行前準備</div><nav class="railnav" aria-label="行前準備">${[navs[0],navs[1],navs[9],navs[2],navs[3]].map(navrow).join('')}</nav><div class="rail-label">交換日常</div><nav class="railnav" aria-label="交換日常">${navs.slice(4,8).map(navrow).join('')}</nav><div class="railFoot"><div class="railnav">${navrow(navs[8])}</div></div>`;
 $('#bar').innerHTML=`<div class="desktopTrail"><span>我的旅行手帳</span><i>/</i><b>${e(page[1])}</b></div><div class="mobileBrand"><span class="brandStamp">${logo}</span>Elsewhere</div><button class="deviceBtn" ${act('go','settings')} aria-label="本機手記，打開資料與設定">${ic('device')}<span>本機手記</span></button>`;
 $('#mobile').innerHTML=[['desk','首頁','home'],['items','物品','list'],['bags','行李','bag'],['more','更多','more']].map(([p,t,k])=>{let on=V.page===p||p==='more'&&!['desk','items','bags'].includes(V.page);return `<button ${act(p==='more'?'more':'go',p)} class="${on?'on':''}" ${on?'aria-current="page"':''}><span>${ic(k)}</span>${e(t)}</button>`}).join('');
 $('#main').innerHTML=(views[V.page]||views.desk)();
}
actions.go=go;actions.close=closeD;actions.more=()=>dialog('更多',navs.slice(2,9).map(([id,title,icon])=>
   `<div class="moreLine"><button class="menurow" ${act('go',id)}>${ic(icon)}${e(title)}</button>${btn('pinTool',S.prefs.pins?.includes(id)?'取消置頂':'置頂',id,'quiet')}</div>`).join(''));
actions.pinTool=id=>change(s=>{
  const pins=new Set(s.prefs.pins||[]);
  if(pins.has(id))pins.delete(id);else pins.add(id);
  s.prefs.pins=[...pins];
},actions.more);
let undoState;
function offerUndo(previous,msg){
  undoState={previous,current:S};
  const finished=S.bags.find(b=>{
    const now=EW.bagStats(S,b.id);
    const before=EW.bagStats(previous,b.id);
    return now.q>0&&now.q===now.p&&now.p>before.p;
  });
  toast(finished?finished.name+' 執好啦！':msg||'已儲存');
  if(finished)$('#toast').classList.add('packComplete');
  $('#toast').insertAdjacentHTML('beforeend',link('undoPack','Undo'));
}
actions.undoPack=async()=>{
  if(undoState?.current!==S)return;
  const previous=undoState.previous;
  await change(s=>Object.assign(s,previous),()=>{V.selection.clear();draw()});
  undoState=null;
  toast('已復原');
};
function download(name,data,type){const u=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}
function safeURL(u){try{let x=new URL(u);return ['https:','http:'].includes(x.protocol)?x.href:''}catch{return ''}}
const srcLink=(url,title)=>safeURL(url)?`<a href="${e(safeURL(url))}" target="_blank" rel="noopener noreferrer">${e(title)}</a>`:e(title);
function thumb(i){return i.photo?`<img class="pic" src="${e(i.photo)}" alt="${e(i.name)}">`:`<span class="tile">${ic(({wear:'ward',beauty:'beauty',camera:'cam'})[i.group]||'box')}</span>`}
async function resizeImage(file){if(!file?.size)return '';if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>20e6)throw Error('請選 20 MB 內的 JPG、PNG 或 WebP 圖片。');const u=await new Promise((ok,no)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=()=>no(Error('讀不到相片，請重新選取。'));reader.readAsDataURL(file)});const img=new Image();await new Promise((ok,no)=>{img.onload=ok;img.onerror=()=>no(Error('無法解碼相片，請選擇 JPG、PNG 或 WebP。'));img.src=u});let scale=Math.min(1,800/Math.max(img.height,img.width)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));c.getContext('2d').drawImage(img,0,0,c.width,c.height);let result;try{result=c.toDataURL('image/jpeg',.76)}catch{}if(result?.startsWith('data:image/jpeg;base64,'))return result;
const fit=Math.min(1,384/Math.max(img.height,img.width));c.width=Math.max(1,Math.round(img.width*fit));c.height=Math.max(1,Math.round(img.height*fit));const ctx=c.getContext('2d');ctx.drawImage(img,0,0,c.width,c.height);return EW_PNG(ctx.getImageData(0,0,c.width,c.height).data,c.width,c.height)}
document.addEventListener('click',async ev=>{let b=ev.target.closest('[data-a]');if(!b||busy)return;try{await actions[b.dataset.a]?.(b.dataset.id||'',b)}catch(err){fail(err)}});
document.addEventListener('change',async ev=>{let t=ev.target;if(t.dataset.change)try{await changes[t.dataset.change]?.(t)}catch(err){fail(err)}});
document.addEventListener('submit',async ev=>{if(!ev.target.matches('form#form'))return;ev.preventDefault();if(!formFn||busy)return;$('#err').textContent='';try{await formFn(new FormData(ev.target),ev.target)}catch(err){fail(err)}});
$('#modal').addEventListener('close',()=>{if(!$('#modal').open&&focusBack?.isConnected)focusBack.focus({preventScroll:true})});
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',()=>S&&draw());

