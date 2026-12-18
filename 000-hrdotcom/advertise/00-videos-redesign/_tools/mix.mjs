// Final audio mix + mux: VO (delayed by the build's OFF) + UI SFX + music bed (ducked under the VO, lifted in the
// intro and on the CTA, its natural ending aligned to the last frame). Writes the MP4 and three aligned 48 kHz WAV stems.
// Usage: SPDIR=<folder with ffmpeg-static> node mix.mjs <frames.mp4> <vo.mp3> <sfx.wav> <music.mp3> <outBase> <voOffset> <lastVoWordEnd> [musicSkip]
//   musicSkip: seconds cut from the music start (default: music length - video length, i.e. the music ends on the last frame);
//   set it so the track's final chord lands ~1.5 s after the last VO word.
//   outBase "export/webcasts-video-v2" -> .mp4, .vo-stem.wav, .sfx-stem.wav, .music-stem.wav
import { createRequire } from 'module'; import { spawnSync } from 'child_process';
const require = createRequire(process.env.SPDIR + '/package.json'); const ffmpeg = require('ffmpeg-static');
const [frames, vo, sfx, music, out, off0, last0, skip0] = process.argv.slice(2), OFF = +off0, LAST = +last0 + OFF;
const run = (args) => { const r = spawnSync(ffmpeg, ['-y', '-v', 'error', ...args], { stdio: 'inherit' }); if (r.status) throw new Error('ffmpeg failed'); };
const dur = (f) => { const m = /Duration: (\d+):(\d+):([\d.]+)/.exec(spawnSync(ffmpeg, ['-i', f], { encoding: 'utf8' }).stderr); return +m[1] * 3600 + +m[2] * 60 + +m[3]; };
const D = dur(frames), MD = dur(music), skip = skip0 == null ? Math.max(0, MD - D) : +skip0;
console.log(`video ${D.toFixed(2)} s, music ${MD.toFixed(2)} s (skip ${skip.toFixed(2)} s), VO at ${OFF} s, last word ${LAST.toFixed(2)} s`);
// music gain: intro 0.32 until the VO, bed 0.13 under the VO, lift to 0.5 around the last word, fade out the last 1.2 s
const g = `if(lt(t,${OFF - 0.3}),0.32,if(lt(t,${OFF + 0.5}),0.32+(0.13-0.32)*(t-${OFF - 0.3})/0.8,if(lt(t,${LAST - 0.6}),0.13,if(lt(t,${LAST + 0.6}),0.13+(0.5-0.13)*(t-${LAST - 0.6})/1.2,0.5))))`;
const fc = [
  `[1:a]aresample=48000,aformat=channel_layouts=stereo,adelay=${Math.round(OFF * 1000)}:all=1,apad,atrim=0:${D}[vo]`,
  `[vo]asplit=3[vo1][vo2][vo3]`,
  `[2:a]aresample=48000,aformat=channel_layouts=stereo,volume=-5dB,apad,atrim=0:${D}[sfx]`,
  `[sfx]asplit=2[sfx1][sfx2]`,
  `[3:a]aresample=48000,aformat=channel_layouts=stereo,atrim=start=${skip.toFixed(3)},asetpts=PTS-STARTPTS,afade=t=in:d=0.6,volume='${g}':eval=frame,afade=t=out:st=${(D - 1.2).toFixed(2)}:d=1.2,apad,atrim=0:${D}[m0]`,
  `[m0][vo3]sidechaincompress=threshold=0.04:ratio=3:attack=30:release=450:makeup=1[mus]`,
  `[mus]asplit=2[mus1][mus2]`,
  `[vo1][sfx1][mus1]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[mix]`,
];
run(['-i', frames, '-i', vo, '-i', sfx, '-i', music, '-filter_complex', fc.join(';'),
  '-map', '0:v', '-map', '[mix]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', out + '.mp4',
  '-map', '[vo2]', '-c:a', 'pcm_s16le', out + '.vo-stem.wav',
  '-map', '[sfx2]', '-c:a', 'pcm_s16le', out + '.sfx-stem.wav',
  '-map', '[mus2]', '-c:a', 'pcm_s16le', out + '.music-stem.wav']);
const lufs = spawnSync(ffmpeg, ['-i', out + '.mp4', '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], { encoding: 'utf8' }).stderr.match(/I:\s+(-?[\d.]+) LUFS/);
console.log('done', out + '.mp4', 'integrated', lufs && lufs[1], 'LUFS');
