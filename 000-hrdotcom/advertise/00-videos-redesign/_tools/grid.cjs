// node grid.cjs dir out.png id1 id2 ... : 4-wide grid of <dir>/<id>.jpg (400x225 each, labelled already)
const puppeteer = require('puppeteer-core'); const fs = require('fs'); const path = require('path');
const [dir, out, ...ids] = process.argv.slice(2);
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' });
  const p = await b.newPage(); const rows = Math.ceil(ids.length / 4);
  await p.setViewport({ width: 1600, height: rows * 225 });
  const imgs = ids.map((i) => `<img src="data:image/jpeg;base64,${fs.readFileSync(path.join(dir, i + '.jpg')).toString('base64')}">`).join('');
  await p.setContent(`<style>body{margin:0;display:grid;grid-template-columns:repeat(4,400px);background:#000}img{width:400px;height:225px;display:block}</style>${imgs}`);
  await p.screenshot({ path: out, type: 'jpeg', quality: 85 }); await b.close();
})();
