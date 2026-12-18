# Video 4, Custom Research: current video and brief (2026-12-18)

## Current video
- File `../custom-research-current-video.mp4` (renamed from the user's "curstom-..." download). 118.1 s, 1280x720, 23.98 fps, VO + music, burned-in captions on a grey bar. On page 5 as `data-yt="BbhTTE4BVao"` in THREE places (hero `.ard-vid__frame` line ~491, services item line ~559, sticky stage line ~623).
- Frames `current/frames/t000...t117.jpg` (1 fps), sheets `current/sheet01-08.jpg`, VO `current/vo-transcript.json`.
- Shots: HR.com logo -> hr.research Institute logo (0-3 s) | ~20 stock clips of office people (meetings, charts, laptops), a 3D "trend" graphic (55-60 s), a "VIEWS" counter 35,916 -> 119,333 (63-66 s, invented demo number), night city, three old report covers (Management of the Digital Workforce, Flexible Employee Mobility, How Employees Learn 2021), a 2021-style lead demographics dashboard (bar charts + map, 86-93 s), Lee Klepinger quote (President, IAG & Managing Partner, Harrison Assessment) shown silently over clapping people (100-104 s), "Elevate your marketing campaigns with validated data from a trusted industry source - HR.com" as a closing TAGLINE over clapping people (105-110 s), white end card HR.com + hr.research logos, Sales@hr.com.
- Old VO = old script ("presents yourself as an industry expert", "125 exclusive primary research projects", "loyal followers", "Let HR.com do the legwork and you reap the benefits"). Must be re-recorded.
- Keep: research-institute identity, report covers as proof, the dashboard idea, people. Fix: generic dark stock, dated 2021 covers, invented view counter, captions burned in, silent testimonial.

## New script (from the user's screenshots `brief/sccript-01.png`, `-02.png`; strikethrough = removed)
P1 Position your brand as an industry authority with HR.com's custom research. We guide you from concept to publication — refining your topic, designing targeted surveys, and delivering actionable insights that showcasing your expertise and insights.
P2 Backed by over 30 years of industry experience, the HR Research Institute produces polished research reports and infographics. These assets expand your reach, capture high-intent leads, and fuel your content marketing and sales funnel for months.
P3 (not in the screenshots, from `../vendor-video-scripts.md`) At the same time, each report highlights current HR trends, benchmarks, and industry best practices that you can leverage. Because of our experience, we have a loyal audience eager for our research. You'll also benefit from third-party attribution, which can elevate the report's credibility and market reception.
P4 (not in the screenshots) Here are a few recent reports we've created for partners like you. Once the survey is fielded and results collected, you'll receive a branded research report, infographic, webcast, and qualified leads — all tracked through a real-time dashboard and integrated into your CRM at no additional cost.
P5 We manage the heavy lifting so you can focus on the results. Here is what one partner had to say:
P6 "Elevate your marketing campaigns with validated data from a trusted industry source." (old video: HR.com closing tagline, not a quote)
P7 Motivosity testimonial (Sue Kelley: optional, edit it down keeping the most impactful messaging). Person (page 5): Erika Rahman, Product Marketing Manager, Motivosity (page spells "Motivocity", a typo; Sue and the logo say Motivosity). Photo on HR.com CDN: `public-cdn.hr.com/remoteimages/website-images/2022_siteupdate/market_solution/images/erika-rahman.jpg`; logo `.../2025_siteupdate/education/motivosity.jpg`.
P8 Our team is happy to help you set up an exploratory call to learn more. Reach us at sales@hr.com.

Open points: "that showcasing" (grammar), P3/P4 confirmation, P6 placement, testimonial cut.

## Brief PDFs (`brief/`)
- research-report-01: HR.com's State of Employee Productivity and Engagement 2026 (Aug 2026, sponsors awardco, ita group), 56 pp.
- research-report-04: HR.com's State of Employee Retention 2026-27 (Nov 2026, Insperity, TAYLOR), 60 pp.
- research-report-05: HR.com's Future of Recruitment Technologies 2026-27 (Nov 2026, SAP SuccessFactors, FAMA, Socure), 41 pp. (The landing-page recording `brief/recording-01.mp4` is this report's web page: hero with tablet mockup, table of contents, findings with charts, "Did you know?" stat cards 49% / 41% / 81%, advisory board, sponsors, purple CTA band.)
- infographic-01: Hiring Trends and Strategies 2026 (Accurate), 8 pp.
- infographic-02: Is Your HR Tech Costing You Talent? (PageUp, labelled "Custom Research", "In partnership with"), 8 pp.
- The three reports are labelled "State of the Industry Research" (sponsored), not custom research. Use: real covers + a few inner pages for "a few recent reports we've created for partners like you" and the "research report, infographic, webcast" deliverables beat. No stats from them on screen or in VO (not script words).
- Renderer: scratchpad `pdf/render.mjs` (npm mupdf@1.3.0) `node render.mjs in.pdf outDir scale [pages|all]`, also writes text.txt.
