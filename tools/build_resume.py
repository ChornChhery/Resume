#!/usr/bin/env python3
"""Build ChornChhery_Resume.pdf (full) and ChornChhery_Resume_1page.pdf from the website's own content.

Skills, experience, education and contact details are read from index.html, so the PDFs and the site
cannot drift apart. The one-page version uses the same facts with shorter bullets (SHORT below).
Edit the site, then run this script again.

Requires: python3, reportlab, beautifulsoup4.   Usage (from the repository root):
    python3 tools/build_resume.py
"""
import re
import sys
from pathlib import Path

from bs4 import BeautifulSoup
from reportlab.lib.colors import HexColor, black
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import HRFlowable, PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://chornchhery.github.io/Resume/"
LINK = HexColor("#1a4fa3")

# One-page version: same roles and facts as the website, fewer and shorter bullets (keyed by role order).
SHORT = [
    [
        "Develop and maintain internal business applications for production operations, including a factory operations management system (production-line visualization, workforce information, attendance, employee transfers, dashboards).",
        "Develop and improve attendance and leave-management workflows: Telegram-based requests, approvals and reporting.",
        "Contribute to a production engineering management application (production layouts, worker assignments, workforce rosters, leave information).",
        "Build Grafana and Prometheus monitoring dashboards, work on Raspberry Pi-based production counting, support users with troubleshooting and write user guides.",
    ],
    [
        "Improved document processing, splitting and indexing, and worked on hybrid retrieval combining vector search and BM25.",
        "Compared chunking strategies and embedding models, and evaluated retrieval and answer quality.",
        "Improved source-passage references in answers and contributed to chat features: login, roles, searchable history and user-specific memory.",
        "Developed administrative retrieval settings and worked on API documentation and automated tests.",
    ],
    [
        "Improved the chatbot interface, prepared designs in Figma and took part in the .NET 9 to .NET 10 upgrade.",
        "Contributed to an e-office email interface and the frontend of QR-code check-in.",
        "Wrote unit tests and took part in team development work.",
    ],
    [
        "Developed email notifications for order and contract events and supported Thai and English templates.",
        "Worked on background email delivery, profile-completion reminders and booking-history features.",
    ],
]

# Selected project: facts checked against the public repository (github.com/ChornChhery/RAG-).
PROJECT = {
    "title": "ChatBotRAG",
    "kind": "personal project",
    "link": "https://github.com/ChornChhery/RAG-",
    "stack": "C#, .NET 10, ASP.NET Core, Blazor WebAssembly, SignalR, SQL Server, Qdrant, Ollama",
    "full": [
        "Document assistant: users upload PDF, text and Markdown files and chat with them. Answers stream in real time and cite the source passages.",
        "Hybrid retrieval combining BM25 keyword search and vector search, with three chunking strategies and optional re-ranking.",
        "JWT login with Admin and User roles, and a REST API documented with Swagger.",
        "Evaluation tool that scores answers with BLEU, GLEU, F1 and an LLM judge; xUnit tests.",
    ],
    "short": [
        "Upload PDF, text and Markdown files and chat with them; answers stream in real time and cite source passages.",
        "Hybrid BM25 and vector retrieval, three chunking strategies, JWT login with roles, evaluation with BLEU, GLEU, F1 and an LLM judge.",
    ],
}


def esc(t: str) -> str:
    return t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def clean(t: str) -> str:
    return re.sub(r"\s+", " ", t).strip()


# ---------------------------------------------------------------- read the site
def read_site():
    soup = BeautifulSoup((ROOT / "index.html").read_text(encoding="utf-8"), "html.parser")
    data = {}
    jobs = []
    for d in soup.select("details.job"):
        s = d.find("summary")
        meta = [clean(x) for x in s.find("span").get_text().split("·")]
        jobs.append(
            {
                "title": clean(s.find("b").get_text()),
                "company": meta[0],
                "city": meta[1],
                "type": meta[2],
                "dates": clean(s.find("em").get_text()),
                "intro": clean(d.find("p").get_text()),
                "bullets": [clean(li.get_text()) for li in d.select("li")],
            }
        )
    data["jobs"] = jobs

    groups = []
    for g in soup.select(".tech-group"):
        groups.append((clean(g.find("h3").get_text()), [b["data-name"] for b in g.select("button.tech")]))
    data["skills"] = groups

    edu = clean(soup.select_one("#education p").get_text())
    main, _, langs = edu.partition("Languages:")
    parts = [clean(x) for x in main.split("·")]
    gpa, _, coursework = parts[2].partition(". ")
    data["edu_degree"] = parts[0]
    data["edu_dates"] = parts[1]
    data["edu_gpa"] = gpa.rstrip(".")
    data["edu_coursework"] = coursework.strip()
    data["edu_langs"] = clean(langs).rstrip(".")
    acad = []
    for li in soup.select("#education ul.plain")[0].select("li")[:3]:
        acad.append(clean(re.sub(r"Slides.*$", "", li.get_text())).rstrip(" ↗"))
    data["academic"] = acad

    data["email"] = soup.select_one('a[href^="mailto:"]')["href"].split(":", 1)[1]
    ld = soup.select_one('script[type="application/ld+json"]').string
    data["sameas"] = re.findall(r'"(https://[^"]+)"', ld.split("sameAs")[1])
    data["based"] = clean(soup.select_one("#contact p:not(.lead):not(.acts)").get_text())
    return data


# ---------------------------------------------------------------- build the PDF
def build(out_path: Path, data, full: bool):
    fs, ld = (9.0, 11.3) if full else (8.5, 10.2)
    base = ParagraphStyle("b", fontName="Helvetica", fontSize=fs, leading=ld, alignment=TA_LEFT, textColor=black)
    name = ParagraphStyle("n", fontName="Times-Roman", fontSize=21, leading=23, alignment=1)
    head = ParagraphStyle("h", fontName="Helvetica-Bold", fontSize=8.6, leading=10.5, alignment=1)
    center = ParagraphStyle("c", parent=base, alignment=1)
    sec = ParagraphStyle("sec", fontName="Times-Roman", fontSize=11.5, leading=13, spaceBefore=7 if full else 5, spaceAfter=0.5)
    jobh = ParagraphStyle("jh", parent=base, fontName="Helvetica-Bold")
    jobd = ParagraphStyle("jd", parent=base, fontName="Helvetica-Bold", alignment=2)
    jobm = ParagraphStyle("jm", parent=base, fontName="Helvetica-Oblique")
    bullet = ParagraphStyle("bl", parent=base, leftIndent=9, bulletIndent=1, spaceBefore=0.8 if full else 0.5)

    def link(url, label=None):
        return f'<link href="{esc(url)}" color="#1a4fa3">{esc(label or url.replace("https://", "").rstrip("/"))}</link>'

    S = []
    S.append(Paragraph("Chorn Chhery", name))
    S.append(Paragraph("IT Programmer · Software and AI Engineer", head))
    S.append(Paragraph(esc(data["based"].replace(". Open", " | Open").replace("Based in ", "").rstrip(".")), center))
    contacts = [f'<link href="mailto:{data["email"]}" color="#1a4fa3">{esc(data["email"])}</link>']
    for u in data["sameas"]:
        contacts.append(link(u))
    contacts.append("Portfolio: " + link(SITE))
    S.append(Paragraph("  |  ".join(contacts), center))
    S.append(Spacer(1, 2))

    def section(title):
        S.append(Paragraph(title, sec))
        S.append(HRFlowable(width="100%", thickness=0.6, color=black, spaceBefore=0, spaceAfter=2.5))

    section("TECHNICAL SKILLS")
    for title, items in data["skills"]:
        S.append(Paragraph(f"<b>{esc(title)}:</b> {esc(', '.join(items))}", base))

    section("PROFESSIONAL EXPERIENCE")
    for n, j in enumerate(data["jobs"]):
        row = Table([[Paragraph(esc(j["title"]), jobh), Paragraph(esc(j["dates"]), jobd)]], colWidths=[None, 38 * mm])
        row.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                                 ("TOPPADDING", (0, 0), (-1, -1), 3 if full else 2), ("BOTTOMPADDING", (0, 0), (-1, -1), 0)]))
        S.append(row)
        S.append(Paragraph(esc(f"{j['company']} · {j['city']}"), jobm))
        if full:
            S.append(Paragraph(esc(j["intro"]), base))
        for b in (j["bullets"] if full else SHORT[n]):
            S.append(Paragraph(esc(b), bullet, bulletText="•"))

    if full:
        S.append(PageBreak())
    section("EDUCATION")
    S.append(Paragraph(f"<b>{esc(data['edu_degree'])}</b>", base))
    S.append(Paragraph(esc(f"{data['edu_dates']} | {data['edu_gpa']}"), base))
    if full:
        S.append(Paragraph(esc(data["edu_coursework"]), base))
        for a in data["academic"]:
            S.append(Paragraph(esc(a), bullet, bulletText="•"))

    section("LANGUAGES")
    S.append(Paragraph(esc(data["edu_langs"]) + ".", base))

    section("SELECTED PROJECTS")
    P = PROJECT
    S.append(Paragraph(f"<b>{esc(P['title'])}</b> ({esc(P['kind'])}) | {esc(P['stack'])} | {link(P['link'])}", base))
    for b in P["full" if full else "short"]:
        S.append(Paragraph(esc(b), bullet, bulletText="•"))

    doc = SimpleDocTemplate(
        str(out_path), pagesize=A4, leftMargin=14 * mm, rightMargin=14 * mm, topMargin=11 * mm, bottomMargin=10 * mm,
        title="Chorn Chhery - CV", author="Chorn Chhery", subject="Resume", creator="tools/build_resume.py",
    )
    doc.build(S)


def main():
    data = read_site()
    if len(data["jobs"]) != 4 or len(data["skills"]) != 7:
        sys.exit(f"Unexpected site content: jobs={len(data['jobs'])} skill groups={len(data['skills'])}")
    build(ROOT / "ChornChhery_Resume.pdf", data, full=True)
    build(ROOT / "ChornChhery_Resume_1page.pdf", data, full=False)
    print("wrote ChornChhery_Resume.pdf (full) and ChornChhery_Resume_1page.pdf (one page)")


if __name__ == "__main__":
    main()
