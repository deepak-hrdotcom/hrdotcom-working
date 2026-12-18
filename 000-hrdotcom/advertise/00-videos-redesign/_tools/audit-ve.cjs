const fs = require('fs'); const base = 'e:/HR/00-html/000-hrdotcom/advertise/00-videos-redesign/';
const sb = fs.readFileSync(base + '02-virtual-events/storyboard/virtual-events-storyboard.html', 'utf8');
const vo = [...sb.matchAll(/vo: '([^']*)'/g)].map((m) => m[1]).join(' ');
const md = fs.readFileSync(base + 'vendor-video-scripts.md', 'utf8'); const sec = md.split('## 2. Virtual events')[1].split('## 3.')[0];
const script = sec.split('\n').filter((l) => l && !l.startsWith('>') && !l.startsWith('**') && !l.startsWith('Video link') && !l.startsWith('---')).join(' ');
const norm = (s) => s.replace(/[“”"]/g, '').replace(/’/g, "'").toLowerCase().replace(/[.,:!?–]/g, ' ').split(/\s+/).filter(Boolean);
const a = norm(script), b = norm(vo); console.log('script words', a.length, '| storyboard VO words', b.length);
const n = a.length, m = b.length, D = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));
for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) D[i][j] = a[i] === b[j] ? D[i + 1][j + 1] + 1 : Math.max(D[i + 1][j], D[i][j + 1]);
let i = 0, j = 0; const out = [];
while (i < n && j < m) { if (a[i] === b[j]) { i++; j++; } else if (D[i + 1][j] >= D[i][j + 1]) out.push('MISSING: ' + a[i++]); else out.push('EXTRA: ' + b[j++]); }
while (i < n) out.push('MISSING: ' + a[i++]); while (j < m) out.push('EXTRA: ' + b[j++]);
console.log(out.length ? out.join('\n') : 'VO MATCHES SCRIPT WORD FOR WORD');
console.log('numbers in script:', [...script.matchAll(/\d+/g)].map((x) => x[0]).join(', '));
// every quoted on-screen word in the scene code, checked against script + page 3 text
const page = fs.readFileSync('e:/HR/00-html/000-hrdotcom/advertise/000-advertise-redesign/pages/03-webcasts-virtual-events.html', 'utf8').replace(/<[^>]+>/g, ' ');
const src = (script + ' ' + page).toLowerCase().replace(/[’]/g, "'");
const code = sb.split('// SCENES')[1].split('// BEATS')[0];
const strs = new Set([...code.matchAll(/'([A-Za-z][^'\n]{1,60})'/g)].map((m) => m[1]).filter((s) => !/^(left|right|center|middle|alphabetic|round|key|dash|target|eye|#)/.test(s) && !/^[a-z]+$/.test(s) || /^(over|years)$/i.test(s)));
for (const s of strs) { const k = s.toLowerCase().replace(/[.:,!”“]/g, '').trim(); console.log(src.includes(k) ? 'OK   ' : 'CHECK', s); }
