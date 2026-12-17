#!/usr/bin/env python3
"""Browser test: loads the site at desktop, tablet and mobile widths and exercises every feature.

Run from the repository root:   python3 tests/test_site.py [screenshot_dir]
Requires: python3, playwright (with Chromium installed: `playwright install chromium`).
If a screenshot directory is given, full-page and section screenshots are saved there for visual review.
Exit code 0 = all checks passed.
"""
import functools
import os
import http.server
import re
import socketserver
import sys
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SHOTS = Path(sys.argv[1]) if len(sys.argv) > 1 else None
VIEWPORTS = {"desktop": (1440, 900), "tablet": (820, 1180), "mobile": (390, 844)}

failures, passes = [], 0


def check(ok, msg):
    global passes
    if ok:
        passes += 1
    else:
        failures.append(msg)
        print("FAIL:", msg)


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def serve():
    handler = functools.partial(Quiet, directory=str(ROOT))
    srv = socketserver.TCPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


def expected_projects():
    js = (ROOT / "app.js").read_text(encoding="utf-8")
    block = js[js.index("const P=[") : js.index("const L=")]
    return re.findall(r'\{id:"([^"]+)"(?:,d:\[.*?\])?,c:"([^"]+)",ty:"[^"]*",t:"([^"]*)"', block, re.S)


def run_viewport(pw, name, size, base):
    errors, bad = [], []
    b = pw.chromium.launch(executable_path=os.environ.get("CHROME_PATH") or None)
    ctx = b.new_context(viewport={"width": size[0], "height": size[1]}, device_scale_factor=1,
                        has_touch=(name == "mobile"), is_mobile=(name == "mobile"))
    page = ctx.new_page()
    page.on("console", lambda m: errors.append(m.text) if m.type in ("error", "warning") else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: bad.append(f"{r.status} {r.url}") if r.status >= 400 else None)
    page.on("requestfailed", lambda r: bad.append(f"failed {r.url}"))
    page.goto(base + "/index.html", wait_until="networkidle")
    tag = f"[{name} {size[0]}px]"

    # no horizontal scroll
    sw = page.evaluate("document.documentElement.scrollWidth")
    check(sw <= size[0], f"{tag} sideways scroll: page is {sw}px wide")

    # scroll through to trigger lazy images, then check every image decoded
    h = page.evaluate("document.documentElement.scrollHeight")
    for y in range(0, h, 600):
        page.evaluate(f"window.scrollTo(0,{y})")
        page.wait_for_timeout(40)
    page.wait_for_timeout(400)
    broken = page.evaluate("[...document.images].filter(i=>i.getAttribute('src')&&i.complete&&i.naturalWidth===0).map(i=>i.src)")
    check(not broken, f"{tag} broken images: {broken}")
    page.evaluate("window.scrollTo(0,0)")

    # cards / filters
    projects = expected_projects()
    cards = page.locator("#grid .card")
    check(cards.count() == len(projects), f"{tag} expected {len(projects)} cards, found {cards.count()}")
    for f, key in (("pro", "pro"), ("own", "own"), ("acad", "acad")):
        page.locator(f'.filters [data-f="{f}"]').click()
        shown = page.locator("#grid .card:visible").count()
        want = sum(1 for p in projects if p[1] == key)
        check(shown == want, f"{tag} filter {f}: shows {shown}, expected {want}")
    page.locator('.filters [data-f="all"]').click()
    check(page.locator("#grid .card:visible").count() == len(projects), f"{tag} filter All")

    # every case file opens, shows its title and closes
    for pid, _, title in projects:
        page.locator(f'#grid button[data-id="{pid}"]').scroll_into_view_if_needed()
        page.locator(f'#grid button[data-id="{pid}"]').click()
        dlg = page.locator("#case")
        ok = dlg.evaluate("d=>d.open")
        got = page.locator("#ct").inner_text() if ok else ""
        check(ok and got.lower() == title.lower(), f"{tag} case file '{pid}' did not open correctly (got '{got}')")
        if SHOTS and name == "desktop" and pid in ("biomassx", "docassist", "store"):
            dlg.screenshot(path=str(SHOTS / f"case-{pid}-{name}.png"))
        if SHOTS and name == "mobile" and pid in ("biomassx", "skincare"):
            dlg.screenshot(path=str(SHOTS / f"case-{pid}-{name}.png"))
        page.keyboard.press("Escape")
        check(not dlg.evaluate("d=>d.open"), f"{tag} case file '{pid}' did not close")
    # deep link
    page.goto(base + "/index.html#case-rag", wait_until="networkidle")
    check(page.locator("#case").evaluate("d=>d.open") and page.locator("#ct").inner_text().lower() == "chatbotrag",
          f"{tag} deep link #case-rag")
    page.keyboard.press("Escape")
    page.goto(base + "/index.html", wait_until="networkidle")

    # screenshot gallery -> lightbox
    page.locator("#photos button").first.scroll_into_view_if_needed()
    page.locator("#photos button").first.click()
    check(page.locator("#lb").evaluate("d=>d.open"), f"{tag} lightbox did not open")
    first = page.locator("#lc").inner_text()
    page.keyboard.press("ArrowRight")
    check(page.locator("#lc").inner_text() != first, f"{tag} lightbox arrow key did not advance")
    page.keyboard.press("Escape")
    page.locator('.filters [data-g="work"]').click()
    check(page.locator("#photos button:visible").count() == 3, f"{tag} photo filter 'work' should show 3")
    page.locator('.filters [data-g="all"]').click()

    # skills tooltip
    chip = page.locator("button.tech").first
    chip.scroll_into_view_if_needed()
    chip.click()
    tip = page.locator("#tip")
    check(tip.is_visible() and "Professional" in tip.inner_text(), f"{tag} skill tooltip did not appear")
    check("employer" not in tip.inner_text().lower() and "minebea" not in tip.inner_text().lower(),
          f"{tag} tooltip mentions an employer")
    page.keyboard.press("Escape")
    # every tooltip level is one of the three allowed labels
    levels = set(page.evaluate("[...document.querySelectorAll('button.tech')].map(b=>b.dataset.level)"))
    check(levels <= {"Professional experience", "Personal and freelance projects", "University and learning"},
          f"{tag} unexpected skill levels: {levels}")

    # navigation
    nav_ids = page.evaluate("[...document.querySelectorAll('#nav a[href^=\"#\"]')].map(a=>a.getAttribute('href').slice(1))")
    if name == "mobile":
        page.locator("#mbtn").click()
        check(page.locator("#nav").evaluate("n=>n.classList.contains('open')"), f"{tag} mobile menu did not open")
    for nid in nav_ids:
        check(page.locator("#" + nid).count() == 1, f"{tag} nav target #{nid} missing")
    if name == "mobile":
        page.locator('#nav a[href="#skills"]').click()
        check(not page.locator("#nav").evaluate("n=>n.classList.contains('open')"), f"{tag} mobile menu stayed open")

    # language toggle
    page.locator("#lang").click()
    check(page.evaluate("document.documentElement.lang") == "km", f"{tag} language toggle to Khmer")
    page.locator("#lang").click()
    check(page.evaluate("document.documentElement.lang") == "en", f"{tag} language toggle back")

    # content assertions on the rendered page
    body = page.inner_text("body")
    for bad_text in ("14 notification", "28 Thai", "versioning", "roll back", "Teeth", "Implemented:"):
        check(bad_text not in body, f"{tag} rendered page still contains '{bad_text}'")
    check("Built:" in body and "Planned or still being finished:" in body, f"{tag} Jamoon built/planned split missing")

    # a text element wider than its container = clipped text
    clipped = page.evaluate("""[...document.querySelectorAll('h1,h2,h3,p,li,.btn,.card h3')]
        .filter(e=>e.offsetParent&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflowX!=='visible')
        .map(e=>e.tagName+':'+e.textContent.trim().slice(0,40))""")
    check(not clipped, f"{tag} clipped text: {clipped}")

    # filter out expected noise
    errors = [e for e in errors if "favicon" not in e.lower()]
    check(not errors, f"{tag} console errors/warnings: {errors}")
    check(not bad, f"{tag} failed requests: {bad}")

    if SHOTS:
        page.goto(base + "/index.html", wait_until="networkidle")
        h = page.evaluate("document.documentElement.scrollHeight")
        for y in range(0, h, 500):
            page.evaluate(f"window.scrollTo(0,{y})")
            page.wait_for_timeout(30)
        page.wait_for_timeout(300)
        page.evaluate("window.scrollTo(0,0)")
        page.screenshot(path=str(SHOTS / f"full-{name}.png"), full_page=True)
        for sid in ("top", "work", "projects", "jamoon", "skills", "education", "life", "contact"):
            page.locator("#" + sid).screenshot(path=str(SHOTS / f"sec-{sid}-{name}.png"))
        if name == "mobile":
            page.evaluate("window.scrollTo(0,0)")
            page.locator("#mbtn").click()
            page.screenshot(path=str(SHOTS / "menu-mobile.png"))
        page.goto(base + "/index.html", wait_until="networkidle")
        page.locator("button.tech").nth(3).scroll_into_view_if_needed()
        page.locator("button.tech").nth(3).click()
        page.screenshot(path=str(SHOTS / f"tooltip-{name}.png"))
    b.close()


def main():
    if SHOTS:
        SHOTS.mkdir(parents=True, exist_ok=True)
    srv = serve()
    base = f"http://127.0.0.1:{srv.server_address[1]}"
    with sync_playwright() as pw:
        for name, size in VIEWPORTS.items():
            run_viewport(pw, name, size, base)
    srv.shutdown()
    print(f"\n{passes} checks passed, {len(failures)} failed")
    sys.exit(1 if failures else 0)


if __name__ == "__main__":
    main()
