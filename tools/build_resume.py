#!/usr/bin/env python3
"""Build ChornChhery_Resume.pdf (full) and ChornChhery_Resume_1page.pdf from the website's own content.

Skills, experience, education and contact details are read from index.html, so the PDFs and the site
cannot drift apart. The one-page version has the same text in a smaller type size.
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
from reportlab.platypus import HRFlowable, KeepTogether, PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://chornchhery.github.io/Resume/"
LINK = HexColor("#1a4fa3")

# Selected project: facts checked against the public repository (github.com/ChornChhery/RAG-).
PROJECT = {
    "title": "ChatBotRAG",
    "kind": "Personal Project",
    "link": "https://github.com/ChornChhery/RAG-",
    "stack": "C#, .NET 10, ASP.NET Core, Blazor WebAssembly, SignalR, SQL Server, Qdrant, Ollama",
    "intro": "A document-based AI assistant that allows users to upload documents and ask questions about their content, with answers linked to relevant source passages.",
    "bullets": [
        "Built document upload and processing workflows for PDF, text and Markdown files.",
        "Implemented hybrid retrieval combining BM25 keyword search and vector search to retrieve relevant document content.",
        "Developed real-time answer streaming using SignalR.",
        "Implemented document chunking strategies and retrieval options to experiment with retrieval quality.",
        "Added JWT-based authentication, Admin and User roles, and REST API documentation with Swagger.",
        "Built an evaluation workflow using BLEU, GLEU, F1 and an LLM-based judge, alongside automated tests with xUnit.",
    ],
}
HEADLINE = "IT Programmer | Software Developer | AI Engineer"
LOCATION = "Phnom Penh, Cambodia | Open to Remote Work and International Relocation"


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
    gpa, _, areas = parts[3].partition(". Relevant academic areas:")
    data["edu_degree"] = parts[0]
    data["edu_dates"] = parts[1]
    data["edu_grad"] = parts[2]
    data["edu_gpa"] = gpa.strip()
    data["edu_areas"] = areas.strip().rstrip(".")
    data["edu_langs"] = clean(langs).rstrip(".")
    data["academic"] = []

    data["email"] = soup.select_one('a[href^="mailto:"]')["href"].split(":", 1)[1]
    ld = soup.select_one('script[type="application/ld+json"]').string
    data["sameas"] = re.findall(r'"(https://[^"]+)"', ld.split("sameAs")[1])
    data["based"] = clean(soup.select_one("#contact p:not(.lead):not(.acts)").get_text())
    return data


# ---------------------------------------------------------------- build the PDF
FS1, LD1 = 7.9, 9.4  # one-page font size and leading (same text as the full CV)


def build(out_path: Path, data, full: bool):
    fs, ld = (9.0, 11.3) if full else (FS1, LD1)
    base = ParagraphStyle("b", fontName="Helvetica", fontSize=fs, leading=ld, alignment=TA_LEFT, textColor=black)
    name = ParagraphStyle("n", fontName="Times-Roman", fontSize=21, leading=23, alignment=1)
    head = ParagraphStyle("h", fontName="Helvetica-Bold", fontSize=8.6, leading=10.5, alignment=1)
    center = ParagraphStyle("c", parent=base, alignment=1)
    sec = ParagraphStyle("sec", fontName="Times-Roman", fontSize=11.5, leading=13, spaceBefore=7 if full else 4, spaceAfter=0.5)
    jobh = ParagraphStyle("jh", parent=base, fontName="Helvetica-Bold")
    jobd = ParagraphStyle("jd", parent=base, fontName="Helvetica-Bold", alignment=2)
    jobm = ParagraphStyle("jm", parent=base, fontName="Helvetica-Oblique")
    bullet = ParagraphStyle("bl", parent=base, leftIndent=9, bulletIndent=1, spaceBefore=0.8 if full else 0.3)

    def link(url, label=None):
        return f'<link href="{esc(url)}" color="#1a4fa3">{esc(label or url.replace("https://", "").rstrip("/"))}</link>'

    S = []
    S.append(Paragraph("Chorn Chhery", name))
    S.append(Paragraph(HEADLINE, head))
    S.append(Paragraph(LOCATION, center))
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
        row = Table([[Paragraph(esc(j["title"]), jobh), Paragraph(esc(j["dates"]), jobd)]], colWidths=[None, 50 * mm])
        row.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                                 ("TOPPADDING", (0, 0), (-1, -1), 3 if full else 1.5), ("BOTTOMPADDING", (0, 0), (-1, -1), 0)]))
        S.append(row)
        S.append(Paragraph(esc(f"{j['company']} · {j['city']}"), jobm))
        S.append(Paragraph(esc(j["intro"]), base))
        for b in j["bullets"]:
            S.append(Paragraph(esc(b), bullet, bulletText="•"))

    start = len(S)
    section("SELECTED PROJECT")
    P = PROJECT
    S.append(Paragraph(f"<b>{esc(P['title'])}</b> ({esc(P['kind'])}) | {esc(P['stack'])}", base))
    S.append(Paragraph("GitHub: " + link(P["link"]), base))
    S.append(Paragraph(esc(P["intro"]), base))
    for b in P["bullets"]:
        S.append(Paragraph(esc(b), bullet, bulletText="•"))
    S[start:] = [KeepTogether(S[start:])]

    section("EDUCATION")
    S.append(Paragraph(f"<b>{esc(data['edu_degree'])}</b> | {esc(data['edu_dates'])}", base))
    S.append(Paragraph(esc(f"{data['edu_grad']} | {data['edu_gpa']}"), base))
    S.append(Paragraph("Relevant academic areas: " + esc(data["edu_areas"]), base))

    section("LANGUAGES")
    S.append(Paragraph(esc(data["edu_langs"].replace("; ", " | ")), base))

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
