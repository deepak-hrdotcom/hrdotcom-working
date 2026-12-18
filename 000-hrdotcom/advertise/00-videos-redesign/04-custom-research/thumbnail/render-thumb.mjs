// Screenshot #thumb (1280 and 1920) and #hero (1120x700) and #card (760x570) from custom-research-thumbnail.html.  SPDIR=<folder with puppeteer-core> node render-thumb.mjs <outDir>
import { createRequire } from 'module'; import path from 'path'; import { pathToFileURL } from 'url'; import fs from 'fs';
const require = createRequire(process.env.SPDIR + '/package.json'); const puppeteer = require('puppeteer-core');
const out = process.argv[2] || '.'; fs.mkdirSync(out, { recursive: true });
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--allow-file-access-from-files'] });
const url = pathToFileURL(path.resolve('custom-research-thumbnail.html')).href;
for (const [sel, dpr, name] of [['#thumb', 1, 'thumb-1280.png'], ['#thumb', 1.5, 'thumb-1920.png'], ['#hero', 1, 'poster-hero-1120.png'], ['#card', 1, 'poster-card-760.png']]) {
  const p = await b.newPage(); await p.setViewport({ width: 1400, height: 2300, deviceScaleFactor: dpr });
  await p.goto(url, { waitUntil: 'networkidle0' }); await p.waitForFunction('window.__ready === true');
  await (await p.$(sel)).screenshot({ path: path.join(out, name) }); await p.close(); console.log(name);
}
await b.close();
