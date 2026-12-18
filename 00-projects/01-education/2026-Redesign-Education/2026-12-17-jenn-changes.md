# Jenn's "Cert Prep Site Updates" (Dec 15) — working log

Source: `Cert Prep Site Updates_Dec 2026_jenn.md` (this folder). Its 47 screenshots are embedded as base64, but they are tiny and uncropped.
**Use the large screenshots instead:** `jenn-dec15-screenshots/image1.png … image47.png`. They come from the user's enlarged copy of the doc (Google Doc `1xEqJ6u79iBftqCRwmHu_QPNrafxd1pGiSTjUs5zWBAM`, same text as the .md) and are numbered the same as `[imageN]` in the .md. Each one is cropped as it shows in the doc. Where the doc crops one source image into several (5–8, 29–33, 41), `imageN-full.png` holds the uncropped original.
The user pastes screenshots section by section. Rule: **do not assume. Ask when anything is unclear.** Change only what the doc asks.

Page map: `/en/hr-cert-prep/` = `our-program-dev.html`. The exam widget is used in `our-program-dev.html`, `why-certify-dev.html` and `prep-courses-dev.html` (popup). These are the only 3 files in this folder that have it.

## Done (2026-12-17)

### Row 1: Exam selection widget (all 3 files)
- [x] Removed the "SHRM: 16-week live online classes" link from all exam cards
- [x] Header → "Based on your exam eligibility, explore your certification options"
- [x] Exams shown side by side (CSS grid on the exam cards container; stacks on mobile)
- [x] 4-5 yrs + Bachelor's → PHR & SHRM-CP; 5-7 yrs + no degree → PHR & SHRM-CP (JS)
- [x] "Make CTA stand out" → step-2 result links bold with yellow #FEF3C7 highlight (user chose this)
- [?] **Open:** match Jenn's mockup wording too? Her mockup shows a different header ("Based on your responses, here are your HR certification options:"), an extra line, "SHRM/HRCI certification" labels, "EXPLORE PREPARATION OPTIONS" and short link names. The image is too blurry to read exactly. Waiting for the user to confirm the text and which header to use.
- Jenn's comment "will users be able to be tracked and f/u'd with?" → user replied: no tracking now, consider in future, needs Dev.

### Row 2: Pricing tiles (Our Program + Why Certify)
- [x] Our Program: PHR/SPHR/SHRM track moved above aPHR (schema ItemList reordered). Why Certify already had PHR first.
- [x] Left + middle tiles: "+ Shipping" removed, "Starting at" added above the price (light colour on the dark featured tile)
- [x] Print tiles renamed "Print and digital online version"; aPHR $350 + Shipping, PHR/SPHR/SHRM $535 + Shipping
- [x] Why Certify: "Materials-Only Preparation" renamed too, and "Prep from $480/$315" changed to $535/$350 (user approved)
- [x] VILT bullets (left tiles) and ALN bullets (middle tiles) replaced word for word (lowercase kept as written)
- [?] Asked the user: capitalise "up to 40 hours…" / "digital courseware…"? No answer yet. Print tile bullets left unchanged (doc gave none).

### Row 4: Pass assurance (Our Program)
- [x] Text replaced word for word, "course requirements" link kept
- [x] 3 chips: PHR/SPHR/SHRM Standard 16-week · PHR/SPHR/SHRM Accelerated 8-week · aPHR Standard 10-week

### Row 5: Remove noted facilitators (Our Program)
- [x] Melissa Bowen, Alaena Mallory, Chris Vokaty, Maricela Disch commented out (`REMOVED per Jenn, Dec 15 update`)

### Row 6: Email CTA not linking (Our Program / Pass Guarantee)
- Not a code bug. The live page and our file both have `mailto:certification@hr.com`. Most likely the reviewer's computer has no default mail app. Nothing changed. Pass Guarantee not checked yet.

- Pass Guarantee checked: `mailto:certification@hr.com` is correct there too. Nothing changed.

### Re-check of rows 1–6 against other pages (2026-12-17)
- Exam widget: only in the 3 files above. All done. The remaining "HRCI & SHRM: 16-week live online classes" links are a different link, which Jenn did not flag. Kept.
- Pricing tiles: only in Our Program + Why Certify. The prices on `prep-courses-dev.html` course cards are a different section (left for the Prep Courses rows).
- Pass assurance text + chips: only on Our Program.
- Facilitators: the facilitators section is only on Our Program. Maricela Disch still shows as the instructor of Group 23 in the `SHRM Online Prep Course.html` enrollment table. That row is already hidden. Not touched.

### Row 7: All pages – nav button "Our Programs"
- [x] The nav lives in the 2 templates, not in the page files: `00-template-dev/hr-cert-prep-main-pages.html` and `00-template-dev/hr-cert-prep-course-pages.html`. "Our Program" → "Our Programs" in both.

## Next
Doc rows after "Email CTA" onward (aPHR Instructor Led, Prep Courses, Cert Guidelines, Pass Guarantee). Wait for the user's screenshots.
Earlier open question: row 25 (medallion + product image) has no target page. Ask.

### Email link menu (user request, 2026-12-17, follows Jenn's row 6)
- Clicking any email link now opens a small menu: "Open in email app" / "Copy email address" (shows "Copied!"). Fixes the case where no default mail app is set.
- One self-contained snippet (`<!-- EMAIL LINK MENU -->` … `<!-- END EMAIL LINK MENU -->`) appended at the end of all 21 pages with email links (main pages, cert-prep-course-pages, faq-content, resource-articles/shrm-dev). Works for every `mailto:` link, so subject lines are kept. Not added to `forms/` (email template, no JS) or brand-guidelines / status-update.

### aPHR Instructor Led page (`cert-prep-course-pages/aPHR INSTRUCTOR LED COURSES.html`), rows 12–25
- [x] Course Overview: "400+ Practice Exam Questions" → "13 online simulated practice assessments"; overview image → `aPHR_MonitorBookandcards_2026.png`
- [x] 20+ Hours card: "from the HRCI or SHRM." → "from the HRCI."
- [x] View Sample Syllabus → Drive link `1zWcy4uVmkuMjCqXyzPAExwwy77Brd4Cu`
- [x] Money-Back card: refund sentence replaced (bold in doc not applied), sessions → lessons, "each of the practice tests included in the program.", "Take your aPHR exam…"
- [x] Pricing: "US + shipping" → "US" (3 tiles)
- Brochure + "Be the first" forms: CMS popups `loadPopup('fc_1715099269814')` / `fc_1761326694412`. Form lives in the CMS, not fixable in page HTML. Email link: covered by email link menu.
- [?] Asked user: "over 800" → wording; 65% → "averaging around 70%" sentence; Expert instruction link text + URL; related products (which medallion: eLearning card links to PHR eLearning); schema image; copy to other pages.
- [x] Round 2 (user: "use whatever she says"): "over 400+ practice test questions" (literal); "typically only averaging around 70% of test takers" (literal; "30% higher" line left as is); syllabus link now full Drive URL with ?usp=sharing; Expert instruction card got "View the Instructors" link → /en/hr-cert-prep/#prep-team, new window; related products: eLearning medallion → certprep-aPHR-v2-8x8.png (card link unchanged), aPHR Materials Only → aPHR_Bookandcards_2026.png; schema image → monitor image.
- [x] Same changes copied where identical: aPHR eLearning (Materials Only product image); PHR 8-week, PHR 16-week, SHRM Online, resource-articles/shrm-dev (Money-Back sentence, lessons, each of the practice tests, "US + shipping" → "US"); PHR eLearning ("US + shipping" → "US"). PHR pages keep "HRCI or SHRM", 800, 65%, old PHR medallion (aPHR-specific changes not copied).
- Not touched (different wording, "Must attend… / Must score…"): pass-guarantee-dev, specials-announcements-dev, template hr-cert-prep-main-pages.
- [x] Rule (user): external links open in new tab. Added target="_blank" rel="noopener noreferrer" to: aPHR Instructor Led syllabus Drive link; faq-content.html table links hrcp.com, hrci.org, shrm.org/certification (lines ~368/379/390; other copies already had it). [?] Asked: do www.hr.com links (Prime benefits, privacy page, SHRM syllabus) count as outside?

### Prep Courses page (`prep-courses-dev.html`), rows 26–33
- [x] "+ Shipping" removed: SHRM tile, 8-week, PHR eLearning ($890), aPHR 10-week ($765), aPHR eLearning ($590)
- [x] Print tiles (keep + shipping): PHR/SPHR/SHRM $480 → $535; aPHR $315 → $350; PHRi/SPHRi $440 → $535; aPHRi $225 → $350
- [x] Tab counts as written: PHR/SPHR/SHRM 6 → 4, aPHR 3 → 2, PHRi/SPHRi 3 → 2
- [x] "My credits" button commented out; contact grid 5 → 4 cols (tablet 3 → 2) so no empty slot
- Email links ("Email:" + "Share your feedback"): covered by the email link menu. Nothing changed.
- [x] FAQ "Pass Assurance" answer rewritten (prep-courses + pass-guarantee, HTML + schema), link to /en/pass-guarantee kept
- [x] FAQ "What's included" answer rewritten (prep-courses, HTML + schema)
- [x] SHRM tile commented out (user: remove); dropped from schema ItemList, positions renumbered. Grid now 3 + 2 (user: leave as is)
- [x] aPHR tab says 2 Options, all 3 cards kept (user: only change the number)
- [x] FAQ "How do I access my course?" rewritten (HTML + schema), The Hive waffle image removed (user)
- [x] "See more questions and answers" link → https://hrcom.kb.help/certification-prep-courses/ (new tab) under the FAQ list on prep-courses + pass-guarantee (URL from user; wording picked by Claude at user's request)
- [x] Product pages, prices only (user): PHR Materials Only $480 → $535, aPHR Materials Only $315 → $350, PHRi/SPHRi Materials Only $440 → $535 (text + schema). Shipping wording left as is on all product pages (user: none)

### Certification Guidelines (`cert-guidelines-dev.html`), rows 34–36
- [x] SHRM pass rates: CP 68% → 69%, SCP 50% → 56%, note "(based on the Spring 2026 testing window)"
- [x] HRCI holders: aPHR 10,184 · PHR 63,311 · SPHR 40,672 · PHRi 3,932 · SPHRi 3,741 (GPHR/PHRca not on page). Legacy backup untouched.
- [?] Waiting on Jenn (user is commenting in her doc): aPHRi column content; "add exam to column header" meaning; SHRM 130,000 combined + date note; 1 ethics credit (columns + wording)

### Pass Guarantee, rows 37–38
- [x] "Valid for all primary live credentials" → "Applicable towards all domestic certification exams"
- [x] "scheduled sessions" → "scheduled lessons"; "on all practice exams" → "on each practice exams" (literal). Same 2 sentences also changed in specials-announcements-dev + template hr-cert-prep-main-pages ("practise" kept)
- [x] Singular confirmed: "on each practice exam included in the program." (3 files)

### Our Program (`our-program-dev.html`), Jenn comment 2026-12-18
- [x] "Timed for busy HR schedules" card: removed the note "*With the exception of aPHR courses, which are all 10 weeks.*" (the whole `edu-schedule-note` paragraph). Searched all Cert Prep pages: this was the only place it appeared. Source notes `ourprogram.md` not changed.
- [x] Jenn comment 2026-12-18, "20+ Hours of Live Lessons" card: removed "the" in "certification exam from the HRCI/SHRM" → "from HRCI" (aPHR Instructor Led), "from HRCI or SHRM" (PHR 8-week, PHR 16-week), "from SHRM" (SHRM Online, resource-articles/shrm-dev). Same fix on aPHR eLearning ("the aPHR certification exam from HRCI.").
- [x] Jenn comment 2026-12-18, "Add link to open in new window to view the Instructors": small "View profile ›" link under each instructor's credentials, opens HR.com profile in new tab (name itself not linked, user 2026-12-18), URLs from `Current Site/cert-prep-tracker/utils.html`: Steven Yee, Helena Quick, Maricela Disch, Beverly Dance, Dan Rivera, Billy Keene. Applied on our-program-dev (5 visible), aPHR Instructor Led (Billy Keene), PHR 8-week (Helena Quick), SHRM Online (Maricela Disch, Helena Quick), resource-articles/shrm-dev (Steven Yee). Small `.edu-inst-profile` style added per page (13px blue, underline on hover).
- [?] Our Program shows 8 people: Jennifer Marants, Greg Osmond + 6 instructors (Melissa Bowen, Alaena Mallory, Chris Vokaty, Maricela Disch are commented out; Maricela link reverted there). Only Debra Braden (our-program, PHR 16-week, SHRM Online) has no profile URL in utils.html. Jennifer + Greg not linked. Waiting on user.
