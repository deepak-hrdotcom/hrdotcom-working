// Whisper word timings. Usage: SPDIR=<scratchpad> node whisper.mjs in.mp3 out.json [startSec durSec]
// With start/dur only that stretch is transcribed and its timestamps are shifted back to file time (use it to
// re-do a stretch that the 30 s chunking dropped; always check the full result for gaps over 1 s).
import { createRequire } from 'module'; import { execFileSync } from 'child_process'; import fs from 'fs';
const require = createRequire(process.env.SPDIR + '/package.json');
const ffmpeg = require('ffmpeg-static'); const { pipeline } = await import('file:///' + process.env.SPDIR + '/node_modules/@huggingface/transformers/dist/transformers.node.mjs');
const [inp, out, ss, dd] = process.argv.slice(2), S0 = ss ? +ss : 0;
const raw = execFileSync(ffmpeg, ['-v', 'error', ...(ss ? ['-ss', ss, '-t', dd] : []), '-i', inp, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], { maxBuffer: 1 << 30 });
const audio = new Float32Array(raw.buffer, raw.byteOffset, raw.byteLength / 4);
console.log('duration', (audio.length / 16000).toFixed(2));
const asr = await pipeline('automatic-speech-recognition', 'Xenova/whisper-small.en');
const r = await asr(audio, { return_timestamps: 'word', chunk_length_s: 30, stride_length_s: 5 });
if (S0) r.chunks.forEach((c) => (c.timestamp = c.timestamp.map((v) => (v == null ? v : +(v + S0).toFixed(2)))));
fs.writeFileSync(out, JSON.stringify(r, null, 1)); console.log(r.text);
