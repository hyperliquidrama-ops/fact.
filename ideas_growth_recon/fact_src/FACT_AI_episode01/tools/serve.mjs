import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
export function startServer(port=8123){return new Promise(resolve=>{const server=http.createServer((req,res)=>{let p=decodeURIComponent(req.url.split('?')[0]);if(p==='/')p='/index.html'; const f=path.resolve(root,'.'+p);if(!f.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}try{const stat=fs.statSync(f);if(!stat.isFile())throw Error();res.setHeader('Content-Type',({'html':'text/html','js':'text/javascript','mjs':'text/javascript','json':'application/json','gltf':'model/gltf+json','glb':'model/gltf-binary','png':'image/png','css':'text/css'})[path.extname(f).slice(1)]||'application/octet-stream');fs.createReadStream(f).pipe(res);}catch{res.writeHead(404);res.end();}});server.listen(port,'127.0.0.1',()=>resolve(server));});}
if(process.argv[1]===new URL(import.meta.url).pathname){await startServer();console.log('FACT preview http://127.0.0.1:8123');}
