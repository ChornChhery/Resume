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


  /* Skills: click a logo to see where I used it. */
  const techDetail = $("#techDetail");
  $$(".tech").forEach((btn) => {
    btn.setAttribute("aria-pressed", "false");
    btn.addEventListener("click", () => {
      $$(".tech.is-on").forEach((b) => { b.classList.remove("is-on"); b.setAttribute("aria-pressed", "false"); });
      btn.classList.add("is-on");
      btn.setAttribute("aria-pressed", "true");
      if (!techDetail) return;
      techDetail.replaceChildren();
      const title = document.createElement("h4");
      title.textContent = btn.dataset.name;
      const badge = document.createElement("span");
      badge.className = "tech-badge";
      badge.textContent = btn.dataset.level;
      const use = document.createElement("p");
      use.textContent = btn.dataset.use;
      techDetail.append(title, badge, use);
    });
  });


  /* Project cards stay short. "View details" opens a pop-up with the full post. */
  const caseDialog = $("#caseDialog");
  const caseBody = $("#caseBody");
  $$(".project-card").forEach((card) => {
    const problem = card.querySelector(".project-problem");
    const detail = card.querySelector(".project-detail-inner");
    if (!problem || !detail || !caseDialog) return;
    card.classList.add("is-compact");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "project-more";
    btn.setAttribute("aria-haspopup", "dialog");
    btn.innerHTML = 'View details <span class="chev" aria-hidden="true">↗</span>';
    problem.after(btn);
    btn.addEventListener("click", () => {
      caseBody.replaceChildren();
      const title = card.querySelector("h3").cloneNode(true);
      title.id = "caseTitle";
      const kicker = card.querySelector(".project-kicker, .project-type, .eyebrow");
      const head = document.createElement("header");
      head.className = "case-head";
      if (kicker) head.append(kicker.cloneNode(true));
      head.append(title);
      const hl = card.querySelector(".project-hl");
      if (hl) head.append(hl.cloneNode(true));
      const body = detail.cloneNode(true);
      body.className = "case-content";
      const cta = card.querySelector(".project-cta");
      caseBody.append(head, body);
      if (cta) { const c = cta.cloneNode(true); c.classList.add("case-cta"); caseBody.append(c); }
      caseDialog.showModal();
      caseDialog.scrollTop = 0;
      document.documentElement.classList.add("has-dialog");
    });
  });
  if (caseDialog) {
    const closeCase = () => caseDialog.close();
    caseDialog.querySelector(".case-close").addEventListener("click", closeCase);
    caseDialog.addEventListener("click", (event) => { if (event.target === caseDialog) closeCase(); });
    caseDialog.addEventListener("close", () => document.documentElement.classList.remove("has-dialog"));
  }

})();
