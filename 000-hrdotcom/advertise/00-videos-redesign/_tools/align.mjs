// Align the read script to Whisper word timings. Usage: node align.mjs script.txt words-merged.json out.json
// Script tokens keep their exact spelling; unmatched runs (e.g. "15/10!" vs "15 out of 10!") take the span of the
// matching unmatched Whisper run between the same anchors.
import fs from 'fs';
const [scriptFile, wordsFile, outFile] = process.argv.slice(2);
const lines = fs.readFileSync(scriptFile, 'utf8').trim().split(/\r?\n/);
const S = []; lines.forEach((ln, li) => ln.split(/\s+/).filter(Boolean).forEach((w) => S.push({ w, line: li })));
const raw = JSON.parse(fs.readFileSync(wordsFile, 'utf8'));
const Wd = []; raw.forEach((x) => { const w = x.w.trim(); if (/^[.\-@+]/.test(w) && Wd.length) { const p = Wd[Wd.length - 1]; p.w += w; p.e = x.e; } else Wd.push({ w, s: x.s, e: x.e }); });
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, '');
const a = S.map((x) => norm(x.w)), b = Wd.map((x) => norm(x.w)), n = a.length, m = b.length;
const L = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));
for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
const pairs = []; for (let i = 0, j = 0; i < n && j < m;) { if (a[i] === b[j]) { pairs.push([i, j]); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
pairs.forEach(([i, j]) => { S[i].s = Wd[j].s; S[i].e = Wd[j].e; });
const anchors = [[-1, -1], ...pairs, [n, m]];
const gaps = [];
for (let k = 0; k < anchors.length - 1; k++) {
  const [i0, j0] = anchors[k], [i1, j1] = anchors[k + 1]; if (i1 - i0 <= 1) continue;
  const run = S.slice(i0 + 1, i1), wr = Wd.slice(j0 + 1, j1);
  const s0 = wr.length ? wr[0].s : (j0 >= 0 ? Wd[j0].e : 0), e0 = wr.length ? wr[wr.length - 1].e : (j1 < m ? Wd[j1].s : s0 + 0.3);
  run.forEach((x, q) => { x.s = s0 + ((e0 - s0) * q) / run.length; x.e = s0 + ((e0 - s0) * (q + 1)) / run.length; });
  gaps.push(run.map((x) => x.w).join(' ') + '  <->  ' + (wr.map((x) => x.w).join(' ') || '(none)'));
}
fs.writeFileSync(outFile, JSON.stringify(S.map((x) => ({ w: x.w, s: +x.s.toFixed(3), e: +x.e.toFixed(3), line: x.line }))));
console.log('script tokens', n, 'whisper', m, 'matched', pairs.length); gaps.forEach((g) => console.log('  gap:', g));
