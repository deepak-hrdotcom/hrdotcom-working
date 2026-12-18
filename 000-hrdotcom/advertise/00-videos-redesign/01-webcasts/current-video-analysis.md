# Webcasts (Video 02): Current Video Analysis

- **Source file:** `00-videos-redesign/webcasts-current-video.mp4` (YouTube: https://youtu.be/QuStAKBSBLc)
- **Analysed:** 2026-12-07
- **Specs:** 1280×720 (720p), 16:9, 23.976 fps, H.264. Length **87.5 s**. Stereo AAC audio at 44.1 kHz.
- **Screenshots:** `current/frames/t001.jpg` … `t088.jpg` (one frame per second; frame `tNNN` is roughly second NNN−1). Contact sheets with timestamps are in `current/sheets/sheet01–08.jpg` (12 seconds per sheet).
- **New script to compare against:** [../vendor-video-scripts.md](../vendor-video-scripts.md), section 1

---

## 1. Summary

The video is a stock-footage montage with burned-in captions. It has 18 shots in 87 seconds, which averages about 4.8 seconds per shot. Every script sentence appears as a caption bar at the bottom of the frame, over unrelated stock clips of people in offices and on video calls. Three short flat-vector animations are mixed in, along with a 14-second screen recording of the reporting dashboard, a dark testimonial card and a plain white end card.

There's no consistent art direction: footage, flat illustration, pop-art comic and a raw screen capture all appear, each in its own style. The HR.com brand shows up only on the white logo cards at the start and end, and as a thin multicolour stripe under the captions.

**Audio:** a **voiceover over a continuous music bed** (sound from 0.5 s to the end; mean level −19.4 dB, peak −2.6 dB). The VO was transcribed with Whisper (small.en, run locally). See section 2b. The captions are the VO's subtitles.

---

## 2. Shot-by-shot breakdown

Timings come from ffmpeg scene-change detection. Caption text is transcribed exactly as it appears on screen, including its errors.

| # | Time (s) | Visual | On-screen caption | Type |
|---|---|---|---|---|
| 1 | 0.0–2.3 | White card with the HR.com logo and "Maximizing Human Potential" tagline, small and centred. A thin grey line below it. | — | Logo card |
| 2 | 2.3–9.6 | Brick-walled office: three people with their backs to camera watch a man on a large video-call screen. Whiteboard with charts. | HR.com webcasts are a turnkey solution for companies wanting to share thought leadership and gather leads in the process | Stock footage |
| 3 | 9.6–13.4 | Night office: a woman at a desk on a 3-person video call, colourful wall behind. | We target an audience based on your topic and customer profile | Stock footage |
| 4 | 13.4–17.4 | A woman in a business jacket in the back seat of a car, on a laptop call, waving. | If you want to take your webcast programs up a notch , HR.com can help | Stock footage |
| 5 | 17.4–21.7 | Dark-navy animated network: white person icons in circles linked by dotted and solid lines, with nodes appearing. | With access to our HR community of close to 2 million HR professionals | Motion graphic |
| 6 | 21.7–26.6 | Low-angle selfie video: a smiling woman and a man in shirt and tie talking to camera. | we can bring you targeted HR decision makers to hear the topics most important to you | Stock footage |
| 7 | 26.6–28.8 | Pop-art comic burst on a polka-dot background: pink "FREE!" lettering on a lime-green splash. | Attendees can register for free and also earn valuable certification credits in the process | Motion graphic |
| 8 | 28.8–31.9 | Bright lobby: a young man hands a folder to a man and a woman on a sofa. | (same caption continues) | Stock footage |
| 9 | 31.9–37.0 | Flat illustration on cream: hands hold a tablet, a red "add user" icon pops up, and round avatar portraits float in. | We average 400+ registrations spanning the full spectrum of human capital | Flat animation |
| 10 | 37.0–40.0 | Dark meeting room: a woman in a black suit leans over a desk, writing. | Let HR.com do all the legwork for you, including webcast promotions | Stock footage |
| 11 | 40.0–44.0 | Over-the-shoulder shot of a man at an iMac, on a call with a waving woman. | We help you build more impressions leveraging our e-publications, email campaigns | Stock footage |
| 12 | 44.0–50.1 | Flat illustration on white with lilac blobs: a hand holds a phone, an orange envelope appears, avatar circles pop in, sparkles. | (e-publications caption, then) onsite marketing, and social media awareness through many channels | Flat animation |
| 13 | 50.1–64.1 | **Screen recording of the HR.com webcast dashboard** ("Demo Webcast", a 2021 date). Shows 274 attendees, 484 registrations, an attended-state donut, registration timeline, archived timeline, interests/job title/company size bars, a US map, survey and poll tables, and post-attendance charts. Slow scroll with zooms. | With HR.com you also get unmatched data and analytics → Our real-time dashboard gives you incredible insights about the webcast performance and your leads → Buyer intent data and lead integration is provided at no additional cost | Screen capture |
| 14 | 64.1–70.1 | Brick office: two women seen from behind watch a presenter in pink on a monitor. | An HR.com webcast expert will work with you to build your content, promotions, and presentation | Stock footage |
| 15 | 70.1–72.1 | Meeting through blurred foreground lights: two women and a bearded man at a laptop. | that will appeal to the HR audience, lending professionalism to the webcast from start to finish | Stock footage |
| 16 | 72.1–74.7 | Four colleagues huddled around a MacBook. | (same caption continues) | Stock footage |
| 17 | 74.7–77.4 | Group selfie: five diverse colleagues waving and pointing at the camera. | See what some of our clients have to say.... | Stock footage |
| 18 | 77.4–82.0 | **Testimonial card:** a darkened office photo with a red open-quote mark and white bold sans text. Key phrases are in green. The attribution is in red. | "HR.com's educational webcasts have been an effective way for Terryberry to **showcase our thought leadership** and to **generate qualified leads.** The HR.com staff helps make the process simple for us." — Jenny Watkins, Terryberry | Text card |
| 19 | 82.0–87.5 | **End card:** white background with the HR.com logo. A grey bar reads "So, let's get started", then "Sales@hr.com" appears in black bold and the bar changes to the contact line. | So, let's get started → Contact sales consultants today at sales@hr.com | End card |

**Pacing:** stock shots run 2–7 seconds. The dashboard is the longest stretch at 14 seconds. The testimonial is on screen for only about 4.6 seconds, which is too short to read 38 words comfortably.

---

## 2b. Voiceover transcript (Whisper, with timings)

| Time (s) | Voiceover |
|---|---|
| 0.0–9.6 | HR.com webcasts are a turnkey solution for companies wanting to share thought leadership and gather leads in the process. |
| 9.6–13.1 | We target an audience based on your topic and customer profile. |
| 13.1–17.6 | If you want to take your webcast programs up a notch, HR.com can help. |
| 17.6–30.5 | With access to our HR community of close to 2 million HR professionals, we can bring your targeted HR decision makers to hear the topics most important to you. |
| 25.3–35.9 | Attendees can register for free and they also earn valuable certification credits in the process. |
| 30.5–41.4 | We average 400-plus registrations, spanning the full spectrum of human capital. |
| 35.9–41.4 | Let HR.com do all the legwork for you, including webcast promotions. |
| 41.4–49.9 | We help you build more impressions, leveraging our e-publications, email campaigns, onsite marketing, and social media awareness through many channels. |
| 49.9–53.5 | With HR.com, you also get unmatched data and analytics. |
| 53.6–59.3 | Our real time dashboard gives you incredible insights about the webcast performance and your leads. |
| 59.3–64 | Buyer intent data and lead integration is provided at no additional cost. |
| 64–75.9 | An HR.com webcast expert will work with you to build your content, promotions, and presentation that will appeal to the HR audience, lending professionalism to the webcast from start to finish. |
| 75.9–77.5 | See what some of our clients have to say. |
| 77.5–82.1 | *(no VO: the testimonial card plays over music only)* |
| 82.1–83.7 | So let's get started. |
| 83.7–87.2 | Contact sales consultants today at sales@hr.com. |

Whisper's segments overlap at a few sentence boundaries. Where they did, the start times above are approximate to within about 1 s.

**VO observations**
- **Length and pace:** about 195 words in about 80 s of speech, roughly 140 words per minute. That's a calm, even corporate read, and it's almost wall-to-wall: there are no pauses between sections.
- **Script match:** the VO follows the *old* script exactly. It says "e-publications, email campaigns" (not General Ebulletin / HR Excellence newsletters), "build your content, promotions, and presentation", and "so let's get started". So the VO has to be **re-recorded** for the new script, not just re-captioned.
- **Captions vs VO:** the VO says "we can bring **your** targeted…" and "**they** also earn…", but the captions drop or misspell those words. The captions are a slightly corrupted copy of the VO.
- **Testimonial isn't read aloud.** The 38-word quote sits on screen for about 4.6 s with music only, so most viewers won't finish reading it.
- **Sync with the visuals:** captions change on VO sentence breaks, not on shot cuts. For example, "we can bring your targeted…" starts during the network animation, and the "free" sentence spills across the FREE! burst and the folder-handover shot.
- **Voice type:** a pitch estimate over the mix was inconclusive because the music bed skews it (median about 200 Hz). Confirm the voice gender and style by ear if it matters for casting the new VO.

---

## 3. Visual system

**Captions (the main text layer)**
- Bold white sans serif (Arial Black / Helvetica Bold style), centred, about 28 px at 720p, in one or two lines.
- Set on a translucent dark-grey box: about 85% black over footage, and solid mid-grey on the white end card.
- A **thin multicolour stripe** runs under the box (red, orange, yellow, green, teal, blue, magenta segments), apparently echoing the HR.com brand colours. This is the only recurring brand device.
- Captions are always in the bottom third, so they sit over people's bodies and the dashboard content.

**Footage**
- Generic corporate stock: brick-wall startup offices, video calls on screens, people seen from behind, selfie-to-camera clips. Most clips show *someone on a video call*, which is a loose fit for "webcast".
- Grading varies from clip to clip: warm tungsten, cool night, bright white lobby, dark moody room. There's no unified look.
- Diversity is reasonable: Black, white and Latina people of mixed gender, mostly 25–45 years old. No older professionals appear.

**Graphics and animation**
- Three unrelated styles: a dark-navy network motion graphic (shot 5), a pop-art "FREE!" comic burst (shot 7), and flat-vector "hand holding device" illustrations on cream and white (shots 9 and 12).
- None of them uses the brand colours or fonts consistently.

**Dashboard (shot 13)**
- A raw browser capture, with the HR.com nav bar and a 2021 date visible. Text is small and soft at 720p, and the caption bar covers part of it.
- It's the most *product-specific* and credible part of the video, but there are no callouts, highlights or zooms on individual figures.

**Testimonial card (shot 18)**
- The best-designed frame: large type, a clear hierarchy, highlighted benefit phrases and a red quote mark. The background is a desaturated office photo.

**Logo and end card**
- The logo is small (about 15% of frame width) on a flat white card, with no animation beyond a fade and the caption bar swap.
- "Sales@hr.com" is shown twice (as a heading and in the bar).

---

## 4. Caption copy vs the new script (2026 doc)

| On screen now | New script says | Change needed |
|---|---|---|
| "…up a notch **,** HR.com can help" | "…up a notch, HR.com can help" | Stray space before the comma (typo) |
| "we can bring **you** targeted HR decision makers" | "We can bring **your** targeted HR decision makers" | Typo; the sentence also starts lowercase |
| "Attendees can register for free and also earn…" | "Attendees can register for free and **they** also earn…" | Minor wording |
| "We average 400+ registrations…" | "We average 400 plus registrations…" | Same claim; **PMs still need to confirm the number is current** |
| "…leveraging our **e-publications, email campaigns**" + "onsite marketing, and social media awareness through many channels" | "…leveraging our **weekly General Ebulletin and targeted HR Excellence newsletters.** **We offer** onsite marketing and social media awareness through many channels." | Updated product names; the second line is a fragment on screen now |
| "An HR.com webcast expert will work with you to **build your content, promotions, and presentation**" | "…work with you to **help guide the development of your content promotions and presentation**" | Rewording |
| Testimonial: **Jenny Watkins, Terryberry** | Options: **Shaun Fiedler, Kore** (2024 webcast) or **Tori Villodas, SHL** (virtual event), both to be edited down | Replace the testimonial |
| "See what some of our clients have to say...." | "See what some of our clients have to say." | Four dots → one |
| "So, let's get started" | "So let's get started!" | Minor |
| Dashboard dated 2021, showing 274 attendees / 484 registrations | — | Needs a current dashboard capture (or a redrawn UI) |

---

## 5. What works and what doesn't

**Worth keeping**
- The one-idea-per-shot structure keeps the message easy to follow.
- The **real dashboard** gives proof that the product exists. It's the strongest content in the video.
- The **testimonial card treatment** (big type, highlighted benefits) is the best-designed moment.
- The multicolour stripe works as a light brand signature.
- The cast is reasonably diverse.

**Weak or dated**
- **There's no visual identity.** Stock footage, three clashing illustration styles and a comic burst make it feel assembled rather than designed.
- **The stock footage is generic and loosely related.** Video-call clips don't show *HR.com webcasts* specifically: no HR.com webcast player, registration page, certification credit badge or speaker slide appears.
- **Key numbers aren't dramatised.** "Close to 2 million HR professionals", "400+ registrations" and "free certification credits" only appear as caption text. None of them gets a big number on screen.
- **Captions do all the work.** They're small, sit on a grey box at the bottom and repeat what the VO says, so they read like subtitles, not designed typography.
- **The dashboard is a raw 2021 capture.** It's blurry at 720p, half-covered by the caption, and the date is visible.
- **There are copy errors**: "bring you", a stray comma space, lowercase sentence starts and "....".
- **The brand is weak at the start and end.** A small logo on a white card, no hook in the first 3 seconds, and a flat end card with no web address, button or clear next step beyond the email.
- **The resolution is only 720p**, and there's no captions-off or square/vertical version for social.
- **The testimonial is too short** to read (about 4.6 s for 38 words).

---

## 6. Open questions for the rebuild

1. There is a VO (confirmed). For the new version: a new human VO, an AI VO (e.g. a Magnific TTS voice), or music + kinetic type only? Should the testimonial be read aloud?
2. Which testimonial: Kore (Shaun Fiedler) or SHL (Tori Villodas)? Sue asked for either to be edited down.
3. Are "close to 2 million" and "400+ registrations" still accurate (PM validation)?
4. Can we get a fresh 2026 dashboard capture, with demo data and no client names?
5. Target length and formats: keep about 85–90 s at 16:9, and also make 1:1 / 9:16 cut-downs?
