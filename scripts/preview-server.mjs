/**
 * Zero-dependency local HTTP server for full interactive Chrome preview of `out/`
 * (Enables WebGL Dawn Shader, Three.js 3D Capital Prism, Impact Bar tabs, Donate Calculator & Elfsight)
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { exec } from 'node:child_process';

const PORT = 4173;
const OUT_DIR = path.resolve('out');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.woff2': 'font/woff2',
};

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url || '/', `http://localhost:${PORT}`);
  let pathname = decodeURIComponent(reqUrl.pathname);

  const candidates = [];
  if (pathname === '/') {
    candidates.push(path.join(OUT_DIR, 'index.html'));
  } else {
    const clean = pathname.replace(/^\/+/, '');
    candidates.push(path.join(OUT_DIR, clean));
    candidates.push(path.join(OUT_DIR, `${clean}.html`));
    candidates.push(path.join(OUT_DIR, clean, 'index.html'));
  }

  let filePath = candidates.find((c) => fs.existsSync(c) && fs.statSync(c).isFile());
  if (!filePath) {
    filePath = path.join(OUT_DIR, '404.html');
    res.statusCode = 404;
  }

  const ext = path.extname(filePath).toLowerCase();
  res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, '127.0.0.1', () => {
  const url = `http://localhost:${PORT}`;
  console.log(`\nKismet Global Foundation — Local Chrome Preview running at ${url}`);
  console.log('Press Ctrl+C to stop.\n');
  exec(`start "" "${url}"`);
});
