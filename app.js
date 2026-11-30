(() => {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const pad = (value) => String(value).padStart(2, "0");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ── Case viewer ───────────────────────────────────── */

  const CASES = [{title:"JAMOON SKINCARE",key:"// jamoon skincare",rows:["FREELANCE / ONLINE SHOP + POS","KHQR PAYMENTS","KHMER + ENGLISH"],text:"An online shop and a counter till in one system. KHQR payments are checked automatically.",note:"Freelance project",link:null,image:"assets/showcase/shop-home.png",imageAlt:"Jamoon Skincare storefront.",label:"FREELANCE · JAMOON SKINCARE",record:null},
    {title:"RESTAURANT QR ORDERING",key:"// restaurant qr ordering",rows:["FREELANCE / RESTAURANTS + CAFES","QR PER TABLE","LIVE ORDER BOARD"],text:"Guests scan the QR code on the table, order and pay. The kitchen sees the order right away.",note:"Freelance project",link:null,image:"assets/showcase/pos-customer.png",imageAlt:"Restaurant QR ordering screen.",label:"FREELANCE · RESTAURANT QR ORDERING",record:null},
    {title:"JAME",key:"// jame",rows:["FREELANCE / INVENTORY + SALES","BARCODE SCANNING","MOBILE APP"],text:"Sell, check stock and see your profit from your phone.",note:"Freelance project",link:null,image:"assets/showcase/jame-home.png",imageAlt:"Jame home screen.",label:"FREELANCE · JAME",record:null},
    {title:"JAMOON LAUNDRY",key:"// jamoon laundry",rows:["FREELANCE / BOOKING SYSTEM","MACHINE STATUS","ADMIN ANALYTICS"],text:"See which machines are free and book a time online.",note:"Freelance project",link:null,image:"assets/showcase/laundry-home.png",imageAlt:"Jamoon Laundry customer page.",label:"FREELANCE · JAMOON LAUNDRY",record:null},
    {title:"CHATBOTRAG",key:"// chatbotrag",rows:["PERSONAL / C# / .NET 10","HYBRID SEARCH","SOURCE-BACKED ANSWERS"],text:"Ask questions about your documents. Every answer shows where it came from.",note:"Personal project",link:null,image:"assets/showcase/rag-chat.png",imageAlt:"ChatBotRAG chat interface.",label:"PERSONAL · CHATBOTRAG",record:null}
  ];

  const studio = $("#home");
  const stage = $("#studioStage");
  const caseUI = $("#caseUI");
  const laptopButton = $("#laptopButton");
  const exploreButton = $("#exploreButton");
  const caseBack = $("#caseBack");
  const casePrev = $("#casePrev");
  const caseNext = $("#caseNext");
  const caseTitle = $("#caseTitle");
  const caseRows = $("#caseRows");
  const caseKey = $("#caseKey");
  const caseText = $("#caseText");
  const caseLink = $("#caseLink");
  const caseNote = $("#caseNote");
  const caseCounter = $("#caseCounter");
  const screenImage = $("#caseScreenImage");
  const screenRecord = $("#caseRecord");
  const visualImage = $("#caseVisualImage");
  const visualRecord = $("#caseVisualRecord");
  const visualLabel = $("#caseVisualLabel");
  const caseResume = $(".case-resume");

  let caseIndex = 0;
  let caseOpen = false;
  let caseAnimating = false;

  const recordMarkup = (record) =>
    `<span class="record-brand">${record.brand}</span>` +
    `<span class="record-sub">${record.sub}</span>` +
    `<span class="record-grid">${record.grid
      .map(([label, value]) => `<span><b>${label}</b>${value}</span>`)
      .join("")}</span>`;

  function renderCase(index) {
    const item = CASES[index];
    if (!item) return;

    caseTitle.textContent = item.title;
    caseKey.textContent = item.key;
    caseText.textContent = item.text;
    caseNote.textContent = item.note;
    caseCounter.textContent = `${pad(index + 1)} / ${pad(CASES.length)}`;
    caseRows.innerHTML = item.rows.map((row) => `<span>${row}</span>`).join("");

    if (item.link) {
      caseLink.href = item.link;
      caseLink.hidden = false;
    } else {
      caseLink.hidden = true;
      caseLink.removeAttribute("href");
    }

    const record = item.record ? recordMarkup(item.record) : "";

    if (screenImage) {
      if (item.image) {
        screenImage.src = item.image;
        screenImage.alt = item.imageAlt || `${item.title} project screenshot`;
        screenImage.hidden = false;
      } else {
        screenImage.hidden = true;
      }
    }

    if (screenRecord) {
      screenRecord.innerHTML = record;
      screenRecord.hidden = !item.record;
    }

    if (visualImage) {
      if (item.image) {
        visualImage.src = item.image;
        visualImage.alt = item.imageAlt || `${item.title} project screenshot`;
        visualImage.hidden = false;
      } else {
        visualImage.hidden = true;
      }
    }

    if (visualRecord) {
      visualRecord.innerHTML = record;
      visualRecord.hidden = !item.record;
    }

    visualLabel.textContent = item.label;
    laptopButton.setAttribute("aria-label", `Open the ${item.title} case file`);
  }

  function openCase(index = caseIndex) {
    if (caseAnimating) return;
    if (typeof index === "number") {
      caseIndex = (index + CASES.length) % CASES.length;
      renderCase(caseIndex);
    }
    if (caseOpen) return;

    caseOpen = true;
    caseAnimating = true;
    stopSlides();
    studio.classList.add("is-diving");
    caseUI.setAttribute("aria-hidden", "false");
    caseUI.inert = false;

    const delay = reducedMotion.matches ? 0 : 780;
    window.setTimeout(() => {
      if (!caseOpen) return;
      studio.classList.add("case-open");
      studio.classList.remove("is-diving");
      document.body.classList.add("case-mode");
      if (stage) stage.inert = true;
      caseAnimating = false;
      caseBack.focus({ preventScroll: true });
    }, delay);
  }

  function closeCase() {
    if (!caseOpen) return;
    caseOpen = false;
    caseAnimating = false;
    studio.classList.remove("case-open", "is-diving");
    document.body.classList.remove("case-mode");
    caseUI.setAttribute("aria-hidden", "true");
    caseUI.inert = true;
    if (stage) stage.inert = false;
    laptopButton.focus({ preventScroll: true });
    startSlides();
  }

  function stepCase(direction) {
    caseIndex = (caseIndex + direction + CASES.length) % CASES.length;
    renderCase(caseIndex);
  }

  renderCase(caseIndex);
  if (caseUI) caseUI.inert = true;

  laptopButton?.addEventListener("click", () => openCase());
  exploreButton?.addEventListener("click", () => openCase(0));
  caseBack?.addEventListener("click", closeCase);
  casePrev?.addEventListener("click", () => stepCase(-1));
  caseNext?.addEventListener("click", () => stepCase(1));
  caseResume?.addEventListener("click", closeCase);

  $$(".site-header a").forEach((link) => {
    link.addEventListener("click", () => {
      setMenu(false);
      if (caseOpen) closeCase();
    });
  });

  document.addEventListener("keydown", (event) => {
    if (!caseOpen) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeCase();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      stepCase(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepCase(-1);
    }
  });

  /* ── Hero slides ───────────────────────────────────── */

  const slides = $$(".hero-slide");
  let slideIndex = 0;
  let slideTimer = null;

  function stopSlides() {
    if (slideTimer) {
      window.clearInterval(slideTimer);
      slideTimer = null;
    }
  }

  function startSlides() {
    if (reducedMotion.matches || slides.length < 2 || caseOpen) return;
    stopSlides();
    slideTimer = window.setInterval(() => {
      slides[slideIndex].classList.remove("is-active");
      slideIndex = (slideIndex + 1) % slides.length;
      slides[slideIndex].classList.add("is-active");
    }, 4200);
  }

  startSlides();
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopSlides();
    else startSlides();
  });

  reducedMotion.addEventListener?.("change", () => {
    stopSlides();
    startSlides();
  });

  /* ── Header + chapter rail ─────────────────────────── */

  const header = $("#siteHeader");
  const chapterLinks = $$(".chapter-rail a");
  const chapterSections = chapterLinks
    .map((link) => document.getElementById(link.dataset.chapterLink))
    .filter(Boolean);

  let scrollTicking = false;

  function updateScrollState() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);

    if (chapterSections.length) {
      const probe = window.innerHeight * 0.35;
      let current = chapterSections[0];
      for (const section of chapterSections) {
        if (section.getBoundingClientRect().top <= probe) current = section;
      }
      for (const link of chapterLinks) {
        const active = link.dataset.chapterLink === current.id;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      }
    }
    scrollTicking = false;
  }

  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateScrollState);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  updateScrollState();

  /* ── Mobile navigation ─────────────────────────────── */

  const menuToggle = $("#menuToggle");
  const primaryNav = $("#primaryNav");

  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    menuToggle?.setAttribute("aria-expanded", String(open));
    menuToggle?.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  menuToggle?.addEventListener("click", () => {
    setMenu(!document.body.classList.contains("menu-open"));
  });

  $$(".site-nav a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.classList.contains("menu-open")) {
      setMenu(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900 && document.body.classList.contains("menu-open")) {
      setMenu(false);
    }
  });

  /* ── Lightbox ──────────────────────────────────────── */

  const dialog = $("#lightbox");
  const lightboxImage = $("#lbImage");
  const lightboxCounter = $("#lbCounter");
  const lightboxCaption = $("#lbCaption");
  const lightboxClose = $("#lbClose");
  const lightboxPrev = $("#lbPrev");
  const lightboxNext = $("#lbNext");
  const PICS = ".shot, .pic";
  // Build the list at open time so a filtered wall only steps through visible photos.
  const galleryItems = (name) =>
    $$(PICS)
      .filter((b) => (b.dataset.gallery || "default") === name && !b.closest("[hidden], .is-hidden"))
      .map((b) => ({
        src: b.dataset.src,
        alt: b.dataset.alt || "",
        caption: b.dataset.caption || b.dataset.alt || "",
      }));

  let gallery = [];
  let galleryIndex = 0;

  function renderLightbox() {
    const item = gallery[galleryIndex];
    if (!item) return;
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxCounter.textContent = `${pad(galleryIndex + 1)} / ${pad(gallery.length)}`;
    if (lightboxCaption) lightboxCaption.textContent = item.caption;
  }

  function openLightbox(button) {
    gallery = galleryItems(button.dataset.gallery || "default");
    galleryIndex = gallery.findIndex((item) => item.src === button.dataset.src);
    if (galleryIndex < 0) galleryIndex = 0;
    renderLightbox();
    if (typeof dialog.showModal === "function" && !dialog.open) {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    document.body.classList.add("lightbox-open");
  }

  function closeLightbox() {
    if (dialog.open && typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
    document.body.classList.remove("lightbox-open");
  }

  function stepLightbox(direction) {
    if (!gallery.length) return;
    galleryIndex = (galleryIndex + direction + gallery.length) % gallery.length;
    renderLightbox();
  }

  $$(PICS).forEach((button) => {
    button.addEventListener("click", () => openLightbox(button));
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", () => stepLightbox(-1));
  lightboxNext?.addEventListener("click", () => stepLightbox(1));

  dialog?.addEventListener("close", () => {
    document.body.classList.remove("lightbox-open");
  });

  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) closeLightbox();
  });

  dialog?.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepLightbox(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepLightbox(-1);
    }
  });

  /* ── Pointer tilt (fine pointers only, never with reduced motion) ── */

  const canTilt = window.matchMedia("(hover: hover) and (pointer: fine)");

  function bindTilt(el, max) {
    let frame = 0;
    el.addEventListener("pointermove", (event) => {
      if (!canTilt.matches || reducedMotion.matches) return;
      const box = el.getBoundingClientRect();
      const px = (event.clientX - box.left) / box.width;
      const py = (event.clientY - box.top) / box.height;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.classList.add("is-live");
        el.style.setProperty("--ry", `${((px - 0.5) * 2 * max).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${((0.5 - py) * 2 * max).toFixed(2)}deg`);
        el.style.setProperty("--gx", `${(px * 100).toFixed(0)}%`);
        el.style.setProperty("--gy", `${(py * 100).toFixed(0)}%`);
      });
    });
    el.addEventListener("pointerleave", () => {
      cancelAnimationFrame(frame);
      el.classList.remove("is-live");
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    });
  }

  $$(".lead-card.tilt").forEach((el) => bindTilt(el, 5));
  $$(".tile.tilt").forEach((el) => bindTilt(el, 7));

  /* ── Life wall filter ───────────────────────────────── */

  const wallTabs = $$(".wall-tab");
  const wallTiles = $$(".tile");

  wallTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter;
      wallTabs.forEach((other) => {
        const on = other === tab;
        other.classList.toggle("is-on", on);
        other.setAttribute("aria-pressed", String(on));
      });
      let shown = 0;
      wallTiles.forEach((tile) => {
        const match = filter === "all" || tile.dataset.group === filter;
        tile.classList.toggle("is-hidden", !match);
        tile.classList.remove("is-in");
        if (match) {
          tile.style.setProperty("--i", String(Math.min(shown, 10)));
          shown += 1;
          void tile.offsetWidth; // restart the entrance animation
          tile.classList.add("is-in");
        }
      });
    });
  });


  /* Long screenshot rows show five pictures first, with a button for the rest. */
  $$(".shot-rail").forEach((rail) => {
    const count = rail.querySelectorAll(".shot").length;
    if (count <= 6) return;
    rail.classList.add("rail-collapsed");
    const more = document.createElement("button");
    more.type = "button";
    more.className = "rail-more";
    more.textContent = `Show all ${count} screenshots`;
    more.setAttribute("aria-expanded", "false");
    more.addEventListener("click", () => {
      const open = rail.classList.toggle("rail-collapsed") === false;
      more.textContent = open ? "Show fewer" : `Show all ${count} screenshots`;
      more.setAttribute("aria-expanded", String(open));
    });
    rail.after(more);
  });

})();


/* ═════════ v2: tech popovers and case-study dialog ═════════ */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const TECH = {"python": {"n": "Python", "u": "Flask services and the Raspberry Pi production counter at MinebeaMitsumi. FastAPI and scikit-learn in my own projects.", "l": "https://www.python.org/", "i": 1, "m": "Py"}, "typescript": {"n": "TypeScript", "u": "Used with NestJS and React on the factory systems at MinebeaMitsumi.", "l": "https://www.typescriptlang.org/", "i": 1, "m": "Ty"}, "javascript": {"n": "JavaScript", "u": "Front-end behaviour, the HTMX pages at Biomass Exchange, and my freelance web projects.", "l": "https://developer.mozilla.org/docs/Web/JavaScript", "i": 1, "m": "Ja"}, "csharp": {"n": "C#", "u": "The RAG assistant at Max Savings (ASP.NET Core and Blazor) and the Teeth production counter.", "l": "https://learn.microsoft.com/dotnet/csharp/", "i": 1, "m": "C#"}, "go": {"n": "Go", "u": "Built the email notification system at Biomass Exchange. Basic level.", "l": "https://go.dev/", "i": 1, "m": "Go"}, "sql": {"n": "SQL", "u": "Daily use across PostgreSQL, SQL Server, SQLite and MySQL.", "l": "https://en.wikipedia.org/wiki/SQL", "i": 0, "m": "SQL"}, "php": {"n": "PHP", "u": "Jamoon Laundry, a freelance booking system (PHP and MySQL).", "l": "https://www.php.net/", "i": 1, "m": "PH"}, "java": {"n": "Java", "u": "", "l": "https://dev.java/", "i": 1, "m": "Ja"}, "c": {"n": "C", "u": "", "l": "https://en.wikipedia.org/wiki/C_(programming_language)", "i": 1, "m": "C"}, "cpp": {"n": "C++", "u": "", "l": "https://isocpp.org/", "i": 1, "m": "C+"}, "dart": {"n": "Dart", "u": "Jame, my mobile inventory and sales app (Flutter).", "l": "https://dart.dev/", "i": 1, "m": "Da"}, "nestjs": {"n": "NestJS", "u": "Used on the factory systems at MinebeaMitsumi.", "l": "https://nestjs.com/", "i": 1, "m": "Ne"}, "express": {"n": "Express", "u": "", "l": "https://expressjs.com/", "i": 1, "m": "Ex"}, "flask": {"n": "Flask", "u": "Used on internal systems at MinebeaMitsumi.", "l": "https://flask.palletsprojects.com/", "i": 1, "m": "Fl"}, "fastapi": {"n": "FastAPI", "u": "Backend of DataPilot AI and my Python RAG chatbot.", "l": "https://fastapi.tiangolo.com/", "i": 1, "m": "Fa"}, "dotnet": {"n": "ASP.NET Core", "u": "Backend of the RAG assistant at Max Savings, with SignalR for streaming chat.", "l": "https://dotnet.microsoft.com/apps/aspnet", "i": 1, "m": "AS"}, "signalr": {"n": "SignalR", "u": "Real-time streaming chat and upload progress in the RAG assistant.", "l": "https://learn.microsoft.com/aspnet/core/signalr/introduction", "i": 0, "m": "SR"}, "socketio": {"n": "Socket.IO", "u": "", "l": "https://socket.io/", "i": 1, "m": "So"}, "react": {"n": "React", "u": "Front end of the factory systems at MinebeaMitsumi, and of DataPilot AI.", "l": "https://react.dev/", "i": 1, "m": "Re"}, "nextjs": {"n": "Next.js", "u": "", "l": "https://nextjs.org/", "i": 1, "m": "Ne"}, "blazor": {"n": "Blazor", "u": "Blazor WebAssembly front end of the RAG chat app at Max Savings.", "l": "https://dotnet.microsoft.com/apps/aspnet/web-apps/blazor", "i": 1, "m": "Bl"}, "tailwind": {"n": "Tailwind CSS", "u": "Interface of DataPilot AI.", "l": "https://tailwindcss.com/", "i": 1, "m": "Ta"}, "htmx": {"n": "HTMX", "u": "Booking history pages at Biomass Exchange.", "l": "https://htmx.org/", "i": 1, "m": "HT"}, "flutter": {"n": "Flutter", "u": "Jame, my mobile inventory and sales app.", "l": "https://flutter.dev/", "i": 1, "m": "Fl"}, "postgresql": {"n": "PostgreSQL", "u": "Used on the factory systems at MinebeaMitsumi and for notifications at Biomass Exchange.", "l": "https://www.postgresql.org/", "i": 1, "m": "Po"}, "sqlserver": {"n": "SQL Server", "u": "Metadata database in ChatBotRAG.", "l": "https://www.microsoft.com/sql-server", "i": 1, "m": "SQ"}, "sqlite": {"n": "SQLite", "u": "Local storage in ChatBotRAG and the Jamoon Skincare shop.", "l": "https://sqlite.org/", "i": 1, "m": "SQ"}, "mysql": {"n": "MySQL", "u": "Jamoon Laundry.", "l": "https://www.mysql.com/", "i": 1, "m": "My"}, "redis": {"n": "Redis", "u": "Cache in the RAG assistant at Max Savings.", "l": "https://redis.io/", "i": 1, "m": "Re"}, "mongodb": {"n": "MongoDB", "u": "DataPilot AI and the chicken-farm monitoring project.", "l": "https://www.mongodb.com/", "i": 1, "m": "Mo"}, "prisma": {"n": "Prisma", "u": "ORM on the factory systems at MinebeaMitsumi.", "l": "https://www.prisma.io/", "i": 1, "m": "Pr"}, "qdrant": {"n": "Qdrant", "u": "Vector database for the RAG assistant at Max Savings and for ChatBotRAG.", "l": "https://qdrant.tech/", "i": 1, "m": "Qd"}, "ollama": {"n": "Ollama", "u": "Local LLMs: the fallback for the leave bot at MinebeaMitsumi and the models in my RAG projects.", "l": "https://ollama.com/", "i": 1, "m": "Ol"}, "openai": {"n": "OpenAI API", "u": "LLM and embedding option in the RAG assistant at Max Savings.", "l": "https://platform.openai.com/", "i": 0, "m": "AI"}, "sklearn": {"n": "scikit-learn", "u": "Model training in DataPilot AI.", "l": "https://scikit-learn.org/", "i": 1, "m": "sc"}, "bm25": {"n": "BM25", "u": "Keyword half of the hybrid search in the RAG assistant at Max Savings.", "l": "https://en.wikipedia.org/wiki/Okapi_BM25", "i": 0, "m": "BM"}, "hybrid": {"n": "Hybrid search", "u": "Keyword search plus vector search, so questions that use the exact words and questions that use different words both find the right passage.", "l": "", "i": 0, "m": "HY"}, "embeddings": {"n": "Embeddings", "u": "Compared three embedding models for the RAG assistant at Max Savings.", "l": "", "i": 0, "m": "EM"}, "rageval": {"n": "RAG evaluation", "u": "Compared chunking strategies and embedding models with BLEU, GLEU, F1 and human review.", "l": "", "i": 0, "m": "EV"}, "docker": {"n": "Docker", "u": "Runs the internal systems at MinebeaMitsumi.", "l": "https://www.docker.com/", "i": 1, "m": "Do"}, "ubuntu": {"n": "Ubuntu", "u": "Server OS for the internal systems at MinebeaMitsumi.", "l": "https://ubuntu.com/", "i": 1, "m": "Ub"}, "linux": {"n": "Linux", "u": "Development and deployment at Biomass Exchange.", "l": "https://www.kernel.org/", "i": 1, "m": "Li"}, "nginx": {"n": "nginx", "u": "", "l": "https://nginx.org/", "i": 1, "m": "ng"}, "caddy": {"n": "Caddy", "u": "", "l": "https://caddyserver.com/", "i": 1, "m": "Ca"}, "cloudflare": {"n": "Cloudflare Tunnel", "u": "", "l": "https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/", "i": 1, "m": "Cl"}, "grafana": {"n": "Grafana", "u": "Server and container dashboards at MinebeaMitsumi.", "l": "https://grafana.com/", "i": 1, "m": "Gr"}, "prometheus": {"n": "Prometheus", "u": "Metrics behind the server and container dashboards at MinebeaMitsumi.", "l": "https://prometheus.io/", "i": 1, "m": "Pr"}, "githubactions": {"n": "GitHub Actions", "u": "", "l": "https://github.com/features/actions", "i": 1, "m": "Gi"}, "git": {"n": "Git", "u": "", "l": "https://git-scm.com/", "i": 1, "m": "Gi"}, "azuredevops": {"n": "Azure DevOps", "u": "Pull requests and code review at Max Savings.", "l": "https://azure.microsoft.com/products/devops", "i": 1, "m": "Az"}, "raspberrypi": {"n": "Raspberry Pi", "u": "Production counter at MinebeaMitsumi (GPIO input, Python).", "l": "https://www.raspberrypi.com/", "i": 1, "m": "Ra"}, "telegram": {"n": "Telegram Bot API", "u": "The leave bot and Mini App at MinebeaMitsumi.", "l": "https://core.telegram.org/bots/api", "i": 1, "m": "Te"}, "figma": {"n": "Figma", "u": "UI designs at Max Savings and Biomass Exchange.", "l": "https://www.figma.com/", "i": 1, "m": "Fi"}, "jest": {"n": "Jest", "u": "", "l": "https://jestjs.io/", "i": 1, "m": "Je"}, "vitest": {"n": "Vitest", "u": "", "l": "https://vitest.dev/", "i": 1, "m": "Vi"}, "xunit": {"n": "xUnit", "u": "Unit tests for the .NET RAG assistant at Max Savings.", "l": "https://xunit.net/", "i": 0, "m": "xU"}, "khqr": {"n": "Bakong KHQR", "u": "Payment checking in the Jamoon Skincare shop.", "l": "https://bakong.nbc.gov.kh/", "i": 0, "m": "KH"}};

  /* ── tech popover ── */
  const pop = document.createElement("div");
  pop.className = "tech-pop";
  pop.setAttribute("role", "dialog");
  pop.hidden = true;
  document.body.appendChild(pop);
  let openChip = null;

  const icon = (id) => {
    const t = TECH[id];
    return t.i
      ? `<span class="tech-ic" style="background-image:url(assets/tech/${id}.svg)" aria-hidden="true"></span>`
      : `<span class="tech-mono" aria-hidden="true">${t.m}</span>`;
  };

  function closePop() {
    if (openChip) openChip.setAttribute("aria-expanded", "false");
    openChip = null;
    pop.hidden = true;
  }

  function showPop(chip) {
    const id = chip.dataset.tech;
    const t = TECH[id];
    if (!t) return;
    if (openChip === chip) return closePop();
    closePop();
    const host = document.querySelector("dialog[open]") || document.body; // stay above an open dialog
    host.appendChild(pop);
    pop.setAttribute("aria-label", t.n);
    pop.innerHTML =
      `<div class="tech-pop-head">${icon(id)}<h4>${t.n}</h4></div>` +
      (t.u ? `<p>${t.u}</p>` : "") +
      (t.l ? `<a href="${t.l}" target="_blank" rel="noopener noreferrer">Official site ↗</a>` : "");
    pop.hidden = false;
    const r = chip.getBoundingClientRect();
    const w = pop.offsetWidth, hgt = pop.offsetHeight;
    let left = Math.min(Math.max(12, r.left), window.innerWidth - w - 12);
    let top = r.bottom + 10;
    if (top + hgt > window.innerHeight - 12) top = Math.max(12, r.top - hgt - 10);
    pop.style.left = left + "px";
    pop.style.top = top + "px";
    chip.setAttribute("aria-expanded", "true");
    openChip = chip;
  }

  document.addEventListener("click", (e) => {
    const chip = e.target.closest(".tech");
    if (chip) { e.preventDefault(); showPop(chip); return; }
    if (!e.target.closest(".tech-pop")) closePop();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && openChip) { const c = openChip; closePop(); c.focus(); e.preventDefault(); e.stopPropagation(); }
  }, true);
  window.addEventListener("scroll", closePop, { passive: true, capture: true });
  window.addEventListener("resize", closePop);

  /* ── case study dialog ── */
  const cs = $("#caseStudy");
  if (!cs) return;
  let opener = null;

  const clone = (el) => (el ? el.cloneNode(true) : null);
  const block = (label, node) => {
    if (!node) return null;
    const wrap = document.createElement("div");
    wrap.className = "cs-block";
    if (label) wrap.insertAdjacentHTML("afterbegin", `<span class="cs-label">${label}</span>`);
    wrap.appendChild(node);
    return wrap;
  };

  function openStudy(card, trigger) {
    opener = trigger;
    const q = (s) => $(s, card);
    $("#csKind").textContent = card.dataset.kind || "Project";
    $("#csTitle").textContent = q("h3").textContent;
    $("#csSub").textContent = (q(".project-sub") || {}).textContent || "";

    const main = $("#csMain"), side = $("#csSide"), actions = $("#csActions");
    main.innerHTML = side.innerHTML = actions.innerHTML = "";

    // left: problem -> solution -> features
    const problem = clone(q(".project-problem"));
    const summary = clone(q(".project-summary"));
    const list = clone(q(".project-list"));
    [problem, summary, list].forEach((n) => n && main.appendChild(n));

    // optional extra fields you can add on a card: data-challenge, data-result
    [["The hard part", card.dataset.challenge], ["Result", card.dataset.result]].forEach(([label, text]) => {
      if (!text) return;
      const p = document.createElement("p");
      p.textContent = text;
      main.appendChild(block(label, p));
    });

    // right: role, links, stack
    const facts = clone(q(".project-facts"));
    if (facts) side.appendChild(block("", facts));
    const who = clone(q(".project-for"));
    if (who) side.appendChild(block("", who));
    const stack = (card.dataset.stack || "").split(",").filter((id) => TECH[id]);
    if (stack.length) {
      const row = document.createElement("div");
      row.className = "chips";
      row.innerHTML = stack.map((id) => `<button type="button" class="tech" data-tech="${id}" aria-haspopup="dialog" aria-expanded="false">${icon(id)}<span>${TECH[id].n}</span></button>`).join("");
      side.appendChild(block("Stack", row));
    }

    // actions: screenshots, contact
    const shots = $$(".shot", card);
    if (shots.length) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "btn btn-solid";
      b.innerHTML = `<span>View ${shots.length} screenshots</span><span class="arr" aria-hidden="true">→</span>`;
      b.addEventListener("click", () => shots[0].click());
      actions.appendChild(b);
    }
    const cta = q(".project-cta");
    if (cta) {
      const a = document.createElement("a");
      a.className = "btn btn-mail";
      a.href = cta.getAttribute("href");
      a.innerHTML = `<span>Want something like this?</span><span class="arr" aria-hidden="true">→</span>`;
      actions.appendChild(a);
    }

    closePop();
    cs.showModal();
    document.body.classList.add("cs-open");
    cs.scrollTop = 0;
    $(".cs-body", cs).scrollTop = 0;
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open-case]");
    if (btn) openStudy(btn.closest(".project-card"), btn);
  });
  $("#csClose").addEventListener("click", () => cs.close());
  cs.addEventListener("click", (e) => { if (e.target === cs) cs.close(); });
  cs.addEventListener("close", () => {
    document.body.classList.remove("cs-open");
    closePop();
    if (opener) opener.focus({ preventScroll: true });
  });
})();
