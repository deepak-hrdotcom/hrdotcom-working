// Captions from the script-aligned word timings. Usage: node srt.mjs aligned.json offsetSeconds out.srt
// Cues never cross a script sentence; max 2 lines of 42 characters (if no split fits, the most balanced one);
// split at punctuation when possible.
import fs from 'fs';
const [inp, off, out] = process.argv.slice(2), O = +off;
const W = JSON.parse(fs.readFileSync(inp, 'utf8'));
const len = (ws) => ws.map((x) => x.w).join(' ').length;
const sents = []; let cur = [];
W.forEach((x, i) => { cur.push(x); const nx = W[i + 1]; if (/[.!?]["”]?$/.test(x.w) || !nx || nx.line !== x.line) { sents.push(cur); cur = []; } });
const groups = [];
sents.forEach((st) => {
  const n = Math.ceil(len(st) / 76), target = len(st) / n; let g = [];
  st.forEach((x, i) => { g.push(x); const L = len(g), left = st.length - i - 1;
    if (left && groups.length < 1e6 && (L >= target - 4 || (/[,;:]$/.test(x.w) && L >= target * 0.6)) && len(st.slice(i + 1)) >= 12) { groups.push(g); g = []; } });
  if (g.length) groups.push(g);
});
const ts = (s) => { const ms = Math.round(s * 1000), h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, sec = Math.floor(ms / 1000) % 60; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')},${String(ms % 1000).padStart(3, '0')}`; };
const twoLines = (ws) => { const s = ws.map((x) => x.w).join(' '); if (s.length <= 42) return s; let best = 1, bd = 1e9; for (let k = 1; k < ws.length; k++) { const a = ws.slice(0, k).map((x) => x.w).join(' ').length, b = s.length - a - 1, d = (a <= 42 && b <= 42 ? 0 : 1000 + Math.max(a, b)) + Math.abs(a - b); if (d < bd) { bd = d; best = k; } } return ws.slice(0, best).map((x) => x.w).join(' ') + '\n' + ws.slice(best).map((x) => x.w).join(' '); };
const cues = groups.map((g, i) => { const s = g[0].s + O, nx = groups[i + 1]; let e = g[g.length - 1].e + O + 0.35; if (nx) e = Math.min(e, nx[0].s + O - 0.05); e = Math.max(e, s + 1.0); return { s, e, text: twoLines(g) }; });
fs.writeFileSync(out, cues.map((c, i) => `${i + 1}\n${ts(c.s)} --> ${ts(c.e)}\n${c.text}\n`).join('\n'));
console.log(cues.length, 'cues; longest line', Math.max(...cues.flatMap((c) => c.text.split('\n').map((l) => l.length))));
