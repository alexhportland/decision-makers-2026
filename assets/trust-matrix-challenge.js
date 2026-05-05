const MEDIA_POINTS = [
  {
    id: "bbc",
    label: "BBC",
    type: "Broadcast",
    consumption: 79,
    trust: 56,
    logo: {
      src: "./assets/logos/bbc-white.svg",
      alt: "BBC",
      status: "sourced",
      source: "Wikimedia Commons: BBC Logo 2021.svg"
    },
    note: "The highest reach broadcast source and the most trusted overall news brand in the report."
  },
  {
    id: "sky-news",
    label: "Sky News",
    type: "Broadcast",
    consumption: 65,
    trust: 48,
    logo: {
      src: "./assets/logos/sky-news-brand.svg",
      alt: "Sky News",
      status: "sourced",
      source: "Wikimedia Commons: Sky News logo 2020.svg"
    },
    note: "A high-reach broadcast source with strong day-to-day visibility among decision makers."
  },
  {
    id: "youtube",
    label: "YouTube",
    type: "Video",
    consumption: 59,
    trust: 34,
    logo: {
      src: "./assets/logos/youtube-brand.svg",
      alt: "YouTube",
      status: "sourced",
      source: "Wikimedia Commons: YouTube Logo 2017.svg"
    },
    note: "A major news platform alongside broadcasters, but trust trails its level of use."
  },
  {
    id: "guardian",
    label: "The Guardian",
    type: "Newspapers",
    consumption: 50,
    trust: 69,
    logo: {
      src: "./assets/logos/guardian-brand.svg",
      alt: "The Guardian",
      status: "sourced-brand",
      source: "Wikimedia Commons: The Guardian 2018.svg"
    },
    note: "Combines the highest newspaper reach with the highest trust among its readers."
  },
  {
    id: "times",
    label: "The Times",
    type: "Newspapers",
    consumption: 46,
    trust: 55,
    logo: {
      src: "./assets/logos/times-brand.svg",
      alt: "The Times",
      status: "sourced-brand",
      source: "Wikimedia Commons: The Times masthead.svg"
    },
    note: "A leading print-rooted title in a category that remains influential."
  },
  {
    id: "sun",
    label: "The Sun",
    type: "Newspapers",
    consumption: 45,
    trust: 32,
    logo: {
      src: "./assets/logos/sun-brand.svg",
      alt: "The Sun",
      status: "sourced",
      source: "Wikimedia Commons: The Sun logo.svg"
    },
    note: "High readership, but comparatively lower trust in this decision-maker context."
  },
  {
    id: "ft",
    label: "Financial Times",
    type: "Newspapers",
    consumption: 40,
    trust: 57,
    logo: {
      src: "./assets/logos/ft-brand.svg",
      alt: "Financial Times",
      status: "sourced",
      source: "Wikimedia Commons: Financial Times masthead.svg"
    },
    note: "Specialist business relevance keeps trust ahead of its broader reach."
  },
  {
    id: "economist",
    label: "The Economist",
    type: "Magazines",
    consumption: 58,
    trust: 43,
    logo: {
      src: "./assets/logos/economist-brand.svg",
      alt: "The Economist",
      status: "sourced",
      source: "Wikimedia Commons: The Economist Logo.svg"
    },
    note: "Dominates magazine readership and trust within the magazine category."
  },
  {
    id: "facebook",
    label: "Facebook",
    type: "Social",
    consumption: 76,
    trust: 36,
    logo: {
      src: "./assets/logos/facebook-brand.svg",
      alt: "Facebook",
      status: "sourced",
      source: "Wikimedia Commons: Facebook.svg"
    },
    note: "One of the most-used digital platforms, with trust well below reach."
  },
  {
    id: "instagram",
    label: "Instagram",
    type: "Social",
    consumption: 72,
    trust: 50,
    nudgeY: -14,
    logo: {
      src: "./assets/logos/instagram-brand.svg",
      alt: "Instagram",
      status: "sourced-brand",
      source: "Wikimedia Commons: Instagram logo.svg"
    },
    note: "High use and one of the more trusted social sources overall."
  },
  {
    id: "x",
    label: "X",
    type: "Social",
    consumption: 72,
    trust: 50,
    nudgeY: 14,
    logo: {
      src: "./assets/logos/x-white.svg",
      alt: "X",
      status: "sourced",
      source: "Wikimedia Commons: X logo 2023 (white).svg"
    },
    note: "High use and one of the more trusted social sources overall."
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    type: "Social",
    consumption: 66,
    trust: 35,
    logo: {
      src: "./assets/logos/whatsapp-brand.svg",
      alt: "WhatsApp",
      status: "sourced",
      source: "Wikimedia Commons: WhatsApp logo.svg"
    },
    note: "Important for distribution and discussion, but trust is lower than usage."
  },
  {
    id: "radio",
    label: "Radio",
    type: "Audio",
    consumption: 52,
    trust: 44,
    note: "Over half listen for news, led by speech and public-service stations."
  },
  {
    id: "podcasts",
    label: "Podcasts",
    type: "Audio",
    consumption: 42,
    trust: 39,
    note: "Relevant but not yet central, with trust lower than most traditional media."
  },
  {
    id: "newsletters",
    label: "Newsletters",
    type: "Email",
    consumption: 80,
    trust: 52,
    note: "Very high subscription levels make newsletters a key decision-maker format."
  },
  {
    id: "ai-tools",
    label: "AI tools",
    type: "AI",
    consumption: 81,
    trust: 30,
    note: "Widely used to explore stories, but not usually the first trusted source."
  },
  {
    id: "online-platforms",
    label: "Online platforms",
    type: "Digital",
    consumption: 53,
    trust: 53,
    note: "Emerging platforms and blogs are used for political, economic, and technology analysis."
  }
];

const TYPE_COLORS = {
  Broadcast: "#42D9A2",
  Video: "#E7D85F",
  Newspapers: "#DFE8FD",
  Magazines: "#BDECA8",
  Social: "#7FA8F8",
  Audio: "#C7A7F4",
  Email: "#F2B6C6",
  AI: "#8BB7FF",
  Digital: "#62D6D0"
};

const matrixPlot = document.querySelector("#matrix-plot");
const filtersEl = document.querySelector("#media-filters");
const detailsEl = document.querySelector("#point-details");
const detailLogoWrapEl = document.querySelector("#detail-logo-wrap");
const detailLogoEl = document.querySelector("#detail-logo");
const detailLogoStatusEl = document.querySelector("#detail-logo-status");
const detailTypeEl = document.querySelector("#detail-type");
const detailTitleEl = document.querySelector("#detail-title");
const detailConsumptionEl = document.querySelector("#detail-consumption");
const detailTrustEl = document.querySelector("#detail-trust");
const detailTrustBarEl = document.querySelector("#detail-trust-bar");
const detailConsumptionBarEl = document.querySelector("#detail-consumption-bar");
const detailNoteEl = document.querySelector("#detail-note");
const visibleCountEl = document.querySelector("#visible-count");
const resetFiltersBtn = document.querySelector("#reset-filters");
const themeToggleBtn = document.querySelector("#theme-toggle");
const themeToggleLabelEl = document.querySelector("#theme-toggle-label");
const tooltipEl = document.querySelector("#matrix-tooltip");

const activeTypes = new Set(MEDIA_POINTS.map((point) => point.type));
const allTypes = Array.from(activeTypes).sort();
let activePointId = "bbc";

function toPercent(value) {
  return Math.max(0, Math.min(100, value));
}

function renderFilters() {
  filtersEl.querySelectorAll(".filter-toggle").forEach((toggle) => toggle.remove());

  allTypes.forEach((type, index) => {
    const label = document.createElement("label");
    label.className = "filter-toggle";
    label.style.setProperty("--reveal-delay", `${index * 35}ms`);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = type;
    checkbox.checked = activeTypes.has(type);
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) activeTypes.add(type);
      else activeTypes.delete(type);
      updateMatrix();
    });

    const swatch = document.createElement("span");
    swatch.className = "filter-swatch";
    swatch.style.backgroundColor = TYPE_COLORS[type];

    const text = document.createElement("span");
    text.textContent = type;

    label.append(checkbox, swatch, text);
    filtersEl.appendChild(label);
  });
}

function buildPoint(point) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "matrix-dot";
  button.dataset.id = point.id;
  button.dataset.type = point.type;
  button.style.left = `${toPercent(point.consumption)}%`;
  button.style.bottom = `${toPercent(point.trust)}%`;
  button.style.setProperty("--dot-color", TYPE_COLORS[point.type]);
  button.style.setProperty("--dot-nudge-x", `${point.nudgeX || 0}px`);
  button.style.setProperty("--dot-nudge-y", `${point.nudgeY || 0}px`);
  button.style.setProperty("--dot-delay", `${MEDIA_POINTS.findIndex((item) => item.id === point.id) * 35}ms`);
  button.setAttribute(
    "aria-label",
    `${point.label}: ${point.consumption}% consumption, ${point.trust}% trust`
  );

  const marker = document.createElement("span");
  marker.className = "dot-marker";
  marker.setAttribute("aria-hidden", "true");

  const label = document.createElement("span");
  label.className = "dot-label";
  label.textContent = point.label;

  button.append(marker, label);
  button.addEventListener("mouseenter", () => showTooltip(point, button));
  button.addEventListener("mouseleave", hideTooltip);
  button.addEventListener("focus", () => {
    setActivePoint(point.id);
    showTooltip(point, button);
  });
  button.addEventListener("blur", hideTooltip);
  button.addEventListener("click", () => setActivePoint(point.id));

  return button;
}

function renderMatrix() {
  matrixPlot.querySelectorAll(".matrix-dot").forEach((dot) => dot.remove());
  MEDIA_POINTS.forEach((point) => {
    matrixPlot.appendChild(buildPoint(point));
  });
}

function updateMatrix() {
  let visibleCount = 0;

  MEDIA_POINTS.forEach((point) => {
    const dot = matrixPlot.querySelector(`[data-id="${point.id}"]`);
    if (!dot) return;
    const isVisible = activeTypes.has(point.type);
    dot.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  const activePoint = MEDIA_POINTS.find((point) => point.id === activePointId);
  if (!activePoint || !activeTypes.has(activePoint.type)) {
    const firstVisible = MEDIA_POINTS.find((point) => activeTypes.has(point.type));
    activePointId = firstVisible?.id || null;
  }

  visibleCountEl.textContent = `${visibleCount} of ${MEDIA_POINTS.length} sources shown`;
  setActivePoint(activePointId);
}

function setActivePoint(pointId) {
  activePointId = pointId;
  matrixPlot.querySelectorAll(".matrix-dot").forEach((dot) => {
    dot.classList.toggle("active", dot.dataset.id === pointId);
  });

  const point = MEDIA_POINTS.find((item) => item.id === pointId);
  if (!point) {
    detailLogoWrapEl.hidden = true;
    detailLogoEl.removeAttribute("src");
    detailLogoEl.alt = "";
    detailLogoStatusEl.textContent = "";
    detailTypeEl.textContent = "";
    detailTitleEl.textContent = "No source selected";
    detailConsumptionEl.textContent = "";
    detailTrustEl.textContent = "";
    detailTrustBarEl.style.width = "0%";
    detailConsumptionBarEl.style.width = "0%";
    detailNoteEl.textContent = "Select at least one media type to see source details.";
    return;
  }

  if (point.logo) {
    detailLogoWrapEl.hidden = false;
    detailLogoEl.src = point.logo.src;
    detailLogoEl.alt = point.logo.alt;
    detailLogoEl.classList.toggle("detail-logo-filter-white", point.logo.status === "sourced-brand");
    detailLogoStatusEl.textContent = "";
  } else {
    detailLogoWrapEl.hidden = true;
    detailLogoEl.removeAttribute("src");
    detailLogoEl.alt = "";
    detailLogoEl.classList.remove("detail-logo-filter-white");
    detailLogoStatusEl.textContent = "";
  }

  detailTypeEl.textContent = point.type;
  detailTitleEl.textContent = point.label;
  detailConsumptionEl.textContent = `${point.consumption}%`;
  detailTrustEl.textContent = `${point.trust}%`;
  detailTrustBarEl.style.width = `${point.trust}%`;
  detailConsumptionBarEl.style.width = `${point.consumption}%`;
  detailNoteEl.textContent = point.note;
  restartDetailsAnimation();
}

function showTooltip(point, dot) {
  const plotRect = matrixPlot.getBoundingClientRect();
  const dotRect = dot.getBoundingClientRect();
  const tooltipX = dotRect.left - plotRect.left + dotRect.width / 2;
  const tooltipY = dotRect.top - plotRect.top;

  tooltipEl.innerHTML = `
    <strong>${point.label}</strong>
    <span>${point.type}</span>
    <span>${point.consumption}% consumption / ${point.trust}% trust</span>
  `;
  tooltipEl.style.left = `${tooltipX}px`;
  tooltipEl.style.top = `${tooltipY}px`;
  tooltipEl.hidden = false;
}

function hideTooltip() {
  tooltipEl.hidden = true;
}

function resetFilters() {
  activeTypes.clear();
  allTypes.forEach((type) => activeTypes.add(type));
  filtersEl.querySelectorAll("input").forEach((input) => {
    input.checked = true;
  });
  updateMatrix();
}

function restartDetailsAnimation() {
  detailsEl.classList.remove("details-enter");
  window.requestAnimationFrame(() => {
    detailsEl.classList.add("details-enter");
    window.setTimeout(() => detailsEl.classList.remove("details-enter"), 260);
  });
}

function setupRevealAnimations() {
  const revealEls = [
    document.querySelector(".hero"),
    document.querySelector(".controls-panel"),
    document.querySelector(".matrix-card"),
    document.querySelector(".details-panel")
  ].filter(Boolean);

  revealEls.forEach((element, index) => {
    element.classList.add("reveal");
    element.style.setProperty("--reveal-delay", `${index * 90}ms`);
  });

  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.18 }
  );

  revealEls.forEach((element) => observer.observe(element));
}

function getCurrentTheme() {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function applyTheme(theme) {
  const isLight = theme === "light";
  if (isLight) document.documentElement.dataset.theme = "light";
  else document.documentElement.removeAttribute("data-theme");
  themeToggleBtn.setAttribute("aria-pressed", String(isLight));
  themeToggleLabelEl.textContent = isLight ? "Dark mode" : "Light mode";

  try {
    localStorage.setItem("trustMatrixTheme", isLight ? "light" : "dark");
  } catch (error) {
    if (isLight) document.documentElement.dataset.theme = "light";
    else document.documentElement.removeAttribute("data-theme");
  }
}

function setupThemeToggle() {
  if (!themeToggleBtn) return;
  applyTheme(getCurrentTheme());
  themeToggleBtn.addEventListener("click", () => {
    applyTheme(getCurrentTheme() === "light" ? "dark" : "light");
  });
}

function init() {
  setupThemeToggle();
  renderFilters();
  renderMatrix();
  setupRevealAnimations();
  updateMatrix();
  resetFiltersBtn.addEventListener("click", resetFilters);
}

init();
