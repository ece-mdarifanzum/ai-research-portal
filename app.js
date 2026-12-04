const STORAGE_KEYS = {
  pinned: "rda_hub_pinned_urls_v1",
  custom: "rda_hub_custom_sites_v1",
  openInNewTab: "rda_hub_open_new_tab_v1"
};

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
3. Evaluation Metric Pitfalls (e.g., class imbalance, cherry-picked benchmarks, p-hacking)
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
  openInNewTab: loadJson(STORAGE_KEYS.openInNewTab, false),
  pinned: new Set(loadJson(STORAGE_KEYS.pinned, [])),
  customSites: loadJson(STORAGE_KEYS.custom, [])
};

const els = {
  totalCount: document.getElementById("totalCount"),
  newCount: document.getElementById("newCount"),
  stepCount: document.getElementById("stepCount"),
  pinnedCount: document.getElementById("pinnedCount"),
  searchInput: document.getElementById("searchInput"),
  sourceFilterRow: document.getElementById("sourceFilterRow"),
  linkTargetToggle: document.getElementById("linkTargetToggle"),
  stepPills: document.getElementById("stepPills"),
  sectionsContainer: document.getElementById("sectionsContainer"),
  emptyState: document.getElementById("emptyState"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  promptLabModal: document.getElementById("promptLabModal"),
  openPromptLabBtn: document.getElementById("openPromptLabBtn"),
  critiqueMode: document.getElementById("critiqueMode"),
  researchField: document.getElementById("researchField"),
  claimInput: document.getElementById("claimInput"),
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
    // Ignore storage quota errors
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

function renderStepPills(steps) {
  const frag = document.createDocumentFragment();

  const allBtn = document.createElement("button");
  allBtn.type = "button";
  allBtn.className = `step-pill ${state.activeStep === "all" ? "active" : ""}`;
  allBtn.textContent = "All Steps";
  allBtn.addEventListener("click", () => {
    state.activeStep = "all";
    render();
  });
  frag.appendChild(allBtn);

  steps.forEach((step) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `step-pill ${step.isDevil ? "step-pill-devil" : ""} ${
      state.activeStep === step.id ? "active" : ""
    }`;
    btn.textContent =
      step.stepNumber === "DA"
        ? "Devil's Advocate"
        : `Step ${step.stepNumber}: ${step.title.split(",")[0].split("&")[0].trim()}`;
    btn.addEventListener("click", () => {
      state.activeStep = step.id;
      render();
    });
    frag.appendChild(btn);
  });

  els.stepPills.replaceChildren(frag);
}

function populateStepSelect() {
  els.siteStep.replaceChildren();
  RESEARCH_STEPS.forEach((step) => {
    const opt = document.createElement("option");
    opt.value = step.id;
    opt.textContent = `${step.stepNumber === "DA" ? "Devil's Advocate" : `Step ${step.stepNumber}`} — ${step.title}`;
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

  const pinBtn = document.createElement("button");
  pinBtn.type = "button";
  const isPinned = state.pinned.has(item.url);
  pinBtn.className = `pin-btn ${isPinned ? "pinned" : ""}`;
  pinBtn.title = isPinned ? "Unpin tool" : "Pin tool";
  pinBtn.setAttribute("aria-label", isPinned ? `Unpin ${item.name}` : `Pin ${item.name}`);
  pinBtn.textContent = isPinned ? "\u2605" : "\u2606";
  pinBtn.addEventListener("click", () => {
    if (state.pinned.has(item.url)) {
      state.pinned.delete(item.url);
    } else {
      state.pinned.add(item.url);
    }
    saveJson(STORAGE_KEYS.pinned, Array.from(state.pinned));
    render();
  });

  top.appendChild(titleGroup);
  top.appendChild(pinBtn);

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

  footer.appendChild(domain);
  footer.appendChild(tagRow);

  card.appendChild(top);
  card.appendChild(desc);
  card.appendChild(footer);

  return card;
}

function updateStats(steps) {
  const allItems = steps.flatMap((s) => s.items);
  const newOrDevilCount = allItems.filter((i) => i.source === "new" || i.source === "custom" || i.isDevil).length;
  els.totalCount.textContent = allItems.length;
  els.newCount.textContent = newOrDevilCount;
  els.stepCount.textContent = steps.length;
  els.pinnedCount.textContent = state.pinned.size;
}

function updateLinkTargetButton() {
  if (!els.linkTargetToggle) return;
  els.linkTargetToggle.textContent = state.openInNewTab
    ? "Open in: New Tab"
    : "Open in: Same Tab";
  els.linkTargetToggle.classList.toggle("is-new-tab", state.openInNewTab);
}

function render() {
  const steps = getMergedSteps();
  updateStats(steps);
  updateLinkTargetButton();
  renderStepPills(steps);

  const visibleSteps = steps
    .filter((step) => state.activeStep === "all" || step.id === state.activeStep)
    .map((step) => ({
      ...step,
      filteredItems: step.items.filter(matchesFilters)
    }))
    .filter((step) => step.filteredItems.length > 0);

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
  const mode = els.critiqueMode.value;
  const field = els.researchField.value.trim() || "Computer Science / AI";
  const claim =
    els.claimInput.value.trim() ||
    "[Paste your hypothesis, abstract, or methodology summary here]";
  const builder = PROMPT_TEMPLATES[mode] || PROMPT_TEMPLATES.reviewer2;
  els.generatedPrompt.value = builder(field, claim);
}

function openModal(id) {
  document.getElementById(id).classList.remove("hidden");
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

function initEvents() {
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

  if (els.linkTargetToggle) {
    els.linkTargetToggle.addEventListener("click", () => {
      state.openInNewTab = !state.openInNewTab;
      saveJson(STORAGE_KEYS.openInNewTab, state.openInNewTab);
      render();
      showToast(state.openInNewTab ? "Links will open in New Tab" : "Links will open in Same Tab");
    });
  }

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

  els.openPromptLabBtn.addEventListener("click", () => {
    updatePromptPreview();
    openModal("promptLabModal");
  });

  [els.critiqueMode, els.researchField, els.claimInput].forEach((el) => {
    el.addEventListener("input", updatePromptPreview);
  });

  els.copyPromptBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(els.generatedPrompt.value);
      showToast("Devil's Advocate prompt copied!");
    } catch {
      els.generatedPrompt.select();
      document.execCommand("copy");
      showToast("Prompt copied!");
    }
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
    state.customSites = [];
    saveJson(STORAGE_KEYS.pinned, []);
    saveJson(STORAGE_KEYS.custom, []);
    render();
    showToast("Reset pinned & custom sites!");
  });
}

populateStepSelect();
initEvents();
updatePromptPreview();
render();
