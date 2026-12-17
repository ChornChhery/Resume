# Chorn Chhery — Portfolio ("Field Log" redesign)

Plain HTML, CSS and JavaScript. No framework, no build step, no trackers. Works on GitHub Pages.

## Structure
- `index.html` — all page content (experience, Jamoon, skills, education, contact).
- `style.css` — design tokens at the top (`:root`): paper, ink, orange, blue; fonts.
- `app.js` — project data (`P` array), photo list (`L` array), filters, case-file dialog, lightbox, mobile menu.
- `assets/brand/og-card.jpg` is the 1200×630 share image. `assets/` — brand, fonts, showcase (project screenshots + `thumbs/`), life (photos + `thumb/`), tech icons.
- `ChornChhery_Resume.pdf`, `ChornChhery_Resume_1page.pdf` (identical, one page each; generated), `transcript.pdf`, `sitemap.xml`.
- `tools/build_resume.py` — builds both resume PDFs from the site's own content. `tests/` — content and browser tests.
- `CHANGES.md` — what changed in this release. `REVIEW_NEEDED.md` — claims the owner must confirm.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Update content
- Text sections: edit `index.html`. Skills are `<button class="tech">` chips grouped by category; `data-level` must be one of "Professional experience", "Personal and freelance projects" or "University and learning". Experience entries are `<details class="job">` blocks; copy one to add a role.
- Add a project: add an object to `P` in `app.js` (`id, c, ty, t, one, o, p, s, m, tech, st`, optional `img` and `sh`). `c` is the filter: `pro | own | acad`. Empty fields are hidden automatically. Optional `d:[...]` adds the “How it flows” steps. Each project is also reachable at `index.html#case-<id>`.
- Replace images: keep the file name, or change the name in `app.js`. Project screenshots go in `assets/showcase/` (full size, `.png`) and `assets/showcase/thumbs/` (`.jpg`). Photos go in `assets/life/` and `assets/life/thumb/`.
- Resume: do not edit the PDFs by hand. Edit `index.html` / `app.js`, then run `python3 tools/build_resume.py` (needs `reportlab` and `beautifulsoup4`).
- Transcript: overwrite `transcript.pdf`, keeping the same name.

## After editing app.js or style.css
Change the `?v=` number on both links in `index.html` (for example to today’s date). Visitors’ browsers then fetch the new files instead of reusing cached ones.

## Deploy on GitHub Pages
Push the folder contents to the `Resume` repository, then Settings → Pages → deploy from branch `main`, root. The site will be at https://chornchhery.github.io/Resume/.

## Language switch
Khmer strings are in the `KM` object at the bottom of `app.js` (English text → Khmer). Add an entry and the matching element is translated automatically if it is a nav link, button, `h2`, filter, `.lead`, summary-table label or footer link.

## Tests
```
python3 tools/build_resume.py          # regenerate the resume PDFs after any content edit
python3 tests/check_content.py         # resume/site consistency, removed claims, unused assets, photo redactions
python3 tests/test_site.py [shots_dir] # browser test at 1440, 820 and 390 px (needs playwright + Chromium)
```
There is no build step for the site itself.
