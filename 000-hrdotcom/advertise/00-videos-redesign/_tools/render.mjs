// Render a canvas animation page (window.seek, DURATION, SFX, scoreSound) to frames / MP4 / SFX stem.
// Run from a folder with puppeteer-core, ffmpeg-static installed:  SPDIR=<that folder> node render.mjs <page.html> <outDir> <mode> [args]
//   mode "stills" t1,t2,...   -> outDir/still-<t>.png
//   mode "video" [workers]    -> outDir/frames-video.mp4 (silent, 1920x1080, 30 fps)
//   mode "sfx"                -> outDir/sfx.wav (48 kHz stereo, voiceover mix)
import { createRequire } from 'module'; import { spawn } from 'child_process'; import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url';
const require = createRequire(process.env.SPDIR + '/package.json');
const puppeteer = require('puppeteer-core'), ffmpeg = require('ffmpeg-static');
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const [page0, outDir, mode, arg] = process.argv.slice(2);
const FPS = 30, url = pathToFileURL(path.resolve(page0)).href + '?render=1';
fs.mkdirSync(outDir, { recursive: true });
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--allow-file-access-from-files', '--disable-gpu-vsync', '--force-device-scale-factor=1'] });
async function open() {
  const p = await browser.newPage(); await p.setViewport({ width: 1920, height: 1080 });
  p.on('pageerror', (e) => console.error('PAGE ERROR', e.message)); p.on('console', (m) => m.type() === 'error' && console.error('console:', m.text()));
  await p.goto(url, { waitUntil: 'networkidle0', timeout: 120000 }); await p.waitForFunction('window.__ready === true', { timeout: 120000 });
  return p;
}
const grab = (p, t, type = 'jpeg') => p.evaluate(async (t, type) => { if (window.seekAsync) await window.seekAsync(t); else window.seek(t); return document.getElementById('stage').toDataURL('image/' + type, 0.95).split(',')[1]; }, t, type);

if (mode === 'stills') {
  const p = await open(); console.log('font ok:', await p.evaluate('window.__fontOK'), 'duration', await p.evaluate('window.DURATION'));
  for (const t of arg.split(',').map(Number)) fs.writeFileSync(path.join(outDir, `still-${t.toFixed(2)}.png`), Buffer.from(await grab(p, t, 'png'), 'base64'));
} else if (mode === 'video') {
  const workers = +(arg || 4), first = await open(), D = await first.evaluate('window.DURATION'), N = Math.round(D * FPS);
  console.log('font ok:', await first.evaluate('window.__fontOK'), 'frames', N);
  const pages = [first]; for (let i = 1; i < workers; i++) pages.push(await open());
  const per = Math.ceil(N / workers), t0 = Date.now(); let done = 0;
  await Promise.all(pages.map(async (p, w) => {
    const a = w * per, b = Math.min(N, a + per), seg = path.join(outDir, `seg-${w}.mp4`);
    const ff = spawn(ffmpeg, ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', '-r', String(FPS), seg], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = a; i < b; i++) {
      const buf = Buffer.from(await grab(p, i / FPS), 'base64');
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
      if (++done % 300 === 0) console.log(`${done}/${N} frames, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    }
    ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  }));
  const list = path.join(outDir, 'segs.txt'); fs.writeFileSync(list, pages.map((_, w) => `file 'seg-${w}.mp4'`).join('\n'));
  await new Promise((r) => spawn(ffmpeg, ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', path.join(outDir, 'frames-video.mp4')], { stdio: 'inherit' }).on('close', r));
  pages.forEach((_, w) => fs.unlinkSync(path.join(outDir, `seg-${w}.mp4`))); fs.unlinkSync(list);
  console.log('video done in', ((Date.now() - t0) / 1000).toFixed(0), 's');
} else if (mode === 'sfx') {
  const p = await open();
  const info = await p.evaluate(async () => {
    const r = await window.SFX.render(window.scoreSound, window.DURATION, 48000, { voiceover: true });
    const pcm = new Int16Array(r.inter.length); for (let i = 0; i < pcm.length; i++) pcm[i] = Math.max(-32768, Math.min(32767, Math.round(r.inter[i] * 32767)));
    window.__pcm = new Uint8Array(pcm.buffer); return { peak: r.peak, bytes: window.__pcm.length };
  });
  console.log('sfx peak', info.peak.toFixed(3));
  const chunks = []; const CH = 3 << 20;
  for (let o = 0; o < info.bytes; o += CH) chunks.push(Buffer.from(await p.evaluate((o, n) => { const a = window.__pcm.subarray(o, o + n); let s = ''; for (let i = 0; i < a.length; i += 0x8000) s += String.fromCharCode.apply(null, a.subarray(i, i + 0x8000)); return btoa(s); }, o, CH), 'base64'));
  const data = Buffer.concat(chunks), h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + data.length, 4); h.write('WAVE', 8); h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(48000, 24); h.writeUInt32LE(48000 * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(data.length, 40);
  fs.writeFileSync(path.join(outDir, 'sfx.wav'), Buffer.concat([h, data])); console.log('sfx.wav written');
}
await browser.close();
