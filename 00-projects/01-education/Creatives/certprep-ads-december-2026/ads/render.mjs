// Export every ad in every size to exports/<size>/<ad-id>-<size>.png via headless Chrome.
// Usage: node render.mjs              (all ads)
//        node render.mjs 02-rochelle  (one ad)
import { execFileSync } from 'node:child_process';
import { readFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';

const here = dirname(fileURLToPath(import.meta.url));
const ctx = { window: {} };
vm.runInNewContext(readFileSync(join(here, 'ads.js'), 'utf8'), ctx);
const { ADS, SIZES } = ctx.window;

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const only = process.argv[2];
const page = pathToFileURL(join(here, 'index.html')).href;

for (const ad of ADS.filter(a => !only || a.id === only)) {
  for (const size of SIZES) {
    const [w, h] = size.split('x');
    const out = join(here, 'exports', size, `${ad.id}-${size}.png`);
    mkdirSync(dirname(out), { recursive: true });
    execFileSync(CHROME, [
      '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
      `--window-size=${w},${h}`, '--virtual-time-budget=6000',
      `--screenshot=${out}`, `${page}?ad=${ad.id}&size=${size}`
    ], { stdio: 'ignore' });
    console.log(`exports/${size}/${ad.id}-${size}.png`);
  }
}
