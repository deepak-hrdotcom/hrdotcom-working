# Cert Prep Display Ads, December 2026: working context

Read this first when you resume this project in a new chat. The ad copy and links are in `ads-copy.md`.

## What this is

There are 11 paid display/retargeting ads for **HR Cert Prep Courses** (HR.com): 8 customer testimonials and 3 pass-rate ads. Each ad comes in **11 sizes** and **2 brand versions**, so 242 JPGs in total.

- **Sizes:** 1080×1080, 1200×628 and 1080×1920 (social/story); 600×600 and 600×315 (the 1080 and 1200 designs scaled down); and the display sizes 300×250, 300×600, 728×90, 160×600, 970×250 and 320×50.
- **1080×1920 story safe area:** logo, copy and button stay between y 250 and y 1520, clear of the top 250 px and bottom 400 px. Rochelle's cut-out is raised and fades out behind the button so it doesn't cover her face.
- **320×50:** logo, line and button only. No photo, props, attribution or button arrow.
- **Brands:** `hrcertprep` uses the HR Cert Prep Courses SVG logo. `hr-education` uses the hr.education logo: the colour version on light themes (snapshot, light, next2) and a white-text version on dark ones. Both logo files are in `ads/brand/`, made from the 3575px brand PNG. The official white file the user sent is only 201px, too small to use.
- **File size:** every display size must be **under 150 KB as JPG**. 1080×1080, 1200×628 and 1080×1920 are exempt and exported at q88.

- **Copy source:** Google Doc "Certification Prep Ad Copy October 2026", ID `1gJUjqO_eurMNJhS3oSZe_HL7RurzFXjt5AhBmyol0cQ`.
- **Audience:** HR professionals worldwide, mostly in the US and Canada.
- **Goal:** make people stop scrolling and click.
- **Status:** 2026-12-01: the 11 ads were built in 2 sizes (commit `38104c0`). 2026-12-02: added the 6 retargeting sizes and the hr.education brand version, un-mirrored three photos, and restored the missing 11b face rule. Later that day the 640×480 size was removed at the user's request.

## Files

```
certprep-ads-december-2026/
├── CONTEXT.md            ← this file
├── ads-copy.md           ← every ad: quote, attribution, CTA, link, headshot
├── .gitignore            ← keeps images/ local (public repo: customer photos + Freepik licence)
├── images/               ← LOCAL ONLY, not on GitHub
│   ├── <name>.png        ← raw headshots (gabriella, rochelle, natalie, alma, robby, alicia, karitza; kimberly, valerie unused)
│   ├── processed/        ← Magnific upscales and cut-outs used by the ads (*-flip = un-mirrored copies)
│   └── stock/            ← Freepik 3D assets + 1 AI render (see Assets)
└── ads/
    ├── ads.js            ← SINGLE SOURCE OF TRUTH: one entry per ad (copy, theme, link, photo placement per size), SIZES, BRANDS
    ├── ads.css           ← tokens, CTA, one block per theme × size, then the "Compact display sizes" section, review board
    ├── index.html        ← THEMES (1080/1200 builders) + compact() for display sizes; ?ad=&size=&brand= single ad, ?size= sheet of all ads, no query = board
    ├── brand/            ← hreducation-color.png, hreducation-white.png
    ├── render.mjs        ← Chrome screenshot → sharp JPG (quality stepped down until < 150 KB); `npm install` once
    ├── edit.mjs          ← visual editor server: `node edit.mjs` opens http://localhost:5178/ads/index.html?edit
    ├── editor.js         ← editor UI (drag, nudge, scale, font size, layer, hide, button text; Export buttons run render.mjs)
    ├── tweaks.js         ← the user's editor changes per "<ad>@<size>", applied on top of ads.css in every view and export
    └── exports/<brand>/<ad-id>/<brand>-<ad-id>-<size>.jpg   (brand = hrcertprep | hr-education)
```

**Workflow:**
1. Edit `ads.js` or `ads.css`.
2. From the `ads/` folder, run `node render.mjs [ad-id] [size]`. It renders both brands; add `--missing` to fill gaps only.
3. Check the JPG. For a quick look at one size across all ads, screenshot `index.html?size=300x250` (add `&brand=hr-education`).

**The user's own edits:** the user moves things in the visual editor (`node edit.mjs`), which writes `tweaks.js`. Treat `tweaks.js` as the user's decisions. Read it before you change any position in `ads.js` or `ads.css`, because tweaks shift elements relative to the CSS position (CSS `translate`/`scale`, so they stack on top of any `transform`). If you move an element in the CSS, its tweak still applies on top. Tweaks are per size; 600×600 and 600×315 inherit them from 1080×1080 and 1200×628.

To add a size, add it to `SIZES` in `ads.js`. Then either add it to `COMPACT_SIZES` in index.html (and write a frame block plus per-theme rules in the compact CSS section) or write one full CSS block per theme. Photo placement per size lives in `ads.js`.

**Compact sizes:** each theme keeps its background and signature prop (big word, stamps, arch, card, shield, target, cap), and the copy flows in one `.copy` column. Lines dropped where they don't fit (the user approved dropping secondary lines; the wording that stays is exact):
- **300×250:** ad 10 "On instructor-led courses"; ad 11b's sub line and "SHRM & HRCI" tag.
- **728×90:** ad 09's sub line; ad 10 "On instructor-led courses"; ad 11b's sub line, tag and faces.
- **160×600 and 970×250:** ad 11b's "SHRM & HRCI" tag.
- **320×50:** every attribution ("— Name, cert"); ad 09's sub line; ad 10's "95.6% Pass Rate! On instructor-led courses" row; ad 11b's sub line, tag and faces. To add an ad, add one entry to `ads.js`, plus a theme if it needs a new layout.

## Ads and their themes (each ad looks different on purpose)

| ID | Theme | Concept |
|---|---|---|
| 01-gabriella | newjob | "NEW JOB!" headline in 3D gold type behind her head, gold rim light, navy glass quote card, 3D briefcase |
| 02-rochelle | spotlight | Cobalt background, giant gold "PASS" behind her, round "aPHR" stamp, light confetti |
| 03-natalie | snapshot | Gold background, tilted taped photo card (her full photo, not a cut-out), huge "I PASSED!" |
| 04-alma | burst | Navy background, blue burst rays behind her shocked face, "SPHR" / "SHRM-SCP" tick stamps, toned-down confetti |
| 05-alma | review | Cobalt spotlight, giant gold serif quotation marks (Georgia), white review card, 3D verified badge |
| 06-robby | light | Light grid background, gold disc, "THANK YOU" in solid cobalt, cobalt button |
| 07-alicia | swirl | Her on the left, "manageable." in outline type, 3D blue metal swirl, gold badge |
| 08-karitza | arch | Arched window with gold ring on navy, "FIRST TRY!" in gold, links to the aPHR courses page |
| 09-pass-rate | stat | Giant "95.6%" as the hero, 3D bullseye with dart |
| 10-guarantee | guarantee | AI-made cobalt shield with a gold tick on gold rays |
| 11b-next | next2 | Light layout, 3D graduation cap flying, avatar row of graduates ending in a gold "you" seat (option A was dropped) |

## Rules the user set (follow these strictly)

- **Copy word for word** from the doc. Don't invent labels, stats, kickers or UI text. Big background words and stamps may only reuse words from that ad's own copy. `*word*` in `ads.js` only means the highlight colour; `|` is a line break.
- **It must look like a senior creative designer made it.** Use layers, depth and scale: cut-outs, big type behind the person, 3D props. Flat or "novice" layouts got rejected.
- **Use one concept per ad.** Too many accents fighting each other got rejected (Gabriella's pillars, arrow and sparkles). Stripping everything back was rejected too, as "too basic". What worked was one idea carried by every element.
- **Every ad looks different.** No identical templates.
- **The button is the loudest element.** On 1080 it's a full-width bar about 115px tall (font 42, glow ring, arrow in its own circle); on 1200×628 it's font 32. The logo is large: 350px wide on 1080, 290px on 1200×628.
- **Check contrast against the actual background.** Rejected before: white "THANK YOU" on a light background, and the blue logo shield and "Courses" text on cobalt. On cobalt backgrounds the logo uses `--lg-shield: ink; --lg-accent: #DBEAFE`.
- **Confetti goes behind people and away from text,** and stays subtle.
- **Rejected:** the abstract liquid-metal wave ("alien element"). Freepik 3D props (confetti, badges, target, cap, briefcase) were liked.
- **Brand:** Plus Jakarta Sans, Midnight `#090D1A`, Navy `#0B1A4A`, Cobalt `#1D4ED8`/`#2563EB`, Gold `#FBBF24`. Use the ADA-checked colour pairs.

## Assets and Magnific

- **Photos:** upscaled 2× (ultra-sublime, 90 credits), then background removed (3 credits).
- **Photo extensions (130 credits each):** Rochelle (top of hair) and Gabriella (hair and left shoulder) were extended with AI; the user was asked to confirm this is OK for real customers.
- **Stock** (`images/stock`, Freepik, about 40 credits each): confetti-gold, badge-check, gradcap, target, briefcase, swirl-blue. `wave-gold-blue` is unused.
- **AI:** shield-ai, made with Nano Banana 2.1 (65 credits).
- **Spent so far:** about 1,400 credits total, with about 168,000 remaining.

## Gotchas

- **Hard cut-out edges:** a cut-out's hard edges must line up with the canvas edge, or sit hidden behind a frame or card (the `arch`, `card` and `glass` elements, or the button bar).
- **No drop-shadow on hazy cut-outs:** a CSS drop-shadow on a cut-out with faint background haze draws a grey box (this happened with Robby). The light theme uses `filter: none`. SVG alpha filters didn't work.
- **Stray specks:** `clip` in `ads.js` trims bits of leftover background per photo.
- **Mirrored selfies:** Natalie's, Alma's and Karitza's originals are mirrored. The ads now use `*-flip` copies (sharp `flop`), so HRCI and SHRM read correctly. Alma's clip polygon, Natalie's focus and the 11b face offsets were mirrored to match (face x' = 200 − s − x). Alma's SHRM certificate text looks garbled because the Magnific upscale invented letters; it isn't mirrored.
- **Alma after the flip:** her hard sleeve edge is now on the LEFT, so she sits at x = 0. The 05 quote mark moved to the right, and the review theme has no person drop-shadow, because the clip notch cut it into a visible box.
- **JPG save:** write the measured buffer with `writeFileSync`. `sharp(buf).toFile()` re-encodes at q80; this bug was in the first exports on 2026-12-02 and is now fixed.
- **Parallel Chrome:** don't pass `--user-data-dir` (locked profiles make Chrome exit with code 21). render.mjs closes stdin and kills Chrome after 40 s, then retries.
- **Chrome headless:** when running it from bash, add `< /dev/null`, or it can hang.
- **Public repo:** never commit `images/`.

## Pending feedback (2026-12-02, not applied yet)

The user may make these changes in the editor (`node edit.mjs`). Check `tweaks.js` before you apply any of them.

1. **01-gabriella, 1080×1920:** move the button down. Right now it covers her mouth.
2. **02-rochelle, 160×600:** move the button up so it sits just below the text, and use the empty space. Move the confetti behind her, not into the empty middle. Move the aPHR stamp closer to her.
3. **03-natalie, 160×600:** the button runs to 4 lines. Use the space better.
4. **Button text, all ads and sizes:** wherever the button is too narrow and the text wraps past 2 lines, shorten it to a generic label such as "Learn More". The user approved this, but only for sizes where the width is too small. The full text stays everywhere else.

## Open items

- **Program page URL:** missing for ads 03–07 and 09–11 (`PROGRAM_PAGE = null` in `ads.js`).
- **Kimberly and Valerie:** their headshots exist but have no copy in the doc.
- **Ad 11b's six graduate faces:** confirm the customers' consent covers use outside their own ads.
