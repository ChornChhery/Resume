# Owner review needed

## Privacy and security (act on these first)
1. **Possible credentials in the public RAG- repo.** `ChornChhery/RAG-` tracks a file `pass.txt` that looks like account credentials. I did not print or copy it. Check it, change any real password, and remove the file from the repo and its history. This is outside the portfolio repo, so I could not change it.
2. **Student ID in transcript.pdf.** The old file printed the ID on all 8 pages. This copy of `transcript.pdf` has the ID redacted from both the page and the text layer. The old file will stay in the live repo's git history until you rewrite history or accept that.
3. **Transcript photo** (`assets/life/psu-transcript.jpg`): ID and passport boxes are blacked out, but name, document number line and grades are visible. Confirm you accept this, or remove the photo.
4. **RAG admin screenshot** (`assets/showcase/thumbs/rag-admin.jpg`): three email addresses were visible; I blurred them. Check that no other copy exists in the live repo.
5. **Workplace photos** (`work-desk`, `work-two-laptops`, `work-repair`): check that no company screen or label is readable.

## Could not verify (only the RAG- repo was reachable)
6. DataPilot AI, Jamoon Skincare, Jamoon Store, Restaurant QR, Jame, Jamoon Laundry, and the four employer roles are written from your information, not checked against code.
7. Jamoon (start-up section): the "Built" and "Planned" lists need your confirmation, item by item.
8. Jamoon Store: its stack line is long (FluentValidation, Serilog, Docker Compose, Vite and others). I could not check it. The case file no longer says its features are finished. Tell me which parts work and I will list them as built.
9. NestJS: no evidence for it anywhere in the site or the RAG repo, so it is not listed. Tell me which project used it.
10. Vite: kept only in the Jamoon Store stack, not in Skills (your supplied CV skills list does not include it). Say if you want it back in Skills.
11. The six Canva links and the transcript link were removed from Education at your request. `transcript.pdf` is still in the repo and still reachable by its URL; delete it (and consider rewriting git history) if you do not want it public.
11b. Your transcript lists an "Internship" (pass) in Summer 2024 and "Cooperative Education" in Semester 1/2025. The CV shows internships from Feb 2025 and Aug 2025 only. Confirm the dates are right.

## Claims and skill levels to confirm
12. pgvector (where used), NLP, LangChain, Chroma, MVC, Debugging, Error Handling, API Testing, LLM Integration, CI/CD and Telegram Bot API have the levels I chose (shown by the colour bar). Confirm each.
13. GPA 3.69: your transcript photo shows 3.67 and the PDF shows 3.68 up to Semester 1/2025. Confirm the final figure.
14. "Open to remote work and international relocation" comes from your CV text. Confirm it is still true.
15. Academic figures (AUC 0.629, 1,145 responses, 202 students, R² 0.1275) and the leadership list are carried over from the old site.
16. ChatBotRAG: the repo contains AI-handoff files (AGENTS.md, CURRENT-STATE-FOR-AI.md) that say some features were "written, NOT compiled". Confirm the evaluation sets, run comparison and tests now build and pass, and be ready to explain the code in an interview.
17. Biomass wording "Prepared and maintained Thai and English email templates" and "contributing to backend features" is stronger than your earlier brief ("supported"). Confirm.

## Khmer
18. New or changed text has no Khmer translation and falls back to English. I added Khmer for three labels ("Main technical decisions", the two resume buttons). Please have a native speaker check them.
