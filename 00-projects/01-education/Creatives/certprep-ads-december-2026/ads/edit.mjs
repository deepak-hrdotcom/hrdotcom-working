// Visual ad editor: node edit.mjs, then use the page it opens (http://localhost:5178).
// Serves the creative folder, saves editor changes to tweaks.js and runs render.mjs for the Export buttons.
import http from 'node:http';
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, statSync, createReadStream } from 'node:fs';
import { dirname, join, normalize, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const here = dirname(fileURLToPath(import.meta.url));
const root = dirname(here); // creative folder, so ../images resolves from ads/
const PORT = 5178;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json', '.webp': 'image/webp' };
const HEAD = `/* Position tweaks made in the visual editor (node edit.mjs). Applied on top of ads.css in every view and export, both brands.
   Key "<ad-id>@<size>" -> { "<selector inside the ad>": { x, y (px shift), s (scale), f (font size px), z (layer), h (hidden), t (button text) } } */
`;

const data = () => { const ctx = { window: {} }; vm.runInNewContext(readFileSync(join(here, 'ads.js'), 'utf8'), ctx); return ctx.window; };
const body = req => new Promise((ok, fail) => { let b = ''; req.on('data', c => { b += c; if (b.length > 2e6) req.destroy(); }); req.on('end', () => ok(b)); req.on('error', fail); });
const send = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(obj)); };

// one export at a time: render.mjs shares a .tmp folder
let queue = Promise.resolve();
const render = (ad, size) => new Promise(ok => {
  let out = '';
  const p = spawn(process.execPath, ['render.mjs', ad, size], { cwd: here });
  p.stdout.on('data', d => out += d); p.stderr.on('data', d => out += d);
  p.on('exit', code => ok({ code, out }));
});

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  try {
    if (req.method === 'POST' && url.pathname === '/api/tweaks') {
      const t = JSON.parse(await body(req));
      if (!t || typeof t !== 'object' || Array.isArray(t)) return send(res, 400, { error: 'bad tweaks' });
      const { SIZES } = data(); // drops edits for sizes that were removed (an open editor tab may still hold them)
      const sorted = Object.fromEntries(Object.keys(t).filter(k => SIZES.includes(k.split('@')[1])).sort().map(k => [k, t[k]]));
      writeFileSync(join(here, 'tweaks.js'), `${HEAD}window.TWEAKS = ${JSON.stringify(sorted, null, 2)};\n`);
      return send(res, 200, { ok: true });
    }
    if (req.method === 'POST' && url.pathname === '/api/render') {
      const { ad, sizes } = JSON.parse(await body(req));
      const { ADS, SIZES } = data();
      if (!ADS.some(a => a.id === ad) || !Array.isArray(sizes) || !sizes.every(s => SIZES.includes(s))) return send(res, 400, { error: 'bad ad or size' });
      const job = queue.then(async () => {
        let out = '', ok = true;
        for (const s of sizes) { const r = await render(ad, s); out += r.out; ok &&= r.code === 0; }
        return { ok, out };
      });
      queue = job.catch(() => {});
      return send(res, 200, await job);
    }
    if (url.pathname === '/') { res.writeHead(302, { Location: '/ads/index.html?edit' }); return res.end(); }
    const file = normalize(join(root, decodeURIComponent(url.pathname)));
    if (!file.startsWith(root + sep) || !statSync(file).isFile()) throw new Error('not found');
    const ext = extname(file).toLowerCase();
    res.writeHead(200, { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': ['.html', '.js', '.css'].includes(ext) ? 'no-store' : 'max-age=600' });
    createReadStream(file).pipe(res);
  } catch {
    if (!res.headersSent) { res.writeHead(404); res.end('not found'); }
  }
}).listen(PORT, '127.0.0.1', () => {
  const link = `http://localhost:${PORT}/ads/index.html?edit`;
  console.log(`Ad editor running: ${link}\nChanges save to ads/tweaks.js. Press Ctrl+C to stop.`);
  if (!process.argv.includes('--no-open')) spawn('cmd', ['/c', 'start', '', link], { stdio: 'ignore', detached: true }).unref();
});
