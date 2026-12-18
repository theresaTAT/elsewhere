'use strict';
globalThis.EW = (()=>{
 const uid=()=>globalThis.crypto?.randomUUID?.()||('u'+Date.now().toString(36)+Math.random().toString(36).slice(2));
 const copy=x=>JSON.parse(JSON.stringify(x));
 const bagTypes=['背囊','隨身小袋','手提行李','寄艙行李','寄存箱','宿舍','其他'];
 const bagIds=['pack','personal','cabin','checked','store','dorm'];
 const choices=['香港帶','瑞典買','選帶','不帶'], groups=['general','wear','beauty','camera'];
 const whole=n=>Number.isSafeInteger(n)&&n>=0, pos=n=>whole(n)&&n>0, num=n=>typeof n==='number'&&Number.isFinite(n)&&n>=0;
 const optnum=n=>n===null||num(n), req=(ok,msg)=>{if(!ok)throw Error(msg)};
 const dflt=(v,f='')=>v??f;
 function item(raw={}){return {id:uid(),name:'',cat:'其他',sub:'',group:'general',qty:1,g:null,basis:'估算',dimensions:'',priority:'實用',own:'未確認',buy:'未決定',decision:'選帶',tags:'',season:'全年',note:'',source:'個人規劃建議',confidence:'建議',cost:null,currency:'HKD',costType:'估算',alloc:[],detail:{},photo:'',offers:[],...raw}}
 function fresh(catalog,field){
 let items=catalog.map(r=>item({...r,own:r.id==='pocket4'?'已有':'未確認',buy:r.decision==='瑞典買'?'待購':'未決定',...(r.id==='pocket4'?{basis:'廠方規格',source:'dji-spec',confidence:'官方規格',dimensions:'144.2 × 44.4 × 33.5 mm'}:{})}));
 const lookIds=['brow lip cream','blush brow remover','baseproduct concealer powder brow lip','baseproduct brow blush lip remover','eveninglip shadow mascara remover'];
 for(const [id,refs] of Object.entries({frakta:['ikea-frakta'],bedlinen:['ikea-dvala','jysk-sheet'],towelhome:['ikea-towel']})){const i=items.find(i=>i.id===id);if(!i)continue;for(const k of refs){const o=field.sources.find(x=>x.id===k);if(o)i.offers.push({shop:o.title,amount:o.price,cur:o.currency,url:o.url,date:o.checked,stock:o.availability,note:o.note})}}
 
 let sets=['日常淡妝','背包旅行妝','上鏡妝容','正式場合妝','晚間妝容'].map((name,k)=>({id:uid(),type:'妝容',name,items:lookIds[k].split(' ').filter(id=>items.some(i=>i.id===id)),note:['選一款平時最常用的底妝和唇色。','用一件多用途產品節省位置。','試拍一次，再決定要帶哪些產品。','先配合衣領色，再揀唇色。','加入你喜歡的一件眼妝產品。'][k]}));
 for(const [name,keys,note] of [['校園與咖啡店','tee fleece trousers sneakers','建議穿搭。上堂時除下中層，週末可重用同一條褲。'],['冬日海旁散步','thermal fleece coat trousers snowshoes wintergloves','建議穿搭。到埗前試穿全套，帶上已穿慣的鞋。'],['一件恤衫兩個場合','shirt trousers belt sneakers','建議穿搭。正式活動前按邀請函調整鞋履及外搭。']])sets.push({id:uid(),name,type:'穿搭',items:keys.split(' ').filter(id=>items.some(i=>i.id===id)),note});
 let plans=[...field.tasks,...field.photoPrompts].map(r=>({...r,done:false,date:'',trip:'',photo:'',items:[],stage:'構思',backup1:false,backup2:false}));
 const planLinks={'key-slot':'kthkeys passport','vanadis-id':'vanadis','ferry-route':'tickets kthkeys','first-night':'underpants traveltowel wallcharger','bedding':'bedlinen towelhome','washbag':'frakta','linen-compare':'bedlinen','backup-verify':'datacable pocket4','camera-test':'pocket4'};
 for(const p of plans)p.items=(planLinks[p.id]||'').split(' ').filter(id=>items.some(i=>i.id===id));
 return {version:1,items,bags:bagIds.map((id,k)=>({id,name:['旅行背囊','貼身小袋','手提行李','行李箱 A','行李箱 B','Lappis 宿舍'][k],type:id==="store"?"寄艙行李":bagTypes[k],limit:null,tare:null})),trips:[],sets,plans,expenses:[],budgets:[],prefs:{theme:'auto',base:'HKD',currencies:['HKD','SEK','EUR'],arrival:'',storage:'已預約・入閘未確認',housing:'KTH Lappkärrsberget',storageName:'Shurgard Stockholm Vanadis',target:40,cold:5,washCycle:3,noWash:7},lastBackup:''};
 }
 const tag=(i,k)=>(i.tags||'').split(/\s+/).includes(k);
 const allocated=i=>i.alloc.reduce((n,a)=>n+a.qty,0);
 const packed=i=>i.alloc.reduce((n,a)=>n+a.packed,0);
 function bagStats(s,id){
 const b=s.bags.find(b=>b.id===id);let g=0,unknown=0,estimated=0,q=0,p=0;
 for(const i of s.items){const a=i.alloc.find(a=>a.bag===id);if(!a)continue;q+=a.qty;p+=a.packed;if(i.g===null)unknown+=a.qty;else{g+=i.g*a.qty;if(i.basis==='估算')estimated+=a.qty}}
 const grams=g+(b?.tare??0),limit=b?.limit,remaining=limit==null?null:limit-grams/1000;
 return {g,grams,unknown,estimated,q,p,remaining,tareUnknown:b?.tare==null};
 }
 /* Replace one allocation. All other allocations are preserved. */
 function assign(i,bag,qty,p=0){req(whole(qty)&&whole(p)&&p<=qty,'已執數量不能超過分配數量');let rest=i.alloc.filter(a=>a.bag!==bag);req(rest.reduce((n,a)=>n+a.qty,0)+qty<=i.qty,'分配數量超出總數，請先移動原有分配');i.alloc=qty?[...rest,{...i.alloc.find(a=>a.bag===bag),bag,qty,packed:p}]:rest}
 function move(i,from,to,qty){req(pos(qty)&&from!==to,'請選不同位置及有效數量');const next=copy(i);let a=next.alloc.find(x=>x.bag===from),b=next.alloc.find(x=>x.bag===to);
 req(qty<=(from?(a?.qty||0):i.qty-allocated(next)),'來源數量不足');const carried=from?Math.min(qty,a.packed):0;
 if(from)assign(next,from,a.qty-qty,a.packed-carried);if(to)assign(next,to,(b?.qty||0)+qty,(b?.packed||0)+carried);i.alloc=next.alloc}
 function audit(s,rule,bags){return rule.req.map(r=>{const matches=s.items.filter(i=>r.keys.some(k=>tag(i,k))&&i.decision!=='不帶');
 let p=0,q=0;for(const i of matches)for(const a of i.alloc)if(bags.includes(a.bag)){p+=a.packed;q+=a.qty}
 const elsewhere=matches.some(i=>i.alloc.some(a=>!bags.includes(a.bag)));
 const status=p>=r.min?'已執好':q>=r.min?'已分袋待執':elsewhere?'在其他位置':matches.some(i=>i.own==='已有')?'有貨待分袋':matches.length?'待準備':'未有對應物品';
 return {...r,matches:matches.map(i=>i.id),p,q,status}})}
 function duplicates(s){let map=new Map();for(let i of s.items){let k=i.name.normalize('NFKC').toLowerCase().replace(/\s+/g,'');map.set(k,[...(map.get(k)||[]),i.id])}return [...map.values()].filter(a=>a.length>1).flat()}
 function generate(s,cfg,rules){let selected=new Set(cfg.activities||[]);selected.add('weekend');if(cfg.stay==='青年旅舍')selected.add('hostel');if(cfg.stay==='通宵火車')selected.add('train');if(cfg.minTemp!=null&&cfg.minTemp<=(s.prefs.cold??5))selected.add('winter');
 let goals=[],rows=new Map(),unmet=[],essentialIds=new Set();
 for(const sc of rules.filter(r=>selected.has(r.id)))for(const r of sc.req)if(!r.extra||cfg.comfort)goals.push({...r,why:sc.name});
 for(const [keys,label,n] of [['underwear','替換內衣',Math.min(cfg.days,cfg.laundry?(s.prefs.washCycle??3):(s.prefs.noWash??7))],[cfg.minTemp!=null&&cfg.minTemp>15?'socks':'warmfeet','替換襪',Math.min(cfg.days,cfg.laundry?2:4)],['top','輪換上衣',Math.min(3,Math.max(1,Math.ceil(cfg.days/(cfg.laundry?4:2))))],['tooth','每日梳洗',1],['plug','轉插準備',1]])goals.push({keys:[keys],label,min:n,why:'旅程日數／洗衣'});
 if(cfg.minTemp!=null&&cfg.maxTemp!=null&&cfg.maxTemp-cfg.minTemp>=10)goals.push({keys:['mid'],label:'方便除下的中層',min:1,why:'日夜溫差'});
 if(cfg.beauty!=='不需要'&&cfg.beauty)for(const k of ['makeup','remover'])goals.push({keys:[k],label:k==='makeup'?'化妝用品':'卸妝',min:1,why:cfg.beauty});
 if(cfg.camera&&cfg.camera!=='不拍攝')for(const k of (cfg.camera==='手機拍攝'?['phone','charge']:['camera','cloth','transfer','backupdrive']))goals.push({keys:[k],label:{camera:'拍攝裝置',cloth:'鏡布',transfer:'傳送素材',backupdrive:'備份媒體',phone:'手機',charge:'充電'}[k],min:1,why:cfg.camera});
 const score=i=>(rows.has(i.id)?30:0)+(i.own==='已有'?12:0)+(i.decision==='香港帶'?5:0)+(i.alloc.some(a=>(cfg.bags||[]).includes(a.bag))?8:0)+(i.priority==='必備'?2:0)-(i.decision==='瑞典買'?4:0);
 for(const goal of goals){let list=s.items.filter(i=>i.decision!=='不帶'&&goal.keys.some(k=>tag(i,k))).sort((a,b)=>score(b)-score(a)||(cfg.limit===null?0:(a.g??Infinity)-(b.g??Infinity)));if(!list.length){unmet.push(goal.label);continue}let remaining=goal.min;
 for(const [j,i] of list.entries()){const take=j===list.length-1?remaining:Math.min(i.qty,remaining);let r=rows.get(i.id)||{id:i.id,qty:0,done:false,why:[]};r.qty=Math.max(r.qty,take);if(!r.why.includes(goal.why))r.why.push(goal.why);rows.set(i.id,r);if(!goal.extra)essentialIds.add(i.id);remaining-=take;if(remaining<=0)break}}
 if(cfg.beauty&&cfg.beauty!=='不需要'){let set=s.sets.find(x=>x.type==='妝容'&&x.name===({'旅行淡妝':'背包旅行妝'}[cfg.beauty]||cfg.beauty));for(const id of set?.items||[]){const i=s.items.find(x=>x.id===id);if(!i||i.decision==='不帶')continue;const r=rows.get(id)||{id,qty:1,done:false,why:[]};if(!r.why.includes(set.name))r.why.push(set.name);rows.set(id,r);essentialIds.add(id)}}
 const omitted=[];if(cfg.limit!=null){let subtotal=[...rows.values()].reduce((v,r)=>v+(s.items.find(i=>i.id===r.id).g??0)*r.qty,0)+s.bags.filter(b=>(cfg.bags||[]).includes(b.id)).reduce((n,b)=>n+(b.tare??0),0);let extras=[...rows.values()].filter(r=>!essentialIds.has(r.id)).map(r=>[r,s.items.find(i=>i.id===r.id)]).sort((a,b)=>(b[1].g||0)*b[0].qty-(a[1].g||0)*a[0].qty);for(const [r,i] of extras){if(subtotal<=cfg.limit*1000)break;if(i.g>0){rows.delete(r.id);omitted.push(i.name);subtotal-=i.g*r.qty}}}
 return {id:uid(),...copy(cfg),omitted,rows:[...rows.values()],unmet:[...new Set(unmet)],scenarios:[...selected]};
 }
 function tripMass(s,t){let g=0,unknown=0;for(const r of t.rows){let i=s.items.find(i=>i.id===r.id);if(!i||i.g===null)unknown+=r.qty;else g+=r.qty*i.g}return {g,unknown}}
 function drop(s,id){s.items=s.items.filter(i=>i.id!==id);for(const t of s.trips)t.rows=t.rows.filter(r=>r.id!==id);for(const x of [...s.sets,...s.plans])x.items=(x.items||[]).filter(k=>k!==id)}
 function validate(s){
 req(s&&typeof s==='object'&&Object.keys(s).every(k=>['version','items','bags','sets','trips','plans','expenses','budgets','prefs','lastBackup'].includes(k))&&s.version===1,'不支援這個備份版本');for(const k of ['items','bags','sets','trips','plans','expenses','budgets']){req(Array.isArray(s[k])&&s[k].length<20000,'清單格式不符');let ids=new Set();for(const x of s[k]){req(x&&typeof x.id==='string'&&/^[a-zA-Z0-9_-]{1,120}$/.test(x.id)&&!ids.has(x.id),'記錄識別碼無效或重複');ids.add(x.id)}}
 const str=(s,max=10000)=>typeof s==='string'&&s.length<=max;
 req(str(s.lastBackup,100),'備份資料無效');
 const bIds=s.bags.map(b=>b.id),iIds=new Set(s.items.map(i=>i.id)),tIds=new Set(s.trips.map(t=>t.id)),image=x=>x===''||(typeof x==='string'&&/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(x)&&x.length<1400000);
 req(bIds.length>0&&s.bags.every(b=>str(b.name,140)&&bagTypes.includes(b.type)&&optnum(b.limit)&&optnum(b.tare)),'行李設定無效');
 for(const i of s.items){req(str(i.name,200)&&i.name.trim()&&pos(i.qty)&&optnum(i.g)&&Array.isArray(i.alloc)&&Array.isArray(i.offers)&&optnum(i.cost)&&image(i.photo)&&groups.includes(i.group)&&choices.includes(i.decision),'物品數量、重量或分類無效');
 for(const k of ['cat','sub','tags','note','basis','priority','season','dimensions','own','buy','source','confidence','currency','costType'])req(str(i[k]),'物品欄位不完整');req(i.detail&&typeof i.detail==='object'&&!Array.isArray(i.detail)&&Object.values(i.detail).every(v=>str(v)),'產品資料不正確');
 req(new Set(i.alloc.map(a=>a.bag)).size===i.alloc.length&&i.alloc.every(a=>(a.pocket===undefined||str(a.pocket,60))&&bIds.includes(a.bag)&&pos(a.qty)&&whole(a.packed)&&a.packed<=a.qty)&&allocated(i)<=i.qty,'分袋資料無效');for(const o of i.offers)req(str(o.shop)&&num(o.amount)&&str(o.cur)&&str(o.url)&&str(o.date)&&str(o.stock),'報價無效')}
 for(const t of s.trips){req(['stay','beauty','camera'].every(k=>str(t[k]))&&['minTemp','maxTemp'].every(k=>t[k]===null||Number.isFinite(t[k]))&&(!t.omitted||(Array.isArray(t.omitted)&&t.omitted.every(k=>str(k))))&&typeof t.laundry==='boolean'&&typeof t.comfort==='boolean','旅程條件無效');req(str(t.name)&&pos(t.days)&&Array.isArray(t.rows)&&Array.isArray(t.unmet)&&t.unmet.every(k=>str(k))&&Array.isArray(t.activities)&&Array.isArray(t.bags)&&t.bags.every(id=>bIds.includes(id))&&optnum(t.limit)&&t.rows.every(r=>iIds.has(r.id)&&pos(r.qty)&&typeof r.done==='boolean'&&Array.isArray(r.why)&&r.why.every(k=>str(k)))&&new Set(t.rows.map(r=>r.id)).size===t.rows.length,'旅程資料無效')}
 for(const x of [...s.sets,...s.plans])req(Array.isArray(x.items)&&x.items.every(id=>iIds.has(id))&&str(x.type)&&str(x.note),'組合或筆記連結無效');
 for(const x of s.sets)req(str(x.name),'組合名稱無效');for(const p of s.plans)req((p.steps===undefined||(Array.isArray(p.steps)&&p.steps.every(x=>x&&str(x.text)&&typeof x.done==='boolean')))&&typeof p.backup1==='boolean'&&typeof p.backup2==='boolean'&&str(p.title)&&str(p.phase)&&str(p.date)&&str(p.trip)&&(!p.trip||tIds.has(p.trip))&&image(p.photo)&&typeof p.done==='boolean','手記資料無效');
 for(const e of s.expenses)req(num(e.amount)&&num(e.rate)&&e.rate>0&&str(e.date)&&str(e.name)&&str(e.currency)&&str(e.cat)&&str(e.trip)&&(!e.trip||tIds.has(e.trip))&&str(e.rateDate),'交易內容無效');for(const b of s.budgets)req(num(b.amount)&&str(b.cat)&&str(b.trip)&&(!b.trip||tIds.has(b.trip)),'預算無效');
 req(s.prefs&&['auto','dark','light'].includes(s.prefs.theme)&&Array.isArray(s.prefs.currencies)&&s.prefs.currencies.length>0&&s.prefs.currencies.every(c=>/^[A-Z]{3}$/.test(c))&&s.prefs.currencies.includes(s.prefs.base)&&str(s.prefs.storage)&&str(s.prefs.housing)&&str(s.prefs.storageName)&&optnum(s.prefs.target)&&str(s.prefs.arrival)&&Number.isFinite(s.prefs.cold)&&s.prefs.cold>=-50&&s.prefs.cold<=35&&pos(s.prefs.washCycle)&&s.prefs.washCycle<=30&&pos(s.prefs.noWash)&&s.prefs.noWash<=60,'偏好設定無效');
 for(const key of ['pins','dismissed'])req(s.prefs[key]===undefined||Array.isArray(s.prefs[key])&&s.prefs[key].every(x=>typeof x==='string'),'清單偏好格式無效');
 const spots=s.prefs.backpackSpots;
 req(spots===undefined||spots&&typeof spots==='object'&&!Array.isArray(spots)&&Object.values(spots).every(x=>str(x,80)),'背囊位置格式無效');
 const packed=s.prefs.finlandGermanyChecked;
 req(packed===undefined||(Array.isArray(packed)&&packed.length<=200&&packed.every(id=>typeof id==='string'&&/^[a-z0-9-]{1,60}$/.test(id))),'背囊清單格式無效');
 return s;
 }
 function upgrade(s){
   for(const b of s.bags){
     if(b.id==='checked'&&b.name==='寄艙行李箱')b.name='行李箱 A';
     if(b.id==='store'&&b.type==='寄存箱'){
       if(b.name==='Vanadis 寄存箱')b.name='行李箱 B';
       b.type='寄艙行李';
     }
   }
   return s;
 }
 const serialize=s=>JSON.stringify(validate(s)),restore=json=>upgrade(validate(JSON.parse(json,(k,v)=>{req(!['__proto__','constructor','prototype'].includes(k),'備份含有不適用的欄位');return v})));
 return {uid,copy,item,fresh,bagTypes,bagIds,choices,groups,tag,allocated,packed,bagStats,assign,move,audit,duplicates,generate,tripMass,drop,validate,serialize,restore};
})();
