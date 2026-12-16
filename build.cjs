const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=__dirname,src=path.join(root,'src'),dist=path.join(root,'dist');fs.mkdirSync(dist,{recursive:true});
const read=n=>fs.readFileSync(path.join(src,n),'utf8'),put=(n,data)=>fs.writeFileSync(path.join(dist,n),data);
const modules=['catalog','fieldnotes','rules','core','store','image','ui','packing','journeys','finland-germany','studio','finance','life','settings','home','soft-calendar','boot'].filter(n=>fs.existsSync(path.join(src,n+'.js')));
let js=modules.map(n=>read(n+'.js')).join('\n;\n'),style=read('style.css')+'\n'+read('design.css')+'\n'+read('soft.css'),svg=read('harbour.svg'),tpl=read('index.tpl');
const shell=(css,j,pwa)=>tpl.replace('/*STYLE*/',()=>css).replace('/*SCRIPTS*/',()=>j.replace(/<\/script/gi,'<\\/script')).replace('<!--PWA-->',()=>pwa);
const assets=['./','./index.html','./style.css','./app.js','./harbour.svg','./luggage-tag.svg','./manifest.webmanifest','./icon.svg','./icon192.png','./icon512.png'];
put('harbour.svg',svg);const still=read('luggage-tag.svg');put('luggage-tag.svg',still);put('style.css',style.replaceAll('__HARBOUR__','harbour.svg').replaceAll('__BAGS__','luggage-tag.svg'));put('app.js',js);
put('icon.svg',read('icon.svg'));for(let size of [192,512])fs.copyFileSync(path.join(src,'icon'+size+'.png'),path.join(dist,'icon'+size+'.png'));
put('manifest.webmanifest',JSON.stringify({name:'Elsewhere · 交換生活手記',short_name:'Elsewhere',lang:'zh-HK',start_url:'./',scope:'./',display:'standalone',theme_color:'#fff7df',background_color:'#faf7ef',icons:[192,512].map(size=>({src:'icon'+size+'.png',sizes:size+'x'+size,type:'image/png',purpose:'any'}))},null,2));
const embeddedStyle=style
  .replaceAll('__HARBOUR__','data:image/svg+xml;base64,'+Buffer.from(svg).toString('base64'))
  .replaceAll('__BAGS__','data:image/svg+xml;base64,'+Buffer.from(still).toString('base64'));
put('index.html',shell(embeddedStyle,js,'<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon.svg"><link rel="apple-touch-icon" href="icon192.png">'));
const hash=crypto.createHash('sha256');for(const f of assets.slice(1))hash.update(fs.readFileSync(path.join(dist,f)));let key='elsewhere-v1-'+hash.digest('hex').slice(0,12);
put('sw.js',`const CACHE=${JSON.stringify(key)};
const FILES=${JSON.stringify(assets)};
self.addEventListener('install', event => event.waitUntil(
  caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting())
));
self.addEventListener('activate', event => event.waitUntil(
  caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith('elsewhere-v1-') && key !== CACHE)
    .map(key => caches.delete(key)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(async () => {
      const cache = await caches.open(CACHE);
      return await cache.match('./index.html') || Response.error();
    }));
    return;
  }
  event.respondWith(caches.open(CACHE).then(async cache => await cache.match(request) || fetch(request)));
});`);
put('Elsewhere.html',shell(embeddedStyle,js,'<meta name="offline-edition" content="standalone">'));
console.log('Built',modules.length,'modules, cache',key);
