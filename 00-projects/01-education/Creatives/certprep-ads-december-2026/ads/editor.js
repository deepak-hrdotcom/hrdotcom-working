/* Visual editor for the ads: index.html?edit (served by node edit.mjs so saves write tweaks.js).
   Drag elements, nudge with arrow keys, scale, change layer order, hide, or change the button text.
   Every change is stored per ad@size in window.TWEAKS and applied on top of ads.css (see applyTweaks in index.html). */
(() => {
const EDIT_SIZES = SIZES.filter(s => !SCALED[s]); // 600x600 / 600x315 follow 1080x1080 / 1200x628
const ALSO = Object.fromEntries(Object.entries(SCALED).map(([small, big]) => [big, small]));
const SKIP = ['bg', 'grain', 'scrim'];
const NO_CLICK = ['decor']; // full-canvas glow/rings: select from the layer list instead
const CONTAINERS = ['copy', 'glass', 'panel', 'arch', 'statrow'];
const NAMES = {
  logo: 'Logo', cta: 'Button', person: 'Photo', card: 'Photo card', confetti: 'Confetti', stamp: 'Stamp', big: 'Big word',
  copy: 'Text block', quote: 'Quote', who: 'Name', glass: 'Quote card', panel: 'Quote card', case: 'Briefcase',
  badge3d: '3D badge', swirl: 'Swirl', target: 'Target', shield: 'Shield', cap: 'Grad cap', spark: 'Sparkle',
  decor: 'Glow / rings', qmark: 'Quote mark', arch: 'Arch window', 'arch-ring': 'Arch ring', stat: 'Stat',
  headline: 'Headline', sub: 'Sub line', statrow: 'Stat row', statlabel: 'Stat label', faces: 'Faces', tag: 'Tag'
};

const st = {
  ad: ADS.some(a => a.id === q.get('ad')) ? q.get('ad') : ADS[0].id,
  size: EDIT_SIZES.includes(q.get('size')) ? q.get('size') : '1080x1080',
  zoom: 'fit', sel: null
};
let T = JSON.parse(JSON.stringify(window.TWEAKS || {}));
const undo = [], redo = [];
const key = () => `${st.ad}@${st.size}`;

document.head.insertAdjacentHTML('beforeend', `<style>
body.editor { margin: 0; height: 100vh; display: grid; grid-template-rows: auto 1fr; background: #14171F; color: #E5E7EB; font: 13px/1.4 system-ui, sans-serif; }
.ed-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 10px 14px; background: #1F2430; border-bottom: 1px solid #2E3442; }
.ed-bar b { font-size: 14px; margin-right: 6px; }
.ed-bar select, .ed-side input, .ed-bar button, .ed-side button { font: inherit; color: inherit; background: #2A3040; border: 1px solid #3A4152; border-radius: 6px; padding: 5px 8px; }
.ed-bar button, .ed-side button { cursor: pointer; }
.ed-bar button:hover, .ed-side button:hover { background: #343B4E; }
.ed-bar .primary { background: #FBBF24; color: #090D1A; border-color: #FBBF24; font-weight: 700; }
.ed-bar .primary:hover { background: #FCD34D; }
.ed-bar .sp { flex: 1; }
#ed-status { color: #9CA3AF; }
#ed-status.ok { color: #86EFAC; } #ed-status.err { color: #FCA5A5; }
.ed-main { display: grid; grid-template-columns: 1fr 300px; min-height: 0; }
.ed-stage { overflow: auto; padding: 24px; display: grid; place-items: start center; }
.ed-frame { position: relative; box-shadow: 0 0 0 1px #3A4152, 0 10px 40px rgba(0,0,0,.5); }
.ed-scaler { transform-origin: 0 0; }
.ed-scaler .ad * { pointer-events: auto !important; }
.ed-scaler .ad { cursor: default; user-select: none; }
.ed-box { position: absolute; pointer-events: none; outline: 2px solid #FBBF24; outline-offset: 0; box-shadow: 0 0 0 9999px rgba(0,0,0,0); }
.ed-box span { position: absolute; left: -2px; bottom: 100%; background: #FBBF24; color: #090D1A; font-size: 11px; font-weight: 700; padding: 1px 6px; border-radius: 4px 4px 0 0; white-space: nowrap; }
.ed-side { border-left: 1px solid #2E3442; background: #1A1E28; overflow: auto; padding: 14px; display: flex; flex-direction: column; gap: 16px; }
.ed-side h3 { margin: 0 0 8px; font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: #9CA3AF; }
.ed-layers { list-style: none; margin: 0; padding: 0; display: grid; gap: 2px; }
.ed-layers li { display: flex; align-items: center; gap: 6px; padding: 4px 6px; border-radius: 5px; cursor: pointer; }
.ed-layers li:hover { background: #262C3A; }
.ed-layers li.on { background: #3B3416; color: #FDE68A; }
.ed-layers li.sub { padding-left: 22px; }
.ed-layers li.moved::after { content: '●'; color: #FBBF24; font-size: 9px; margin-left: auto; }
.ed-layers li.off { opacity: .45; text-decoration: line-through; }
.ed-layers .eye { all: unset; cursor: pointer; width: 18px; text-align: center; opacity: .7; }
.ed-grid { display: grid; grid-template-columns: auto 1fr; gap: 6px 10px; align-items: center; }
.ed-grid input { width: 100%; box-sizing: border-box; }
.ed-row { display: flex; gap: 6px; flex-wrap: wrap; }
.ed-help { color: #9CA3AF; font-size: 12px; margin: 0; padding-left: 16px; }
.ed-help li { margin: 2px 0; }
.ed-note { color: #9CA3AF; font-size: 12px; margin: 0; }
kbd { background: #2A3040; border: 1px solid #3A4152; border-radius: 3px; padding: 0 4px; font: 11px ui-monospace, monospace; }
pre#ed-log { white-space: pre-wrap; font: 11px ui-monospace, monospace; color: #9CA3AF; margin: 0; max-height: 160px; overflow: auto; }
</style>`);

document.body.className = 'editor';
document.body.innerHTML = `
<div class="ed-bar">
  <b>Ad editor</b>
  <select id="ed-ad">${ADS.map(a => `<option value="${a.id}">${a.id}</option>`).join('')}</select>
  <select id="ed-size">${EDIT_SIZES.map(s => `<option>${s}</option>`).join('')}</select>
  <select id="ed-brand">${Object.entries(BRANDS).map(([k, v]) => `<option value="${k}"${k === BRAND ? ' selected' : ''}>${v}</option>`).join('')}</select>
  <select id="ed-zoom"><option value="fit">Fit</option><option value="0.5">50%</option><option value="1">100%</option><option value="2">200%</option></select>
  <button id="ed-undo" title="Ctrl+Z">Undo</button><button id="ed-redo" title="Ctrl+Y">Redo</button>
  <span class="sp"></span>
  <span id="ed-status"></span>
  <button id="ed-render" class="primary" title="Export JPGs of this ad at this size, both brands">Export this size</button>
  <button id="ed-render-all" title="Export JPGs of this ad at every size, both brands">Export all sizes</button>
</div>
<div class="ed-main">
  <div class="ed-stage" id="ed-stage"><div class="ed-frame" id="ed-frame"><div class="ed-scaler" id="ed-scaler"></div><div class="ed-box" id="ed-box" hidden><span></span></div></div></div>
  <aside class="ed-side">
    <section><h3>Selected</h3><div id="ed-props"><p class="ed-note">Click an element in the ad, or pick one from the layer list.</p></div></section>
    <section><h3>Layers <small>(top = front)</small></h3><ul class="ed-layers" id="ed-layers"></ul></section>
    <section><h3>This ad at this size</h3><div class="ed-row"><button id="ed-reset-size">Reset all changes</button></div></section>
    <section><h3>Keys</h3><ul class="ed-help">
      <li>Drag to move. Hold <kbd>Shift</kbd> to move straight.</li>
      <li><kbd>←↑→↓</kbd> 1px, with <kbd>Shift</kbd> 10px</li>
      <li><kbd>+</kbd> / <kbd>−</kbd> scale 2%</li>
      <li><kbd>[</kbd> / <kbd>]</kbd> font size 1px</li>
      <li><kbd>Alt</kbd>+click picks the element underneath</li>
      <li><kbd>H</kbd> hide / show, <kbd>Esc</kbd> deselect</li>
      <li><kbd>Ctrl+Z</kbd> undo, <kbd>Ctrl+Y</kbd> redo</li>
    </ul></section>
    <p class="ed-note">Changes apply to both brands. 600×600 and 600×315 follow 1080×1080 and 1200×628.</p>
    <pre id="ed-log"></pre>
  </aside>
</div>`;

const $ = id => document.getElementById(id);
const scaler = $('ed-scaler'), frame = $('ed-frame'), box = $('ed-box'), stage = $('ed-stage');
let art = null, k = 1;

/* ---------- element identity: a selector that finds the same element again after a re-render ---------- */
const cls = el => [...el.classList].filter(c => c !== 'hred');
const isEditable = el => el && el !== art && el.parentElement && !SKIP.some(c => el.classList.contains(c)) &&
  (el.parentElement === art || (el.parentElement.parentElement === art && CONTAINERS.some(c => el.parentElement.classList.contains(c))));
function selOf(el) {
  const parent = el.parentElement === art ? ':scope' : selOf(el.parentElement);
  let s = `${parent} > ${cls(el).map(c => '.' + c).join('')}`;
  if (art.querySelectorAll(s).length > 1) s += `:nth-child(${[...el.parentElement.children].indexOf(el) + 1})`;
  return s;
}
const editables = () => [...art.querySelectorAll('*')].filter(isEditable);
const nameOf = el => {
  const c = cls(el), base = c.find(x => NAMES[x]) || c[0] || el.tagName.toLowerCase();
  const n = (c.find(x => /^(st|sp|cf)\d$/.test(x)) || '').replace(/\D/g, '');
  return (NAMES[base] || base) + (n && base !== 'confetti' ? ' ' + n : '');
};
const cur = () => (T[key()] ||= {});
const tw = sel => (T[key()] || {})[sel] || {};

/* ---------- render ---------- */
function fitZoom() {
  const [w, h] = st.size.split('x').map(Number);
  if (st.zoom !== 'fit') return Number(st.zoom);
  return Math.min(3, (stage.clientWidth - 48) / w, (stage.clientHeight - 48) / h);
}
function render() {
  const ad = ADS.find(a => a.id === st.ad), [w, h] = st.size.split('x').map(Number);
  window.TWEAKS = T;
  scaler.innerHTML = adHTML(ad, st.size);
  art = scaler.firstElementChild;
  art.addEventListener('load', drawBox, true); // images change the selection box size as they arrive
  applyTweaks(scaler);
  k = fitZoom();
  scaler.style.transform = `scale(${k})`;
  frame.style.width = w * k + 'px'; frame.style.height = h * k + 'px';
  if (st.sel && !art.querySelector(st.sel)) st.sel = null;
  $('ed-ad').value = st.ad; $('ed-size').value = st.size;
  history.replaceState(null, '', `?edit&ad=${st.ad}&size=${st.size}&brand=${BRAND}`);
  layers(); props(); drawBox();
}
function drawBox() {
  const el = st.sel && art.querySelector(st.sel);
  if (!el || el.style.display === 'none') { box.hidden = true; return; }
  const f = frame.getBoundingClientRect(), r = el.getBoundingClientRect();
  Object.assign(box.style, { left: r.left - f.left + 'px', top: r.top - f.top + 'px', width: r.width + 'px', height: r.height + 'px' });
  box.firstElementChild.textContent = nameOf(el);
  box.hidden = false;
}
function layers() {
  $('ed-layers').innerHTML = editables().reverse().map(el => {
    const s = selOf(el), v = tw(s);
    const c = [s === st.sel && 'on', el.parentElement !== art && 'sub', Object.keys(v).length && 'moved', v.h && 'off'].filter(Boolean).join(' ');
    return `<li class="${c}" data-sel="${encodeURIComponent(s)}"><button class="eye" title="Hide / show">${v.h ? '◌' : '◉'}</button>${nameOf(el)}</li>`;
  }).join('');
}
function props() {
  const el = st.sel && art.querySelector(st.sel);
  if (!el) { $('ed-props').innerHTML = '<p class="ed-note">Click an element in the ad, or pick one from the layer list.</p>'; return; }
  const v = tw(st.sel), isCta = el.matches('.cta');
  const orig = isCta ? ADS.find(a => a.id === st.ad).cta : '';
  // containers (text block, quote card) don't qualify: their lines set their own size
  const hasText = !el.matches('img, .spark') && el.textContent.trim() !== '' && !CONTAINERS.some(c => el.classList.contains(c));
  const fs = Math.round(parseFloat(getComputedStyle(el).fontSize));
  $('ed-props').innerHTML = `
    <p style="margin:0 0 8px;font-weight:700;color:#FDE68A">${nameOf(el)}</p>
    <div class="ed-grid">
      <label>Move X</label><input id="p-x" type="number" step="1" value="${v.x || 0}">
      <label>Move Y</label><input id="p-y" type="number" step="1" value="${v.y || 0}">
      <label>Scale %</label><input id="p-s" type="number" step="1" min="10" max="400" value="${Math.round((v.s || 1) * 100)}">
      ${hasText ? `<label>Font size</label><input id="p-f" type="number" step="1" min="4" max="600" value="${v.f || fs}" title="px. ${v.f ? 'Clear it to go back to the design size.' : 'This is the design size.'}">` : ''}
      <label>Layer</label><input id="p-z" type="number" step="1" placeholder="default" value="${v.z ?? ''}">
      ${isCta ? `<label>Text</label><input id="p-t" type="text" placeholder="${orig.replace(/"/g, '&quot;')}" value="${(v.t || '').replace(/"/g, '&quot;')}">` : ''}
    </div>
    ${isCta ? '<p class="ed-note" style="margin-top:6px">Leave the text empty to keep the original button text.</p>' : ''}
    <div class="ed-row" style="margin-top:10px">
      <button id="p-hide">${v.h ? 'Show' : 'Hide'}</button>
      <button id="p-front" title="Bring in front of everything">To front</button>
      <button id="p-back" title="Send behind everything">To back</button>
      <button id="p-reset">Reset element</button>
    </div>`;
  const num = (id, f) => $(id).addEventListener('change', e => commit(st.sel, f(e.target.value)));
  num('p-x', x => ({ x: Math.round(+x) || 0 }));
  num('p-y', y => ({ y: Math.round(+y) || 0 }));
  num('p-s', s => ({ s: Math.max(.1, (+s || 100) / 100) }));
  num('p-z', z => ({ z: z === '' ? undefined : Math.round(+z) }));
  if (hasText) $('p-f').addEventListener('change', e => {
    const f = Math.round(+e.target.value);
    if (!e.target.value || f === fs && !v.f) return commit(st.sel, { f: undefined });
    commit(st.sel, { f: Math.max(4, f) });
  });
  if (isCta) $('p-t').addEventListener('change', e => commit(st.sel, { t: e.target.value.trim() || undefined }));
  $('p-hide').onclick = () => commit(st.sel, { h: !v.h || undefined });
  $('p-front').onclick = () => commit(st.sel, { z: 50 });
  $('p-back').onclick = () => commit(st.sel, { z: -1 });
  $('p-reset').onclick = () => { snapshot(); delete cur()[st.sel]; changed(); };
}

/* ---------- changes, undo, save ---------- */
function clean() {
  for (const [kk, t] of Object.entries(T)) {
    for (const [s, v] of Object.entries(t)) {
      for (const p of Object.keys(v)) if (v[p] === undefined || (p === 'x' || p === 'y') && !v[p] || p === 's' && v[p] === 1 || p === 'h' && !v[p]) delete v[p];
      if (!Object.keys(v).length) delete t[s];
    }
    if (!Object.keys(t).length) delete T[kk];
  }
}
const snapshot = () => { undo.push(JSON.stringify(T)); if (undo.length > 200) undo.shift(); redo.length = 0; };
function commit(sel, patch, snap = true) {
  if (snap) snapshot();
  const v = { ...(cur()[sel] || {}), ...patch };
  if (v.s) v.s = Math.round(v.s * 1000) / 1000;
  cur()[sel] = v;
  changed();
}
/* re-apply styles in place (no re-render, so images don't reload) */
function refresh() {
  window.TWEAKS = T;
  const ad = ADS.find(a => a.id === st.ad);
  for (const el of editables()) {
    const v = tw(selOf(el));
    applyTweak(el, v);
    if (el.matches('.cta')) el.querySelector('b').textContent = v.t || ad.cta;
  }
  if (st.sel && !art.querySelector(st.sel)) st.sel = null;
  layers(); props(); drawBox();
}
function changed() { clean(); refresh(); save(); }
function step(from, to) { if (!from.length) return; to.push(JSON.stringify(T)); T = JSON.parse(from.pop()); changed(); }

const status = (txt, c = '') => { const s = $('ed-status'); s.textContent = txt; s.className = c; };
let saveTimer = null, saving = Promise.resolve();
function save() {
  clearTimeout(saveTimer);
  status('Unsaved changes…');
  saveTimer = setTimeout(flush, 500);
}
function flush() {
  clearTimeout(saveTimer); saveTimer = null;
  saving = fetch('/api/tweaks', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(T) })
    .then(r => { if (!r.ok) throw new Error(r.status); status('Saved to tweaks.js ✓', 'ok'); })
    .catch(() => {
      try { localStorage.setItem('ad-tweaks-backup', JSON.stringify(T)); } catch {}
      status('Not saved: start the editor with “node edit.mjs”', 'err');
    });
  return saving;
}
async function exportJpg(all) {
  if (saveTimer) flush();
  await saving;
  const sizes = all ? SIZES : [st.size, ALSO[st.size]].filter(Boolean);
  status(`Exporting ${sizes.length * 2} JPGs…`);
  $('ed-log').textContent = '';
  try {
    const r = await fetch('/api/render', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ad: st.ad, sizes }) });
    const j = await r.json();
    $('ed-log').textContent = j.out;
    status(j.ok ? 'Exported ✓' : 'Export had errors (see log)', j.ok ? 'ok' : 'err');
  } catch { status('Export needs the editor server: node edit.mjs', 'err'); }
}

/* ---------- mouse ---------- */
function pick(e) {
  const hits = document.elementsFromPoint(e.clientX, e.clientY).filter(n => art.contains(n));
  const found = [];
  for (const n of hits) {
    let el = n;
    while (el && el !== art && !isEditable(el)) el = el.parentElement;
    if (el && el !== art && !NO_CLICK.some(c => el.classList.contains(c)) && !found.includes(el)) found.push(el);
  }
  if (!found.length) return null;
  if (e.altKey && st.sel) { const i = found.findIndex(el => selOf(el) === st.sel); if (i > -1) return found[(i + 1) % found.length]; }
  return found[0];
}
scaler.addEventListener('pointerdown', e => {
  e.preventDefault();
  document.activeElement?.blur();
  const el = pick(e);
  if (!el) { st.sel = null; layers(); props(); drawBox(); return; }
  const sel = selOf(el);
  if (sel !== st.sel) { st.sel = sel; layers(); props(); }
  const v0 = tw(sel), x0 = v0.x || 0, y0 = v0.y || 0, sx = e.clientX, sy = e.clientY;
  let moved = false;
  const move = ev => {
    let dx = (ev.clientX - sx) / k, dy = (ev.clientY - sy) / k;
    if (!moved && Math.hypot(dx, dy) * k < 3) return;
    if (!moved) { snapshot(); moved = true; }
    if (ev.shiftKey) Math.abs(dx) > Math.abs(dy) ? dy = 0 : dx = 0;
    const v = { ...tw(sel), x: Math.round(x0 + dx), y: Math.round(y0 + dy) };
    cur()[sel] = v;
    applyTweak(el, v); drawBox();
    status(`x ${v.x}, y ${v.y}`);
  };
  const up = () => {
    removeEventListener('pointermove', move); removeEventListener('pointerup', up);
    if (moved) changed(); else drawBox();
  };
  addEventListener('pointermove', move); addEventListener('pointerup', up);
});
$('ed-layers').addEventListener('click', e => {
  const li = e.target.closest('li'); if (!li) return;
  const sel = decodeURIComponent(li.dataset.sel);
  if (e.target.closest('.eye')) { commit(sel, { h: !tw(sel).h || undefined }); return; }
  st.sel = sel; layers(); props(); drawBox();
});

/* ---------- keyboard ---------- */
addEventListener('keydown', e => {
  if (e.target.matches('input, select, textarea')) return;
  const mod = e.ctrlKey || e.metaKey;
  if (mod && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? step(redo, undo) : step(undo, redo); return; }
  if (mod && e.key.toLowerCase() === 'y') { e.preventDefault(); step(redo, undo); return; }
  if (mod && e.key.toLowerCase() === 's') { e.preventDefault(); flush(); return; }
  if (!st.sel) return;
  const v = tw(st.sel), n = e.shiftKey ? 10 : 1;
  const arrows = { ArrowLeft: [-n, 0], ArrowRight: [n, 0], ArrowUp: [0, -n], ArrowDown: [0, n] };
  if (arrows[e.key]) { e.preventDefault(); const [dx, dy] = arrows[e.key]; commit(st.sel, { x: (v.x || 0) + dx, y: (v.y || 0) + dy }); }
  else if (e.key === '+' || e.key === '=') commit(st.sel, { s: (v.s || 1) + .02 });
  else if (e.key === '-' || e.key === '_') commit(st.sel, { s: Math.max(.1, (v.s || 1) - .02) });
  else if (e.key === '[' || e.key === ']') {
    const el = art.querySelector(st.sel);
    if (el && $('p-f')) commit(st.sel, { f: Math.max(4, (v.f || Math.round(parseFloat(getComputedStyle(el).fontSize))) + (e.key === ']' ? 1 : -1)) });
  }
  else if (e.key.toLowerCase() === 'h') commit(st.sel, { h: !v.h || undefined });
  else if (e.key === 'Escape') { st.sel = null; layers(); props(); drawBox(); }
});

/* ---------- toolbar ---------- */
$('ed-ad').onchange = e => { st.ad = e.target.value; st.sel = null; render(); };
$('ed-size').onchange = e => { st.size = e.target.value; st.sel = null; render(); };
$('ed-zoom').onchange = e => { st.zoom = e.target.value; render(); };
$('ed-brand').onchange = async e => { if (saveTimer) flush(); await saving; location.search = `?edit&ad=${st.ad}&size=${st.size}&brand=${e.target.value}`; };
$('ed-undo').onclick = () => step(undo, redo);
$('ed-redo').onclick = () => step(redo, undo);
$('ed-reset-size').onclick = () => { if (!T[key()] || !confirm(`Remove every change to ${st.ad} at ${st.size}?`)) return; snapshot(); delete T[key()]; st.sel = null; changed(); };
$('ed-render').onclick = () => exportJpg(false);
$('ed-render-all').onclick = () => exportJpg(true);
addEventListener('resize', () => { if (st.zoom === 'fit') render(); });
stage.addEventListener('scroll', drawBox);
addEventListener('beforeunload', e => { if (saveTimer) { flush(); e.preventDefault(); } });

status(location.protocol === 'file:' ? 'Open through “node edit.mjs” to save' : 'Ready', location.protocol === 'file:' ? 'err' : '');
document.fonts.ready.then(drawBox);
render();
})();
