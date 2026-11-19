import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const MIME = {
  html: 'text/html; charset=utf-8',
  js: 'text/javascript; charset=utf-8',
  mjs: 'text/javascript; charset=utf-8',
  json: 'application/json; charset=utf-8',
  css: 'text/css; charset=utf-8',
  png: 'image/png',
  svg: 'image/svg+xml',
  woff2: 'font/woff2',
  otf: 'font/otf',
  wav: 'audio/wav'
};

export function startServer(port = 8128) {
  return new Promise(resolve => {
    const server = http.createServer((req, res) => {
      let p = decodeURIComponent(req.url.split('?')[0]);
      if (p === '/') p = '/index.html';
      const f = path.resolve(root, '.' + p);
      if (!f.startsWith(root + path.sep)) {
        res.writeHead(403);
        res.end();
        return;
      }
      try {
        const stat = fs.statSync(f);
        if (!stat.isFile()) throw Error();
        res.setHeader('Content-Type', MIME[path.extname(f).slice(1)] || 'application/octet-stream');
        fs.createReadStream(f).pipe(res);
      } catch {
        res.writeHead(404);
        res.end();
      }
    });
    server.listen(port, '127.0.0.1', () => resolve(server));
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.dirname, 'serve.mjs')) {
  await startServer();
  console.log('FACT TECH 001 preview http://127.0.0.1:8128');
}
