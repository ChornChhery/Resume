# QA Report

## Original audit
Old site: dark green + neon-lime, 315 KB single HTML, GSAP scroll effects, laptop "case viewer", Khmer/English switch (`km.js`). Both resume PDFs were byte-identical. Section numbers repeated (two "07"). Biomass Exchange was present in the old site.

## Direction implemented
"Field Log": a factory shift-log / engineering logbook. Warm paper with ruled lines, ink black, safety orange, steel blue. Barlow Condensed (your supplied font) for headings, Georgia for reading, monospace for stamps and labels. Numbered log pages (00–07), taped ID-photo hero with real portrait, "shift sheet" summary, expandable role entries, case files for projects, Jamoon as an inverted ink section.

## Facts checked against the resume (latest) and transcript
- Four roles and dates match the resume exactly; Max Savings internship and full-time role are separate entries.
- Education: resume says GPA 3.69, First Class Honors. The supplied transcript is dated 02/01/2026 and ends at Semester 1/2025 with cumulative 3.68 (132 credits). Site uses 3.69 (resume). **Please confirm.**

## Tests run (real browser, Chromium via Playwright)
| Check | Result |
|---|---|
| Desktop 1366, tablet 820, mobile 390: horizontal overflow | Pass (none) |
| Console errors / failed or 4xx requests, all three sizes | Pass (none) |
| Static local links and images in index.html | Pass (none missing) |
| Project filter (Business = 5, All = 11) | Pass |
| Case-file dialog opens; screenshots open in lightbox; arrow keys move; Esc closes | Pass |
| Photo filter (Campus = 10) and photo lightbox | Pass |
| Experience expand/collapse | Pass |
| Mobile menu opens, link tap navigates and closes menu | Pass |
| Screenshots captured in `preview/` | Done |

## Round 2 additions (all re-tested)
- Case files now have shareable links: `index.html#case-leave`, `#case-skincare`, etc. (ids are in `app.js`). Opening one from a link works; closing it resets the address to `#projects`.
- "How it flows" step diagrams in 7 case files (factory app, leave system, BiomassX, AI document assistant, ChatBotRAG, Skincare, Restaurant QR). Each step is taken from your resume or the old site text; no extra architecture was invented. Tested: 6 steps render in the leave case on desktop, tablet, mobile.
- Skills now list where project evidence supports them ("Used in"). Skills with no project evidence here are said so on the page.
- Six academic slide links restored (Canva, from the old site). The leave-bot "repository" button on the old site only pointed to your GitHub profile, so there was no separate repo link to restore.
- New share image `assets/brand/og-card.jpg` (1200×630, your portrait + name); Open Graph now uses it.
- Contrast: orange darkened to #b43a0a and the Jamoon section uses lighter tints. Computed ratios: ink/paper 14.3, orange/paper 4.8, white/orange 5.9, blue/paper 7.9, grey notes 6.5 and 8.5, Jamoon heading 7.5, Jamoon labels 8.6 and 9.3. All 4.5 or higher.
- Keyboard: Tab order starts at Skip link, then logo, nav, Resume, hero buttons. Enter opens a case file; Esc closes it and focus returns to the same button. Focus outline present on every stop checked (first 14).
- PDFs: resume (1 page), one-page resume (1 page) and transcript (8 pages) open with pdfinfo/pdftotext. Not opened in a browser viewer.

## Round 3: responsive audit and fixes
Swept 16+ viewports (320, 360, 375, 390, 414, 568×320, 667×375, 768, 820, 861, 900, 960, 1024, 1180, 1280, 1440, 1920, 2560). No horizontal overflow at any size. Bugs found and fixed:
- Landscape phones: the open menu was taller than the screen and could not scroll, so Contact and Resume were unreachable. Menu now scrolls, uses two columns on short screens; Resume checked reachable at 320×568, 568×320, 667×375.
- Tap targets of 15 to 26px (logo, slide links, Back to top, desktop nav) raised to about 44px.
- Header wrapped between about 860 and 940px; fixed (language button moved after the menu, "FIELD LOG" tag hidden below 1000px). Header height is a constant 66px from 861 to 1440, English and Khmer.
- iPhone notch / landscape safe areas supported (`viewport-fit=cover`); dialogs use dynamic viewport height; text-size-adjust set; text 14px minimum on phones; larger layout and 20px text at 1600px and wider.
- Khmer/English switch added (see below). Measured fits in both languages at 320, 568 and 1440.

## Khmer switch (draft, needs your review)
Button in the header. It translates navigation, hero text, buttons, section titles, filters, the contact sentence and the summary-table labels, and remembers the choice. Experience details, case files, skills and education stay in English. The Khmer text was written by me, not a translator: please read and correct it in `KM` at the bottom of `app.js`. Khmer rendering depends on the visitor's device fonts (Noto Sans Khmer, Khmer UI, Leelawadee UI or Khmer OS System); this sandbox has no proper Khmer font, so the look of Khmer text was not verified visually.

## Round 4: skills, repositories, remaining items
- Skills restored to the logo grid from the old site: 62 technology logos in groups, colour bar for how recent (work now / earlier work / freelance and personal / university), and the original "where I used it" notes. New: works by tap, click, keyboard focus or hover (not hover-only); Esc or tap outside closes; the note stays inside the screen. Tested at 1366, 390 and 320 wide: 62 logos, no console or file errors, no overflow, popover in view, Esc closes, keyboard focus opens it.
- These notes are your original wording from the old site, not re-checked against new documents. Some mention projects not shown in the new Projects list (for example DataPilot AI). Check them.
- No repository links remain on the site. Only your personal GitHub profile (contact section and page metadata) is linked.
- Added a "How it flows" for the Teeth / Raspberry Pi counters (steps from the old site text). Jame, Laundry and coursework still have none.
- Khmer now also covers the case-file section labels. Case-file bodies are still English.

## Not tested / not done
- Live GitHub Pages deployment: untested. The 9 external links (LinkedIn, GitHub, Telegram, Canva slides) were counted but not opened; this environment cannot reach those sites.
- Screen reader behaviour: not tested. Keyboard focus was checked for the first 14 stops and the case-file dialog, not every control.
- PDFs were read for facts but opening them from the page in a browser was not tested.
- Real device testing: not done. Viewports, touch emulation and safe-area CSS were tested in Chromium only; Safari, Firefox and real iPhone / Android browsers were not run.

## Differences from the full brief (known limitations)
- Case studies are dialogs with their own links (`#case-id`), not separate HTML pages. Internal systems (factory app, leave bot, counters, Max Savings assistant, BiomassX) have no public screenshots and no diagrams, because none were supplied or verifiable.
- Flow diagrams exist for 7 projects; Jame, Laundry, the counters and coursework have none (not enough documented detail).
- Jamoon POS has no screenshots in the ZIP, so it has no images.
- Removed: laptop viewer, GSAP/tilt effects, Khmer/English switch (`km.js`), tech-logo hover grid. Khmer is now partial (see above). Old files are not in this ZIP.

## Needs your confirmation
1. GPA 3.69 (resume) vs 3.68 (transcript through 1/2025).
2. Dropped the old claim "raised university engagement by 20%" (no source in the ZIP).
3. Slide links were carried over from the old site but not opened to confirm they are still public. Leave-system screenshots exist in `assets/showcase/thumbs/` but were not used because the system is internal.
4. "My contribution" for Restaurant QR, Jame says only "listed on my resume"; add what you personally built.
5. Technology lists for Skincare, BiomassX and the personal RAG project are minimal; add the real stack.
6. Resume says "Open to relocating internationally and remote work"; not shown on the site. Add if you want it.
