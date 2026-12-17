#!/usr/bin/env python3
"""Content checks: resume/site consistency, removed claims, unreferenced assets, photo redactions.

Run from the repository root:   python3 tests/check_content.py
Requires: python3, beautifulsoup4, Pillow, and `pdftotext` (poppler-utils).
Exit code 0 = all checks passed.
"""
import re
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageStat

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
import build_resume as br  # noqa: E402

failures, passes = [], 0


def check(ok, msg):
    global passes
    if ok:
        passes += 1
    else:
        failures.append(msg)
        print("FAIL:", msg)


def norm(t):
    t = t.replace("\u2019", "'").replace("\u2013", "-").replace("\u2014", "-")
    return re.sub(r"\s+", " ", t).strip().lower()


def pdf_text(name):
    return subprocess.run(["pdftotext", str(ROOT / name), "-"], capture_output=True, text=True, check=True).stdout


# ---------------------------------------------------------------- 1. resume vs website
data = br.read_site()
pages = lambda pdf: int(re.search(r"Pages:\s+(\d+)", subprocess.run(["pdfinfo", str(ROOT / pdf)], capture_output=True, text=True).stdout)[1])
check(pages("ChornChhery_Resume_1page.pdf") == 1, "ChornChhery_Resume_1page.pdf is not exactly one page")
check(pages("ChornChhery_Resume.pdf") in (1, 2), "ChornChhery_Resume.pdf should be one or two pages")
for pdf in ("ChornChhery_Resume.pdf", "ChornChhery_Resume_1page.pdf"):
    full = pdf == "ChornChhery_Resume.pdf"
    t = norm(pdf_text(pdf))
    for n, j in enumerate(data["jobs"]):
        for field in ("title", "company", "dates"):
            check(norm(j[field]) in t, f"{pdf}: {field} of role '{j['title']}' missing: {j[field]}")
        check(norm(j["intro"]) in t, f"{pdf}: intro of role '{j['title']}' missing")
        for b in j["bullets"]:
            check(norm(b) in t, f"{pdf}: bullet missing for '{j['title']}': {b[:70]}")
    for g, items in data["skills"]:
        check(norm(g) in t, f"{pdf}: skill group missing: {g}")
        check(norm(", ".join(items)) in t, f"{pdf}: skill list differs for {g}")
    check("software developer | ai engineer" not in t, f"{pdf}: headline line should not be in the CV")
    check("chatbotrag" in t and "github.com/chornchhery/rag" in t, f"{pdf}: selected project missing")
    for needle in ("3.69 / 4.00", "26 october 2026", "2022 - 2026", "chherychorn@gmail.com", "linkedin.com/in/chhery-chorn",
                   "github.com/chornchhery", "chornchhery.github.io/resume", "khmer", "native", "thai", "advanced", "english", "intermediate"):
        check(needle in t, f"{pdf}: education/contact fact missing: {needle}")
# the one-page and full versions must not contradict each other: same roles, same skills, same project stack
for pdf in ("ChornChhery_Resume.pdf", "ChornChhery_Resume_1page.pdf"):
    t = norm(pdf_text(pdf))
    check(norm(br.PROJECT["stack"]) in t, f"{pdf}: project stack missing")
    for b in br.PROJECT["bullets"]:
        check(norm(b) in t, f"{pdf}: project bullet missing: {b[:60]}")

# ---------------------------------------------------------------- 2. removed / unconfirmed claims
FORBIDDEN = [
    r"\bteeth\b", r"77 panel", r"local llm", r"nestjs", r"\bflask\b", r"flutter", r"\bdart\b", r"\bredis\b", r"node\.js",
    r"30\+", r"\bowned\b", r"\bpromoted\b", r"roll ?back", r"version control so admins", r"configuration version",
    r"with versioning", r"14 (email|notification)", r"28 (thai|template)", r"\(28 templates\)", r"implemented:",
    r"minebea-team", r"passport",
    r"first class honou?rs", r"psu-tuyf\)", r"scholarship student", r"retry handling", r"delivery-status", r"three embedding models",
    r"minebeamitsumi inc", r"kubernetes", r"microservices", r"websocket", r"power bi", r"\bpandas\b", r"docker compose",
    r"messaging-platform", r"took over a chatbot", r"i built all of it",
]
# Jamoon Store (a personal project) keeps its own stack line; Docker Compose is allowed in app.js only
ALLOW_IN = {"docker compose": ("app.js",)}
scan = ["index.html", "app.js", "style.css", "README.md", "sitemap.xml"]
texts = {f: (ROOT / f).read_text(encoding="utf-8") for f in scan}
texts["ChornChhery_Resume.pdf"] = pdf_text("ChornChhery_Resume.pdf")
texts["ChornChhery_Resume_1page.pdf"] = pdf_text("ChornChhery_Resume_1page.pdf")
for name, txt in texts.items():
    # skill icons are inline SVG path data; strip before scanning
    body = re.sub(r"<svg.*?</svg>", "", txt, flags=re.S)
    for pat in FORBIDDEN:
        if name in ALLOW_IN.get(pat.replace("\\", ""), ()):
            continue
        m = re.search(pat, body, re.I)
        check(not m, f"{name}: forbidden/unconfirmed wording found: '{m.group(0) if m else ''}'")

# ---------------------------------------------------------------- 3. Jamoon list is split
html = texts["index.html"]
check("<b>Built:</b>" in html and "<b>Planned or still being finished:</b>" in html,
      "Jamoon section must separate Built from Planned/unfinished")

# ---------------------------------------------------------------- 4. assets
alltext = html + texts["app.js"] + texts["style.css"]
used = set()
for f in (ROOT / "assets").rglob("*"):
    if f.is_file() and f.parts[-3:-1] != ("assets", "tech"):
        pass
referenced = set(re.findall(r"assets/[\w./-]+\.(?:png|jpe?g|svg|ttf|txt)", alltext))
js = texts["app.js"]
for m in re.finditer(r'img:"([^"]+)"', js):
    referenced |= {f"assets/showcase/{m[1]}", f"assets/showcase/thumbs/{m[1].replace('.png', '.jpg')}"}
for m in re.finditer(r"sh:\[([^\]]*)\]", js):
    for n in re.findall(r'"([^"]+)"', m[1]):
        referenced.add(f"assets/showcase/thumbs/{n}.jpg")
for m in re.finditer(r'\["((?:psu|work|away)-[a-z0-9-]+)"', js):
    referenced |= {f"assets/life/{m[1]}.jpg", f"assets/life/thumb/{m[1]}.jpg"}
for r in sorted(referenced):
    check((ROOT / r).exists(), f"referenced asset missing: {r}")
KEEP = ("assets/brand/", "assets/fonts/")
for f in (ROOT / "assets").rglob("*"):
    rel = f.relative_to(ROOT).as_posix()
    if f.is_file() and rel not in referenced and not rel.startswith(KEEP) and not rel.startswith("assets/tech/"):
        check(False, f"unreferenced asset would be published: {rel}")
# tech icons: every icon file should be used by the site or be deleted
for f in (ROOT / "assets" / "tech").glob("*"):
    check(f"assets/tech/{f.name}" in alltext, f"unreferenced tech icon: {f.name}")

# ---------------------------------------------------------------- 5. photo redaction regression
im = Image.open(ROOT / "assets/life/psu-transcript.jpg").convert("L")
region = im.crop((252, 285, 308, 308))
check(ImageStat.Stat(region).mean[0] < 40,
      "psu-transcript.jpg: ID/passport redaction block is missing")
im_thumb = Image.open(ROOT / "assets/life/thumb/psu-transcript.jpg").convert("L")
sx = im_thumb.width / im.width
r2 = im_thumb.crop((int(256 * sx), int(288 * sx), int(304 * sx), int(305 * sx)))
check(ImageStat.Stat(r2).mean[0] < 60, "thumb/psu-transcript.jpg: redaction block is missing")

# ---------------------------------------------------------------- 6. internal links
ids = set(re.findall(r'id="([^"]+)"', html))
for h in set(re.findall(r'href="#([^"]+)"', html)):
    if not h.startswith("case-"):
        check(h in ids, f"in-page link target missing: #{h}")
for f in re.findall(r'href="([\w./-]+\.(?:pdf|xml))"', html):
    check((ROOT / f).exists(), f"linked file missing: {f}")

print(f"\n{passes} checks passed, {len(failures)} failed")
sys.exit(1 if failures else 0)
