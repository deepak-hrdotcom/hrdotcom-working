---
name: advertise-redesign
description: Context, rules, decisions and status for the HR.com "Marketing with HR.com / Advertise" 8-page CMS redesign in 000-hrdotcom/advertise/000-advertise-redesign. Load before working on any advertise page, the advertise template, or its header/footer.
---

# Advertise Redesign (Marketing with HR.com)

Read this whole file before touching the project. Also follow `.agents/skills/cms-html-constraints/SKILL.md`.

## 1. What this is
The 8 public pages HR.com uses to sell advertising to HR-tech vendors (B2B marketers who buy leads, webcasts, events, research, display ads, newsletters, directory listings). The old pages look dated and inconsistent. The goal is a modern, fast, exciting redesign that makes a marketer want to buy.

Audience: marketing managers and demand-gen leads at HR software and services companies.
Primary actions on every page: Download Media Planner (lead-form popup) and Talk to us (sales@hr.com / 1-877-472-6648).

## 2. Folder map
`000-hrdotcom/advertise/000-advertise-redesign/`
- `html-backup-donotedit/` originals. NEVER edit. `000-template-Advertise_2022-backup.html` is the CMS template, `0X-backup-*.html` are page bodies, `backup-market-solution.css` is the legacy global CSS.
- `screenshot/` full-page screenshots of the current live pages (00 to 07).
- `pages/` new page bodies, one file per page, pasted whole into $desc_long. `01-advertise-hub.html` is DONE and approved (v2).
- `template/000-template-Advertise_2026.html` the new CMS template (see section 13).
- `mockups/` direction comps A, B, C, C2 and the rejected v1 hub.
- `preview/` generated previews. Do not edit by hand.
- `tools/build-preview.sh <page>` renders a page body inside the 2026 template (jQuery and legacy CSS loaded, `$public` to CDN, `loadPopup` stubbed) into `preview/<name>.preview.html`. Supports `#goal=<id>`.

Screenshots: headless Chrome at `/c/Program Files/Google/Chrome/Application/chrome.exe --headless=new --hide-scrollbars --virtual-time-budget=8000 --window-size=1440,4300 --screenshot=...`. Headless clamps width to about 500px, so for mobile load `preview/_mobile.html` (a 390px iframe) at window width 600. No python on this machine; use bash, sed, or the Edit tool.

## 3. How the CMS template works
Every page renders inside the template in this order:
1. Sub-nav tabs (template)
2. `$vendorLeadForm` (template, keep)
3. `$desc_long` = the page body file
4. "Our Happy Customers" logo marquee (template)
5. "We would love to help you" contact block (template)
6. `$designAttribute:masterD_no_sidebar` (template, keep)

The template also loads market_solution.css, Owl Carousel and has jQuery and Bootstrap from the host. New code must not depend on them and must use new class names (prefix `ard-`) so legacy CSS cannot hit it.

## 4. User rules (non-negotiable)
- Content stays about 95 percent the same. Titles may be lightly edited. Do NOT add or remove sections. Visual redesign only.
- Hidden and commented-out legacy markup may be deleted (backups exist).
- CSS lives inside each page in its own style tag. Template CSS lives inside the template. NO external CSS files (CDN cache problems).
- Content width: 1280px max container (user request after v1).
- Colors: user now gives freedom to go beyond HR.com brand colors. HR.com motifs (4 dots in this order: EF4A3D, FDB414, 94C83D, 4AC4D6; rainbow row) used as accents.
- Must NOT look AI-generated or templated. Must look exciting to the target audience, visually rich, modern.
- Micro-interactions welcome.
- Build one page at a time. Page 1 sets the base for the rest.

## 5. Must preserve in every page
- `loadPopup('fc_...')` buttons with their exact id and name (Research has about 18 unique ones).
- YouTube video ids (hub D9m4G1e6Jxk; webcasts rjPik2znKPw, QuStAKBSBLc; buyer activation JvOruZwscIE; research BbhTTE4BVao, ItdMf4XjcUA, GhM6Re8dGkA; display ads LvWE12U_L5o, CioD9BxBcys).
- All `$public/...` asset paths and `$designAttribute:...` tokens (AdRoll, Pardot, helpdesk, quick_login_m, Online_Advertising).
- All hrefs.

## 6. Page inventory (live screenshots in screenshot/)
| # | Page | Backup file | Sections |
|---|------|-------------|----------|
| 1 | Advertise hub | 01-backup-advetise-to-hr-withus.html | hero (H1 Make your HR Marketing Dollars Go Further!, H2, 2 CTAs, video) / 6 goal words strip / intro "Reach the world's largest community of HR decision makers" / 9 channel cards with image, title, line, Learn More |
| 2 | In Person Events | 02-backup-in-person-events.html | hero over people photo / HRWest 2027 banner with 3 bullets and Sponsor CTA / testimonials |
| 3 | Webcasts and Virtual Events | 03-backup-webcast-and-virtual-events.html | hero / intro / 3 video or image rows / Need more virtual options link / Turnkey solution 4-item grid / Webcast solutions carousel / testimonials / 3 Bootstrap modals with stale 2022 dates |
| 4 | Buyer Activation | 04-backup-buyer-activation.html | hero with video / offer slider (3 slides) / 6-step grid / testimonials |
| 5 | Research | 05-backup-research.html | hero / 4 service cards / Research Institute slider / 3 rows (custom, state of industry, pulse) / case studies / article carousel / client testimonial / testimonials / Hot Topics modal (dates end Jan 2023) |
| 6 | Display Ads | 06-display-ads.html | hero with video / 3 video or image rows / 4-item grid / testimonials |
| 7 | HR Excellence Newsletters | 07-backup-hr-excellence-newsletters.html | hero / General Ebulletin block / 7 community newsletter cards / ad formats / Why partner 4 items / reader testimonial |
| 8 | HR Directory | 08-backup-hr-directory.html | hero / intro / 3 steps / peek inside / listing live row |

Known content issues to flag, not silently fix: stale modal dates (pages 3 and 5), duplicate testimonial quote (Lillian Panettiere and Jenny Watkins on page 2), template CSS typos (`}da` and `0;h`) that break the `.adv_center_secton>h3` rule, two hub card titles with empty href.

## 7. History and feedback
v1 hub (2026-11-30), REJECTED. User: "ugly", "old design looks better", "not exciting".
What v1 did: indigo hero with YouTube thumbnail, white goal-picker panel with chips, the 9 channels as a plain list of rows (small thumbnail, title, grey line, arrow) separated by hairlines, logo tiles, indigo contact band. Roboto Flex, slightly wide headings.
Why it failed:
- Far too austere. Mostly white, grey text and hairlines read like a docs index, not a media kit.
- Nine identical rows gave no hierarchy and wasted the photography.
- Too little color. Brand-color restraint was over-applied.
- The hero had no energy beyond a flat block and a yellow YouTube thumbnail.
- The goal filter itself was liked as an idea, but the list it filtered looked bad.
Lessons: richer color, bigger imagery, varied hierarchy, depth and energy. Show 2 or 3 quick direction mockups (screenshots) for approval before building a full page.

## 8. Direction (decided, built as hub v2, see 11)
- Give each channel its own color identity (events, webcasts, research, buyer activation, display, newsletters, directory). The hub shows all of them. Each sub-page then adopts its channel color, which ties the 8 pages into one system.
- Hub channels as a varied bento grid with large images and color fields, with featured tiles bigger. Keep the goal filter as an option above it (matching tiles stay vivid, others recede, no list reorder).
- More energetic hero with depth and real imagery, not a flat block.
- 1280px container.
- Before coding the full page, render 2 or 3 hero and hub direction mockups and let the user pick.

## 9. Technical conventions (keep)
- Wrappers: `ard-tpl-nav` (template top), `ard-page` with `data-ard-tab="<tab>"` (page body), `ard-tpl-foot` (template bottom). All CSS scoped to the wrapper.
- Typography in px with !important at the 6 breakpoints from cms-html-constraints. Headings `text-transform: none`.
- Pill buttons (999px) per CMS skill; gradient E51069 to EF4A3D for primary.
- YouTube as click-to-load facade (thumbnail at i.ytimg.com/vi/<id>/maxresdefault.jpg, iframe from youtube-nocookie.com on click).
- Carousels in vanilla JS with scroll-snap. No Owl, no jQuery, no Bootstrap modal; use native dialog.
- Comments ASCII only, no plus, ampersand, or dash characters beyond hyphen.
- Respect prefers-reduced-motion. Visible focus states.
- NEVER put block elements (div, p, h1 to h4, ul, li, section) inside a, button or span. The CMS editor hoists them out and breaks the layout (hub people strip broke this way on 2026-11-30). For a clickable tile use a div tile plus a text-only link whose ::after overlay (position absolute, inset 0) covers the tile. Scan before handoff for block inside inline.

## 10. Direction mockups (2026-11-30, user picked C, then C2 with dark hero)
`000-advertise-redesign/mockups/` holds 3 hub direction comps (hero plus channel section, 1280px), each an HTML file plus PNG:
- A `A-night-stage` dark ink stage, glowing color orbs, tilted video with photo cards, bento of channel-color tiles. Font Archivo (wide).
- B `B-color-field` cream base, Bauhaus brand-color shapes with photos clipped in, dark ticker of goal words, tiles with ink outline and hard offset shadow. Fraunces serif plus Instrument Sans.
- C `C-duotone-spectrum` magenta-orange-violet gradient hero with a tilted film strip of duotone channel photos, goal words as a 6-cell bar, white cards with numbered duotone photos in channel color. Bricolage Grotesque.
Image constraint found: all `ms_banner_img_0X.jpg` are 704x240 strips (img_09 is 704x920, HRdirectory-bg 2121x1414). Never show them taller than about 240px or wider than about 704px, or they blur. Square or tall tiles need color fields, circles, or new photography.
User feedback on C (2026-11-30): liked it but "too much, looks like Instagram", must read as HR. Answer is `C2-balanced.html` (add `?dark` for the navy hero), with light and dark PNGs. Changes: no Instagram gradient (light lavender or navy hero), natural-color photos of people with only a channel-color fade at the bottom, straight people strip instead of a tilted one, no stickers, Plus Jakarta Sans instead of condensed Bricolage, goal words with line icons (funnel, mic, megaphone, trend, star, target), color limited to accents (labels, 5px bars, numbers, arrows).

## 11. Hub v2 (2026-11-30), APPROVED by user
`pages/01-advertise-hub.html` is now v2 (v1 copy kept at `mockups/_v1-rejected-01-advertise-hub.html`). Previews: `preview/hub-1280.png`, `hub-1280-goal-leads.png`, `hub-mobile.png`.
- Page rhythm (fixes "too much white"): navy hero, white goal bar overlapping, lavender #F4F2FA channel section with white cards, white customer logos, navy contact. Opens and closes on navy.
- Font: Plus Jakarta Sans (Parts A, B, C).
- Channel tokens: each channel has `--c` (text safe on white, AA checked) and `--cb` (bright decor). webcasts 5B2EE0/8A63FF, events C8352A/EF4A3D, research 0A7F8B/4AC4D6, custom research 0A6FB0/3FA0E0, activation A85A00/FDB414, display D10F60/F0448C, newsletters 367F28/94C83D, directory 2156D9/5B8CFF. Never use EF4A3D, D27A00, 0B8C99 or 3E8E2E as text on white (they fail AA).
- Goal bar is the filter (buttons with icons). Matches get a ring in `--cb`, others fade and go grayscale, order never changes. Goal to channel mapping is a draft from v1 (data-goals), needs sales confirmation.
- Sub-nav: user rejected the rainbow underline on the active tab. Active tab is now a navy pill (17153B, white bold text), hover is a light pill. No underlines in the nav.
- Hero people strip REMOVED (2026-11-30): it repeated 5 of the 9 channel cards and added a section the original never had. Do not reintroduce duplicate previews of content that appears further down a page. Custom Virtual Event Platform is the full-width violet banner card.

## 12. Cross-page variety plan (user agreed it matters; apply from page 2)
Shared: sub-nav, type scale, buttons, card component, footer, navy plus mist rhythm. Varies per page:
- Hero tint: each sub-page hero is navy washed with its own channel color (events coral, webcasts violet, research teal, activation amber, display magenta, newsletters green, directory blue). Only the hub shows every color.
- Hero layout by content type: photo-led (events), video-led (webcasts, buyer activation, display), report-led (research), product mock (newsletters, directory).
- Signature module per page from its own content: steps timeline (buyer activation 6 steps, directory 3 steps), video rows (webcasts, display), service cards and case studies (research), newsletter card wall (newsletters), event banner (events).

## 13. New template (2026-11-30)
`template/000-template-Advertise_2026.html` = original template lines 1 to 71 (editlink, market_solution.css, legacy style block with its typos) and lines 760 to end (Owl CSS and JS, swocas_slider init, hradbtmwrapper, masterD_no_sidebar) kept byte for byte. Only swapped: old hr_custom_submenu nav (now PART A, navy pill active tab) and old customers plus adv_talk contact (now PART C, dots stacked above "Our Happy Customers", 35 logos, second set cloned by script). Legacy pages 2 to 8 verified rendering inside it (Owl testimonials work). Legacy pages get the active tab by URL match; new pages by `data-ard-tab` on `.ard-page`.
- Page files in `pages/` now hold only the page body (PART B), ready to paste into $desc_long.
- `tools/build-preview.sh <page>` now renders the page inside the 2026 template with jQuery and the live legacy CSS, so previews show real CSS conflicts. Works for backup pages too.

## 14. Status and next step (read this first in a new chat)
Done and approved: hub page (`pages/01-advertise-hub.html`) and new template (`template/000-template-Advertise_2026.html`).
Next: page 2, In Person Events (`html-backup-donotedit/02-backup-in-person-events.html`, live screenshot `screenshot/01-In-Person-Events.jpeg`).
How to work each page:
1. Read the backup body and live screenshot. List every section, popup id, video id, href, and content issue (page 2: duplicate testimonial quote for Lillian Panettiere and Jenny Watkins, flag it).
2. Reuse the hub system: `.ard-page` wrapper with `data-ard-tab` (page 2 is `in-person`), Plus Jakarta Sans, type scale, buttons, card styles, navy and mist rhythm. Copy the shared CSS from the hub file.
3. Apply section 12: navy hero washed with the channel color (events coral, `--c` C8352A, `--cb` EF4A3D), a hero layout suited to the content, one signature module from the page's own content. No added sections, no duplicate previews.
4. Show the user 2 quick hero plus signature-section mockups at 1280px before the full build (they asked for direction first on new base designs).
5. Build, run the block-inside-inline scan, preview through the template at 1280 and mobile, then hand over.
User style: short answer first, then details. Wants rich, colorful, not austere, not "Instagram". Prefers being told the reasoning behind design choices.
