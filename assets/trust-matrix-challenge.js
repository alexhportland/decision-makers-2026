const OUTLETS = [
  { id: "bbc", label: "BBC", expectedZone: "high-trust-high-consumption" },
  { id: "sky-news", label: "Sky News", expectedZone: "high-trust-high-consumption" },
  { id: "guardian", label: "The Guardian", expectedZone: "high-trust-high-consumption" },
  { id: "economist", label: "The Economist", expectedZone: "high-trust-high-consumption" },
  { id: "instagram", label: "Instagram", expectedZone: "high-trust-high-consumption" },
  { id: "x", label: "X", expectedZone: "high-trust-high-consumption" },
  { id: "youtube", label: "YouTube", expectedZone: "low-trust-high-consumption" },
  { id: "facebook", label: "Facebook", expectedZone: "low-trust-high-consumption" },
  { id: "whatsapp", label: "WhatsApp", expectedZone: "low-trust-high-consumption" },
  { id: "newsletters", label: "Newsletters", expectedZone: "high-trust-high-consumption" },
  { id: "podcasts", label: "Podcasts", expectedZone: "low-trust-low-consumption" },
  { id: "ai-tools", label: "AI tools", expectedZone: "low-trust-low-consumption" }
];

const ZONES = {
  "high-trust-high-consumption": {
    trust: "high",
    consumption: "high",
    label: "High trust / high consumption"
  },
  "high-trust-low-consumption": {
    trust: "high",
    consumption: "low",
    label: "High trust / low consumption"
  },
  "low-trust-high-consumption": {
    trust: "low",
    consumption: "high",
    label: "Low trust / high consumption"
  },
  "low-trust-low-consumption": {
    trust: "low",
    consumption: "low",
    label: "Low trust / low consumption"
  }
};

const GAME_DURATION = 60;

const chipBank = document.querySelector("#chip-bank");
const timeLeftEl = document.querySelector("#time-left");
const timeFillEl = document.querySelector("#time-fill");
const submitBtn = document.querySelector("#submit-btn");
const resetBtn = document.querySelector("#reset-btn");
const resultsEl = document.querySelector("#results");
const scoreLineEl = document.querySelector("#score-line");
const summaryLineEl = document.querySelector("#summary-line");
const answerKeyEl = document.querySelector("#answer-key");
const answerGridEl = document.querySelector("#answer-grid");
const dropzones = Array.from(document.querySelectorAll(".dropzone"));

let timerId = null;
let timeLeft = GAME_DURATION;
let isSubmitted = false;
let draggedChipId = null;
let selectedChipId = null;

const chipsById = new Map();

function buildChip(outlet) {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = "chip";
  chip.textContent = outlet.label;
  chip.draggable = true;
  chip.dataset.id = outlet.id;
  chip.setAttribute("aria-label", outlet.label);

  chip.addEventListener("dragstart", onChipDragStart);
  chip.addEventListener("dragend", onChipDragEnd);
  chip.addEventListener("click", onChipClick);

  return chip;
}

function renderChips() {
  chipBank.innerHTML = "";
  chipsById.clear();
  OUTLETS.forEach((outlet) => {
    const chip = buildChip(outlet);
    chipsById.set(outlet.id, chip);
    chipBank.appendChild(chip);
  });
}

function setupDropzones() {
  dropzones.forEach((zone) => {
    zone.addEventListener("dragover", onZoneDragOver);
    zone.addEventListener("dragleave", onZoneDragLeave);
    zone.addEventListener("drop", onZoneDrop);
    zone.addEventListener("click", onZoneClick);
  });
}

function onChipDragStart(event) {
  if (isSubmitted) {
    event.preventDefault();
    return;
  }
  const chip = event.currentTarget;
  draggedChipId = chip.dataset.id;
  chip.classList.add("dragging");
  event.dataTransfer?.setData("text/plain", draggedChipId);
  event.dataTransfer.effectAllowed = "move";
}

function onChipDragEnd(event) {
  event.currentTarget.classList.remove("dragging");
  draggedChipId = null;
  clearZoneOverState();
}

function onChipClick(event) {
  event.stopPropagation();
  if (isSubmitted) return;
  const chip = event.currentTarget;
  const chipId = chip.dataset.id;
  const isAlreadySelected = selectedChipId === chipId;
  clearChipSelection();
  if (!isAlreadySelected) {
    selectedChipId = chipId;
    chip.classList.add("selected");
  }
}

function onZoneDragOver(event) {
  if (isSubmitted) return;
  event.preventDefault();
  event.currentTarget.classList.add("over");
}

function onZoneDragLeave(event) {
  event.currentTarget.classList.remove("over");
}

function onZoneDrop(event) {
  if (isSubmitted) return;
  event.preventDefault();
  const zone = event.currentTarget;
  zone.classList.remove("over");
  const fromTransfer = event.dataTransfer?.getData("text/plain");
  const chipId = fromTransfer || draggedChipId;
  if (!chipId) return;
  moveChipToZone(chipId, zone);
}

function onZoneClick(event) {
  if (isSubmitted || !selectedChipId) return;
  const zone = event.currentTarget;
  if (event.target.classList.contains("chip")) return;
  moveChipToZone(selectedChipId, zone);
}

function getZoneStack(zoneElement) {
  if (zoneElement.dataset.zone === "bank") return zoneElement;
  return zoneElement.querySelector(".chip-stack");
}

function moveChipToZone(chipId, zoneElement) {
  const chip = chipsById.get(chipId);
  if (!chip || !zoneElement) return;
  const stack = getZoneStack(zoneElement);
  stack.appendChild(chip);
  clearChipSelection();
  clearChipResultState(chip);
}

function clearChipSelection() {
  selectedChipId = null;
  document.querySelectorAll(".chip.selected").forEach((chip) => {
    chip.classList.remove("selected");
  });
}

function clearZoneOverState() {
  dropzones.forEach((zone) => zone.classList.remove("over"));
}

function clearChipResultState(chip) {
  chip.classList.remove("correct", "partial", "wrong");
  const resultTag = chip.querySelector(".chip-result");
  if (resultTag) resultTag.remove();
  chip.removeAttribute("title");
}

function startTimer() {
  stopTimer();
  timerId = window.setInterval(() => {
    timeLeft -= 1;
    updateTimerUi();
    if (timeLeft <= 0) {
      submitGame(true);
    }
  }, 1000);
}

function stopTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
}

function updateTimerUi() {
  const safeTime = Math.max(0, timeLeft);
  timeLeftEl.textContent = `${safeTime}s`;
  const width = Math.max(0, (safeTime / GAME_DURATION) * 100);
  timeFillEl.style.width = `${width}%`;
}

function scorePlacement(actualZone, expectedZone) {
  if (!actualZone || actualZone === "bank") return 0;
  if (actualZone === expectedZone) return 100;
  const actualAxes = ZONES[actualZone];
  const expectedAxes = ZONES[expectedZone];
  if (!actualAxes || !expectedAxes) return 0;
  if (
    actualAxes.trust === expectedAxes.trust ||
    actualAxes.consumption === expectedAxes.consumption
  ) {
    return 50;
  }
  return 0;
}

function getCurrentZoneForChip(chip) {
  const zone = chip.closest(".dropzone");
  return zone ? zone.dataset.zone : "bank";
}

function createChipResultBadge(score) {
  const badge = document.createElement("span");
  badge.className = "chip-result";
  if (score === 100) badge.textContent = "OK";
  else if (score === 50) badge.textContent = "~";
  else badge.textContent = "X";
  return badge;
}

function submitGame(fromTimer = false) {
  if (isSubmitted) return;
  isSubmitted = true;
  stopTimer();
  clearChipSelection();
  clearZoneOverState();
  submitBtn.disabled = true;

  let totalScore = 0;
  let exactCount = 0;
  let partialCount = 0;
  let unplacedCount = 0;

  OUTLETS.forEach((outlet) => {
    const chip = chipsById.get(outlet.id);
    if (!chip) return;
    chip.draggable = false;
    clearChipResultState(chip);

    const currentZone = getCurrentZoneForChip(chip);
    const score = scorePlacement(currentZone, outlet.expectedZone);
    totalScore += score;

    if (score === 100) exactCount += 1;
    else if (score === 50) partialCount += 1;
    if (currentZone === "bank") unplacedCount += 1;

    chip.classList.add(score === 100 ? "correct" : score === 50 ? "partial" : "wrong");
    chip.appendChild(createChipResultBadge(score));

    if (score !== 100) {
      chip.title = `Expected: ${ZONES[outlet.expectedZone].label}`;
    }
  });

  const maxScore = OUTLETS.length * 100;
  const scorePercent = Math.round((totalScore / maxScore) * 100);
  scoreLineEl.textContent = `${scorePercent}% overall (${exactCount}/${OUTLETS.length} exact)`;

  const timerNote = fromTimer ? " Time expired before submission." : "";
  summaryLineEl.textContent =
    `Partial matches: ${partialCount}. Unplaced outlets: ${unplacedCount}.${timerNote}`;

  resultsEl.classList.remove("hidden");
  answerKeyEl.classList.remove("hidden");
}

function buildAnswerKey() {
  answerGridEl.innerHTML = "";
  const groupByZone = {};
  Object.keys(ZONES).forEach((zoneKey) => {
    groupByZone[zoneKey] = [];
  });
  OUTLETS.forEach((outlet) => {
    groupByZone[outlet.expectedZone].push(outlet.label);
  });

  Object.entries(ZONES).forEach(([zoneKey, zoneMeta]) => {
    const card = document.createElement("article");
    card.className = "answer-card";
    const title = document.createElement("h3");
    title.textContent = zoneMeta.label;
    const list = document.createElement("ul");

    groupByZone[zoneKey].forEach((label) => {
      const item = document.createElement("li");
      item.textContent = label;
      list.appendChild(item);
    });

    card.appendChild(title);
    card.appendChild(list);
    answerGridEl.appendChild(card);
  });
}

function resetGame() {
  isSubmitted = false;
  draggedChipId = null;
  clearChipSelection();
  submitBtn.disabled = false;

  OUTLETS.forEach((outlet) => {
    const chip = chipsById.get(outlet.id);
    if (!chip) return;
    clearChipResultState(chip);
    chip.draggable = true;
    chipBank.appendChild(chip);
  });

  resultsEl.classList.add("hidden");
  answerKeyEl.classList.add("hidden");

  timeLeft = GAME_DURATION;
  updateTimerUi();
  startTimer();
}

function init() {
  renderChips();
  setupDropzones();
  buildAnswerKey();
  updateTimerUi();
  startTimer();

  submitBtn.addEventListener("click", () => submitGame(false));
  resetBtn.addEventListener("click", resetGame);
}

init();

