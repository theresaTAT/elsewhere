const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
for(const k of ['core','catalog','fieldnotes'])require('../src/'+k);const dir=path.join(__dirname,'../dist'),initial=()=>EW.fresh(EW_CATALOG,EW_FIELD);
function storeContext(shared){let ctx={EW,location:{protocol:'file:'},localStorage:{getItem:k=>shared.get(k),setItem:(k,v)=>shared.set(k,v)}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'../src/store.js'),'utf8'),ctx);return ctx.EW_STORE}
test('persistent file storage survives new JS contexts, rejects stale-tab overwrite',async()=>{let m=new Map(),one=storeContext(m),two=storeContext(m);assert.equal(await one.open(),null);assert.equal(await two.open(),null);let s=initial();s.items[0].note='from A';await one.save(s);await assert.rejects(two.save(initial()),/另一分頁/);const three=storeContext(m);assert.equal((await three.open()).items[0].note,'from A');});
test('corrupt saved JSON reports an error without resetting data',async()=>{let m=new Map([['elsewhere-fieldbook-v1','broken']]);await assert.rejects(storeContext(m).open());assert.equal(m.get('elsewhere-fieldbook-v1'),'broken')});
test('standalone distribution is self-contained and manifest icons exist',()=>{let html=fs.readFileSync(path.join(dir,'Elsewhere.html'),'utf8');assert.ok(html.includes('data:image/svg+xml;base64,'));assert.ok(!html.includes('/*SCRIPTS*/'));assert.ok(!/<script[^>]+src=/.test(html));const mf=JSON.parse(fs.readFileSync(path.join(dir,'manifest.webmanifest')));for(let i of mf.icons)assert.ok(fs.statSync(path.join(dir,i.src)).size>500)});
test('hosted homepage embeds its styling, illustrations and runnable app',()=>{
  const html=fs.readFileSync(path.join(dir,'index.html'),'utf8');
  const head=html.slice(0,html.indexOf('</head>'));
  assert.match(head,/<link rel="manifest" href="manifest.webmanifest">/);
  assert.doesNotMatch(head,/<link[^>]+rel="stylesheet"|<meta name="offline-edition"/);
  assert.match(head,/<style>[^]*data:image\/svg\+xml;base64,/);
  assert.doesNotMatch(html,/<script[^>]+src=/);
  const script=html.match(/<script>([^]*)<\/script>/)[1];
  assert.match(script,/finlandGermanyChecked/);
  assert.match(script,/serviceWorker\.register/);
  new vm.Script(script);
});
test('online navigation reads the current deployment even with a cached homepage',async()=>{
  let fetchEvent;
  const ctx={URL,location:{origin:'https://unit.test'},self:{addEventListener:(name,fn)=>{if(name==='fetch')fetchEvent=fn}},
    fetch:async()=>'current deployment',caches:{open:async()=>({match:async()=>'older deployment'})}};
  vm.runInNewContext(fs.readFileSync(path.join(dir,'sw.js'),'utf8'),ctx);
  let response;
  fetchEvent({request:{method:'GET',mode:'navigate',url:'https://unit.test/'},respondWith:promise=>{response=promise}});
  assert.equal(await response,'current deployment');
});
test('offline worker installs all real assets and serves navigation on a simulated disconnected network',async()=>{let handlers={},m=new Map(),cache={addAll:async files=>{for(let f of files){let file=path.join(dir,f==='./'?'index.html':f);m.set(f,fs.readFileSync(file,'utf8'))}},match:async q=>m.get(typeof q==='string'?q:q.url.replace('https://unit.test/','./'))};
let ctx={self:{addEventListener:(k,fn)=>handlers[k]=fn,skipWaiting:async()=>{},clients:{claim:async()=>{}}},location:{origin:'https://unit.test'},URL,caches:{open:async()=>cache,keys:async()=>[],delete:async()=>{}},fetch:async()=>{throw Error('simulated offline')}};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(dir,'sw.js'),'utf8'),ctx);let task;handlers.install({waitUntil:p=>task=p});await task;handlers.activate({waitUntil:p=>task=p});await task;assert.ok(m.has('./app.js')&&m.has('./manifest.webmanifest'));handlers.fetch({request:{method:'GET',mode:'navigate',url:'https://unit.test/deep-route'},respondWith:p=>task=p});assert.match(await task,/zh-HK/);handlers.fetch({request:{method:'GET',mode:'cors',url:'https://unit.test/app.js'},respondWith:p=>task=p});assert.ok((await task).includes('EW_CATALOG'));});
test('local HTTP handler serves built app and refuses writes',async()=>{let handler=require('../server.cjs');const run=(url,method='GET')=>new Promise(resolve=>{let result={};handler({url,method},{writeHead(n,headers){result.status=n;result.headers=headers;return this},end(data){resolve({...result,data})}})});let res=await run('/');assert.equal(res.status,200);assert.ok(res.data.toString().includes('manifest.webmanifest'));assert.equal((await run('/app.js','HEAD')).data,undefined);assert.equal((await run('/app.js','POST')).status,405);assert.equal((await run('/missing-file')).status,404);});
test('fallback image encoder preserves resized RGBA pixels in a valid PNG',()=>{require('../src/image.js');const png=Buffer.from(EW_PNG(Uint8Array.from([20,34,65,255,255,10,5,199]),2,1).split(',')[1],'base64');assert.equal(png.subarray(1,4).toString(),'PNG');let p=8;while(p<png.length){const l=png.readUInt32BE(p),type=png.toString('ascii',p+4,p+8);if(type==='IDAT'){assert.deepEqual([...require('node:zlib').inflateSync(png.subarray(p+8,p+8+l))],[0,20,34,65,255,255,10,5,199]);return}p+=12+l}assert.fail('IDAT missing')});
