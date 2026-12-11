const GRID_SIZE = 8;
const MAX_COINS = 5;

const DIR_ARROW = {
  UP: "↑",
  DOWN: "↓",
  LEFT: "←",
  RIGHT: "→",
};

// Sleek Ceramic-White & Titanium Autonomous Rover SVG
const ROBOT_SVG = `
<svg viewBox="0 0 64 64" width="100%" height="100%" fill="none">
  <rect x="8" y="24" width="5" height="16" rx="2.5" fill="#52525E"/>
  <rect x="51" y="24" width="5" height="16" rx="2.5" fill="#52525E"/>
  <line x1="32" y1="6" x2="32" y2="14" stroke="#9CA3AF" stroke-width="2.6" stroke-linecap="round"/>
  <circle cx="32" cy="5.5" r="3" fill="#E85D3F"/>
  <rect x="13" y="13" width="38" height="39" rx="11" fill="#F4F4F6" stroke="#272730" stroke-width="2.5"/>
  <rect x="18" y="20" width="28" height="15" rx="5.5" fill="#141419"/>
  <g class="robot-eyes" id="robot-eyes">
    <rect x="22.5" y="25" width="6.5" height="5" rx="2.2" fill="#18B87A"/>
    <rect x="35" y="25" width="6.5" height="5" rx="2.2" fill="#18B87A"/>
  </g>
  <rect x="23" y="42" width="18" height="3.2" rx="1.6" fill="#D4D4DC"/>
  <circle cx="20" cy="43.6" r="1.6" fill="#E85D3F"/>
</svg>`;

// Minimalist Brushed-Gold Coin SVG
const COIN_SVG = `
<svg viewBox="0 0 40 40" width="100%" height="100%">
  <circle cx="20" cy="20" r="16" fill="#E5B33C" stroke="#9A6F14" stroke-width="2"/>
  <circle cx="20" cy="20" r="11.5" fill="none" stroke="#FFF3C4" stroke-width="1.3" opacity="0.75"/>
  <text x="20" y="25" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="14" fill="#4A3205">$</text>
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

// Lightweight Synthesized Audio Feedback
class SoundFX {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  getCtx() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  }

  beep(freq, dur, type = "sine", vol = 0.045, delay = 0) {
    try {
      const ctx = this.getCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = ctx.currentTime + delay;
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur);
    } catch (_) {}
  }

  step(isMud) { this.beep(isMud ? 145 : 300, isMud ? 0.07 : 0.035, isMud ? "triangle" : "sine", 0.035); }
  coin() { this.beep(880, 0.08, "sine", 0.05, 0); this.beep(1320, 0.12, "sine", 0.05, 0.05); }
  win() { [523, 659, 784, 1046].forEach((f, i) => this.beep(f, 0.16, "triangle", 0.05, i * 0.065)); }
  err() { this.beep(170, 0.09, "sawtooth", 0.035, 0); }
}

const sfx = new SoundFX();

// State & Cached Geometry (Zero Layout Thrashing)
let baseGrid = [];
let cellElements = [];
let cellMetrics = [];
let stageWidth = 0;
let stageHeight = 0;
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
let animationToken = 0;

// DOM Cache
const gridStageEl = document.getElementById("grid-stage");
const boardEl = document.getElementById("grid-board");
const pathSvgEl = document.getElementById("path-svg");
const fxLayerEl = document.getElementById("fx-layer");
const robotActorEl = document.getElementById("robot-actor");
const colLabelsEl = document.getElementById("col-labels");
const rowLabelsEl = document.getElementById("row-labels");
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
const soundToggleBtn = document.getElementById("sound-toggle");
const themeToggleBtn = document.getElementById("theme-toggle");
const comparePanelEl = document.getElementById("compare-panel");

let robotEyesEl = null;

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

  document.addEventListener("mouseup", () => { isPainting = false; });

  // Measure layout geometry ONLY when container resizes — zero reflows during animation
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
  stageWidth = stageRect.width;
  stageHeight = stageRect.height;
  pathSvgEl.setAttribute("viewBox", `0 0 ${stageWidth} ${stageHeight}`);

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
    drawLine(manualTrail, "beam-ucs", 0);
  }
}

function spawnParticles(r, c, color, count = 8) {
  if (!cellMetrics.length) return;
  const m = cellMetrics[r][c];
  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    p.className = "particle";
    const angle = (Math.PI * 2 * i) / count;
    const dist = 16 + Math.random() * 18;
    p.style.left = `${m.cx}px`;
    p.style.top = `${m.cy}px`;
    p.style.background = color;
    p.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
    p.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
    fxLayerEl.appendChild(p);
    setTimeout(() => p.remove(), 500);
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
  setTimeout(() => el.remove(), 680);
}

function cloneGrid(grid) {
  return grid.map((row) => [...row]);
}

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

function setControlsDisabled(disabled) {
  solveBtn.disabled = disabled;
  compareBtn.disabled = disabled;
  hintBtn.disabled = disabled;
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
    pathStripEl.textContent = "Ready — move with arrow keys or run solver";
  } else {
    pathStripEl.textContent = actionHistory.map((a) => DIR_ARROW[a] || a).join(" ");
    pathStripEl.scrollLeft = pathStripEl.scrollWidth;
  }
}

// Full grid sync — ONLY called on reset, preset load, or map edit
function renderFullGrid() {
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      const val = baseGrid[r][c];
      const cellEl = cellElements[r][c];
      cellEl.className = "cell";
      if (val === "~") cellEl.classList.add("mud");
      if (val === "#") cellEl.classList.add("wall");

      if (val === "C") {
        cellEl.innerHTML = `<div class="coin-wrap">${COIN_SVG}</div>`;
      } else if (val === "S") {
        cellEl.innerHTML = `<div class="start-pad">START</div>`;
      } else if (val === "~") {
        cellEl.innerHTML = `<span class="mud-tag">3×</span>`;
      } else {
        cellEl.innerHTML = "";
      }
    }
  }
  placeRobot(true);
  redrawSvgPaths();
  updateHUD();
}

function resetRunState(message = "Ready. Move manually or click Compare BFS / UCS.") {
  animationToken++;
  setControlsDisabled(false);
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
  if (solveBtn.disabled) return;
  const currentVal = baseGrid[r][c];

  if (selectedTool === "S") {
    const old = findStartPosition(baseGrid);
    baseGrid[old.row][old.col] = ".";
    baseGrid[r][c] = "S";
    resetRunState("Start position updated.");
    return;
  }

  if (currentVal === "S") {
    sfx.err();
    setStatus("Select 'Start' brush to move the starting pad.", "error");
    return;
  }

  if (selectedTool === "C" && currentVal !== "C" && countTotalCoins(baseGrid) >= MAX_COINS) {
    sfx.err();
    setStatus(`Max ${MAX_COINS} coins allowed to keep state-space search instant.`, "error");
    return;
  }

  if (baseGrid[r][c] === selectedTool) return;
  baseGrid[r][c] = selectedTool;
  resetRunState("Map edited.");
}

function moveRobotManually(dr, dc, forcedLabel = null) {
  const newR = robotPos.row + dr;
  const newC = robotPos.col + dc;
  if (newR < 0 || newR >= GRID_SIZE || newC < 0 || newC >= GRID_SIZE) return;
  if (baseGrid[newR][newC] === "#") {
    sfx.err();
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

  if (isMud) spawnPopup(newR, newC, "-3 MUD", "mud");

  const key = `${newR},${newC}`;
  if (baseGrid[newR][newC] === "C" && !collectedCoins.has(key)) {
    collectedCoins.add(key);
    cellElements[newR][newC].classList.add("collected");
    sfx.coin();
    spawnParticles(newR, newC, "#E5B33C", 9);
    spawnPopup(newR, newC, "+$ COIN", "coin");
  } else {
    sfx.step(isMud);
  }

  placeRobot(false, dr, dc);
  redrawSvgPaths();
  updateHUD();

  const totalCoins = countTotalCoins(baseGrid);
  if (totalCoins > 0 && collectedCoins.size === totalCoins) {
    sfx.win();
    spawnParticles(newR, newC, "#18B87A", 14);
    setStatus(`Cleared manually in ${stepsTaken} steps (Cost ${totalCost}). Compare with AI!`, "success");
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Fast batched wavefront animation — always crisp and under ~500ms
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

  const stepDelay = Math.max(8, Math.floor(delay * 0.35));
  const batchSize = uniqueTiles.length > 35 ? 2 : 1;
  for (let i = 0; i < uniqueTiles.length; i += batchSize) {
    if (token !== animationToken) return;
    for (let j = i; j < Math.min(i + batchSize, uniqueTiles.length); j++) {
      const [r, c] = uniqueTiles[j];
      cellElements[r][c].classList.add("visited");
    }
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
        if (isMud) spawnPopup(r, c, "-3", "mud");
        if (grabbedCoin) {
          sfx.coin();
          spawnParticles(r, c, "#E5B33C", 9);
          spawnPopup(r, c, "+$", "coin");
        } else {
          sfx.step(isMud);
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
    sfx.err();
    setStatus("Place at least 1 coin on the grid first.", "error");
    return;
  }

  resetRunState();
  manualTrail = [];
  const token = ++animationToken;
  setControlsDisabled(true);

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
      sfx.err();
      setStatus(data.error || "Solver error.", "error");
      return;
    }

    expandedCount = data.expanded_count;
    updateHUD();

    await animateWavefront(data.visited_order, delay, token);
    if (token !== animationToken) return;

    if (!data.found) {
      sfx.err();
      setStatus(`${algorithm}: No valid path to collect all coins.`, "error");
      return;
    }

    const coordsArr = algorithm === "BFS" ? bfsPathCoords : ucsPathCoords;
    const pClass = algorithm === "BFS" ? "path-bfs" : "path-ucs";
    await animateRobotPath(data.path, data.actions, coordsArr, pClass, delay, token);
    if (token !== animationToken) return;

    sfx.win();
    spawnParticles(robotPos.row, robotPos.col, "#18B87A", 14);
    setStatus(`${algorithm} finished — ${stepsTaken} steps, Cost ${data.total_cost}, ${data.expanded_count} nodes.`, "success");
  } catch (_) {
    sfx.err();
    setStatus("Cannot connect to Flask server.", "error");
  } finally {
    if (token === animationToken) setControlsDisabled(false);
  }
}

async function runCompareMode() {
  if (countTotalCoins(baseGrid) === 0) {
    sfx.err();
    setStatus("Place at least 1 coin to compare BFS vs UCS.", "error");
    return;
  }

  resetRunState();
  manualTrail = [];
  const token = ++animationToken;
  setControlsDisabled(true);

  const delay = Number(speedSelect.value);
  algoBadgeEl.textContent = "BFS vs UCS";
  setStatus("Computing BFS and UCS paths simultaneously...", "info");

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
      sfx.err();
      setStatus(bfsData.error || ucsData.error || "Comparison error.", "error");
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
      sfx.err();
      setStatus("Coins are unreachable.", "error");
      return;
    }

    const saved = bfsData.total_cost - ucsData.total_cost;
    verdictEl.textContent =
      saved > 0
        ? `UCS saves ${saved} terrain cost by detouring around mud`
        : "Tie — both algorithms found equal-cost optimal routes";

    // Draw dashed BFS route first
    bfsPathCoords = bfsData.path;
    expandedCount = ucsData.expanded_count;
    redrawSvgPaths();
    updateHUD();

    if (delay > 0) await sleep(140);
    await animateRobotPath(ucsData.path, ucsData.actions, ucsPathCoords, "path-ucs", delay, token);
    if (token !== animationToken) return;

    sfx.win();
    spawnParticles(robotPos.row, robotPos.col, "#18B87A", 14);
    setStatus(`BFS (dashed orange): Cost ${bfsData.total_cost} | UCS (solid emerald): Cost ${ucsData.total_cost}.`, "success");
  } catch (_) {
    sfx.err();
    setStatus("Cannot connect to Flask server.", "error");
  } finally {
    if (token === animationToken) setControlsDisabled(false);
  }
}

async function requestSingleHint() {
  const totalCoins = countTotalCoins(baseGrid);
  if (totalCoins === 0 || collectedCoins.size === totalCoins) {
    setStatus("All coins are already collected.", "info");
    return;
  }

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
      sfx.err();
      setStatus(data.error || "No reachable path from current position.", "error");
      return;
    }

    const [nr, nc] = data.path[1];
    moveRobotManually(nr - robotPos.row, nc - robotPos.col, data.actions[0]);
    if (collectedCoins.size < totalCoins) {
      setStatus(`Hint (${algorithm}): Stepped ${data.actions[0]}.`, "info");
    }
  } catch (_) {
    sfx.err();
    setStatus("Hint request failed.", "error");
  }
}

// Event Listeners
document.querySelectorAll("[data-preset]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    loadPreset(btn.dataset.preset);
  });
});

document.querySelectorAll("[data-tool]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-tool]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedTool = btn.dataset.tool;
  });
});

soundToggleBtn.addEventListener("click", () => {
  sfx.enabled = !sfx.enabled;
  soundToggleBtn.textContent = sfx.enabled ? "🔊" : "🔇";
});

themeToggleBtn.addEventListener("click", () => {
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  themeToggleBtn.textContent = next === "dark" ? "☀" : "☾";
});

document.addEventListener("keydown", (event) => {
  if (solveBtn.disabled) return;
  const map = {
    ArrowUp: [-1, 0], w: [-1, 0], W: [-1, 0],
    ArrowDown: [1, 0], s: [1, 0], S: [1, 0],
    ArrowLeft: [0, -1], a: [0, -1], A: [0, -1],
    ArrowRight: [0, 1], d: [0, 1], D: [0, 1],
  };
  if (map[event.key]) {
    event.preventDefault();
    const [dr, dc] = map[event.key];
    moveRobotManually(dr, dc);
  }
});

solveBtn.addEventListener("click", runAISolver);
compareBtn.addEventListener("click", runCompareMode);
hintBtn.addEventListener("click", requestSingleHint);
resetBtn.addEventListener("click", () => resetRunState());

initArenaDOM();
measureGridMetrics();
loadPreset("mud_trap");
