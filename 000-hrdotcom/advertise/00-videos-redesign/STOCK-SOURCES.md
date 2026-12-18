# Stock sources for the advertise videos (rebuild list)

The licensed Freepik files are **not in git**: this repo is public, and the Freepik license does not allow sharing
the files. This list keeps every Freepik ID so the files can be downloaded again after a local loss,
then cut back into the exact frames the builds use.

## What is in git and what is not

| In git (safe after a local loss) | Not in git (rebuild from this list) |
| --- | --- |
| Build pages `0X-*/build/*-video.html`, `build/img/`, logos | `0X-*/stock/*.mp4`, the licensed stock clips |
| Storyboards, scripts, analysis notes, `_tools/*.mjs` / `*.cjs` | `0X-*/build/footage/<slot>/0001.jpg…`, frames cut from the stock clips |
| Final voice-overs `vo/*-vo-v1.mp3` (+ v2 for video 2), word timings `*.json` | `vo/takes/`, alternate VO takes (the chosen take is the tracked `vo/*.mp3`) |
| Music `music/*.mp3` | `thumbnail/presenter-<id>.jpg`, the licensed stock photos, and the full-size cutouts |
| Thumbnail pages + `presenter-cutout-2000.png` / `speaker-cutout-2000.png` (used by the thumbnail pages) | `thumbnail/out/`, `render/`, `export/*.mp4`, `_deliver/*/*.mp4`, all rendered output |
| Captions `.srt`, YouTube titles / chapters, `_deliver/README.txt` |
| `04-custom-research/brief/recording-01.mp4`, the user's own screen recording (source of footage slot **rec**) | | `*-current-video.mp4`, the old HR.com videos (still on YouTube) |
| |

File names carry the ID: `stock/<slot>-<freepikId>.mp4` and `thumbnail/presenter-<freepikId>.jpg`.
The build reads frames from `build/footage/<slot>/`, so the **slot** name links a clip to its place in the video.

## How to rebuild one slot (for example, to change one shot)

1. Download the clip again by its ID: Magnific MCP `stock_download` (content type video, largest size).
   Download URLs are single-use, so call `stock_download` again on a 403. Save it as `stock/<slot>-<id>.mp4`.
   To **replace** a shot, pick a new clip instead (check every frame for modest dress, see SKILL.md),
   save it under the same slot name with its new ID, and update this list.
2. Cut the frames at 30 fps to the size in the table, numbered from 0001:
   ```
   ffmpeg -nostdin -ss <start> -to <end> -i stock/<slot>-<id>.mp4 ^
     -vf "setpts=PTS/<speed>,fps=30,scale=<width>:-2" -q:v 3 build/footage/<slot>/%04d.jpg
   ```
   Leave out `setpts` when the speed is 1×. `-nostdin` is needed inside a `while read` loop.
   Where the start is "not recorded", choose the stretch so the frame count matches the table. The build only needs
   that many frames, and holds the last frame if a beat runs long.
   Keep the frame count the same, or update the slot's frame count in the build HTML (`FOOT` / `clip()` entries).
3. Re-render with `_tools/render.mjs` (see SKILL.md for the render steps). ffmpeg comes from the npm package `ffmpeg-static`.

## Video 1, Webcasts (`01-webcasts`)

| Slot | Freepik ID | Frames | Size | Cut notes |
| --- | --- | --- | --- | --- |
| presenter | 8489168 | 300 | 800×450 | start not recorded |
| meeting | 5966820 | 307 | 640×360 | slowed 0.68× |
| expert | 2776917 | 352 | 480×270 | file damaged after ~12 s; 301 frozen lead frames removed |
| audience | 7079392 | 207 | 480×270 | slowed 0.58× |

Thumbnail photo: **137426187** (`thumbnail/presenter-137426187.jpg`).

## Video 2, Virtual Events (`02-virtual-events`)

| Slot | Freepik ID | Frames | Size | Cut notes |
| --- | --- | --- | --- | --- |
| presenter | 6802088 | 247 | 960×540 | source frames 175–421, `crop=2560:1440:560:40` then scale |
| expert | 8131164 | 240 | 960×540 | 2–10 s |
| counselor | 2398982 | 216 | 960×540 | 5.92 s slowed 0.82× |

Unused but licensed: 6631730 (old presenter, replaced over wardrobe).
Thumbnail photos: **378117715** (speaker, thumbnail v3), **428719660** (presenter, earlier thumbnail).

## Video 3, Buyer Activation (`03-buyer-activation`)

No stock footage, the video is all animation. Thumbnail photo: **435714416**.

## Video 4, Custom Research (`04-custom-research`)

| Slot | Freepik ID | Frames | Size | Cut notes |
| --- | --- | --- | --- | --- |
| open | 7303446 | 360 | 1280×720 | 3.0–15.0 s |
| board | 8442680 | 270 | 960×540 | 0–9.0 s |
| lap2 | 3062616 | 360 | 960×540 | 0–12 s |
| hud | 9952650 | 282 | 960×540 | 0–9.4 s |
| one | 3797563 | 294 | 960×540 | 1.2–11.0 s |
| well | 10102053 | 300 | 960×540 | 0–10 s |
| r1 | 6117970 | 192 | 480×270 | start not recorded |
| r2 | 2416709 | 246 | 480×270 | start not recorded |
| r3 | 7518003 | 150 | 480×270 | start not recorded |
| r4 | 2400363 | 154 | 480×270 | start not recorded |
| r5 | 3496520 | 246 | 480×270 | start not recorded |
| r6 | 179636 | 240 | 480×270 | brightened: `eq=brightness=0.03:gamma=1.18` |
| web | 8265550 | 246 | 960×540 | 0–8.2 s |
| data | 3415113 | 300 | 1280×720 | 2–12 s |
| client | 2916790 | 300 | 1280×720 | 0–10 s |
| rec | not stock | 180 | 1080×550 | first 6 s of `brief/recording-01.mp4` (the user's own recording, in git), 1080 wide |

Unused but licensed: 6135464, 2728405 (well-being slot, rejected over wardrobe).
Thumbnail photo: **17726425**.

## Video 5, Display Ads (`05-display-ads`)

| Slot | Freepik ID | Frames | Size | Cut notes |
| --- | --- | --- | --- | --- |
| open | 7138478 | 280 | 1280×674 | 0–9.3 s |
| member | 1436581 | 222 | 960×540 | from 0, only 0–7.4 s is usable (camera pushes in after) |
| marketer | 1911748 | 180 | 960×540 | 0–6 s |
| team | 6592416 | 180 | 960×540 | 4–10 s |
| leader | 7457910 | 210 | 960×506 | start not recorded |
| cm | 5990294 | 240 | 960×540 | 0–8 s |
| dm | 9691520 | 222 | 960×506 | 2.4–9.8 s |
| c1 | 1881782 | 269 | 480×270 | start not recorded |
| c2 | 6115672 | 264 | 480×252 | slowed 0.75× |
| c3 | 4236623 | 264 | 480×270 | start not recorded |
| c4 | 5426731 | 270 | 480×270 | start not recorded |
| c5 | 3299604 | 270 | 480×270 | start not recorded |
| c6 | 2399073 | 255 | 480×270 | slowed 0.66× |
| c7 | 6112763 | 270 | 480×252 | slowed 0.8× |
| c8 | 2388219 | 246 | 480×270 | start not recorded |

Unused but licensed (`stock/rejected/`): 3087211, 7457871, 7088169, 9715700, 2907074.
Thumbnail photo: **422703568**. Rejected thumbnail photos (`thumbnail/rejected/`): 428595029, 52773432.

## Video 6, Newsletters (`06-newsletters`)

| Slot | Freepik ID | Frames | Size | Cut notes |
| --- | --- | --- | --- | --- |
| open | 5479774 | 270 | 1280×720 | 2–11 s |
| hrpro | 2391984 | 215 | 960×540 | slowed 0.85× |
| tablet | 4364833 | 270 | 960×540 | 0–9 s |
| meet | 6917800 | 236 | 960×506 | slowed 0.65× |
| c1 | 3894083 | 270 | 480×270 | start not recorded |
| c2 | 9779870 | 270 | 480×254 | 4–13 s |
| c3 | 6592471 | 270 | 480×270 | start not recorded |
| c4 | 1236481 | 272 | 480×270 | slowed 0.6× |
| c5 | 2387655 | 256 | 480×270 | slowed 0.6× |
| c6 | 10270344 | 270 | 480×270 | start not recorded |

Unused but licensed (`stock/rejected/`): 7011292.
Thumbnail photo: **426144099**.
