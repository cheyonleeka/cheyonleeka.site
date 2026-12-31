import { SITE_DATA } from "./data.js?v=18";
import { initGlobeJourney } from "./globe.js?v=25";

/* ==========================================================================
   1. ZOOMED-OUT FIGMA CANVAS LIVE BUILD LOADER + 3-ARTBOARD PAGE TRANSITIONS
   ========================================================================== */
let activeView = "home";
let isTransitioning = false;

function setBoardSelection(targetBoard) {
  const row = document.getElementById("artboard-row");
  const boards = [...document.querySelectorAll(".mini-artboard")];
  boards.forEach((b) => b.classList.toggle("is-selected", b.dataset.board === targetBoard));

  const offsets = { home: 624, works: 0, about: -624 };
  if (row) row.style.transform = `translateX(${offsets[targetBoard] ?? 0}px)`;
}

function runLiveBuildIntro(force = false) {
  const stage = document.getElementById("canvas-stage");
  const viewport = document.getElementById("canvas-viewport");
  const typingHead = document.getElementById("ab-typing-head");
  const abBtns = document.getElementById("ab-btns");
  const c1 = document.getElementById("ai-cur-1");
  const c2 = document.getElementById("ai-cur-2");
  const c3 = document.getElementById("ai-cur-3");
  const dims = document.getElementById("board-dims-home");

  if (!stage || !viewport) return;
  if (!force && sessionStorage.getItem("cl_v5_built") === "1") return;

  isTransitioning = true;
  if (dims) dims.textContent = `${window.innerWidth} × ${window.innerHeight}`;

  stage.classList.remove("hidden", "is-fading");
  setBoardSelection("home");
  viewport.style.transition = "none";
  viewport.style.transform = "scale(0.92)";
  abBtns?.classList.remove("is-framed");
  if (typingHead) typingHead.innerHTML = 'I vibe-code growth<span style="color:#0d99ff">|</span>';

  // Position 3 AI collaborator cursors around Home artboard
  if (c1) c1.style.transform = "translate(-220px, -120px)";
  if (c2) c2.style.transform = "translate(30px, 10px)";
  if (c3) c3.style.transform = "translate(120px, 95px)";

  requestAnimationFrame(() => {
    viewport.style.transition = "transform 0.68s cubic-bezier(0.22, 1, 0.36, 1)";
    viewport.style.transform = "scale(1)";
  });

  // Step 1: Linger places Keypad, Orbi refines headline, Brambelle frames CTAs
  setTimeout(() => {
    if (c1) c1.style.transform = "translate(-180px, -95px)";
    if (c2) c2.style.transform = "translate(46px, 4px)";
    if (typingHead) typingHead.innerHTML = 'I engineer attention and<br/>ship growth with AI<span style="color:#0d99ff">|</span>';
    abBtns?.classList.add("is-framed");
    if (c3) c3.style.transform = "translate(58px, 68px)";
  }, 420);

  // Step 2: Finalize headline & zoom smoothly into 100% live viewport
  setTimeout(() => {
    if (typingHead) typingHead.innerHTML = "I engineer attention and<br/>ship growth with AI.";
    abBtns?.classList.remove("is-framed");
    viewport.style.transform = "scale(2.35)";
    stage.classList.add("is-fading");
  }, 1180);

  setTimeout(() => {
    stage.classList.add("hidden");
    stage.classList.remove("is-fading");
    viewport.style.transform = "scale(1)";
    sessionStorage.setItem("cl_v5_built", "1");
    isTransitioning = false;
  }, 1620);
}

function transitionToView(targetView) {
  if (targetView === activeView || isTransitioning) return;
  if (!["home", "works", "about"].includes(targetView)) return;

  const stage = document.getElementById("canvas-stage");
  const viewport = document.getElementById("canvas-viewport");
  const c1 = document.getElementById("ai-cur-1");
  const c2 = document.getElementById("ai-cur-2");
  const c3 = document.getElementById("ai-cur-3");

  isTransitioning = true;

  // Start zoomed in on current board, zoom out to Figma canvas, pan to target, zoom back in!
  stage.classList.remove("hidden", "is-fading");
  setBoardSelection(activeView);
  viewport.style.transition = "none";
  viewport.style.transform = "scale(1.65)";

  if (c1) c1.style.transform = "translate(-140px, -80px)";
  if (c2) c2.style.transform = "translate(120px, -60px)";
  if (c3) c3.style.transform = "translate(40px, 75px)";

  requestAnimationFrame(() => {
    viewport.style.transition = "transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)";
    viewport.style.transform = "scale(0.86)";
  });

  // Pan across artboards to target & highlight its blue Figma frame
  setTimeout(() => {
    setBoardSelection(targetView);
    if (c3) c3.style.transform = "translate(10px, 12px)";
    applyViewDOM(targetView);
  }, 260);

  // Zoom smoothly into target artboard
  setTimeout(() => {
    viewport.style.transition = "transform 0.46s cubic-bezier(0.22, 1, 0.36, 1)";
    viewport.style.transform = "scale(2.15)";
    stage.classList.add("is-fading");
  }, 660);

  setTimeout(() => {
    stage.classList.add("hidden");
    stage.classList.remove("is-fading");
    viewport.style.transform = "scale(1)";
    isTransitioning = false;
  }, 1020);
}

function applyViewDOM(viewName) {
  activeView = viewName;
  document.querySelectorAll(".page-view").forEach((sec) => {
    const isTarget = sec.id === `view-${viewName}`;
    sec.hidden = !isTarget;
    sec.classList.toggle("is-active", isTarget);
  });

  document.querySelectorAll(".qdock-tab").forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.view === viewName);
  });

  updateDockSlider();
  window.scrollTo({ top: 0, behavior: "instant" });
  if (typeof window.gtag === "function") {
    const viewPath = viewName === "home" ? "/" : `/${viewName}`;
    window.gtag("event", "page_view", {
      page_title: `cheyonleeka — ${viewName}`,
      page_location: `${window.location.origin}${viewPath}`,
      page_path: viewPath,
    });
  }
  if (viewName === "home" && window.__refreshGlobe) {
    requestAnimationFrame(() => window.__refreshGlobe());
  }
}

function updateDockSlider() {
  const slider = document.getElementById("dock-slider");
  const activeTab = document.querySelector(".qdock-tab.is-active");
  if (!slider || !activeTab) return;
  slider.style.width = `${activeTab.offsetWidth}px`;
  slider.style.transform = `translateX(${activeTab.offsetLeft}px)`;
}

/* ==========================================================================
   2. FIGMA "VARIABLES" PANEL THEME SWITCHER (Top-Right Button or D key)
   ========================================================================== */
let isSwitchingTheme = false;

function initThemeVariables() {
  const btn = document.getElementById("theme-toggle");
  const panel = document.getElementById("variables-panel");
  const cursor = document.getElementById("var-cursor");
  const colLight = document.getElementById("var-col-light");
  const colDark = document.getElementById("var-col-dark");

  const saved = localStorage.getItem("cl_theme") || "light";
  document.documentElement.setAttribute("data-theme", saved);

  function triggerThemeSwitch() {
    if (isSwitchingTheme) return;
    isSwitchingTheme = true;

    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";

    if (!panel || !cursor) {
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("cl_theme", next);
      isSwitchingTheme = false;
      return;
    }

    colLight?.classList.remove("is-clicked");
    colDark?.classList.remove("is-clicked");
    panel.classList.remove("hidden");

    // Start cursor slightly away, then glide onto Light or Dark column header
    cursor.style.transition = "none";
    cursor.style.transform = next === "dark" ? "translate(-10px, 28px)" : "translate(85px, 28px)";

    requestAnimationFrame(() => {
      cursor.style.transition = "transform 0.34s cubic-bezier(0.22, 1, 0.36, 1)";
      cursor.style.transform = next === "dark" ? "translate(84px, 2px)" : "translate(-2px, 2px)";
    });

    // Click column header & flip theme live
    setTimeout(() => {
      (next === "dark" ? colDark : colLight)?.classList.add("is-clicked");
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("cl_theme", next);
    }, 360);

    // Dismiss Variables panel cleanly
    setTimeout(() => {
      panel.classList.add("hidden");
      isSwitchingTheme = false;
    }, 760);
  }

  btn?.addEventListener("click", triggerThemeSwitch);
  window.addEventListener("keydown", (e) => {
    if (e.target.matches("input, textarea")) return;
    if (e.key.toLowerCase() === "d" && !e.metaKey && !e.ctrlKey) {
      triggerThemeSwitch();
    }
  });
}

/* ==========================================================================
   3. FLOATING 3D OBJECTS: BOBBING + PARALLAX + DRAG & THROW INERTIA + FIGMA FRAME
   ========================================================================== */
function initFloatingObjects() {
  const stage = document.getElementById("home-stage");
  const wraps = [...document.querySelectorAll(".float-wrap")];
  if (!stage || wraps.length === 0) return;

  const items = wraps.map((el, i) => {
    const img = el.querySelector(".float-obj");
    const dims = el.querySelector(".ff-dims");
    const rect = el.getBoundingClientRect();
    if (dims && rect.width > 0) {
      dims.textContent = `${Math.round(rect.width)} × ${Math.round(rect.height)}`;
    }
    return {
      el,
      img,
      depth: Number(el.dataset.depth || 0.7),
      bobAmp: Number(el.dataset.bobAmp || 6),
      bobRot: Number(el.dataset.bobRot || 2),
      bobSpeed: Number(el.dataset.bobSpeed || 0.8),
      phase: i * 1.35,
      ox: 0,
      oy: 0,
      vx: 0,
      vy: 0,
      px: 0,
      py: 0,
      dragging: false,
      lastX: 0,
      lastY: 0,
      lastT: 0,
    };
  });

  let mouseX = 0;
  let mouseY = 0;

  stage.addEventListener("pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    mouseX = ((e.clientX - r.left) / r.width - 0.5) * 2;
    mouseY = ((e.clientY - r.top) / r.height - 0.5) * 2;
  });

  stage.addEventListener("pointerleave", () => {
    mouseX = 0;
    mouseY = 0;
  });

  items.forEach((item) => {
    item.el.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      item.dragging = true;
      item.vx = 0;
      item.vy = 0;
      item.lastX = e.clientX;
      item.lastY = e.clientY;
      item.lastT = performance.now();
      item.el.classList.add("is-dragging");
      item.el.setPointerCapture(e.pointerId);
    });

    item.el.addEventListener("pointermove", (e) => {
      if (!item.dragging) return;
      const now = performance.now();
      const dt = Math.max(8, now - item.lastT);
      const dx = e.clientX - item.lastX;
      const dy = e.clientY - item.lastY;
      item.ox += dx;
      item.oy += dy;
      // Smooth velocity capture for throw inertia
      item.vx = item.vx * 0.4 + (dx / dt) * 16 * 0.6;
      item.vy = item.vy * 0.4 + (dy / dt) * 16 * 0.6;
      item.lastX = e.clientX;
      item.lastY = e.clientY;
      item.lastT = now;
    });

    const release = () => {
      if (!item.dragging) return;
      item.dragging = false;
      item.el.classList.remove("is-dragging");
      // Cap throw speed so object stays playful & reachable
      item.vx = Math.max(-22, Math.min(22, item.vx));
      item.vy = Math.max(-22, Math.min(22, item.vy));
    };
    item.el.addEventListener("pointerup", release);
    item.el.addEventListener("pointercancel", release);
  });

  function tick(now) {
    const t = now * 0.001;
    const maxW = window.innerWidth * 0.45;
    const maxH = window.innerHeight * 0.42;

    for (const item of items) {
      // Throw inertia deceleration
      if (!item.dragging && (Math.abs(item.vx) > 0.05 || Math.abs(item.vy) > 0.05)) {
        item.ox += item.vx;
        item.oy += item.vy;
        item.vx *= 0.92;
        item.vy *= 0.92;

        // Soft edge bounce so thrown objects never disappear offscreen
        if (Math.abs(item.ox) > maxW) {
          item.ox = Math.sign(item.ox) * maxW;
          item.vx *= -0.45;
        }
        if (Math.abs(item.oy) > maxH) {
          item.oy = Math.sign(item.oy) * maxH;
          item.vy *= -0.45;
        }
      }

      // Smooth pointer parallax scaled by data-depth
      const targetPx = item.dragging ? item.px : -mouseX * item.depth * 26;
      const targetPy = item.dragging ? item.py : -mouseY * item.depth * 26;
      item.px += (targetPx - item.px) * 0.075;
      item.py += (targetPy - item.py) * 0.075;

      item.el.style.transform = `translate3d(${(item.ox + item.px).toFixed(1)}px, ${(item.oy + item.py).toFixed(1)}px, 0)`;

      // Continuous idle organic figure-8 floating bob + gentle 3D tilt (scales to 1.09 on drag!)
      if (item.img) {
        if (item.dragging) {
          item.img.style.transform = "translate3d(0, 0, 0) scale(1.09) rotate(-2deg)";
        } else {
          const bobX = Math.sin(t * item.bobSpeed * 0.62 + item.phase) * (item.bobAmp * 0.65);
          const bobY = Math.cos(t * item.bobSpeed * 0.95 + item.phase) * (item.bobAmp * 1.35);
          const rot = Math.sin(t * item.bobSpeed * 0.72 + item.phase * 1.2) * (item.bobRot * 1.5);
          item.img.style.transform = `translate3d(${bobX.toFixed(1)}px, ${bobY.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
        }
      }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ==========================================================================
   4. UC BERKELEY 🎓 POP EASTER EGG + CURSOR-TRACKING TEAM BLOBS + TOOLKIT FOLDER
   ========================================================================== */
function initMicroEasterEggs() {
  // UC Berkeley click spawns popping 🎓 cap (just like Quentin's HETIC!)
  const berkeley = document.getElementById("berkeley-term");
  if (berkeley) {
    const spawnCap = () => {
      const cap = document.createElement("span");
      cap.className = "grad-cap-pop";
      cap.textContent = "🎓";
      berkeley.appendChild(cap);
      setTimeout(() => cap.remove(), 960);
    };
    berkeley.addEventListener("click", spawnCap);
    berkeley.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        spawnCap();
      }
    });
  }

  // Toolkit folder click toggle (also fans out on hover)
  const folder = document.getElementById("toolkit-folder");
  folder?.addEventListener("click", () => folder.classList.toggle("is-open"));

  // Cursor-tracking pupils + autonomous idle glances when mouse is still
  const pupils = [...document.querySelectorAll(".eye-pupil")];
  if (pupils.length > 0) {
    let lastMoveAt = 0;
    window.addEventListener("pointermove", (e) => {
      if (activeView !== "about") return;
      lastMoveAt = performance.now();
      pupils.forEach((p) => {
        const r = p.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const angle = Math.atan2(dy, dx);
        const dist = Math.min(2.6, Math.hypot(dx, dy) / 70);
        p.style.transform = `translate(${(Math.cos(angle) * dist).toFixed(1)}px, ${(Math.sin(angle) * dist).toFixed(1)}px)`;
      });
    });

    // Gentle autonomous glancing around when mouse hasn't moved for 2s
    setInterval(() => {
      if (activeView !== "about" || performance.now() - lastMoveAt < 2000) return;
      const gx = (Math.random() - 0.5) * 4.2;
      const gy = (Math.random() - 0.5) * 2.8;
      pupils.forEach((p) => {
        p.style.transform = `translate(${gx.toFixed(1)}px, ${gy.toFixed(1)}px)`;
      });
    }, 2200);
  }
}

/* ==========================================================================
   5. "LET THE AGENTS WORK UNSUPERVISED" (AgentChaos + ⌘Z Revert Easter Egg!)
   ========================================================================== */
let chaosActive = false;
let originalHomeSnapshot = null;

function showToast(msg) {
  const toast = document.getElementById("sys-toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.add("hidden"), 2800);
}

function triggerAgentChaos() {
  if (chaosActive) return;
  chaosActive = true;

  // Jump cleanly to Home first
  applyViewDOM("home");

  const dock = document.getElementById("quentin-dock");
  const chaosBar = document.getElementById("chaos-bar");
  const chaosStatus = document.getElementById("chaos-status");
  const revertBtn = document.getElementById("btn-revert-chaos");
  const cursorLayer = document.getElementById("chaos-cursors");

  const nameEl = document.getElementById("hero-name-text");
  const headEl = document.getElementById("hero-headline");
  const p1El = document.getElementById("hero-para-1");
  const p2El = document.getElementById("hero-para-2");
  const actionsEl = document.getElementById("hero-actions");
  const avatarEl = document.getElementById("hero-avatar-img");
  const floatImgs = [...document.querySelectorAll(".float-obj")];

  originalHomeSnapshot = {
    name: nameEl.textContent,
    head: headEl.innerHTML,
    p1: p1El.innerHTML,
    p2: p2El.innerHTML,
    actions: actionsEl.innerHTML,
  };

  dock?.classList.add("hidden");
  chaosBar?.classList.remove("hidden");
  revertBtn?.classList.add("hidden");
  if (chaosStatus) chaosStatus.textContent = "The agents are cooking…";

  // Spawn 3 mischievous AI agent cursors flying across Home
  const agents = [
    { name: "Linger", color: "#5b7cfa", x: 18, y: 24 },
    { name: "Orbi", color: "#f97316", x: 76, y: 32 },
    { name: "GrowthBot", color: "#9747ff", x: 65, y: 70 },
  ];
  cursorLayer.innerHTML = agents
    .map(
      (a, i) => `
    <div class="ai-cursor" id="cc-${i}" style="--c:${a.color};top:${a.y}%;left:${a.x}%">
      <svg width="16" height="20" viewBox="0 0 18 22" fill="none"><path d="M1.5 1.5L16 11.2L9.2 12.6L6.4 19.5L1.5 1.5Z" fill="var(--c)" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>
      <span class="ai-cursor-tag">${a.name}</span>
    </div>
  `
    )
    .join("");

  // Wave 1: Agents move onto hero & hallucinate edits
  setTimeout(() => {
    document.getElementById("cc-0").style.transform = "translate(24vw, 18vh)";
    document.getElementById("cc-1").style.transform = "translate(-22vw, 12vh)";
    document.getElementById("cc-2").style.transform = "translate(-14vw, -18vh)";
    nameEl.textContent = "cheyonleekaaa (10x)";
    avatarEl.style.filter = "hue-rotate(135deg) saturate(1.8)";
  }, 450);

  // Wave 2: Hallucinated buzzwords + extra CTA + hue-shifted objects
  setTimeout(() => {
    headEl.innerHTML = "Disrupting Quantum Synergy<br/>at 10,000X ROAS 🚀";
    p1El.innerHTML = 'Ex-NASA, Ex-Louvre, Ex-Mars Growth Architect <span style="color:#168aff">[1][2]</span>. Allegedly invented the internet in Hangzhou.';
    p2El.innerHTML = "Click now to unlock 47 free viral growth funnels &amp; enter my newsletter pyramid.";
    actionsEl.innerHTML += '<button type="button" class="pill-btn pill-white" style="border:1.5px dashed #9747ff">Start 10x Free Trial</button>';
    floatImgs.forEach((img, i) => {
      img.style.filter = `hue-rotate(${(i + 1) * 75}deg) saturate(1.9)`;
    });
  }, 1350);

  // Wave 3: Agents finish "off-script" and offer ⌘Z Revert
  setTimeout(() => {
    if (chaosStatus) chaosStatus.textContent = "Your agents are off-script";
    revertBtn?.classList.remove("hidden");
  }, 2300);
}

function revertAgentChaos() {
  if (!chaosActive || !originalHomeSnapshot) return;
  chaosActive = false;

  document.getElementById("hero-name-text").textContent = originalHomeSnapshot.name;
  document.getElementById("hero-headline").innerHTML = originalHomeSnapshot.head;
  document.getElementById("hero-para-1").innerHTML = originalHomeSnapshot.p1;
  document.getElementById("hero-para-2").innerHTML = originalHomeSnapshot.p2;
  document.getElementById("hero-actions").innerHTML = originalHomeSnapshot.actions;
  document.getElementById("hero-avatar-img").style.filter = "";
  document.querySelectorAll(".float-obj").forEach((img) => {
    img.style.filter = "";
  });
  document.getElementById("chaos-cursors").innerHTML = "";
  document.getElementById("chaos-bar")?.classList.add("hidden");
  document.getElementById("quentin-dock")?.classList.remove("hidden");

  // Re-bind restored hero buttons & Berkeley Easter egg
  bindHeroButtons();
  initMicroEasterEggs();
  updateDockSlider();
  showToast("Reverted. Sorry, we were overfitting.");
}

/* ==========================================================================
   6. NAVIGATION, WORKS, ABOUT, MODALS & UPGRADED COMMENT COMPOSER
   ========================================================================== */
function bindHeroButtons() {
  document.getElementById("btn-goto-works")?.addEventListener("click", () => transitionToView("works"));
  document.getElementById("btn-contact")?.addEventListener("click", () => {
    if (typeof window.gtag === "function") {
      window.gtag("event", "contact_open", { source: "hero_get_in_touch" });
    }
    openModalById("contact-modal");
  });
}

function initNavigation() {
  document.querySelectorAll(".qdock-tab").forEach((tab) => {
    tab.addEventListener("click", () => transitionToView(tab.dataset.view));
  });

  bindHeroButtons();

  const topBrand = document.getElementById("top-brand-logo");
  topBrand?.addEventListener("click", (e) => {
    e.preventDefault();
    if (activeView !== "home") {
      transitionToView("home");
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    topBrand.blur();
  });

  const topBook = document.getElementById("top-book-cta");
  if (topBook) {
    const url = SITE_DATA.brand.bookingUrl || "";
    if (url.startsWith("http")) {
      topBook.href = url;
      topBook.target = "_blank";
      topBook.rel = "noopener noreferrer";
    } else {
      topBook.addEventListener("click", (e) => {
        e.preventDefault();
        topBook.blur();
        openModalById("contact-modal");
      });
    }
  }
  document.getElementById("btn-replay-build")?.addEventListener("click", () => {
    applyViewDOM("home");
    runLiveBuildIntro(true);
  });
  document.getElementById("btn-agent-chaos")?.addEventListener("click", triggerAgentChaos);
  document.getElementById("btn-agent-chaos-about")?.addEventListener("click", triggerAgentChaos);
  document.getElementById("btn-agent-chaos-home")?.addEventListener("click", triggerAgentChaos);
  document.getElementById("globe-works-cta")?.addEventListener("click", () => transitionToView("works"));
  document.getElementById("btn-revert-chaos")?.addEventListener("click", revertAgentChaos);

  window.addEventListener("keydown", (e) => {
    if (chaosActive && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
      e.preventDefault();
      revertAgentChaos();
    }
  });

  window.addEventListener("resize", updateDockSlider);

  // Copy email on About glossy CTA button
  document.getElementById("about-email-btn")?.addEventListener("click", async () => {
    const btn = document.getElementById("about-email-btn");
    try {
      await navigator.clipboard.writeText(SITE_DATA.brand.email);
      showToast("Copied cheyonleeka@gmail.com ✓");
      if (btn) {
        const prev = btn.textContent;
        btn.textContent = "Copied ✓";
        setTimeout(() => { btn.textContent = prev; }, 1600);
      }
    } catch {
      window.location.href = `mailto:${SITE_DATA.brand.email}`;
    }
  });

  // Copy email inside contact modal
  document.getElementById("copy-email-btn")?.addEventListener("click", async () => {
    const badge = document.getElementById("copy-badge");
    try {
      await navigator.clipboard.writeText(SITE_DATA.brand.email);
      if (badge) badge.textContent = "Copied ✓";
    } catch {
      window.location.href = `mailto:${SITE_DATA.brand.email}`;
    }
    setTimeout(() => {
      if (badge) badge.textContent = "Copy";
    }, 1800);
  });
}

function buildCasePreviewHTML(item) {
  if (item.previewType === "orbi") {
    return `
      <div class="agency-mockup">
        <div class="agency-mockup-word">Orbi <span style="font-style:italic">Flying Pet</span></div>
        <div class="agency-mockup-sub">IG 4.5M+ · CES 700+ INTERVIEWS · ANGRY BIRDS IP · 86% ICP</div>
      </div>
    `;
  }
  if (item.previewType === "agency") {
    return `
      <div class="editorial-mockup">
        <div class="editorial-card-left">
          <strong>brambelle.com</strong>
          <span>LAUNCH · BRAND · 5X+ ROAS ADS</span>
        </div>
        <div class="editorial-swatch-col">
          <div class="swatch-pill" style="background:#161513;color:#F7F3EB">LAUNCH FILMS</div>
          <div class="swatch-pill" style="background:#168AFF;color:#FFFFFF">GTM INFRA</div>
        </div>
      </div>
    `;
  }
  return `
    <div class="film-mockup">
      <div class="film-frames">
        <div class="film-frame"><span>DAY 01</span><span>#1 CN</span></div>
        <div class="film-frame"><span>X FILM</span><span>1M+</span></div>
        <div class="film-frame"><span>GITHUB</span><span>5K ★</span></div>
        <div class="film-frame"><span>EMAIL</span><span>1%→3%</span></div>
      </div>
      <div class="film-scrub"><div class="film-scrub-fill"></div></div>
    </div>
  `;
}

function buildSnapshotArt(snap) {
  switch (snap.pattern) {
    case "timeline":
      return `<div style="display:flex;gap:4px;align-items:center;width:76%">
        <span style="height:7px;flex:1;border-radius:4px;background:${snap.accent}"></span>
        <span style="height:7px;flex:2;border-radius:4px;background:currentColor;opacity:0.15"></span>
        <span style="height:7px;flex:1.2;border-radius:4px;background:${snap.accent};opacity:0.5"></span>
      </div>`;
    case "type":
      return `<span style="font-family:var(--font-serif);font-style:italic;font-size:30px;line-height:1">Aa</span>`;
    case "wave":
      return `<div style="display:flex;gap:4px;align-items:center;height:26px">
        ${[10, 22, 16, 26, 18, 22, 12]
          .map((h) => `<span style="width:4px;height:${h}px;border-radius:4px;background:${snap.accent}"></span>`)
          .join("")}
      </div>`;
    case "orb":
      return `<span style="width:32px;height:32px;border-radius:999px;background:radial-gradient(circle at 30% 30%, #fff, ${snap.accent})"></span>`;
    case "frames":
      return `<div style="display:flex;gap:5px;align-items:flex-end">
        <span style="width:14px;height:24px;border-radius:4px;border:1.5px solid ${snap.accent}"></span>
        <span style="width:22px;height:20px;border-radius:4px;border:1.5px solid ${snap.accent};opacity:0.7"></span>
        <span style="width:28px;height:15px;border-radius:4px;border:1.5px solid ${snap.accent};opacity:0.45"></span>
      </div>`;
    default:
      return `<div style="display:grid;grid-template-columns:repeat(3,7px);gap:5px">
        ${Array.from({ length: 6 })
          .map((_, i) => `<span style="width:7px;height:7px;border-radius:999px;background:${snap.accent};opacity:${0.28 + i * 0.12}"></span>`)
          .join("")}
      </div>`;
  }
}

function getStampGlyph(type, color) {
  const icons = {
    film: `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9h4M17 9h4M3 15h4M17 15h4"/></svg>`,
    spark: `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.6"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2z"/></svg>`,
    scissors: `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.6"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12"/></svg>`,
    cursor: `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.6"><path d="M4 4l15 7.5-6.5 1.8L10 20 4 4z"/></svg>`,
  };
  return icons[type] || icons.spark;
}

function renderSubpages() {
  const aboutBio = document.getElementById("about-bio");
  if (aboutBio) aboutBio.textContent = SITE_DATA.brand.heroBio;

  const workList = document.getElementById("featured-work-list");
  if (workList) {
    workList.innerHTML = SITE_DATA.featuredWork
      .map(
        (item) => `
      <article class="case-card">
        <div class="case-preview theme-${item.theme}">
          <div class="preview-top-row">
            <span class="metric-chip">${item.metric}</span>
            <a href="${item.href}" target="_blank" rel="noopener noreferrer" class="case-view-btn">View ↗</a>
          </div>
          <div>${buildCasePreviewHTML(item)}</div>
        </div>
        <div class="case-body">
          <div class="tag-row">${item.tags.map((t) => `<span class="tag-pill">${t}</span>`).join("")}</div>
          <h3 class="case-headline">${item.headline}</h3>
          <p class="case-sub">${item.subtitle}</p>
          <p class="case-summary">${item.summary}</p>
        </div>
      </article>
    `
      )
      .join("");
  }

  const snapGrid = document.getElementById("snapshots-grid");
  const snapCount = document.getElementById("snapshots-count");
  if (snapCount) snapCount.textContent = `${String(SITE_DATA.snapshots.length).padStart(2, "0")} highlights`;
  if (snapGrid) {
    snapGrid.innerHTML = SITE_DATA.snapshots
      .map(
        (snap, i) => `
      <button type="button" class="snapshot-tile" data-snap-idx="${i}">
        <div class="snapshot-art">${buildSnapshotArt(snap)}</div>
        <div>
          <div class="snapshot-title">${snap.title}</div>
          <div class="snapshot-cat">${snap.category}</div>
        </div>
      </button>
    `
      )
      .join("");

    snapGrid.querySelectorAll(".snapshot-tile").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = SITE_DATA.snapshots[Number(btn.dataset.snapIdx)];
        openReaderModal(`PROOF & SIGNALS · ${snap.category.toUpperCase()}`, snap.title, [snap.note]);
      });
    });
  }

  const expList = document.getElementById("exp-list");
  if (expList) {
    expList.innerHTML = SITE_DATA.experience
      .map(
        (item) => `
      <li class="xp__item">
        <span class="xp__logo">
          <img class="xp__logo-img ${item.logoFit === "contain" ? "is-contain" : ""}" src="${item.logo}" alt="${item.org} logo" loading="lazy" />
        </span>
        <span class="xp__co">${item.org}</span>
        <span class="xp__line" aria-hidden="true"></span>
        <span class="xp__years">${item.period}</span>
        <span class="xp__role">${item.role}</span>
        ${item.highlight ? `<p class="xp__body">${item.highlight}</p>` : ""}
      </li>
    `
      )
      .join("");
  }

  const eduList = document.getElementById("edu-list");
  if (eduList && SITE_DATA.education) {
    eduList.innerHTML = SITE_DATA.education
      .map(
        (item) => `
      <li class="xp__item">
        <span class="xp__logo">
          <img class="xp__logo-img ${item.logoFit === "contain" ? "is-contain" : ""}" src="${item.logo}" alt="${item.org} logo" loading="lazy" />
        </span>
        <span class="xp__co">${item.org}</span>
        <span class="xp__line" aria-hidden="true"></span>
        <span class="xp__years">${item.period}</span>
        <span class="xp__role">${item.role}</span>
      </li>
    `
      )
      .join("");
  }

  const hzClock = document.getElementById("about-hz-clock");
  function updateClocks() {
    if (!hzClock) return;
    const now = new Date();
    hzClock.textContent = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Asia/Shanghai",
    }).format(now);
  }
  updateClocks();
  setInterval(updateClocks, 15000);
}

/* Modals */
function openModalById(id) {
  document.getElementById(id)?.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}
function closeAllModals() {
  document.getElementById("reader-modal")?.classList.add("hidden");
  document.getElementById("contact-modal")?.classList.add("hidden");
  document.body.style.overflow = "";
}
function openReaderModal(meta, title, paragraphs) {
  document.getElementById("modal-meta").textContent = meta;
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-body").innerHTML = paragraphs.map((p) => `<p>${p}</p>`).join("");
  openModalById("reader-modal");
}
function initModals() {
  document.querySelectorAll("[data-close-modal]").forEach((el) => el.addEventListener("click", closeAllModals));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllModals();
    }
  });
}

/* ==========================================================================
   Boot
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initThemeVariables();
  renderSubpages();
  initNavigation();
  initModals();
  initFloatingObjects();
  initMicroEasterEggs();
  initGlobeJourney();
  updateDockSlider();
  runLiveBuildIntro(false);
});
