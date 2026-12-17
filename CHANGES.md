# Changes in this update (CV + portfolio content review)

Originals were not touched. This is a separate copy. Nothing has been published or deployed.

## CV PDFs (`tools/build_resume.py`)
- New structure: Technical Skills, Professional Experience, Education, Languages, Selected Projects. No summary section.
- Full CV (2 pages) and one-page CV are now different files with the same facts. One-page uses shorter bullets (`SHORT` in the script).
- One selected project only: ChatBotRAG, checked against the public repository.
- Skills use your 7-category list, comma-separated.

## Website
- Minebea: company name "MinebeaMitsumi (Cambodia) Co., Ltd.", title "IT Programmer Staff", bullets rewritten from your brief (Telegram, Grafana/Prometheus, support and documentation, IT-department coordination).
- Max Savings and the co-op role: "built/took over/owned" wording replaced by "improved/worked on/contributed to". "Three chunking strategies and three embedding models" removed (count not in your brief).
- Biomass Exchange: retry handling and delivery-status tracking removed (not in your brief); Go, PostgreSQL, Ubuntu added.
- Education: "First Class Honors" and the scholarship line removed (not in the transcript or your brief). Coursework line added.
- Skills: rebuilt to your confirmed list. Removed Kubernetes, Docker Compose, Raspberry Pi, Pandas, Power BI, KHQR payments. Added the missing items from your list. Colour bar levels kept.
- ChatBotRAG card rewritten from the repository (weighted BM25 + vector fusion, optional re-ranking, SignalR streaming, JWT with Admin/User roles, BLEU/GLEU/F1/LLM-judge evaluation, xUnit tests). "I built all of it" removed.
- DataPilot AI: Kubernetes removed from its stack. Hero text no longer says "own it from screen to database".
- Tests updated; `CHROME_PATH` env var lets the browser test use an installed Chrome.

## Second pass: aligned to the supplied CV text
- Experience intros and bullets on the site and in both PDFs now use the supplied wording word for word (job titles, dates, locations as supplied).
- Both PDFs use the same text. The one-page CV is the same content at a smaller type size; the full CV is two pages.
- Skills: Vite removed (not in the supplied list); "Others" renamed "Other Tools and Practices".
- Education: supplied wording (graduation date, GPA, relevant academic areas). The site keeps its Academic work list below it.
- ChatBotRAG project text in the PDFs is the supplied text.
- Site: Biomass and Max Savings project cards updated to the supplied wording.

## Third pass: section order and resume links
- Section order is now: Experience, Skills, Projects, Education, Contact, Jamoon, Life (numbers 01-05, Jamoon "Log 06", Life 07). Navigation follows the same order.
- Why the site showed only one page: every "Resume" button opened ChornChhery_Resume.pdf (the full CV), and in the original files both PDFs were identical one-page files. The one-page PDF was not linked anywhere. Now the hero and Contact have "Full resume (2 pages)" and "One-page resume" buttons; the top-bar Resume button opens the full CV. Sitemap lists both PDFs.

## Fourth pass: portfolio review
- Privacy: transcript.pdf redacted (student ID removed from page and text); three emails blurred in the RAG admin screenshot.
- Case files: new "Main technical decisions" field; ChatBotRAG now has problem, intended users, decisions and status (all checked against the repo). Intended users added for the factory system and BiomassX. Jamoon Store no longer reads as finished.
- SEO: Open Graph and Twitter text updated, og:site_name, image alt, author, theme colour, JSON-LD description, robots.txt, sitemap lists both PDFs.
- Khmer: three new labels. Cache version is now 20261217b.
- Verification: see the final report; extra checks (responsive overflow, nav anchors, case file, lightbox, Khmer toggle, links) all pass.

## Fifth pass: requested edits
- Removed "/ FIELD LOG" from the brand and "Log 00" from the hero; Jamoon's "Log 06" label is now "My start-up".
- Resume buttons: top bar and hero say "Resume" (one page). Contact has "Resume" (one page) and "Full Resume" (two pages). Full Resume appears only in Contact.
- CV PDFs: headline line removed; Languages is one per line (Khmer — Native, Thai — Advanced, English — Intermediate).
- Hero: new introduction text, and new "Work on" and "Study" lines.

## Sixth pass: Education section
- Removed the transcript link and all six Canva slide links from Education (no links left in the section).
- Added Coursework (course names taken from the transcript, grouped) and Tools used at university (R, C and C++, K-Means, Decision Trees, XGBoost, from your skills decisions). Academic work entries now read as full sentences with the same facts; Thai-language presentations are noted in text.
