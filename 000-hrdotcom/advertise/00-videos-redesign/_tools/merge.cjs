// Merge Whisper runs into [{w,s,e}]. Usage: node merge.cjs main.json out.json [win.json cutStart cutEnd]...
// Words of main.json that start inside [cutStart, cutEnd) are replaced by the window's words that start there.
// Prints any silence over 1 s between consecutive words (check those by ear or with a tight window).
const fs = require('fs'); const [main, out, ...rest] = process.argv.slice(2);
const words = (f) => JSON.parse(fs.readFileSync(f, 'utf8')).chunks.map((c) => ({ w: c.text.trim(), s: c.timestamp[0], e: c.timestamp[1] ?? c.timestamp[0] + 0.3 }));
let W = words(main);
for (let k = 0; k < rest.length; k += 3) { const s0 = +rest[k + 1], e0 = +rest[k + 2];
  W = [...W.filter((x) => x.s < s0 || x.s >= e0), ...words(rest[k]).filter((x) => x.s >= s0 && x.s < e0)].sort((a, b) => a.s - b.s); }
W.forEach((x, i) => { const n = W[i + 1]; if (n && n.s - x.e > 1) console.log('  silence', x.e, '->', n.s, x.w, '|', n.w); if (x.e - x.s > 2) console.log('  long word', x.w, x.s, x.e); });
fs.writeFileSync(out, JSON.stringify(W)); console.log(W.length, 'words; last ends', W[W.length - 1].e);
