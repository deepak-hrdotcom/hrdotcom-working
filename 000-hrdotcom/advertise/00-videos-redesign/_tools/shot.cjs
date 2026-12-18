const puppeteer = require('puppeteer-core'); const http = require('http'); const fs = require('fs'); const path = require('path');
const dir = process.argv[2], file = process.argv[3], out = process.argv[4];
const srv = http.createServer((q, r) => { const p = path.join(dir, decodeURIComponent(q.url.split('?')[0])); fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': p.endsWith('.png') ? 'image/png' : /.jpe?g$/.test(p) ? 'image/jpeg' : 'text/html; charset=utf-8' }); r.end(d); }); }).listen(8765);
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' });
  const pg = await b.newPage(); const errs = []; pg.on('pageerror', (e) => errs.push(e.message)); pg.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  await pg.setViewport({ width: 1300, height: 900 }); await pg.goto('http://localhost:8765/' + file); await pg.waitForFunction('window.__ready', { timeout: 30000 }).catch(() => errs.push('not ready'));
  const n = await pg.$$eval('canvas', (cs) => cs.length);
  for (let i = 0; i < n; i++) { const d = await pg.evaluate((i) => document.querySelectorAll('canvas')[i].toDataURL('image/jpeg', 0.85), i); fs.writeFileSync(path.join(out, `b${String(i + 1).padStart(2, '0')}.jpg`), Buffer.from(d.split(',')[1], 'base64')); }
  await pg.screenshot({ path: path.join(out, 'page.png') }); console.log('canvases', n, 'errors', JSON.stringify(errs)); await b.close(); srv.close();
})();
