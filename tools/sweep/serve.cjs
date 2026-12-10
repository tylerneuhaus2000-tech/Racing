// Statischer Server mit Range-Support (für replays.bin) – node tools/sweep/serve.cjs [port]
const http=require('http'),fs=require('fs'),path=require('path');const root=path.join(__dirname,'../..'),port=+process.argv[2]||8766;
const T={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.jsonl':'text/plain'};
http.createServer((q,s)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/tools/sweep/viewer.html';const f=path.join(root,p);if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){s.writeHead(404);return s.end();}
const st=fs.statSync(f),h={'Content-Type':T[path.extname(f)]||'application/octet-stream','Accept-Ranges':'bytes','Cache-Control':'no-store'};const r=q.headers.range&&/bytes=(\d*)-(\d*)/.exec(q.headers.range);
if(r){const a=+r[1]||0,b=r[2]?Math.min(+r[2],st.size-1):st.size-1;s.writeHead(206,{...h,'Content-Range':`bytes ${a}-${b}/${st.size}`,'Content-Length':b-a+1});fs.createReadStream(f,{start:a,end:b}).pipe(s);}else{s.writeHead(200,{...h,'Content-Length':st.size});fs.createReadStream(f).pipe(s);}}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port));
