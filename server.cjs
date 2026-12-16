const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),https=require('node:https'),os=require('node:os');
const root=path.join(__dirname,'dist'),types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.webmanifest':'application/manifest+json','.png':'image/png'};
function handler(req,res){if(!['GET','HEAD'].includes(req.method))return res.writeHead(405,{'Allow':'GET, HEAD'}).end();let p;try{p=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{return res.writeHead(400).end()}if(p==='/')p='/index.html';if(!/^\/[A-Za-z0-9._-]+$/.test(p)||p.includes('..'))return res.writeHead(404).end();const f=path.join(root,p);fs.readFile(f,(err,data)=>{if(err)return res.writeHead(404).end();res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'}).end(req.method==='HEAD'?undefined:data)})}
if(require.main===module){
const lan=process.argv.includes('--phone'),port=Number(process.env.PORT||4187),cert=process.env.TLS_CERT,key=process.env.TLS_KEY;
if(!!cert!==!!key)throw Error('Provide both TLS_CERT and TLS_KEY paths.');
const srv=cert?https.createServer({cert:fs.readFileSync(cert),key:fs.readFileSync(key)},handler):http.createServer(handler);
srv.on('error',err=>{console.error('Could not start Elsewhere:',err.message,'You can still open dist/Elsewhere.html.');process.exitCode=1});
srv.listen(port,lan?'0.0.0.0':'127.0.0.1',()=>{let hosts=lan?Object.values(os.networkInterfaces()).flat().filter(a=>!a.internal&&a.family==='IPv4').map(a=>a.address):['127.0.0.1'];for(let host of hosts)console.log('Elsewhere '+(cert?'https':'http')+'://'+host+':'+port);if(lan)console.log('Private Wi-Fi preview. Ctrl+C to stop. HTTP LAN previews require the computer online.');});
}module.exports=handler;
