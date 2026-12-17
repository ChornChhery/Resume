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
