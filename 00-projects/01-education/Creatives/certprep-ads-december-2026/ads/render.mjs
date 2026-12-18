// Export every ad, size and brand to exports/<brand>/<ad-id>/<brand>-<ad-id>-<size>.jpg via headless Chrome + sharp.
// Display sizes are squeezed under 150 KB; 1080x1080, 1200x628 and 1080x1920 (social) are exempt and kept at high quality.
// Usage: node render.mjs                         (everything: 11 ads x 11 sizes x 2 brands)
//        node render.mjs 02-rochelle             (one ad)
//        node render.mjs 02-rochelle 300x250     (one ad, one size)
//        node render.mjs --missing             (only files not exported yet)
// Setup once: npm install  (installs sharp)
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';
import sharp from 'sharp';

// stdin closed + 40 s kill timer: headless Chrome sometimes hangs otherwise
const run = (cmd, args) => new Promise((ok, fail) => {
  const p = spawn(cmd, args, { stdio: 'ignore' });
  const t = setTimeout(() => p.kill(), 40000);
  p.on('exit', code => { clearTimeout(t); code === 0 ? ok() : fail(new Error(`chrome exit ${code}`)); });
});
const here = dirname(fileURLToPath(import.meta.url));
const ctx = { window: {} };
vm.runInNewContext(readFileSync(join(here, 'ads.js'), 'utf8'), ctx);
const { ADS, SIZES, BRANDS } = ctx.window;

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const LIMIT = 150 * 1024;
const NO_LIMIT = ['1080x1080', '1200x628', '1080x1920'];
const args = process.argv.slice(2);
const missingOnly = args.includes('--missing'); // re-render only files that aren't there yet
const [onlyAd, onlySize] = args.filter(a => a !== '--missing');
const page = pathToFileURL(join(here, 'index.html')).href;
const tmp = join(here, '.tmp');
mkdirSync(tmp, { recursive: true });

async function toJpg(png, out, size) {
  // highest quality that fits the budget; social sizes just use q90
  for (let q = 92; q >= 40; q -= 4) {
    const buf = await sharp(png).flatten({ background: '#FFFFFF' }).jpeg({ quality: q, mozjpeg: true, chromaSubsampling: q >= 88 ? '4:4:4' : '4:2:0' }).toBuffer();
    if (NO_LIMIT.includes(size) ? q <= 90 : buf.length <= LIMIT) { writeFileSync(out, buf); return { q, kb: Math.round(buf.length / 1024) }; }
  }
  throw new Error(`${out}: cannot get under 150 KB`);
}

const jobs = [];
for (const brand of Object.keys(BRANDS))
  for (const ad of ADS.filter(a => !onlyAd || a.id === onlyAd))
    for (const size of SIZES.filter(s => !onlySize || s === onlySize)) jobs.push({ brand, ad, size });

async function work({ brand, ad, size }, worker) {
  const [w, h] = size.split('x');
  const png = join(tmp, `${brand}-${ad.id}-${size}.png`);
  const out = join(here, 'exports', brand, ad.id, `${brand}-${ad.id}-${size}.jpg`);
  if (missingOnly && existsSync(out)) return;
  mkdirSync(dirname(out), { recursive: true });
  const shoot = () => run(CHROME, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    `--window-size=${w},${h}`, '--virtual-time-budget=6000',
    `--screenshot=${png}`, `${page}?ad=${ad.id}&size=${size}&brand=${brand}`
  ]);
  await shoot().catch(shoot).catch(shoot); // retry on a flaky or hung Chrome
  const { q, kb } = await toJpg(png, out, size);
  console.log(`${brand}/${ad.id}/${brand}-${ad.id}-${size}.jpg  ${kb} KB  q${q}`);
}

// a few Chrome instances at once; a file that still fails after retries is reported, not fatal
const queue = [...jobs], failed = [];
await Promise.all(Array.from({ length: 4 }, async (_, i) => {
  while (queue.length) { const job = queue.shift(); await work(job, i).catch(() => failed.push(`${job.brand} ${job.ad.id} ${job.size}`)); }
}));
if (failed.length) { console.log(`\nFAILED (run again with --missing):\n${failed.join('\n')}`); process.exitCode = 1; }
rmSync(tmp, { recursive: true, force: true });
