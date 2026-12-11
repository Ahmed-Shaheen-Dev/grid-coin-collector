const GRID_SIZE = 8;
const MAX_COINS = 5;
const DIR_ARROW = { UP: "↑", DOWN: "↓", LEFT: "←", RIGHT: "→" };

function buildBotSVG(accentColor, badgeText, badgeClass) {
  return `
    <span class="bot-badge ${badgeClass}">${badgeText}</span>
    <svg viewBox="0 0 64 64" width="100%" height="100%" fill="none">
      <ellipse cx="32" cy="57" rx="16" ry="3.5" fill="#0F172A" opacity="0.22"/>
      <rect x="7" y="25" width="5.5" height="15" rx="2.7" fill="${accentColor}"/>
      <rect x="51.5" y="25" width="5.5" height="15" rx="2.7" fill="${accentColor}"/>
      <line x1="32" y1="8" x2="32" y2="14" stroke="${accentColor}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="32" cy="6.5" r="3.6" fill="${accentColor}"/>
      <rect x="12.5" y="13.5" width="39" height="39" rx="12" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.6"/>
      <rect x="18" y="20.5" width="28" height="15" rx="6" fill="#0F172A"/>
      <g class="bot-eyes">
        <circle cx="25.5" cy="28" r="3.4" fill="${accentColor}"/>
        <circle cx="38.5" cy="28" r="3.4" fill="${accentColor}"/>
        <circle cx="26.6" cy="26.9" r="1.1" fill="#FFFFFF"/>
        <circle cx="39.6" cy="26.9" r="1.1" fill="#FFFFFF"/>
      </g>
      <rect x="23" y="42" width="18" height="3.5" rx="1.75" fill="#CBD5E1"/>
    </svg>`;
}

const COIN_SVG = `
<svg viewBox="0 0 44 44" width="100%" height="100%">
  <defs>
    <radialGradient id="coinShine" cx="34%" cy="28%" r="72%">
      <stop offset="0%" stop-color="#FEF08A"/>
      <stop offset="52%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#B45309"/>
    </radialGradient>
  </defs>
  <ellipse cx="22" cy="39" rx="11" ry="2.4" fill="#0F172A" opacity="0.18"/>
  <circle cx="22" cy="21" r="16" fill="url(#coinShine)" stroke="#92400E" stroke-width="2"/>
  <circle cx="22" cy="21" r="11.5" fill="none" stroke="#FEF9C3" stroke-width="1.5" opacity="0.8"/>
  <text x="22" y="26.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="800" font-size="15" fill="#78350F">$</text>
</svg>`;

const PRESETS = {
  mud_trap: {
    title: "Mud Trap — Classic BFS vs UCS Test",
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
    title: "Dead-End Corridors — State Revisiting",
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
    title: "5-Coin Labyrinth — Full State Space",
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
    title: "Empty Sandbox — Draw Your Own Map",
    grid: Array.from({ length: GRID_SIZE }, (_, r) =>
      Array.from({ length: GRID_SIZE }, (__, c) => (r === 0 && c === 0 ? "S" : "."))
    ),
  },
};

// ============================================================================
// Audible, Rich Web Audio Engine (Guaranteed Clear Volume + Melodic Lo-Fi BGM)
// ============================================================================
class SoundEngine {
  constructor() {
    this.musicOn = true;
    this.sfxOn = true;
    this.ctx = null;
    this.master = null;
    this.bgmTimer = null;
    this.bgmStep = 0;
    this.walkIdx = 0;
  }

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      const comp = this.ctx.createDynamicsCompressor();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.65;
      this.master.connect(comp);
      comp.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().then(() => {
        if (this.musicOn && !this.bgmTimer) this.startBGM();
      });
    } else if (this.musicOn && !this.bgmTimer) {
      this.startBGM();
    }
    return this.ctx;
  }

  note(freq, dur, { type = "sine", vol = 0.22, delay = 0, slideTo = null } = {}) {
    try {
      const ctx = this.unlock();
      if (!ctx || !this.master) return;
      const t = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      if (slideTo !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t + dur);
      }

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(vol, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

      osc.connect(gain);
      gain.connect(this.master);
      osc.start(t);
      osc.stop(t + dur + 0.03);
    } catch (_) {}
  }

  // Cheerful, cozy Marimba / Kalimba Game Loop (clearly audible, never harsh)
  startBGM() {
    if (this.bgmTimer || !this.musicOn) return;
    const bars = [
      { bass: 174.61, melody: [523.25, 0, 659.25, 587.33, 523.25, 0, 440.0, 523.25] }, // Fmaj7
      { bass: 196.00, melody: [587.33, 0, 783.99, 659.25, 587.33, 0, 493.88, 587.33] }, // G6
      { bass: 164.81, melody: [493.88, 0, 659.25, 587.33, 493.88, 0, 392.0, 493.88] },  // Em7
      { bass: 220.00, melody: [523.25, 0, 659.25, 783.99, 659.25, 587.33, 523.25, 0] }, // Am7
    ];

    const playTick = () => {
      if (!this.musicOn || !this.ctx || this.ctx.state !== "running") return;
      const bar = bars[Math.floor(this.bgmStep / 8) % bars.length];
      const beat = this.bgmStep % 8;

      if (beat === 0 || beat === 4) {
        this.note(bar.bass, 0.7, { type: "triangle", vol: beat === 0 ? 0.14 : 0.09 });
      }
      const m = bar.melody[beat];
      if (m > 0) {
        this.note(m, 0.28, { type: "sine", vol: 0.11 });
      }
      this.bgmStep++;
    };

    this.bgmTimer = setInterval(playTick, 290);
    playTick();
  }

  stopBGM() {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  toggleMusic() {
    this.musicOn = !this.musicOn;
    if (this.musicOn) {
      this.unlock();
      this.startBGM();
      this.note(523.25, 0.14, { type: "sine", vol: 0.18 });
    } else {
      this.stopBGM();
    }
    return this.musicOn;
  }

  toggleSFX() {
    this.sfxOn = !this.sfxOn;
    if (this.sfxOn) this.click();
    return this.sfxOn;
  }

  click() { if (this.sfxOn) this.note(620, 0.05, { type: "sine", vol: 0.16, slideTo: 780 }); }

  paint(tool) {
    if (!this.sfxOn) return;
    const f = { C: 780, "~": 260, "#": 180, S: 540, ".": 420 }[tool] || 500;
    this.note(f, 0.07, { type: "triangle", vol: 0.18 });
  }

  step(isMud) {
    if (!this.sfxOn) return;
    if (isMud) {
      this.note(170, 0.12, { type: "triangle", vol: 0.3, slideTo: 75 });
    } else {
      const scale = [392, 440, 494, 523, 587, 523, 494, 440];
      const f = scale[this.walkIdx++ % scale.length];
      this.note(f, 0.075, { type: "sine", vol: 0.2 });
    }
  }

  bump() { if (this.sfxOn) this.note(135, 0.1, { type: "triangle", vol: 0.28, slideTo: 60 }); }

  coin(combo = 1) {
    if (!this.sfxOn) return;
    const base = [659.25, 739.99, 880, 987.77, 1174.66][Math.min(4, Math.max(0, combo - 1))];
    this.note(base, 0.14, { type: "sine", vol: 0.26, delay: 0 });
    this.note(base * 1.5, 0.22, { type: "triangle", vol: 0.22, delay: 0.055 });
  }

  win() {
    if (!this.sfxOn) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.note(f, 0.3, { type: "triangle", vol: 0.24, delay: i * 0.075 });
    });
  }

  err() {
    if (!this.sfxOn) return;
    this.note(260, 0.12, { type: "triangle", vol: 0.24, slideTo: 180 });
  }
}

const sound = new SoundEngine();

const firstUnlock = () => {
  sound.unlock();
  document.removeEventListener("pointerdown", firstUnlock);
  document.removeEventListener("keydown", firstUnlock);
};
document.addEventListener("pointerdown", firstUnlock);
document.addEventListener("keydown", firstUnlock);

// ============================================================================
// State & Cached Geometry
// ============================================================================
let baseGrid = [];
let cellElements = [];
let cellMetrics = [];
let robotPos = { row: 0, col: 0 };
let bfsBotPos = { row: 0, col: 0 };
let collectedCoins = new Set();
let ucsPathCoords = [];
let bfsPathCoords = [];
let manualTrail = [];
let actionHistory = [];
let stepsTaken = 0;
let totalCost = 0;
let expandedCount = "—";
let selectedTool = "C";
let selectedMode = "UCS"; // "UCS" | "BFS" | "RACE"
let speedMs = 70;
let isPainting = false;
let isBusy = false;
let isVictory = false;
let lastManualRun = null;
let animToken = 0;

// DOM Cache
const gridStageEl = document.getElementById("grid-stage");
const boardEl = document.getElementById("grid-board");
const pathSvgEl = document.getElementById("path-svg");
const pathLabelsEl = document.getElementById("path-labels-layer");
const fxLayerEl = document.getElementById("fx-layer");
const robotUcsEl = document.getElementById("robot-ucs");
const robotBfsEl = document.getElementById("robot-bfs");
const colLabelsEl = document.getElementById("col-labels");
const rowLabelsEl = document.getElementById("row-labels");
const liveDotEl = document.getElementById("live-dot");
const scenarioTitleEl = document.getElementById("scenario-title");
const coinCountInlineEl = document.getElementById("coin-count-inline");
const moveCountPillEl = document.getElementById("move-count-pill");
const pathStripEl = document.getElementById("path-strip");
const statCoinsEl = document.getElementById("stat-coins");
const statStepsEl = document.getElementById("stat-steps");
const statCostEl = document.getElementById("stat-cost");
const statExpandedEl = document.getElementById("stat-expanded");
const modeBadgeEl = document.getElementById("mode-badge");
const statusBannerEl = document.getElementById("status-banner");
const statusTextEl = document.getElementById("status-text");
const runBtn = document.getElementById("run-btn");
const hintBtn = document.getElementById("hint-btn");
const resetBtn = document.getElementById("reset-btn");
const musicToggleBtn = document.getElementById("music-toggle");
const sfxToggleBtn = document.getElementById("sfx-toggle");
const themeToggleBtn = document.getElementById("theme-toggle");
const comparePanelEl = document.getElementById("compare-panel");
const victoryOverlayEl = document.getElementById("victory-overlay");
const vicStepsEl = document.getElementById("vic-steps");
const vicCostEl = document.getElementById("vic-cost");
const vicRaceBtn = document.getElementById("vic-race-btn");
const vicReplayBtn = document.getElementById("vic-replay-btn");
const vicCloseBtn = document.getElementById("vic-close-btn");

function initDOM() {
  colLabelsEl.innerHTML = "";
  rowLabelsEl.innerHTML = "";
  boardEl.innerHTML = "";
  cellElements = [];

  for (let i = 0; i < GRID_SIZE; i++) {
    const c = document.createElement("span"); c.textContent = String(i); colLabelsEl.appendChild(c);
    const r = document.createElement("span"); r.textContent = String(i); rowLabelsEl.appendChild(r);
  }

  for (let r = 0; r < GRID_SIZE; r++) {
    const rowArr = [];
    for (let c = 0; c < GRID_SIZE; c++) {
      const el = document.createElement("div");
      el.className = "cell";
      el.addEventListener("mousedown", (e) => {
        e.preventDefault();
        isPainting = true;
        applyToolToCell(r, c);
      });
      el.addEventListener("mouseenter", () => {
        if (isPainting && selectedTool !== "S") applyToolToCell(r, c);
      });
      boardEl.appendChild(el);
      rowArr.push(el);
    }
    cellElements.push(rowArr);
  }

  robotUcsEl.innerHTML = buildBotSVG("#059669", "YOU", "you");
  robotBfsEl.innerHTML = buildBotSVG("#E11D48", "BFS", "bfs");

  const endPaint = () => { isPainting = false; };
  window.addEventListener("mouseup", endPaint);
  window.addEventListener("blur", endPaint);

  const ro = new ResizeObserver(() => {
    measureGrid();
    placeActor(robotUcsEl, robotPos, true);
    placeActor(robotBfsEl, bfsBotPos, true);
    redrawPaths();
  });
  ro.observe(gridStageEl);
}

function measureGrid() {
  const sRect = gridStageEl.getBoundingClientRect();
  if (sRect.width === 0) return;
  pathSvgEl.setAttribute("viewBox", `0 0 ${sRect.width} ${sRect.height}`);
  cellMetrics = [];
  for (let r = 0; r < GRID_SIZE; r++) {
    const rowM = [];
    for (let c = 0; c < GRID_SIZE; c++) {
      const cr = cellElements[r][c].getBoundingClientRect();
      const left = cr.left - sRect.left;
      const top = cr.top - sRect.top;
      rowM.push({ left, top, w: cr.width, h: cr.height, cx: left + cr.width / 2, cy: top + cr.height / 2 });
    }
    cellMetrics.push(rowM);
  }
}

function setPrimaryBotAppearance(mode) {
  if (mode === "BFS") {
    robotUcsEl.innerHTML = buildBotSVG("#E11D48", "BFS", "bfs");
  } else if (mode === "UCS" || mode === "RACE") {
    robotUcsEl.innerHTML = buildBotSVG("#059669", "UCS", "ucs");
  } else {
    robotUcsEl.innerHTML = buildBotSVG("#4F46E5", "YOU", "you");
  }
}

function placeActor(actorEl, pos, instant = false, dr = 0, dc = 0, offsetX = 0, offsetY = 0) {
  if (!cellMetrics.length) return;
  const m = cellMetrics[pos.row][pos.col];
  actorEl.classList.toggle("instant", instant);
  actorEl.style.width = `${m.w}px`;
  actorEl.style.height = `${m.h}px`;
  actorEl.style.transform = `translate3d(${m.left + offsetX}px, ${m.top + offsetY}px, 0)`;
  const eyes = actorEl.querySelector(".bot-eyes");
  if (eyes) eyes.style.transform = `translate3d(${dc * 2.5}px, ${dr * 2}px, 0)`;
}

function bumpActor(dr, dc) {
  if (!cellMetrics.length) return;
  const m = cellMetrics[robotPos.row][robotPos.col];
  robotUcsEl.classList.remove("instant");
  robotUcsEl.style.transform = `translate3d(${m.left + dc * 6}px, ${m.top + dr * 6}px, 0)`;
  setTimeout(() => placeActor(robotUcsEl, robotPos, false, dr, dc), 90);
}

function redrawPaths() {
  if (!cellMetrics.length) return;
  pathSvgEl.innerHTML = "";
  const both = bfsPathCoords.length > 1 && ucsPathCoords.length > 1;
  const draw = (coords, cls, off) => {
    if (coords.length < 2) return;
    const pts = coords.map(([r, c]) => {
      const m = cellMetrics[r][c];
      return `${(m.cx + off).toFixed(1)},${(m.cy + off).toFixed(1)}`;
    }).join(" ");
    const poly = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
    poly.setAttribute("points", pts);
    poly.setAttribute("class", cls);
    pathSvgEl.appendChild(poly);
  };
  draw(bfsPathCoords, "beam-bfs", both ? -3.5 : 0);
  draw(ucsPathCoords, "beam-ucs", both ? 3.5 : 0);
  if (!both && bfsPathCoords.length === 0 && ucsPathCoords.length === 0) {
    draw(manualTrail, "beam-manual", 0);
  }
}

function placeOnBoardPathLabel(coords, text, kind, yOffset = 0) {
  if (!coords.length || !cellMetrics.length) return;
  const mid = coords[Math.floor(coords.length / 2)];
  const m = cellMetrics[mid[0]][mid[1]];
  const pill = document.createElement("div");
  pill.className = `path-pill ${kind}`;
  pill.textContent = text;
  pill.style.left = `${m.cx}px`;
  pill.style.top = `${m.cy + yOffset}px`;
  pathLabelsEl.appendChild(pill);
}

function spawnBurst(r, c, color, count = 10) {
  if (!cellMetrics.length) return;
  const m = cellMetrics[r][c];
  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    p.className = "particle";
    const a = (Math.PI * 2 * i) / count + Math.random() * 0.3;
    const d = 16 + Math.random() * 20;
    p.style.left = `${m.cx}px`;
    p.style.top = `${m.cy}px`;
    p.style.background = color;
    p.style.setProperty("--tx", `${Math.cos(a) * d}px`);
    p.style.setProperty("--ty", `${Math.sin(a) * d}px`);
    fxLayerEl.appendChild(p);
    setTimeout(() => p.remove(), 520);
  }
}

function spawnTag(r, c, text, kind) {
  if (!cellMetrics.length) return;
  const m = cellMetrics[r][c];
  const el = document.createElement("div");
  el.className = `float-tag ${kind}`;
  el.textContent = text;
  el.style.left = `${m.cx}px`;
  el.style.top = `${m.cy}px`;
  fxLayerEl.appendChild(el);
  setTimeout(() => el.remove(), 700);
}

function cloneGrid(g) { return g.map((r) => [...r]); }

function findStart(g) {
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (g[r][c] === "S") return { row: r, col: c };
    }
  }
  return { row: 0, col: 0 };
}

function countCoins(g) {
  let n = 0;
  for (let r = 0; r < GRID_SIZE; r++) for (let c = 0; c < GRID_SIZE; c++) if (g[r][c] === "C") n++;
  return n;
}

function setStatus(msg, type = "info") {
  statusTextEl.textContent = msg;
  statusBannerEl.className = `toast ${type}`;
}

function updateRunButtonUI() {
  runBtn.className = "btn btn-primary btn-full";
  if (selectedMode === "UCS") {
    runBtn.textContent = "▶ Run UCS (Lowest Cost)";
  } else if (selectedMode === "BFS") {
    runBtn.textContent = "▶ Run BFS (Fewest Steps)";
    runBtn.classList.add("mode-bfs");
  } else {
    runBtn.textContent = "⚔️ Race BFS vs UCS Live";
    runBtn.classList.add("mode-race");
  }
}

function syncControls() {
  runBtn.disabled = isBusy;
  hintBtn.disabled = isBusy || isVictory || countCoins(baseGrid) === 0;
  liveDotEl.className = "live-dot" + (isBusy ? " busy" : isVictory ? " won" : "");
}

function updateHUD() {
  const total = countCoins(baseGrid);
  coinCountInlineEl.textContent = `${total}/${MAX_COINS}`;
  statCoinsEl.textContent = `${collectedCoins.size}/${total}`;
  statStepsEl.textContent = String(stepsTaken);
  statCostEl.textContent = String(totalCost);
  statExpandedEl.textContent = String(expandedCount);

  moveCountPillEl.textContent = `${actionHistory.length} MOVES`;
  if (actionHistory.length === 0) {
    pathStripEl.textContent = "Use Arrow Keys or WASD to play manually, or run AI on the right →";
  } else {
    pathStripEl.textContent = actionHistory.map((a) => DIR_ARROW[a] || a).join(" ");
    pathStripEl.scrollLeft = pathStripEl.scrollWidth;
  }
  syncControls();
}

function renderFullGrid() {
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      const val = baseGrid[r][c];
      const el = cellElements[r][c];
      el.className = "cell";
      if (val === "~") el.classList.add("mud");
      if (val === "#") el.classList.add("wall");

      if (val === "C") el.innerHTML = `<div class="coin-wrap">${COIN_SVG}</div>`;
      else if (val === "S") el.innerHTML = `<div class="start-pad">START</div>`;
      else if (val === "~") el.innerHTML = `<span class="mud-tag">3×</span>`;
      else el.innerHTML = "";
    }
  }
  placeActor(robotUcsEl, robotPos, true);
  redrawPaths();
  updateHUD();
}

function resetBoard(msg = "Ready! Move with Arrow Keys, or click Run AI.", keepManual = false) {
  animToken++;
  isBusy = false;
  isVictory = false;
  if (!keepManual) lastManualRun = null;

  victoryOverlayEl.classList.add("hidden");
  robotBfsEl.classList.add("hidden");
  pathLabelsEl.innerHTML = "";
  robotPos = findStart(baseGrid);
  bfsBotPos = { ...robotPos };
  collectedCoins.clear();
  ucsPathCoords = [];
  bfsPathCoords = [];
  manualTrail = [[robotPos.row, robotPos.col]];
  actionHistory = [];
  stepsTaken = 0;
  totalCost = 0;
  expandedCount = "—";
  modeBadgeEl.textContent = "READY";
  comparePanelEl.classList.add("hidden");
  setPrimaryBotAppearance("MANUAL");
  setStatus(msg, "info");
  renderFullGrid();
}

function loadPreset(key) {
  const p = PRESETS[key];
  baseGrid = cloneGrid(p.grid);
  scenarioTitleEl.textContent = p.title;
  resetBoard(`Loaded: ${p.title}`);
}

function applyToolToCell(r, c) {
  if (isBusy) return;
  const cur = baseGrid[r][c];
  if (selectedTool === "S") {
    if (cur === "S") return;
    const old = findStart(baseGrid);
    baseGrid[old.row][old.col] = ".";
    baseGrid[r][c] = "S";
    sound.paint("S");
    resetBoard("Moved starting position.");
    return;
  }
  if (cur === "S") {
    sound.err();
    setStatus("Select the 'Start' brush to move the starting pad.", "error");
    return;
  }
  if (selectedTool === "C" && cur !== "C" && countCoins(baseGrid) >= MAX_COINS) {
    sound.err();
    setStatus(`Limit: max ${MAX_COINS} coins allowed for instant search.`, "error");
    return;
  }
  if (cur === selectedTool) return;
  baseGrid[r][c] = selectedTool;
  sound.paint(selectedTool);
  resetBoard("Map updated.");
}

function moveManual(dr, dc, forcedDir = null) {
  if (isBusy || isVictory) return;
  const nr = robotPos.row + dr;
  const nc = robotPos.col + dc;
  if (nr < 0 || nr >= GRID_SIZE || nc < 0 || nc >= GRID_SIZE || baseGrid[nr][nc] === "#") {
    sound.bump();
    bumpActor(dr, dc);
    return;
  }

  const dir = forcedDir || (dr === -1 ? "UP" : dr === 1 ? "DOWN" : dc === -1 ? "LEFT" : "RIGHT");
  robotPos = { row: nr, col: nc };
  stepsTaken++;
  const isMud = baseGrid[nr][nc] === "~";
  totalCost += isMud ? 3 : 1;
  actionHistory.push(dir);
  manualTrail.push([nr, nc]);
  modeBadgeEl.textContent = "MANUAL";

  if (isMud) spawnTag(nr, nc, "-3 MUD", "mud");

  const key = `${nr},${nc}`;
  if (baseGrid[nr][nc] === "C" && !collectedCoins.has(key)) {
    collectedCoins.add(key);
    cellElements[nr][nc].classList.add("collected");
    sound.coin(collectedCoins.size);
    spawnBurst(nr, nc, "#F59E0B", 12);
    spawnTag(nr, nc, "+$ COIN", "coin");
  } else {
    sound.step(isMud);
  }

  placeActor(robotUcsEl, robotPos, false, dr, dc);
  redrawPaths();
  updateHUD();

  const total = countCoins(baseGrid);
  if (total > 0 && collectedCoins.size === total) {
    isVictory = true;
    lastManualRun = { steps: stepsTaken, cost: totalCost };
    sound.win();
    spawnBurst(nr, nc, "#059669", 18);
    vicStepsEl.textContent = String(stepsTaken);
    vicCostEl.textContent = String(totalCost);
    victoryOverlayEl.classList.remove("hidden");
    setStatus(`Victory! ${stepsTaken} steps, Cost ${totalCost}. Movement locked — compare with AI!`, "success");
    syncControls();
  }
}

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

async function animateWave(visited, waveClass, delay, token) {
  const unique = [];
  const seen = new Set();
  for (const [r, c] of visited) {
    const k = `${r},${c}`;
    if (!seen.has(k)) { seen.add(k); unique.push([r, c]); }
  }
  if (delay === 0) {
    for (const [r, c] of unique) cellElements[r][c].classList.add(waveClass);
    return;
  }
  const wait = Math.max(10, Math.floor(delay * 0.35));
  const batch = unique.length > 36 ? 2 : 1;
  for (let i = 0; i < unique.length; i += batch) {
    if (token !== animToken) return;
    for (let j = i; j < Math.min(i + batch, unique.length); j++) {
      const [r, c] = unique[j];
      cellElements[r][c].classList.add(waveClass);
    }
    await sleep(wait);
  }
}

async function runSingleSolver(algo) {
  if (countCoins(baseGrid) === 0) {
    sound.err();
    setStatus("Place at least 1 coin on the grid first.", "error");
    return;
  }

  resetBoard(`Running ${algo} solver...`);
  manualTrail = [];
  setPrimaryBotAppearance(algo);
  const token = ++animToken;
  isBusy = true;
  modeBadgeEl.textContent = algo;
  syncControls();

  try {
    const res = await fetch("/api/solve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ grid: baseGrid, algorithm: algo }),
    });
    const data = await res.json();
    if (token !== animToken) return;

    if (!res.ok) {
      sound.err();
      setStatus(data.error || "Solver error.", "error");
      return;
    }

    expandedCount = data.expanded_count;
    updateHUD();

    await animateWave(data.visited_order, algo === "BFS" ? "wave-bfs" : "wave-ucs", speedMs, token);
    if (token !== animToken) return;

    if (!data.found) {
      sound.err();
      setStatus(`${algo}: Coins are blocked by walls — no path exists!`, "error");
      return;
    }

    const pathArr = algo === "BFS" ? bfsPathCoords : ucsPathCoords;
    for (let i = 0; i < data.path.length; i++) {
      if (token !== animToken) return;
      const [r, c] = data.path[i];
      const dr = i > 0 ? r - robotPos.row : 0;
      const dc = i > 0 ? c - robotPos.col : 0;
      pathArr.push([r, c]);
      robotPos = { row: r, col: c };

      if (i > 0) {
        stepsTaken = i;
        const isMud = baseGrid[r][c] === "~";
        totalCost += isMud ? 3 : 1;
        actionHistory.push(data.actions[i - 1]);
        const key = `${r},${c}`;
        const gotCoin = baseGrid[r][c] === "C" && !collectedCoins.has(key);
        if (gotCoin) {
          collectedCoins.add(key);
          cellElements[r][c].classList.add("collected");
        }
        if (speedMs > 0) {
          if (isMud) spawnTag(r, c, "-3", "mud");
          if (gotCoin) {
            sound.coin(collectedCoins.size);
            spawnBurst(r, c, "#F59E0B", 10);
            spawnTag(r, c, "+$", "coin");
          } else {
            sound.step(isMud);
          }
        }
      }

      if (speedMs > 0 || i === data.path.length - 1) {
        placeActor(robotUcsEl, robotPos, speedMs === 0, dr, dc);
        redrawPaths();
        updateHUD();
        if (speedMs > 0) await sleep(speedMs);
      }
    }

    placeOnBoardPathLabel(
      data.path,
      `${algo} • ${stepsTaken} steps • Cost ${data.total_cost}`,
      algo.toLowerCase()
    );

    isVictory = true;
    sound.win();
    spawnBurst(robotPos.row, robotPos.col, algo === "BFS" ? "#E11D48" : "#059669", 16);
    setStatus(`${algo} solved in ${stepsTaken} steps (Total Cost: ${data.total_cost}, Expanded: ${data.expanded_count}).`, "success");
  } catch (_) {
    sound.err();
    setStatus("Cannot connect to Python Flask server.", "error");
  } finally {
    if (token === animToken) { isBusy = false; syncControls(); }
  }
}

// ============================================================================
// Dual-Robot Simultaneous Race Mode (BFS Bot vs UCS Bot side-by-side!)
// ============================================================================
async function runRaceMode(keepManual = false) {
  if (countCoins(baseGrid) === 0) {
    sound.err();
    setStatus("Place at least 1 coin to race BFS vs UCS.", "error");
    return;
  }

  const manualSnap = keepManual ? lastManualRun : null;
  resetBoard("Racing BFS (Rose) vs UCS (Emerald) simultaneously...", keepManual);
  manualTrail = [];
  setPrimaryBotAppearance("UCS");
  robotBfsEl.classList.remove("hidden");
  bfsBotPos = { ...robotPos };
  placeActor(robotUcsEl, robotPos, true, 0, 0, 4, 3);
  placeActor(robotBfsEl, bfsBotPos, true, 0, 0, -4, -3);

  const token = ++animToken;
  isBusy = true;
  modeBadgeEl.textContent = "BFS vs UCS";
  syncControls();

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
    if (token !== animToken) return;

    if (!bfsRes.ok || !ucsRes.ok) {
      sound.err();
      setStatus(bfsData.error || ucsData.error || "Race failed.", "error");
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
      sound.err();
      setStatus("Target coins are unreachable.", "error");
      return;
    }

    expandedCount = ucsData.expanded_count;
    const maxLen = Math.max(bfsData.path.length, ucsData.path.length);

    for (let i = 0; i < maxLen; i++) {
      if (token !== animToken) return;

      // Advance BFS Bot (Rose)
      if (i < bfsData.path.length) {
        const [br, bc] = bfsData.path[i];
        const bdr = i > 0 ? br - bfsBotPos.row : 0;
        const bdc = i > 0 ? bc - bfsBotPos.col : 0;
        bfsBotPos = { row: br, col: bc };
        bfsPathCoords.push([br, bc]);
        if (i > 0 && speedMs > 0 && baseGrid[br][bc] === "~") {
          spawnTag(br, bc, "BFS -3", "mud");
        }
        if (speedMs > 0 || i === bfsData.path.length - 1) {
          placeActor(robotBfsEl, bfsBotPos, speedMs === 0, bdr, bdc, -4, -3);
        }
      }

      // Advance UCS Bot (Emerald)
      if (i < ucsData.path.length) {
        const [ur, uc] = ucsData.path[i];
        const udr = i > 0 ? ur - robotPos.row : 0;
        const udc = i > 0 ? uc - robotPos.col : 0;
        robotPos = { row: ur, col: uc };
        ucsPathCoords.push([ur, uc]);

        if (i > 0) {
          stepsTaken = i;
          const isMud = baseGrid[ur][uc] === "~";
          totalCost += isMud ? 3 : 1;
          actionHistory.push(ucsData.actions[i - 1]);
          const key = `${ur},${uc}`;
          const gotCoin = baseGrid[ur][uc] === "C" && !collectedCoins.has(key);
          if (gotCoin) {
            collectedCoins.add(key);
            cellElements[ur][uc].classList.add("collected");
          }
          if (speedMs > 0) {
            if (gotCoin) {
              sound.coin(collectedCoins.size);
              spawnBurst(ur, uc, "#F59E0B", 10);
            } else {
              sound.step(isMud);
            }
          }
        }
        if (speedMs > 0 || i === ucsData.path.length - 1) {
          placeActor(robotUcsEl, robotPos, speedMs === 0, udr, udc, 4, 3);
        }
      }

      if (speedMs > 0 || i === maxLen - 1) {
        redrawPaths();
        updateHUD();
        if (speedMs > 0) await sleep(speedMs);
      }
    }

    // Drop unmistakable floating labels directly onto both paths!
    const bfsMid = bfsData.path[Math.floor(bfsData.path.length / 2)];
    const ucsMid = ucsData.path[Math.floor(ucsData.path.length / 2)];
    const sameSpot = bfsMid && ucsMid && bfsMid[0] === ucsMid[0] && bfsMid[1] === ucsMid[1];

    placeOnBoardPathLabel(
      bfsData.path,
      `BFS • Cost ${bfsData.total_cost}`,
      "bfs",
      sameSpot ? -18 : 0
    );
    placeOnBoardPathLabel(
      ucsData.path,
      `UCS • Cost ${ucsData.total_cost}`,
      "ucs",
      sameSpot ? 18 : 0
    );

    const saved = bfsData.total_cost - ucsData.total_cost;
    let verdict = saved > 0
      ? `🏆 UCS wins! Saved ${saved} cost by avoiding mud`
      : "🤝 Tie! Both found the exact same optimal cost";
    if (manualSnap) {
      verdict = manualSnap.cost === ucsData.total_cost
        ? `🏆 Your manual score (${manualSnap.cost}) matched optimal UCS!`
        : `UCS optimal cost: ${ucsData.total_cost} (Your run: ${manualSnap.cost})`;
    }
    verdictEl.textContent = verdict;

    isVictory = true;
    sound.win();
    spawnBurst(robotPos.row, robotPos.col, "#059669", 18);
    setStatus(`Race finished! Rose = BFS (Cost ${bfsData.total_cost}) | Green = UCS (Cost ${ucsData.total_cost}).`, "success");
  } catch (_) {
    sound.err();
    setStatus("Cannot connect to Python Flask server.", "error");
  } finally {
    if (token === animToken) { isBusy = false; syncControls(); }
  }
}

async function requestHint() {
  if (isBusy || isVictory || countCoins(baseGrid) === 0) return;
  const algo = selectedMode === "BFS" ? "BFS" : "UCS";
  const collected = Array.from(collectedCoins).map((k) => k.split(",").map(Number));
  try {
    const res = await fetch("/api/solve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        grid: baseGrid,
        algorithm: algo,
        current_state: { row: robotPos.row, col: robotPos.col, collected_coins: collected },
      }),
    });
    const data = await res.json();
    if (!res.ok || !data.found || data.path.length < 2) {
      sound.err();
      setStatus(data.error || "No reachable path from here!", "error");
      return;
    }
    const [nr, nc] = data.path[1];
    moveManual(nr - robotPos.row, nc - robotPos.col, data.actions[0]);
    if (!isVictory) setStatus(`Hint (${algo}): Stepped ${data.actions[0]}.`, "info");
  } catch (_) {
    sound.err();
    setStatus("Hint request failed.", "error");
  }
}

// ============================================================================
// Event Wiring
// ============================================================================
document.querySelectorAll("[data-preset]").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.blur();
    sound.click();
    document.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    loadPreset(btn.dataset.preset);
  });
});

document.querySelectorAll("[data-tool]").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.blur();
    sound.click();
    document.querySelectorAll("[data-tool]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedTool = btn.dataset.tool;
  });
});

document.querySelectorAll("[data-mode]").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.blur();
    sound.click();
    document.querySelectorAll("[data-mode]").forEach((b) => {
      b.classList.remove("active");
      b.querySelector(".mc-check").textContent = "Select";
    });
    btn.classList.add("active");
    btn.querySelector(".mc-check").textContent = "Selected";
    selectedMode = btn.dataset.mode;
    updateRunButtonUI();
  });
});

document.querySelectorAll("[data-speed]").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.blur();
    sound.click();
    document.querySelectorAll("[data-speed]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    speedMs = Number(btn.dataset.speed);
  });
});

musicToggleBtn.addEventListener("click", () => {
  musicToggleBtn.blur();
  musicToggleBtn.classList.toggle("active", sound.toggleMusic());
});

sfxToggleBtn.addEventListener("click", () => {
  sfxToggleBtn.blur();
  sfxToggleBtn.classList.toggle("active", sound.toggleSFX());
});

themeToggleBtn.addEventListener("click", () => {
  themeToggleBtn.blur();
  sound.click();
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "light" ? "dark" : "light";
  html.setAttribute("data-theme", next);
  themeToggleBtn.textContent = next === "light" ? "☾" : "☀";
});

runBtn.addEventListener("click", () => {
  runBtn.blur();
  if (selectedMode === "RACE") runRaceMode(false);
  else runSingleSolver(selectedMode);
});

hintBtn.addEventListener("click", () => { hintBtn.blur(); requestHint(); });
resetBtn.addEventListener("click", () => { resetBtn.blur(); sound.click(); resetBoard(); });

vicRaceBtn.addEventListener("click", () => {
  vicRaceBtn.blur();
  document.querySelector('[data-mode="RACE"]').click();
  runRaceMode(true);
});
vicReplayBtn.addEventListener("click", () => { vicReplayBtn.blur(); sound.click(); resetBoard(); });
vicCloseBtn.addEventListener("click", () => { vicCloseBtn.blur(); sound.click(); victoryOverlayEl.classList.add("hidden"); });

document.addEventListener("keydown", (e) => {
  if (isBusy || isVictory) return;
  const map = {
    ArrowUp: [-1, 0], w: [-1, 0], W: [-1, 0],
    ArrowDown: [1, 0], s: [1, 0], S: [1, 0],
    ArrowLeft: [0, -1], a: [0, -1], A: [0, -1],
    ArrowRight: [0, 1], d: [0, 1], D: [0, 1],
  };
  if (map[e.key]) {
    e.preventDefault();
    moveManual(map[e.key][0], map[e.key][1]);
  }
});

initDOM();
measureGrid();
updateRunButtonUI();
loadPreset("mud_trap");
