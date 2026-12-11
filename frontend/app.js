const GRID_SIZE = 8;
const MAX_COINS = 5;

const DIR_ARROW = { UP: "↑", DOWN: "↓", LEFT: "←", RIGHT: "→" };

// Boutique Ceramic-Ivory & Gunmetal Rover SVG with Reactive Antenna LED
const ROBOT_SVG = `
<svg viewBox="0 0 64 64" width="100%" height="100%" fill="none">
  <ellipse cx="32" cy="56" rx="16" ry="3.5" fill="#000000" opacity="0.28"/>
  <rect x="8" y="24" width="5" height="16" rx="2.5" fill="#4B5263"/>
  <rect x="51" y="24" width="5" height="16" rx="2.5" fill="#4B5263"/>
  <line x1="32" y1="7" x2="32" y2="14" stroke="#9AA3B8" stroke-width="2.6" stroke-linecap="round"/>
  <circle id="robot-led" cx="32" cy="6" r="3.2" fill="#19B87C"/>
  <rect x="13" y="13" width="38" height="39" rx="11" fill="#F6F5F1" stroke="#252A38" stroke-width="2.5"/>
  <rect x="18" y="20" width="28" height="15" rx="5.5" fill="#12151E"/>
  <g class="robot-eyes" id="robot-eyes">
    <rect x="22.5" y="25" width="6.5" height="5" rx="2.2" fill="#2AD192"/>
    <rect x="35" y="25" width="6.5" height="5" rx="2.2" fill="#2AD192"/>
  </g>
  <rect x="23" y="42" width="18" height="3.2" rx="1.6" fill="#D6D3C8"/>
  <circle cx="20" cy="43.6" r="1.6" fill="#E56343"/>
</svg>`;

// Sculpted Brushed-Gold Coin SVG
const COIN_SVG = `
<svg viewBox="0 0 42 42" width="100%" height="100%">
  <defs>
    <linearGradient id="goldFace" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FCE08B"/>
      <stop offset="55%" stop-color="#EAB949"/>
      <stop offset="100%" stop-color="#BA8219"/>
    </linearGradient>
  </defs>
  <ellipse cx="21" cy="36.5" rx="11" ry="2.2" fill="#000000" opacity="0.24"/>
  <circle cx="21" cy="20" r="15.5" fill="url(#goldFace)" stroke="#8F610C" stroke-width="1.8"/>
  <circle cx="21" cy="20" r="11.5" fill="none" stroke="#FFF6D6" stroke-width="1.2" opacity="0.72"/>
  <text x="21" y="25" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="14" fill="#4D3204">$</text>
</svg>`;

const PRESETS = {
  mud_trap: {
    title: "MUD TRAP — BFS VS UCS",
    grid: [
      ["#", "#", "#", "#", "#", "#", "#", "#"],
      ["#", "S", "~", "~", "~", "~", "C", "#"],
      ["#", ".", "#", "#", "#", "#", ".", "#"],
      ["#", ".", ".", ".", ".", ".", ".", "#"],
      ["#", ".", "#", "#", "#", "#", ".", "#"],
      ["#", ".", ".", ".", ".", ".", "C", "#"],
      ["#", "#", "#", "#", "#", "#", "#", "#"],
      ["#", "#", "#", "#", "#", "#", "#", "#"],
    ],
  },
  dead_ends: {
    title: "DEAD-END CORRIDORS",
    grid: [
      ["#", "#", "#", "#", "#", "#", "#", "#"],
      ["#", "S", ".", ".", "#", "C", ".", "#"],
      ["#", "#", "#", ".", "#", ".", "#", "#"],
      ["#", "C", ".", ".", ".", ".", ".", "#"],
      ["#", "#", "#", ".", "#", "#", ".", "#"],
      ["#", ".", ".", ".", "#", "C", ".", "#"],
      ["#", ".", "#", "#", "#", "#", "#", "#"],
      ["#", "#", "#", "#", "#", "#", "#", "#"],
    ],
  },
  maze_5: {
    title: "5-COIN LABYRINTH",
    grid: [
      ["S", ".", ".", "#", "C", ".", ".", "."],
      [".", "#", ".", "#", "~", "~", "#", "."],
      [".", "#", "C", ".", ".", ".", "#", "."],
      [".", "#", "#", "#", "~", ".", ".", "."],
      [".", ".", ".", "~", "~", ".", "#", "C"],
      ["#", "#", ".", "#", ".", ".", "#", "."],
      ["C", ".", ".", "#", ".", "~", ".", "."],
      [".", "#", ".", ".", ".", ".", "#", "C"],
    ],
  },
  empty: {
    title: "CUSTOM SANDBOX",
    grid: Array.from({ length: GRID_SIZE }, (_, r) =>
      Array.from({ length: GRID_SIZE }, (__, c) => (r === 0 && c === 0 ? "S" : "."))
    ),
  },
};

// ============================================================================
// Interactive Web Audio Synthesizer + Warm Lo-Fi Ambient Music Engine
// Zero external audio files — crystal clear, melodic, and lightweight
// ============================================================================
class AudioStudio {
  constructor() {
    this.sfxEnabled = true;
    this.musicEnabled = true;
    this.ctx = null;
    this.masterFilter = null;
    this.bgmTimer = null;
    this.bgmStep = 0;
    this.stepScaleIdx = 0;
  }

  ensureReady() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.masterFilter = this.ctx.createBiquadFilter();
      this.masterFilter.type = "lowpass";
      this.masterFilter.frequency.value = 2600;
      this.masterFilter.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    if (this.musicEnabled && !this.bgmTimer) {
      this.startBGM();
    }
    return this.ctx;
  }

  playVoice(freq, dur, { type = "sine", vol = 0.05, delay = 0, attack = 0.008, endFreq = null, target = "master" } = {}) {
    try {
      const ctx = this.ensureReady();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = ctx.currentTime + delay;

      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t + dur);
      }

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(vol, t + attack);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      osc.connect(gain);
      gain.connect(target === "master" ? this.masterFilter : ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    } catch (_) {}
  }

  // Chill 4-bar Lo-Fi Rhodes / Kalimba Loop (Fmaj7 -> G6 -> Em7 -> Am9)
  startBGM() {
    if (this.bgmTimer || !this.musicEnabled) return;
    const chords = [
      { bass: 174.61, pad: [261.63, 329.63, 392.0], arp: [523.25, 659.25, 587.33, 440.0] }, // Fmaj7
      { bass: 196.0, pad: [293.66, 329.63, 392.0], arp: [587.33, 659.25, 783.99, 587.33] }, // G6
      { bass: 164.81, pad: [246.94, 293.66, 392.0], arp: [493.88, 587.33, 659.25, 493.88] }, // Em7
      { bass: 220.0, pad: [261.63, 329.63, 493.88], arp: [523.25, 659.25, 493.88, 392.0] }, // Am9
    ];

    const tick = () => {
      if (!this.musicEnabled || !this.ctx || this.ctx.state !== "running") return;
      const bar = Math.floor(this.bgmStep / 8) % chords.length;
      const beat = this.bgmStep % 8;
      const chord = chords[bar];

      // Warm sub-bass & soft pad on beat 0
      if (beat === 0) {
        this.playVoice(chord.bass, 2.5, { type: "sine", vol: 0.028, attack: 0.12 });
        chord.pad.forEach((n) => {
          this.playVoice(n, 2.4, { type: "triangle", vol: 0.011, attack: 0.2 });
        });
      }

      // Gentle kalimba pluck on selected eighth notes
      if (beat === 0 || beat === 2 || beat === 4 || beat === 6 || beat === 7) {
        const note = chord.arp[beat % chord.arp.length];
        const accent = beat === 0 ? 0.02 : 0.014;
        this.playVoice(note, 0.45, { type: "sine", vol: accent, attack: 0.01 });
      }

      this.bgmStep++;
    };

    tick();
    this.bgmTimer = setInterval(tick, 340);
  }

  stopBGM() {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  toggleMusic() {
    this.musicEnabled = !this.musicEnabled;
    if (this.musicEnabled) {
      this.ensureReady();
      this.startBGM();
    } else {
      this.stopBGM();
    }
    return this.musicEnabled;
  }

  toggleSFX() {
    this.sfxEnabled = !this.sfxEnabled;
    if (this.sfxEnabled) this.uiClick();
    return this.sfxEnabled;
  }

  uiClick() {
    if (!this.sfxEnabled) return;
    this.playVoice(580, 0.032, { type: "sine", vol: 0.028, endFreq: 760 });
  }

  paint(tool) {
    if (!this.sfxEnabled) return;
    const freqMap = { C: 740, "~": 260, "#": 190, S: 520, ".": 410 };
    this.playVoice(freqMap[tool] || 480, 0.045, { type: "triangle", vol: 0.032 });
  }

  step(isMud) {
    if (!this.sfxEnabled) return;
    if (isMud) {
      // Soft filtered mud squelch
      this.playVoice(165, 0.11, { type: "triangle", vol: 0.06, endFreq: 78 });
      this.playVoice(110, 0.09, { type: "sine", vol: 0.04, delay: 0.02, endFreq: 65 });
    } else {
      // Musical pentatonic marimba walk
      const pentatonic = [392.0, 440.0, 493.88, 523.25, 587.33, 523.25, 493.88, 440.0];
      const f = pentatonic[this.stepScaleIdx % pentatonic.length];
      this.stepScaleIdx++;
      this.playVoice(f, 0.065, { type: "sine", vol: 0.035, attack: 0.005 });
    }
  }

  bump() {
    if (!this.sfxEnabled) return;
    this.playVoice(125, 0.085, { type: "triangle", vol: 0.055, endFreq: 58 });
  }

  coin(comboCount = 1) {
    if (!this.sfxEnabled) return;
    // Escalating pentatonic combo chime as coins are collected
    const roots = [587.33, 659.25, 783.99, 880.0, 1046.5];
    const base = roots[Math.min(roots.length - 1, Math.max(0, comboCount - 1))];
    this.playVoice(base, 0.16, { type: "sine", vol: 0.065, delay: 0 });
    this.playVoice(base * 1.5, 0.22, { type: "triangle", vol: 0.05, delay: 0.055 });
  }

  scan(ratio) {
    if (!this.sfxEnabled) return;
    const f = 330 + ratio * 380;
    this.playVoice(f, 0.05, { type: "sine", vol: 0.015 });
  }

  victory() {
    if (!this.sfxEnabled) return;
    const notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
    notes.forEach((f, idx) => {
      this.playVoice(f, 0.34, { type: "triangle", vol: 0.052, delay: idx * 0.07 });
      this.playVoice(f * 2, 0.24, { type: "sine", vol: 0.018, delay: idx * 0.07 + 0.02 });
    });
  }

  error() {
    if (!this.sfxEnabled) return;
    this.playVoice(280, 0.11, { type: "triangle", vol: 0.045, delay: 0, endFreq: 240 });
    this.playVoice(220, 0.15, { type: "triangle", vol: 0.045, delay: 0.09, endFreq: 185 });
  }
}

const audio = new AudioStudio();

// Unlock audio smoothly on first user interaction
const unlockAudioOnce = () => {
  audio.ensureReady();
  document.removeEventListener("pointerdown", unlockAudioOnce);
  document.removeEventListener("keydown", unlockAudioOnce);
};
document.addEventListener("pointerdown", unlockAudioOnce);
document.addEventListener("keydown", unlockAudioOnce);

// ============================================================================
// Game State & Cached Geometry (Zero Layout Thrashing)
// ============================================================================
let baseGrid = [];
let cellElements = [];
let cellMetrics = [];
let robotPos = { row: 0, col: 0 };
let collectedCoins = new Set();
let ucsPathCoords = [];
let bfsPathCoords = [];
let manualTrail = [];
let actionHistory = [];
let stepsTaken = 0;
let totalCost = 0;
let expandedCount = "—";
let selectedTool = "C";
let isPainting = false;
let isBusy = false;
let isVictory = false;
let lastManualRun = null;
let animationToken = 0;

// DOM Cache
const gridStageEl = document.getElementById("grid-stage");
const boardEl = document.getElementById("grid-board");
const pathSvgEl = document.getElementById("path-svg");
const fxLayerEl = document.getElementById("fx-layer");
const robotActorEl = document.getElementById("robot-actor");
const colLabelsEl = document.getElementById("col-labels");
const rowLabelsEl = document.getElementById("row-labels");
const arenaLedEl = document.getElementById("arena-led");
const scenarioLabelEl = document.getElementById("scenario-label");
const moveCountPillEl = document.getElementById("move-count-pill");
const pathStripEl = document.getElementById("path-strip");
const coinLimitBadge = document.getElementById("coin-limit-badge");
const statCoinsEl = document.getElementById("stat-coins");
const statStepsEl = document.getElementById("stat-steps");
const statCostEl = document.getElementById("stat-cost");
const statExpandedEl = document.getElementById("stat-expanded");
const algoBadgeEl = document.getElementById("algo-badge");
const statusBannerEl = document.getElementById("status-banner");
const statusTextEl = document.getElementById("status-text");
const algorithmSelect = document.getElementById("algorithm-select");
const speedSelect = document.getElementById("speed-select");
const solveBtn = document.getElementById("solve-btn");
const compareBtn = document.getElementById("compare-btn");
const hintBtn = document.getElementById("hint-btn");
const resetBtn = document.getElementById("reset-btn");
const musicToggleBtn = document.getElementById("music-toggle");
const sfxToggleBtn = document.getElementById("sfx-toggle");
const themeToggleBtn = document.getElementById("theme-toggle");
const comparePanelEl = document.getElementById("compare-panel");
const victoryOverlayEl = document.getElementById("victory-overlay");
const vicStepsEl = document.getElementById("vic-steps");
const vicCostEl = document.getElementById("vic-cost");
const vicCompareBtn = document.getElementById("vic-compare-btn");
const vicReplayBtn = document.getElementById("vic-replay-btn");
const vicCloseBtn = document.getElementById("vic-close-btn");

let robotEyesEl = null;
let robotLedEl = null;

function initArenaDOM() {
  colLabelsEl.innerHTML = "";
  rowLabelsEl.innerHTML = "";
  boardEl.innerHTML = "";
  cellElements = [];

  for (let i = 0; i < GRID_SIZE; i++) {
    const cSpan = document.createElement("span");
    cSpan.textContent = String(i);
    colLabelsEl.appendChild(cSpan);

    const rSpan = document.createElement("span");
    rSpan.textContent = String(i);
    rowLabelsEl.appendChild(rSpan);
  }

  for (let r = 0; r < GRID_SIZE; r++) {
    const rowArr = [];
    for (let c = 0; c < GRID_SIZE; c++) {
      const cellEl = document.createElement("div");
      cellEl.className = "cell";
      cellEl.addEventListener("mousedown", (e) => {
        e.preventDefault();
        isPainting = true;
        applyToolToCell(r, c);
      });
      cellEl.addEventListener("mouseenter", () => {
        if (isPainting && selectedTool !== "S") applyToolToCell(r, c);
      });
      boardEl.appendChild(cellEl);
      rowArr.push(cellEl);
    }
    cellElements.push(rowArr);
  }

  robotActorEl.innerHTML = ROBOT_SVG;
  robotEyesEl = document.getElementById("robot-eyes");
  robotLedEl = document.getElementById("robot-led");

  const stopPaint = () => { isPainting = false; };
  window.addEventListener("mouseup", stopPaint);
  window.addEventListener("blur", stopPaint);

  const ro = new ResizeObserver(() => {
    measureGridMetrics();
    placeRobot(true);
    redrawSvgPaths();
  });
  ro.observe(gridStageEl);
}

function measureGridMetrics() {
  const stageRect = gridStageEl.getBoundingClientRect();
  if (stageRect.width === 0) return;
  pathSvgEl.setAttribute("viewBox", `0 0 ${stageRect.width} ${stageRect.height}`);

  cellMetrics = [];
  for (let r = 0; r < GRID_SIZE; r++) {
    const rowM = [];
    for (let c = 0; c < GRID_SIZE; c++) {
      const rect = cellElements[r][c].getBoundingClientRect();
      const left = rect.left - stageRect.left;
      const top = rect.top - stageRect.top;
      rowM.push({
        left,
        top,
        width: rect.width,
        height: rect.height,
        cx: left + rect.width / 2,
        cy: top + rect.height / 2,
      });
    }
    cellMetrics.push(rowM);
  }
}

function setRobotLed(color) {
  if (robotLedEl) robotLedEl.setAttribute("fill", color);
}

function placeRobot(instant = false, dr = 0, dc = 0) {
  if (!cellMetrics.length) return;
  const m = cellMetrics[robotPos.row][robotPos.col];
  robotActorEl.classList.toggle("instant", instant);
  robotActorEl.style.width = `${m.width}px`;
  robotActorEl.style.height = `${m.height}px`;
  robotActorEl.style.transform = `translate3d(${m.left}px, ${m.top}px, 0)`;

  if (robotEyesEl) {
    robotEyesEl.style.transform = `translate3d(${dc * 2.5}px, ${dr * 2}px, 0)`;
  }
}

function bumpRobot(dr, dc) {
  if (!cellMetrics.length) return;
  const m = cellMetrics[robotPos.row][robotPos.col];
  setRobotLed("#E56343");
  robotActorEl.classList.remove("instant");
  robotActorEl.style.transform = `translate3d(${m.left + dc * 6}px, ${m.top + dr * 6}px, 0)`;
  setTimeout(() => {
    placeRobot(false, dr, dc);
    setRobotLed("#19B87C");
  }, 95);
}

function redrawSvgPaths() {
  if (!cellMetrics.length) return;
  pathSvgEl.innerHTML = "";

  const both = bfsPathCoords.length > 1 && ucsPathCoords.length > 1;
  const drawLine = (coords, cls, offset) => {
    if (coords.length < 2) return;
    const pts = coords
      .map(([r, c]) => {
        const m = cellMetrics[r][c];
        return `${(m.cx + offset).toFixed(1)},${(m.cy + offset).toFixed(1)}`;
      })
      .join(" ");
    const poly = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
    poly.setAttribute("points", pts);
    poly.setAttribute("class", cls);
    pathSvgEl.appendChild(poly);
  };

  drawLine(bfsPathCoords, "beam-bfs", both ? -3.5 : 0);
  drawLine(ucsPathCoords, "beam-ucs", both ? 3.5 : 0);
  if (!both && bfsPathCoords.length === 0 && ucsPathCoords.length === 0) {
    drawLine(manualTrail, "beam-manual", 0);
  }
}

function spawnParticles(r, c, color, count = 10) {
  if (!cellMetrics.length) return;
  const m = cellMetrics[r][c];
  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    p.className = "particle";
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.35;
    const dist = 16 + Math.random() * 20;
    p.style.left = `${m.cx}px`;
    p.style.top = `${m.cy}px`;
    p.style.background = color;
    p.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
    p.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
    fxLayerEl.appendChild(p);
    setTimeout(() => p.remove(), 520);
  }
}

function spawnPopup(r, c, text, kind) {
  if (!cellMetrics.length) return;
  const m = cellMetrics[r][c];
  const el = document.createElement("div");
  el.className = `float-popup ${kind}`;
  el.textContent = text;
  el.style.left = `${m.cx}px`;
  el.style.top = `${m.cy}px`;
  fxLayerEl.appendChild(el);
  setTimeout(() => el.remove(), 700);
}

function cloneGrid(grid) { return grid.map((row) => [...row]); }

function findStartPosition(grid) {
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (grid[r][c] === "S") return { row: r, col: c };
    }
  }
  return { row: 0, col: 0 };
}

function countTotalCoins(grid) {
  let count = 0;
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (grid[r][c] === "C") count++;
    }
  }
  return count;
}

function setStatus(message, type = "info") {
  statusTextEl.textContent = message;
  statusBannerEl.className = `status-bar ${type}`;
}

function syncButtonStates() {
  solveBtn.disabled = isBusy;
  compareBtn.disabled = isBusy;
  hintBtn.disabled = isBusy || isVictory || countTotalCoins(baseGrid) === 0;
  arenaLedEl.className = "meta-dot" + (isBusy ? " busy" : isVictory ? " won" : "");
}

function updateHUD() {
  const totalCoins = countTotalCoins(baseGrid);
  coinLimitBadge.textContent = `COINS ${totalCoins}/${MAX_COINS}`;
  statCoinsEl.textContent = `${collectedCoins.size}/${totalCoins}`;
  statStepsEl.textContent = String(stepsTaken);
  statCostEl.textContent = String(totalCost);
  statExpandedEl.textContent = String(expandedCount);

  moveCountPillEl.textContent = `${actionHistory.length} MOVES`;
  if (actionHistory.length === 0) {
    pathStripEl.textContent = "Ready — move with arrow keys or launch AI solver";
  } else {
    pathStripEl.textContent = actionHistory.map((a) => DIR_ARROW[a] || a).join(" ");
    pathStripEl.scrollLeft = pathStripEl.scrollWidth;
  }
  syncButtonStates();
}

function renderFullGrid() {
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      const val = baseGrid[r][c];
      const cellEl = cellElements[r][c];
      cellEl.className = "cell";
      if (val === "~") cellEl.classList.add("mud");
      if (val === "#") cellEl.classList.add("wall");

      if (val === "C") {
        cellEl.classList.add("has-content");
        cellEl.innerHTML = `<div class="coin-wrap">${COIN_SVG}</div>`;
      } else if (val === "S") {
        cellEl.classList.add("has-content");
        cellEl.innerHTML = `<div class="start-pad">START</div>`;
      } else if (val === "~") {
        cellEl.innerHTML = `<span class="mud-tag">3×</span>`;
      } else {
        cellEl.innerHTML = "";
      }
    }
  }
  setRobotLed("#19B87C");
  placeRobot(true);
  redrawSvgPaths();
  updateHUD();
}

function resetRunState(message = "Ready. Move manually or click Compare BFS / UCS.", preserveManualScore = false) {
  animationToken++;
  isBusy = false;
  isVictory = false;
  if (!preserveManualScore) lastManualRun = null;

  victoryOverlayEl.classList.add("hidden");
  robotPos = findStartPosition(baseGrid);
  collectedCoins.clear();
  ucsPathCoords = [];
  bfsPathCoords = [];
  manualTrail = [[robotPos.row, robotPos.col]];
  actionHistory = [];
  stepsTaken = 0;
  totalCost = 0;
  expandedCount = "—";
  algoBadgeEl.textContent = "IDLE";
  comparePanelEl.classList.add("hidden");
  setStatus(message, "info");
  renderFullGrid();
}

function loadPreset(presetKey) {
  const preset = PRESETS[presetKey];
  baseGrid = cloneGrid(preset.grid);
  scenarioLabelEl.textContent = preset.title;
  resetRunState(`Loaded scenario: ${preset.title}.`);
}

function applyToolToCell(r, c) {
  if (isBusy) return;
  const currentVal = baseGrid[r][c];

  if (selectedTool === "S") {
    if (currentVal === "S") return;
    const old = findStartPosition(baseGrid);
    baseGrid[old.row][old.col] = ".";
    baseGrid[r][c] = "S";
    audio.paint("S");
    resetRunState("Start position relocated.");
    return;
  }

  if (currentVal === "S") {
    audio.error();
    setStatus("Select the 'Start' brush first to move the starting pad.", "error");
    return;
  }

  if (selectedTool === "C" && currentVal !== "C" && countTotalCoins(baseGrid) >= MAX_COINS) {
    audio.error();
    setStatus(`Max ${MAX_COINS} coins allowed to keep state-space search instantaneous.`, "error");
    return;
  }

  if (baseGrid[r][c] === selectedTool) return;
  baseGrid[r][c] = selectedTool;
  audio.paint(selectedTool);
  resetRunState("Arena edited.");
}

function triggerManualVictory() {
  isVictory = true;
  lastManualRun = { steps: stepsTaken, cost: totalCost };
  setRobotLed("#EAB949");
  audio.victory();
  spawnParticles(robotPos.row, robotPos.col, "#19B87C", 18);
  spawnParticles(robotPos.row, robotPos.col, "#EAB949", 10);

  vicStepsEl.textContent = String(stepsTaken);
  vicCostEl.textContent = String(totalCost);
  victoryOverlayEl.classList.remove("hidden");

  setStatus(`Stage cleared in ${stepsTaken} steps (Cost ${totalCost})! Movement locked — compare with AI or reset.`, "success");
  syncButtonStates();
}

function moveRobotManually(dr, dc, forcedLabel = null) {
  // Strictly block movement while AI is running or after winning
  if (isBusy || isVictory) return;

  const newR = robotPos.row + dr;
  const newC = robotPos.col + dc;
  if (newR < 0 || newR >= GRID_SIZE || newC < 0 || newC >= GRID_SIZE || baseGrid[newR][newC] === "#") {
    audio.bump();
    bumpRobot(dr, dc);
    return;
  }

  const dir = forcedLabel || (dr === -1 ? "UP" : dr === 1 ? "DOWN" : dc === -1 ? "LEFT" : "RIGHT");
  robotPos = { row: newR, col: newC };
  stepsTaken += 1;
  const isMud = baseGrid[newR][newC] === "~";
  totalCost += isMud ? 3 : 1;
  actionHistory.push(dir);
  manualTrail.push([newR, newC]);
  algoBadgeEl.textContent = "MANUAL";

  if (isMud) {
    setRobotLed("#E56343");
    spawnPopup(newR, newC, "-3 MUD", "mud");
  } else {
    setRobotLed("#19B87C");
  }

  const key = `${newR},${newC}`;
  if (baseGrid[newR][newC] === "C" && !collectedCoins.has(key)) {
    collectedCoins.add(key);
    cellElements[newR][newC].classList.add("collected");
    setRobotLed("#EAB949");
    audio.coin(collectedCoins.size);
    spawnParticles(newR, newC, "#EAB949", 12);
    spawnPopup(newR, newC, "+$ COIN", "coin");
  } else {
    audio.step(isMud);
  }

  placeRobot(false, dr, dc);
  redrawSvgPaths();
  updateHUD();

  const totalCoins = countTotalCoins(baseGrid);
  if (totalCoins > 0 && collectedCoins.size === totalCoins) {
    triggerManualVictory();
  }
}

function sleep(ms) { return new Promise((resolve) => setTimeout(resolve, ms)); }

async function animateWavefront(visitedOrder, delay, token) {
  const uniqueTiles = [];
  const seen = new Set();
  for (const [r, c] of visitedOrder) {
    const k = `${r},${c}`;
    if (!seen.has(k)) {
      seen.add(k);
      uniqueTiles.push([r, c]);
    }
  }

  if (delay === 0) {
    for (const [r, c] of uniqueTiles) cellElements[r][c].classList.add("visited");
    return;
  }

  const stepDelay = Math.max(9, Math.floor(delay * 0.34));
  const batchSize = uniqueTiles.length > 36 ? 2 : 1;
  for (let i = 0; i < uniqueTiles.length; i += batchSize) {
    if (token !== animationToken) return;
    for (let j = i; j < Math.min(i + batchSize, uniqueTiles.length); j++) {
      const [r, c] = uniqueTiles[j];
      cellElements[r][c].classList.add("visited");
    }
    if (i % 4 === 0) audio.scan(i / Math.max(1, uniqueTiles.length));
    await sleep(stepDelay);
  }
}

async function animateRobotPath(path, actions, targetCoords, pathClass, delay, token) {
  for (let i = 0; i < path.length; i++) {
    if (token !== animationToken) return;
    const [r, c] = path[i];
    const dr = i > 0 ? r - robotPos.row : 0;
    const dc = i > 0 ? c - robotPos.col : 0;

    targetCoords.push([r, c]);
    cellElements[r][c].classList.add(pathClass);
    robotPos = { row: r, col: c };

    if (i > 0) {
      stepsTaken = i;
      const isMud = baseGrid[r][c] === "~";
      totalCost += isMud ? 3 : 1;
      actionHistory.push(actions[i - 1]);

      const key = `${r},${c}`;
      const grabbedCoin = baseGrid[r][c] === "C" && !collectedCoins.has(key);
      if (grabbedCoin) {
        collectedCoins.add(key);
        cellElements[r][c].classList.add("collected");
      }

      if (delay > 0) {
        if (isMud) {
          setRobotLed("#E56343");
          spawnPopup(r, c, "-3", "mud");
        } else {
          setRobotLed("#19B87C");
        }
        if (grabbedCoin) {
          setRobotLed("#EAB949");
          audio.coin(collectedCoins.size);
          spawnParticles(r, c, "#EAB949", 10);
          spawnPopup(r, c, "+$", "coin");
        } else {
          audio.step(isMud);
        }
      }
    }

    if (delay > 0 || i === path.length - 1) {
      placeRobot(delay === 0, dr, dc);
      redrawSvgPaths();
      updateHUD();
      if (delay > 0) await sleep(delay);
    }
  }
}

async function runAISolver() {
  if (countTotalCoins(baseGrid) === 0) {
    audio.error();
    setStatus("Place at least 1 coin on the grid first.", "error");
    return;
  }

  resetRunState();
  manualTrail = [];
  const token = ++animationToken;
  isBusy = true;
  syncButtonStates();

  const algorithm = algorithmSelect.value;
  const delay = Number(speedSelect.value);
  algoBadgeEl.textContent = algorithm;
  setStatus(`Solving with ${algorithm}...`, "info");

  try {
    const res = await fetch("/api/solve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ grid: baseGrid, algorithm }),
    });
    const data = await res.json();
    if (token !== animationToken) return;

    if (!res.ok) {
      audio.error();
      setStatus(data.error || "Solver error.", "error");
      return;
    }

    expandedCount = data.expanded_count;
    updateHUD();

    await animateWavefront(data.visited_order, delay, token);
    if (token !== animationToken) return;

    if (!data.found) {
      audio.error();
      setStatus(`${algorithm}: No valid path exists to collect all coins.`, "error");
      return;
    }

    const coordsArr = algorithm === "BFS" ? bfsPathCoords : ucsPathCoords;
    const pClass = algorithm === "BFS" ? "path-bfs" : "path-ucs";
    await animateRobotPath(data.path, data.actions, coordsArr, pClass, delay, token);
    if (token !== animationToken) return;

    isVictory = true;
    setRobotLed("#EAB949");
    audio.victory();
    spawnParticles(robotPos.row, robotPos.col, "#19B87C", 16);
    setStatus(`${algorithm} finished — ${stepsTaken} steps, Cost ${data.total_cost}, ${data.expanded_count} nodes.`, "success");
  } catch (_) {
    audio.error();
    setStatus("Cannot connect to Flask server.", "error");
  } finally {
    if (token === animationToken) {
      isBusy = false;
      syncButtonStates();
    }
  }
}

async function runCompareMode(keepManualScore = false) {
  if (countTotalCoins(baseGrid) === 0) {
    audio.error();
    setStatus("Place at least 1 coin to compare BFS vs UCS.", "error");
    return;
  }

  const manualSnap = keepManualScore ? lastManualRun : null;
  resetRunState("Computing BFS and UCS simultaneously...", keepManualScore);
  manualTrail = [];
  const token = ++animationToken;
  isBusy = true;
  syncButtonStates();

  const delay = Number(speedSelect.value);
  algoBadgeEl.textContent = "BFS vs UCS";

  try {
    const [bfsRes, ucsRes] = await Promise.all([
      fetch("/api/solve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ grid: baseGrid, algorithm: "BFS" }),
      }),
      fetch("/api/solve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ grid: baseGrid, algorithm: "UCS" }),
      }),
    ]);

    const bfsData = await bfsRes.json();
    const ucsData = await ucsRes.json();
    if (token !== animationToken) return;

    if (!bfsRes.ok || !ucsRes.ok) {
      audio.error();
      setStatus(bfsData.error || ucsData.error || "Comparison failed.", "error");
      return;
    }

    comparePanelEl.classList.remove("hidden");
    document.getElementById("cmp-bfs-steps").textContent = bfsData.found ? bfsData.actions.length : "—";
    document.getElementById("cmp-bfs-cost").textContent = bfsData.found ? bfsData.total_cost : "—";
    document.getElementById("cmp-bfs-exp").textContent = bfsData.expanded_count;

    document.getElementById("cmp-ucs-steps").textContent = ucsData.found ? ucsData.actions.length : "—";
    document.getElementById("cmp-ucs-cost").textContent = ucsData.found ? ucsData.total_cost : "—";
    document.getElementById("cmp-ucs-exp").textContent = ucsData.expanded_count;

    const verdictEl = document.getElementById("cmp-verdict");
    if (!bfsData.found || !ucsData.found) {
      verdictEl.textContent = "No valid route — coins are blocked by walls.";
      audio.error();
      setStatus("Coins are unreachable.", "error");
      return;
    }

    const saved = bfsData.total_cost - ucsData.total_cost;
    let verdictText =
      saved > 0
        ? `UCS saves ${saved} terrain cost by detouring around mud`
        : "Tie — both algorithms found equal-cost optimal routes";

    if (manualSnap) {
      const diff = manualSnap.cost - ucsData.total_cost;
      verdictText =
        diff === 0
          ? `Perfect! Your manual cost (${manualSnap.cost}) matched optimal UCS!`
          : `Optimal UCS cost is ${ucsData.total_cost} (you scored ${manualSnap.cost})`;
    }
    verdictEl.textContent = verdictText;

    bfsPathCoords = bfsData.path;
    expandedCount = ucsData.expanded_count;
    redrawSvgPaths();
    updateHUD();

    if (delay > 0) await sleep(150);
    await animateRobotPath(ucsData.path, ucsData.actions, ucsPathCoords, "path-ucs", delay, token);
    if (token !== animationToken) return;

    isVictory = true;
    setRobotLed("#EAB949");
    audio.victory();
    spawnParticles(robotPos.row, robotPos.col, "#19B87C", 16);
    setStatus(`BFS (dashed coral): Cost ${bfsData.total_cost} | UCS (solid emerald): Cost ${ucsData.total_cost}.`, "success");
  } catch (_) {
    audio.error();
    setStatus("Cannot connect to Flask server.", "error");
  } finally {
    if (token === animationToken) {
      isBusy = false;
      syncButtonStates();
    }
  }
}

async function requestSingleHint() {
  if (isBusy || isVictory) return;
  const totalCoins = countTotalCoins(baseGrid);
  if (totalCoins === 0 || collectedCoins.size === totalCoins) return;

  const algorithm = algorithmSelect.value;
  const collectedArr = Array.from(collectedCoins).map((k) => k.split(",").map(Number));

  try {
    const res = await fetch("/api/solve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        grid: baseGrid,
        algorithm,
        current_state: { row: robotPos.row, col: robotPos.col, collected_coins: collectedArr },
      }),
    });
    const data = await res.json();
    if (!res.ok || !data.found || data.path.length < 2) {
      audio.error();
      setStatus(data.error || "No reachable path from current position.", "error");
      return;
    }

    const [nr, nc] = data.path[1];
    moveRobotManually(nr - robotPos.row, nc - robotPos.col, data.actions[0]);
    if (!isVictory) {
      setStatus(`Hint (${algorithm}): Stepped ${data.actions[0]}.`, "info");
    }
  } catch (_) {
    audio.error();
    setStatus("Hint request failed.", "error");
  }
}

// ============================================================================
// Event Wiring (All interactive buttons blur on click to prevent keyboard traps)
// ============================================================================
document.querySelectorAll("[data-preset]").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.blur();
    audio.uiClick();
    document.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    loadPreset(btn.dataset.preset);
  });
});

document.querySelectorAll("[data-tool]").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.blur();
    audio.uiClick();
    document.querySelectorAll("[data-tool]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedTool = btn.dataset.tool;
  });
});

algorithmSelect.addEventListener("change", () => { audio.uiClick(); algorithmSelect.blur(); });
speedSelect.addEventListener("change", () => { audio.uiClick(); speedSelect.blur(); });

musicToggleBtn.addEventListener("click", () => {
  musicToggleBtn.blur();
  const on = audio.toggleMusic();
  musicToggleBtn.classList.toggle("active", on);
});

sfxToggleBtn.addEventListener("click", () => {
  sfxToggleBtn.blur();
  const on = audio.toggleSFX();
  sfxToggleBtn.classList.toggle("active", on);
});

themeToggleBtn.addEventListener("click", () => {
  themeToggleBtn.blur();
  audio.uiClick();
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  document.getElementById("theme-icon").innerHTML =
    next === "dark"
      ? `<circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />`
      : `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />`;
});

document.addEventListener("keydown", (event) => {
  if (isBusy || isVictory) return;
  const keyMap = {
    ArrowUp: [-1, 0], w: [-1, 0], W: [-1, 0],
    ArrowDown: [1, 0], s: [1, 0], S: [1, 0],
    ArrowLeft: [0, -1], a: [0, -1], A: [0, -1],
    ArrowRight: [0, 1], d: [0, 1], D: [0, 1],
  };
  if (keyMap[event.key]) {
    event.preventDefault();
    const [dr, dc] = keyMap[event.key];
    moveRobotManually(dr, dc);
  }
});

solveBtn.addEventListener("click", () => { solveBtn.blur(); runAISolver(); });
compareBtn.addEventListener("click", () => { compareBtn.blur(); runCompareMode(false); });
hintBtn.addEventListener("click", () => { hintBtn.blur(); requestSingleHint(); });
resetBtn.addEventListener("click", () => { resetBtn.blur(); audio.uiClick(); resetRunState(); });

vicCompareBtn.addEventListener("click", () => { vicCompareBtn.blur(); runCompareMode(true); });
vicReplayBtn.addEventListener("click", () => { vicReplayBtn.blur(); audio.uiClick(); resetRunState(); });
vicCloseBtn.addEventListener("click", () => { vicCloseBtn.blur(); audio.uiClick(); victoryOverlayEl.classList.add("hidden"); });

initArenaDOM();
measureGridMetrics();
loadPreset("mud_trap");
