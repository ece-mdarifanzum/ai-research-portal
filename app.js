const STORAGE_KEYS = {
  pinned: "rda_hub_pinned_urls_v1",
  custom: "rda_hub_custom_sites_v1",
  openInNewTab: "rda_hub_open_new_tab_v2",
  completedSteps: "rda_hub_completed_steps_v1",
  viewMode: "rda_hub_view_mode_v1"
};

const SAMPLE_CLAIM =
  "We propose a lightweight LoRA fine-tuned 7B LLM pipeline that reduces medical diagnosis hallucinations by 42% across 500 synthetic patient cases compared to zero-shot GPT-4o, without requiring external retrieval or clinician review.";

const PROMPT_TEMPLATES = {
  reviewer2: (field, claim) => `Act as a strict, skeptical "Reviewer #2" in ${field} acting as a ruthless Devil's Advocate.
Do NOT praise my work or summarize it politely. Your sole job is to find reasons to reject or challenge this work before a real peer reviewer does.

Research Claim / Abstract:
"""
${claim}
"""

Provide a structured critique covering:
1. Core Vulnerability: What is the single most fatal logical, theoretical, or novelty flaw?
2. Three Sharpest Objections: The hardest criticisms an expert reviewer would raise.
3. Missing Controls / Baselines: What experiments, ablation studies, or stronger baselines are missing?
4. Alternative Explanations: A simpler or competing hypothesis that explains the same outcome.
5. Actionable Fixes: Concrete evidence or revisions required to neutralize each objection.`,

  methodology: (field, claim) => `Act as an adversarial methodology and statistical auditor in ${field}.
Assume the study has subtle flaws until proven otherwise. Stress-test the following research design:

"""
${claim}
"""

Audit for:
1. Data Leakage, Selection Bias, & Sampling Flaws
2. Invalid Assumptions or Confounding Variables
3. Evaluation Metric Pitfalls (e.g., synthetic benchmarks, class imbalance, p-hacking)
4. Reproducibility & Generalizability Risks
5. Exact Stress Tests to Run Before Submission.`,

  counter: (field, claim) => `Act as a Devil's Advocate proposing the strongest possible counter-thesis in ${field}.

Original Hypothesis / Argument:
"""
${claim}
"""

Respond with:
1. Strongest Counter-Hypothesis (steelman the opposing view)
2. Conditions Under Which the Original Claim Fails Completely
3. Literature / Empirical Contradictions to Search For (keywords & queries)
4. Hidden Assumptions that could invalidate the conclusion.`,

  viva: (field, claim) => `Act as an unforgiving thesis defense / viva committee member in ${field}.
Based on this abstract or claim, ask me the 7 toughest cross-examination questions designed to expose shallow understanding or weak evidence:

"""
${claim}
"""

For each question, include:
- The Question
- Why the committee is asking it (the hidden trap)
- What a weak answer looks like vs. what evidence makes a strong defense.`,

  citation: (field, claim) => `Act as a scientific integrity and fact-checking auditor in ${field}.
Break down every factual, quantitative, or causal assertion in the text below:

"""
${claim}
"""

For each assertion:
1. Classify its strength (Unsupported / Overclaimed / Needs Citation / Well-Scoped)
2. Identify potential AI hallucination, overgeneralization, or correlation-vs-causation leaps
3. Suggest exact verification checks (e.g., PubPeer, Retraction Watch, Scite.ai, Consensus) to validate it.`
};

let state = {
  search: "",
  source: "all",
  activeStep: "all",
  critiqueMode: "reviewer2",
  viewMode: loadJson(STORAGE_KEYS.viewMode, "grid"),
  openInNewTab: loadJson(STORAGE_KEYS.openInNewTab, true),
  pinned: new Set(loadJson(STORAGE_KEYS.pinned, [])),
  completedSteps: new Set(loadJson(STORAGE_KEYS.completedSteps, [])),
  customSites: loadJson(STORAGE_KEYS.custom, [])
};

const els = {
  neuralBg: document.getElementById("neuralBg"),
  sidebar: document.getElementById("sidebar"),
  sidebarBackdrop: document.getElementById("sidebarBackdrop"),
  openSidebarBtn: document.getElementById("openSidebarBtn"),
  closeSidebarBtn: document.getElementById("closeSidebarBtn"),
  sidebarNav: document.getElementById("sidebarNav"),
  progressRingFill: document.getElementById("progressRingFill"),
  progressPct: document.getElementById("progressPct"),
  progressLabel: document.getElementById("progressLabel"),
  totalCount: document.getElementById("totalCount"),
  newCount: document.getElementById("newCount"),
  stepCount: document.getElementById("stepCount"),
  pinnedCount: document.getElementById("pinnedCount"),
  ecosystemBars: document.getElementById("ecosystemBars"),
  searchInput: document.getElementById("searchInput"),
  sourceFilterRow: document.getElementById("sourceFilterRow"),
  linkTargetToggle: document.getElementById("linkTargetToggle"),
  linkTargetLabel: document.getElementById("linkTargetLabel"),
  resultsMeta: document.getElementById("resultsMeta"),
  sectionsContainer: document.getElementById("sectionsContainer"),
  emptyState: document.getElementById("emptyState"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  pipelineDrawer: document.getElementById("pipelineDrawer"),
  pipelineTrack: document.getElementById("pipelineTrack"),
  toggleFlowchartBtn: document.getElementById("toggleFlowchartBtn"),
  closeFlowchartBtn: document.getElementById("closeFlowchartBtn"),
  promptLabModal: document.getElementById("promptLabModal"),
  openPromptLabBtn: document.getElementById("openPromptLabBtn"),
  sidebarPromptLabBtn: document.getElementById("sidebarPromptLabBtn"),
  modeCards: document.getElementById("modeCards"),
  researchField: document.getElementById("researchField"),
  claimInput: document.getElementById("claimInput"),
  claimCharCount: document.getElementById("claimCharCount"),
  loadSampleBtn: document.getElementById("loadSampleBtn"),
  generatedPrompt: document.getElementById("generatedPrompt"),
  copyPromptBtn: document.getElementById("copyPromptBtn"),
  addModal: document.getElementById("addModal"),
  openAddModalBtn: document.getElementById("openAddModalBtn"),
  addSiteForm: document.getElementById("addSiteForm"),
  siteName: document.getElementById("siteName"),
  siteUrl: document.getElementById("siteUrl"),
  siteStep: document.getElementById("siteStep"),
  siteDesc: document.getElementById("siteDesc"),
  siteIsDevil: document.getElementById("siteIsDevil"),
  exportBtn: document.getElementById("exportBtn"),
  clearCustomBtn: document.getElementById("clearCustomBtn"),
  toast: document.getElementById("toast")
};

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors
  }
}

function getMergedSteps() {
  return RESEARCH_STEPS.map((step) => {
    const extras = state.customSites.filter((item) => item.stepId === step.id);
    return {
      ...step,
      items: [...step.items, ...extras]
    };
  });
}

function getDomain(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function getFaviconUrl(url) {
  const domain = getDomain(url);
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`;
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.remove("hidden");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    els.toast.classList.add("hidden");
  }, 2400);
}

function copyText(text, toastMessage) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => showToast(toastMessage),
      () => fallbackCopy(text, toastMessage)
    );
  } else {
    fallbackCopy(text, toastMessage);
  }
}

function fallbackCopy(text, toastMessage) {
  const temp = document.createElement("textarea");
  temp.value = text;
  temp.style.position = "fixed";
  temp.style.opacity = "0";
  document.body.appendChild(temp);
  temp.select();
  document.execCommand("copy");
  temp.remove();
  showToast(toastMessage);
}

function setSidebarOpen(isOpen) {
  els.sidebar.classList.toggle("open", isOpen);
  els.sidebarBackdrop.classList.toggle("hidden", !isOpen);
}

function updateProgressWidget(steps) {
  const total = steps.length;
  const done = steps.filter((s) => state.completedSteps.has(s.id)).length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  const circumference = 2 * Math.PI * 26; // r=26
  const offset = circumference - (pct / 100) * circumference;

  els.progressRingFill.style.strokeDasharray = `${circumference}`;
  els.progressRingFill.style.strokeDashoffset = `${offset}`;
  els.progressPct.textContent = `${pct}%`;
  els.progressLabel.textContent = `${done} of ${total} phases done`;
}

function renderSidebarNav(steps) {
  const frag = document.createDocumentFragment();

  const allItem = document.createElement("button");
  allItem.type = "button";
  allItem.className = `nav-item ${state.activeStep === "all" ? "active" : ""}`;
  allItem.innerHTML = `<span class="nav-badge">ALL</span><span class="nav-label">All Research Phases</span><span class="nav-count">${steps.reduce(
    (sum, s) => sum + s.items.length,
    0
  )}</span>`;
  allItem.addEventListener("click", () => {
    state.activeStep = "all";
    setSidebarOpen(false);
    render();
  });
  frag.appendChild(allItem);

  steps.forEach((step) => {
    const row = document.createElement("div");
    row.className = `nav-item ${step.isDevil ? "is-devil" : ""} ${
      state.activeStep === step.id ? "active" : ""
    }`;
    row.setAttribute("role", "button");
    row.tabIndex = 0;

    const badge = document.createElement("span");
    badge.className = "nav-badge";
    badge.textContent = step.stepNumber;

    const label = document.createElement("span");
    label.className = "nav-label";
    label.textContent =
      step.stepNumber === "DA"
        ? "Devil's Advocate"
        : step.title.split(",")[0].split("&")[0].trim();

    const count = document.createElement("span");
    count.className = "nav-count";
    count.textContent = step.items.length;

    const checkBtn = document.createElement("button");
    checkBtn.type = "button";
    const isChecked = state.completedSteps.has(step.id);
    checkBtn.className = `phase-check ${isChecked ? "checked" : ""}`;
    checkBtn.title = isChecked ? "Mark phase incomplete" : "Mark phase complete";
    checkBtn.setAttribute("aria-label", `Toggle completion for ${step.title}`);
    checkBtn.textContent = isChecked ? "\u2713" : "";
    checkBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (state.completedSteps.has(step.id)) {
        state.completedSteps.delete(step.id);
      } else {
        state.completedSteps.add(step.id);
      }
      saveJson(STORAGE_KEYS.completedSteps, Array.from(state.completedSteps));
      render();
    });

    const selectStep = () => {
      state.activeStep = step.id;
      setSidebarOpen(false);
      render();
    };

    row.addEventListener("click", selectStep);
    row.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectStep();
      }
    });

    row.appendChild(badge);
    row.appendChild(label);
    row.appendChild(count);
    row.appendChild(checkBtn);
    frag.appendChild(row);
  });

  els.sidebarNav.replaceChildren(frag);
}

function renderEcosystemBars(steps) {
  const groups = [
    {
      label: "Devil's Advocate & Critique",
      ids: ["devils-advocate"],
      color: "linear-gradient(90deg, #f43f5e, #fb923c)"
    },
    {
      label: "Discovery & Papers",
      ids: ["discovery", "citation-mapping", "repositories", "reading-notes"],
      color: "linear-gradient(90deg, #6366f1, #38bdf8)"
    },
    {
      label: "AI Coding, ML & Experiments",
      ids: ["coding-ml"],
      color: "linear-gradient(90deg, #8b5cf6, #ec4899)"
    },
    {
      label: "Writing, LaTeX & Skills",
      ids: ["writing-editing", "formatting-publish", "learning"],
      color: "linear-gradient(90deg, #10b981, #34d399)"
    }
  ];

  const total = Math.max(
    1,
    steps.reduce((acc, s) => acc + s.items.length, 0)
  );

  const frag = document.createDocumentFragment();
  groups.forEach((g) => {
    const count = steps
      .filter((s) => g.ids.includes(s.id))
      .reduce((acc, s) => acc + s.items.length, 0);
    const pct = Math.round((count / total) * 100);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "eco-bar-btn";
    btn.title = `Jump to ${g.label}`;
    btn.innerHTML = `
      <div class="eco-bar-top">
        <span>${g.label}</span>
        <span>${count} (${pct}%)</span>
      </div>
      <div class="eco-bar-track">
        <div class="eco-bar-fill" style="width:${pct}%; background:${g.color};"></div>
      </div>
    `;
    btn.addEventListener("click", () => {
      state.activeStep = g.ids[0];
      render();
    });
    frag.appendChild(btn);
  });

  els.ecosystemBars.replaceChildren(frag);
}

function renderPipelineTrack(steps) {
  const frag = document.createDocumentFragment();
  steps.forEach((step, idx) => {
    const isDone = state.completedSteps.has(step.id);
    const node = document.createElement("button");
    node.type = "button";
    node.className = `pipe-node ${step.isDevil ? "is-devil" : ""} ${isDone ? "is-done" : ""}`;
    node.innerHTML = `
      <div class="pipe-node-top">
        <span>${step.stepNumber === "DA" ? "DEVIL'S ADV." : `STEP ${step.stepNumber}`}</span>
        <span>${isDone ? "\u2713 Done" : `${step.items.length} tools`}</span>
      </div>
      <div class="pipe-node-title">${step.title}</div>
    `;
    node.addEventListener("click", () => {
      state.activeStep = step.id;
      render();
    });
    frag.appendChild(node);

    if (idx < steps.length - 1) {
      const arrow = document.createElement("span");
      arrow.className = "pipe-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "\u2192";
      frag.appendChild(arrow);
    }
  });
  els.pipelineTrack.replaceChildren(frag);
}

function populateStepSelect() {
  els.siteStep.replaceChildren();
  RESEARCH_STEPS.forEach((step) => {
    const opt = document.createElement("option");
    opt.value = step.id;
    opt.textContent = `${
      step.stepNumber === "DA" ? "Devil's Advocate" : `Step ${step.stepNumber}`
    } — ${step.title}`;
    els.siteStep.appendChild(opt);
  });
}

function matchesFilters(item) {
  if (state.source === "new" && item.source !== "new" && !item.isDevil) return false;
  if (state.source === "ssw" && item.source !== "ssw") return false;
  if (state.source === "pinned" && !state.pinned.has(item.url)) return false;

  if (!state.search) return true;
  const q = state.search.toLowerCase();
  return (
    item.name.toLowerCase().includes(q) ||
    item.desc.toLowerCase().includes(q) ||
    item.url.toLowerCase().includes(q)
  );
}

function createToolCard(item) {
  const card = document.createElement("article");
  card.className = `tool-card ${item.isDevil ? "is-devil-card" : ""}`;

  // Subtle radial spotlight coordinates on hover
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  });

  const top = document.createElement("div");
  top.className = "card-top";

  const titleGroup = document.createElement("div");
  titleGroup.className = "card-title-group";

  const iconBox = document.createElement("div");
  iconBox.className = "favicon-box";
  const img = document.createElement("img");
  img.src = getFaviconUrl(item.url);
  img.alt = "";
  img.loading = "lazy";
  img.addEventListener("error", () => {
    iconBox.textContent = item.name.slice(0, 2).toUpperCase();
  });
  iconBox.appendChild(img);

  const link = document.createElement("a");
  link.className = "card-title-link";
  link.href = item.url;
  link.target = state.openInNewTab ? "_blank" : "_self";
  if (state.openInNewTab) {
    link.rel = "noopener noreferrer";
  }
  link.textContent = item.name;

  titleGroup.appendChild(iconBox);
  titleGroup.appendChild(link);

  const actions = document.createElement("div");
  actions.className = "card-actions";

  const copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.className = "card-action-btn";
  copyBtn.title = "Copy link URL";
  copyBtn.setAttribute("aria-label", `Copy URL for ${item.name}`);
  copyBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
  copyBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    copyText(item.url, `Copied ${item.name} URL!`);
  });

  const pinBtn = document.createElement("button");
  pinBtn.type = "button";
  const isPinned = state.pinned.has(item.url);
  pinBtn.className = `card-action-btn pin-btn ${isPinned ? "pinned" : ""}`;
  pinBtn.title = isPinned ? "Unpin tool" : "Pin tool";
  pinBtn.setAttribute("aria-label", isPinned ? `Unpin ${item.name}` : `Pin ${item.name}`);
  pinBtn.textContent = isPinned ? "\u2605" : "\u2606";
  pinBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (state.pinned.has(item.url)) {
      state.pinned.delete(item.url);
    } else {
      state.pinned.add(item.url);
    }
    saveJson(STORAGE_KEYS.pinned, Array.from(state.pinned));
    render();
  });

  actions.appendChild(copyBtn);
  actions.appendChild(pinBtn);

  top.appendChild(titleGroup);
  top.appendChild(actions);

  const desc = document.createElement("p");
  desc.className = "card-desc";
  desc.textContent = item.desc;

  const footer = document.createElement("div");
  footer.className = "card-footer";

  const domain = document.createElement("span");
  domain.className = "domain-tag";
  domain.textContent = getDomain(item.url);

  const tagRow = document.createElement("div");
  tagRow.className = "tag-row";

  if (item.isDevil) {
    const devilTag = document.createElement("span");
    devilTag.className = "mini-tag mini-tag-devil";
    devilTag.textContent = "Devil's Adv.";
    tagRow.appendChild(devilTag);
  }

  const srcTag = document.createElement("span");
  if (item.source === "new" || item.source === "custom") {
    srcTag.className = "mini-tag mini-tag-new";
    srcTag.textContent = item.source === "custom" ? "Custom" : "New";
  } else {
    srcTag.className = "mini-tag mini-tag-ssw";
    srcTag.textContent = "SSW Hub";
  }
  tagRow.appendChild(srcTag);

  const arrow = document.createElement("span");
  arrow.className = "visit-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "\u2197";
  tagRow.appendChild(arrow);

  footer.appendChild(domain);
  footer.appendChild(tagRow);

  card.appendChild(top);
  card.appendChild(desc);
  card.appendChild(footer);

  return card;
}

function updateStats(steps) {
  const allItems = steps.flatMap((s) => s.items);
  const newOrDevilCount = allItems.filter(
    (i) => i.source === "new" || i.source === "custom" || i.isDevil
  ).length;
  els.totalCount.textContent = allItems.length;
  els.newCount.textContent = newOrDevilCount;
  els.stepCount.textContent = steps.length;
  els.pinnedCount.textContent = state.pinned.size;
}

function updateLinkTargetButton() {
  els.linkTargetLabel.textContent = state.openInNewTab ? "New Tab" : "Same Tab";
  els.linkTargetToggle.classList.toggle("is-new-tab", state.openInNewTab);
}

function updateViewButtons() {
  els.sectionsContainer.classList.toggle("is-list-view", state.viewMode === "list");
  document.querySelectorAll(".view-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === state.viewMode);
  });
}

function render() {
  const steps = getMergedSteps();
  updateStats(steps);
  updateProgressWidget(steps);
  updateLinkTargetButton();
  updateViewButtons();
  renderSidebarNav(steps);
  renderEcosystemBars(steps);
  renderPipelineTrack(steps);

  const visibleSteps = steps
    .filter((step) => state.activeStep === "all" || step.id === state.activeStep)
    .map((step) => ({
      ...step,
      filteredItems: step.items.filter(matchesFilters)
    }))
    .filter((step) => step.filteredItems.length > 0);

  const visibleCount = visibleSteps.reduce((acc, s) => acc + s.filteredItems.length, 0);
  els.resultsMeta.textContent = `Showing ${visibleCount} tool${visibleCount === 1 ? "" : "s"} across ${visibleSteps.length} phase${visibleSteps.length === 1 ? "" : "s"}`;

  if (visibleSteps.length === 0) {
    els.sectionsContainer.replaceChildren();
    els.emptyState.classList.remove("hidden");
    return;
  }

  els.emptyState.classList.add("hidden");
  const frag = document.createDocumentFragment();

  visibleSteps.forEach((step) => {
    const section = document.createElement("section");
    section.className = `step-section ${step.isDevil ? "is-devil-section" : ""}`;
    section.id = `section-${step.id}`;

    const header = document.createElement("div");
    header.className = "section-header";

    const titleWrap = document.createElement("div");
    titleWrap.className = "section-title-wrap";

    const num = document.createElement("div");
    num.className = "step-number";
    num.textContent = step.stepNumber;

    const textBox = document.createElement("div");
    const h2 = document.createElement("h2");
    h2.textContent = step.title;
    const p = document.createElement("p");
    p.className = "section-desc";
    p.textContent = step.description;

    textBox.appendChild(h2);
    textBox.appendChild(p);
    titleWrap.appendChild(num);
    titleWrap.appendChild(textBox);

    const meta = document.createElement("div");
    meta.className = "section-meta";
    const count = document.createElement("span");
    count.className = "count-badge";
    count.textContent = `${step.filteredItems.length} tools`;
    meta.appendChild(count);

    header.appendChild(titleWrap);
    header.appendChild(meta);

    const grid = document.createElement("div");
    grid.className = "cards-grid";
    step.filteredItems.forEach((item) => {
      grid.appendChild(createToolCard(item));
    });

    section.appendChild(header);
    section.appendChild(grid);
    frag.appendChild(section);
  });

  els.sectionsContainer.replaceChildren(frag);
}

function updatePromptPreview() {
  const mode = state.critiqueMode;
  const field = els.researchField.value.trim() || "Computer Science / AI";
  const rawClaim = els.claimInput.value;
  els.claimCharCount.textContent = `${rawClaim.length} chars`;
  const claim =
    rawClaim.trim() || "[Paste your hypothesis, abstract, or methodology summary here]";
  const builder = PROMPT_TEMPLATES[mode] || PROMPT_TEMPLATES.reviewer2;
  els.generatedPrompt.value = builder(field, claim);
}

function setCritiqueMode(mode) {
  state.critiqueMode = mode;
  els.modeCards.querySelectorAll(".mode-card").forEach((card) => {
    card.classList.toggle("active", card.dataset.mode === mode);
  });
  updatePromptPreview();
}

function openModal(id) {
  document.getElementById(id).classList.remove("hidden");
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

function initNeuralBackground() {
  const canvas = els.neuralBg;
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let nodes = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = Math.min(42, Math.max(18, Math.floor((width * height) / 38000)));
    nodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      isDevil: i % 4 === 0
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 160) {
          ctx.strokeStyle =
            a.isDevil || b.isDevil
              ? `rgba(244, 63, 94, ${(1 - dist / 160) * 0.22})`
              : `rgba(129, 140, 248, ${(1 - dist / 160) * 0.22})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = a.isDevil ? "rgba(251, 113, 133, 0.55)" : "rgba(165, 180, 252, 0.55)";
      ctx.beginPath();
      ctx.arc(a.x, a.y, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(frame);
}

function initEvents() {
  els.openSidebarBtn.addEventListener("click", () => setSidebarOpen(true));
  els.closeSidebarBtn.addEventListener("click", () => setSidebarOpen(false));
  els.sidebarBackdrop.addEventListener("click", () => setSidebarOpen(false));

  els.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value.trim();
    render();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      els.searchInput.focus();
    } else if (e.key === "Escape") {
      closeModal("promptLabModal");
      closeModal("addModal");
      setSidebarOpen(false);
    }
  });

  els.sourceFilterRow.querySelectorAll(".chip[data-source]").forEach((chip) => {
    chip.addEventListener("click", () => {
      els.sourceFilterRow
        .querySelectorAll(".chip[data-source]")
        .forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      state.source = chip.dataset.source;
      render();
    });
  });

  els.linkTargetToggle.addEventListener("click", () => {
    state.openInNewTab = !state.openInNewTab;
    saveJson(STORAGE_KEYS.openInNewTab, state.openInNewTab);
    render();
    showToast(state.openInNewTab ? "Links will open in New Tab" : "Links will open in Same Tab");
  });

  document.querySelectorAll(".view-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.viewMode = btn.dataset.view;
      saveJson(STORAGE_KEYS.viewMode, state.viewMode);
      updateViewButtons();
    });
  });

  els.toggleFlowchartBtn.addEventListener("click", () => {
    els.pipelineDrawer.classList.toggle("hidden");
  });

  els.closeFlowchartBtn.addEventListener("click", () => {
    els.pipelineDrawer.classList.add("hidden");
  });

  els.resetFiltersBtn.addEventListener("click", () => {
    state.search = "";
    state.source = "all";
    state.activeStep = "all";
    els.searchInput.value = "";
    els.sourceFilterRow.querySelectorAll(".chip[data-source]").forEach((c) => {
      c.classList.toggle("active", c.dataset.source === "all");
    });
    render();
  });

  const openLabWithMode = (mode = state.critiqueMode) => {
    setCritiqueMode(mode);
    openModal("promptLabModal");
  };

  els.openPromptLabBtn.addEventListener("click", () => openLabWithMode());
  els.sidebarPromptLabBtn.addEventListener("click", () => {
    setSidebarOpen(false);
    openLabWithMode();
  });

  document.querySelectorAll(".preset-pill").forEach((pill) => {
    pill.addEventListener("click", () => openLabWithMode(pill.dataset.preset));
  });

  els.modeCards.querySelectorAll(".mode-card").forEach((card) => {
    card.addEventListener("click", () => setCritiqueMode(card.dataset.mode));
  });

  els.loadSampleBtn.addEventListener("click", () => {
    els.claimInput.value = SAMPLE_CLAIM;
    updatePromptPreview();
  });

  [els.researchField, els.claimInput].forEach((el) => {
    el.addEventListener("input", updatePromptPreview);
  });

  els.copyPromptBtn.addEventListener("click", () => {
    copyText(els.generatedPrompt.value, "Devil's Advocate prompt copied!");
  });

  els.openAddModalBtn.addEventListener("click", () => openModal("addModal"));

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  els.addSiteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const newItem = {
      name: els.siteName.value.trim(),
      url: els.siteUrl.value.trim(),
      stepId: els.siteStep.value,
      desc: els.siteDesc.value.trim(),
      source: "custom",
      isDevil: els.siteIsDevil.checked
    };
    state.customSites.push(newItem);
    saveJson(STORAGE_KEYS.custom, state.customSites);
    els.addSiteForm.reset();
    els.siteIsDevil.checked = true;
    closeModal("addModal");
    render();
    showToast(`Added "${newItem.name}"!`);
  });

  els.exportBtn.addEventListener("click", () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      pinned: Array.from(state.pinned),
      completedSteps: Array.from(state.completedSteps),
      customSites: state.customSites
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "research-devils-advocate-hub.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported custom hub data!");
  });

  els.clearCustomBtn.addEventListener("click", () => {
    state.pinned.clear();
    state.completedSteps.clear();
    state.customSites = [];
    saveJson(STORAGE_KEYS.pinned, []);
    saveJson(STORAGE_KEYS.completedSteps, []);
    saveJson(STORAGE_KEYS.custom, []);
    render();
    showToast("Reset pinned, progress & custom sites!");
  });
}

populateStepSelect();
initEvents();
initNeuralBackground();
updatePromptPreview();
render();
