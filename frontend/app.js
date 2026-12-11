const GRID_SIZE = 8;
const MAX_COINS = 5;

const ROBOT_SVG = `
<svg viewBox="0 0 64 64" width="100%" height="100%" fill="none">
  <defs>
    <linearGradient id="botShell" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="50%" stop-color="#2563eb"/>
      <stop offset="100%" stop-color="#1e3a8a"/>
    </linearGradient>
    <radialGradient id="thrusterGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse class="robot-thruster" cx="32" cy="57" rx="14" ry="4.5" fill="url(#thrusterGlow)"/>
  <line x1="32" y1="6" x2="32" y2="14" stroke="#7dd3fc" stroke-width="2.8" stroke-linecap="round"/>
  <circle cx="32" cy="5.5" r="3.2" fill="#38bdf8"/>
  <rect x="12" y="14" width="40" height="36" rx="12" fill="url(#botShell)" stroke="#bae6fd" stroke-width="2.2"/>
  <rect x="17" y="21" width="30" height="16" rx="6.5" fill="#050811" stroke="#1e40af" stroke-width="1.2"/>
  <g class="robot-eyes" id="robot-eyes">
    <circle cx="25.5" cy="29" r="3.6" fill="#38bdf8"/>
    <circle cx="38.5" cy="29" r="3.6" fill="#38bdf8"/>
    <circle cx="26.6" cy="27.8" r="1.2" fill="#ffffff"/>
    <circle cx="39.6" cy="27.8" r="1.2" fill="#ffffff"/>
  </g>
  <rect x="23" y="42" width="18" height="3" rx="1.5" fill="#7dd3fc" opacity="0.85"/>
  <rect x="6.5" y="24" width="4.5" height="13" rx="2.2" fill="#38bdf8"/>
  <rect x="53" y="24" width="4.5" height="13" rx="2.2" fill="#38bdf8"/>
</svg>`;

const COIN_SVG = `
<svg viewBox="0 0 44 44" width="100%" height="100%">
  <defs>
    <radialGradient id="coinGold" cx="32%" cy="28%" r="72%">
      <stop offset="0%" stop-color="#fef9c3"/>
      <stop offset="45%" stop-color="#facc15"/>
      <stop offset="100%" stop-color="#b45309"/>
    </radialGradient>
  </defs>
  <circle cx="22" cy="22" r="18" fill="url(#coinGold)" stroke="#fef08a" stroke-width="2"/>
  <circle cx="22" cy="22" r="13" fill="none" stroke="#92400e" stroke-width="1.3" stroke-dasharray="3 2" opacity="0.65"/>
  <text x="22" y="28" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="800" font-size="18" fill="#713f12">$</text>
</svg>`;

const PRESETS = {
  mud_trap: [
    ["#", "#", "#", "#", "#", "#", "#", "#"],
    ["#", "S", "~", "~", "~", "~", "C", "#"],
    ["#", ".", "#", "#", "#", "#", ".", "#"],
    ["#", ".", ".", ".", ".", ".", ".", "#"],
    ["#", ".", "#", "#", "#", "#", ".", "#"],
    ["#", ".", ".", ".", ".", ".", "C", "#"],
    ["#", "#", "#", "#", "#", "#", "#", "#"],
    ["#", "#", "#", "#", "#", "#", "#", "#"],
  ],
  dead_ends: [
    ["#", "#", "#", "#", "#", "#", "#", "#"],
    ["#", "S", ".", ".", "#", "C", ".", "#"],
    ["#", "#", "#", ".", "#", ".", "#", "#"],
    ["#", "C", ".", ".", ".", ".", ".", "#"],
    ["#", "#", "#", ".", "#", "#", ".", "#"],
    ["#", ".", ".", ".", "#", "C", ".", "#"],
    ["#", ".", "#", "#", "#", "#", "#", "#"],
    ["#", "#", "#", "#", "#", "#", "#", "#"],
  ],
  maze_5: [
    ["S", ".", ".", "#", "C", ".", ".", "."],
    [".", "#", ".", "#", "~", "~", "#", "."],
    [".", "#", "C", ".", ".", ".", "#", "."],
    [".", "#", "#", "#", "~", ".", ".", "."],
    [".", ".", ".", "~", "~", ".", "#", "C"],
    ["#", "#", ".", "#", ".", ".", "#", "."],
    ["C", ".", ".", "#", ".", "~", ".", "."],
    [".", "#", ".", ".", ".", ".", "#", "C"],
  ],
  empty: Array.from({ length: GRID_SIZE }, (_, r) =>
    Array.from({ length: GRID_SIZE }, (__, c) => (r === 0 && c === 0 ? "S" : "."))
  ),
};

// Synthesized Web Audio SFX Engine (zero external audio files needed)
class SoundFX {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  ensureCtx() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    return this.ctx;
  }

  tone(freq, duration, type = "sine", gainVal = 0.06, delay = 0) {
    try {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime + delay;
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch (_) {}
  }

  step(isMud) {
    if (isMud) {
      this.tone(130, 0.09, "triangle", 0.07);
    } else {
      this.tone(320, 0.05, "sine", 0.035);
    }
  }

  scan(ratio) {
    this.tone(260 + ratio * 380, 0.035, "sine", 0.018);
  }

  coin() {
    this.tone(880, 0.09, "sine", 0.07, 0);
    this.tone(1318, 0.14, "sine", 0.07, 0.06);
  }

  victory() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      this.tone(f, 0.22, "triangle", 0.07, idx * 0.08);
    });
  }

  error() {
    this.tone(180, 0.12, "sawtooth", 0.05, 0);
    this.tone(140, 0.14, "sawtooth", 0.05, 0.1);
  }
}

const sfx = new SoundFX();

// State
let baseGrid = [];
let cellElements = [];
let robotPos = { row: 0, col: 0 };
let collectedCoins = new Set();
let visitedHeat = new Map();
let ucsPathCoords = [];
let bfsPathCoords = [];
let manualTrail = [];
let actionHistory = [];
let stepsTaken = 0;
let totalCost = 0;
let expandedCount = "-";
let selectedTool = "C";
let isPainting = false;
let animationToken = 0;

// DOM Elements
const gridStageEl = document.getElementById("grid-stage");
const boardEl = document.getElementById("grid-board");
const pathSvgEl = document.getElementById("path-svg");
const fxLayerEl = document.getElementById("fx-layer");
const robotActorEl = document.getElementById("robot-actor");
const colLabelsEl = document.getElementById("col-labels");
const rowLabelsEl = document.getElementById("row-labels");
const pathStripEl = document.getElementById("path-strip");
const coinLimitBadge = document.getElementById("coin-limit-badge");
const statCoinsEl = document.getElementById("stat-coins");
const statStepsEl = document.getElementById("stat-steps");
const statCostEl = document.getElementById("stat-cost");
const statExpandedEl = document.getElementById("stat-expanded");
const statusBannerEl = document.getElementById("status-banner");
const statusTextEl = document.getElementById("status-text");
const algorithmSelect = document.getElementById("algorithm-select");
const speedSelect = document.getElementById("speed-select");
const solveBtn = document.getElementById("solve-btn");
const compareBtn = document.getElementById("compare-btn");
const hintBtn = document.getElementById("hint-btn");
const resetBtn = document.getElementById("reset-btn");
const soundToggleBtn = document.getElementById("sound-toggle");
const comparePanelEl = document.getElementById("compare-panel");

function initArenaDOM() {
  colLabelsEl.innerHTML = "";
  rowLabelsEl.innerHTML = "";
  boardEl.innerHTML = "";
  cellElements = [];

  for (let i = 0; i < GRID_SIZE; i++) {
    const colSpan = document.createElement("span");
    colSpan.textContent = String(i);
    colLabelsEl.appendChild(colSpan);

    const rowSpan = document.createElement("span");
    rowSpan.textContent = String(i);
    rowLabelsEl.appendChild(rowSpan);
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
        if (isPainting && selectedTool !== "S") {
          applyToolToCell(r, c);
        }
      });
      boardEl.appendChild(cellEl);
      rowArr.push(cellEl);
    }
    cellElements.push(rowArr);
  }

  robotActorEl.innerHTML = ROBOT_SVG;

  document.addEventListener("mouseup", () => {
    isPainting = false;
  });

  window.addEventListener("resize", () => {
    updateRobotPosition(true);
    redrawSvgPaths();
  });
}

function getCellGeometry(r, c) {
  const stageRect = gridStageEl.getBoundingClientRect();
  const cellRect = cellElements[r][c].getBoundingClientRect();
  return {
    left: cellRect.left - stageRect.left,
    top: cellRect.top - stageRect.top,
    width: cellRect.width,
    height: cellRect.height,
    cx: cellRect.left - stageRect.left + cellRect.width / 2,
    cy: cellRect.top - stageRect.top + cellRect.height / 2,
    stageW: stageRect.width,
    stageH: stageRect.height,
  };
}

function updateRobotPosition(instant = false, dr = 0, dc = 0) {
  if (!cellElements.length) return;
  const geom = getCellGeometry(robotPos.row, robotPos.col);
  if (geom.width === 0) return;

  robotActorEl.classList.toggle("instant", instant);
  robotActorEl.style.width = `${geom.width}px`;
  robotActorEl.style.height = `${geom.height}px`;
  robotActorEl.style.transform = `translate3d(${geom.left}px, ${geom.top}px, 0)`;

  const eyesEl = document.getElementById("robot-eyes");
  if (eyesEl) {
    eyesEl.style.transform = `translate(${dc * 3}px, ${dr * 2.5}px)`;
  }
}

function spawnParticles(r, c, color = "#facc15", count = 14) {
  const geom = getCellGeometry(r, c);
  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    p.className = "particle";
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const dist = 18 + Math.random() * 28;
    p.style.left = `${geom.cx}px`;
    p.style.top = `${geom.cy}px`;
    p.style.background = color;
    p.style.boxShadow = `0 0 8px ${color}`;
    p.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
    p.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
    fxLayerEl.appendChild(p);
    setTimeout(() => p.remove(), 700);
  }
}

function spawnPopup(r, c, text, kind = "coin") {
  const geom = getCellGeometry(r, c);
  const el = document.createElement("div");
  el.className = `float-popup ${kind}`;
  el.textContent = text;
  el.style.left = `${geom.cx}px`;
  el.style.top = `${geom.cy}px`;
  fxLayerEl.appendChild(el);
  setTimeout(() => el.remove(), 820);
}

function redrawSvgPaths() {
  if (!cellElements.length) return;
  const stageRect = gridStageEl.getBoundingClientRect();
  if (stageRect.width === 0) return;

  pathSvgEl.setAttribute("viewBox", `0 0 ${stageRect.width} ${stageRect.height}`);
  pathSvgEl.innerHTML = "";

  const bothActive = bfsPathCoords.length > 1 && ucsPathCoords.length > 1;
  const bfsOffset = bothActive ? -4 : 0;
  const ucsOffset = bothActive ? 4 : 0;

  const drawPolyline = (coords, classNames, offset) => {
    if (coords.length < 2) return;
    const pts = coords
      .map(([r, c]) => {
        const g = getCellGeometry(r, c);
        return `${(g.cx + offset).toFixed(1)},${(g.cy + offset).toFixed(1)}`;
      })
      .join(" ");

    for (const cls of classNames) {
      const poly = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
      poly.setAttribute("points", pts);
      poly.setAttribute("class", cls);
      pathSvgEl.appendChild(poly);
    }
  };

  drawPolyline(bfsPathCoords, ["beam-bfs"], bfsOffset);
  drawPolyline(ucsPathCoords, ["beam-ucs", "beam-ucs-flow"], ucsOffset);
  if (!bothActive && bfsPathCoords.length === 0 && ucsPathCoords.length === 0) {
    drawPolyline(manualTrail, ["beam-ucs", "beam-ucs-flow"], 0);
  }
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
  statusBannerEl.className = `status-banner ${type}`;
}

function setControlsDisabled(disabled) {
  solveBtn.disabled = disabled;
  compareBtn.disabled = disabled;
  hintBtn.disabled = disabled;
}

function render(instantRobot = false, dr = 0, dc = 0) {
  const totalCoins = countTotalCoins(baseGrid);
  const ucsSet = new Set(ucsPathCoords.map(([r, c]) => `${r},${c}`));
  const bfsSet = new Set(bfsPathCoords.map(([r, c]) => `${r},${c}`));

  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      const cellVal = baseGrid[r][c];
      const key = `${r},${c}`;
      const cellEl = cellElements[r][c];

      cellEl.classList.toggle("mud", cellVal === "~");
      cellEl.classList.toggle("wall", cellVal === "#");
      cellEl.classList.toggle("path-ucs", ucsSet.has(key));
      cellEl.classList.toggle("path-bfs", bfsSet.has(key) && !ucsSet.has(key));

      if (visitedHeat.has(key)) {
        cellEl.classList.add("visited");
        const heat = visitedHeat.get(key);
        const hue = Math.round(238 - heat * 48); // Indigo -> Electric Cyan
        cellEl.style.boxShadow = `inset 0 0 0 999px hsla(${hue}, 88%, 55%, 0.28)`;
      } else {
        cellEl.classList.remove("visited");
        cellEl.style.boxShadow = "";
      }

      let desiredState = cellVal;
      if (cellVal === "C" && collectedCoins.has(key)) {
        desiredState = "C_COLLECTED";
      }

      if (cellEl.dataset.visual !== desiredState) {
        cellEl.dataset.visual = desiredState;
        if (desiredState === "C") {
          cellEl.innerHTML = `<div class="coin-wrap">${COIN_SVG}</div>`;
        } else if (desiredState === "S") {
          cellEl.innerHTML = `<div class="start-pad">START</div>`;
        } else if (desiredState === "~") {
          cellEl.innerHTML = `<span class="mud-tag">3×</span>`;
        } else {
          cellEl.innerHTML = "";
        }
      }
    }
  }

  updateRobotPosition(instantRobot, dr, dc);
  redrawSvgPaths();

  coinLimitBadge.textContent = `Coins: ${totalCoins} / ${MAX_COINS}`;
  statCoinsEl.textContent = `${collectedCoins.size} / ${totalCoins}`;
  statStepsEl.textContent = String(stepsTaken);
  statCostEl.textContent = String(totalCost);
  statExpandedEl.textContent = String(expandedCount);
  pathStripEl.textContent =
    actionHistory.length > 0
      ? `PATH (${actionHistory.length}): ${actionHistory.join(" → ")}`
      : "READY — Move with keyboard or run an AI algorithm";
}

function resetRunState(message = "Ready. Play with arrow keys or hit Compare BFS vs UCS!") {
  animationToken++;
  setControlsDisabled(false);
  robotPos = findStartPosition(baseGrid);
  collectedCoins.clear();
  visitedHeat.clear();
  ucsPathCoords = [];
  bfsPathCoords = [];
  manualTrail = [[robotPos.row, robotPos.col]];
  actionHistory = [];
  stepsTaken = 0;
  totalCost = 0;
  expandedCount = "-";
  comparePanelEl.classList.add("hidden");
  setStatus(message, "info");
  render(true);
}

function loadPreset(presetKey) {
  baseGrid = cloneGrid(PRESETS[presetKey]);
  resetRunState(`Loaded scenario: ${presetKey.replace("_", " ").toUpperCase()}.`);
}

function applyToolToCell(r, c) {
  if (solveBtn.disabled) return;
  const currentVal = baseGrid[r][c];

  if (selectedTool === "S") {
    const oldStart = findStartPosition(baseGrid);
    baseGrid[oldStart.row][oldStart.col] = ".";
    baseGrid[r][c] = "S";
    resetRunState("Updated robot starting position.");
    return;
  }

  if (currentVal === "S") {
    sfx.error();
    setStatus("Select 'Start' tool first to move the starting pad.", "error");
    return;
  }

  if (selectedTool === "C") {
    if (currentVal !== "C" && countTotalCoins(baseGrid) >= MAX_COINS) {
      sfx.error();
      setStatus(`Limit reached: max ${MAX_COINS} coins allowed to prevent state-space explosion.`, "error");
      return;
    }
  }

  if (baseGrid[r][c] === selectedTool) return;
  baseGrid[r][c] = selectedTool;
  resetRunState("Arena edited.");
}

function moveRobotManually(dr, dc, actionLabel = null) {
  const newR = robotPos.row + dr;
  const newC = robotPos.col + dc;

  if (newR < 0 || newR >= GRID_SIZE || newC < 0 || newC >= GRID_SIZE) return;
  if (baseGrid[newR][newC] === "#") {
    sfx.error();
    return;
  }

  const dirName =
    actionLabel || (dr === -1 ? "UP" : dr === 1 ? "DOWN" : dc === -1 ? "LEFT" : "RIGHT");

  robotPos = { row: newR, col: newC };
  stepsTaken += 1;
  const isMud = baseGrid[newR][newC] === "~";
  totalCost += isMud ? 3 : 1;
  actionHistory.push(dirName);
  manualTrail.push([newR, newC]);

  if (isMud) {
    spawnPopup(newR, newC, "-3 MUD", "mud");
  }

  const key = `${newR},${newC}`;
  if (baseGrid[newR][newC] === "C" && !collectedCoins.has(key)) {
    collectedCoins.add(key);
    sfx.coin();
    spawnParticles(newR, newC, "#facc15", 16);
    spawnPopup(newR, newC, "+$ COIN", "coin");
  } else {
    sfx.step(isMud);
  }

  render(false, dr, dc);

  const totalCoins = countTotalCoins(baseGrid);
  if (totalCoins > 0 && collectedCoins.size === totalCoins) {
    sfx.victory();
    spawnParticles(newR, newC, "#34d399", 24);
    setStatus(
      `Stage cleared in ${stepsTaken} steps (Cost: ${totalCost})! Click Compare BFS vs UCS to beat your score.`,
      "success"
    );
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runAISolver() {
  const totalCoins = countTotalCoins(baseGrid);
  if (totalCoins === 0) {
    sfx.error();
    setStatus("Place at least 1 coin on the grid before running AI.", "error");
    return;
  }

  resetRunState();
  manualTrail = [];
  const currentToken = ++animationToken;
  setControlsDisabled(true);

  const algorithm = algorithmSelect.value;
  const delay = Number(speedSelect.value);
  setStatus(`Running ${algorithm} search on Python backend...`, "info");

  try {
    const response = await fetch("/api/solve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ grid: baseGrid, algorithm }),
    });

    const data = await response.json();
    if (currentToken !== animationToken) return;

    if (!response.ok) {
      sfx.error();
      setStatus(data.error || "Backend solver error.", "error");
      setControlsDisabled(false);
      return;
    }

    expandedCount = data.expanded_count;

    // Phase 1: Wavefront Exploration Animation
    const totalVisited = Math.max(1, data.visited_order.length);
    for (let idx = 0; idx < data.visited_order.length; idx++) {
      if (currentToken !== animationToken) return;
      const [r, c] = data.visited_order[idx];
      visitedHeat.set(`${r},${c}`, idx / totalVisited);
      if (idx % 2 === 0) sfx.scan(idx / totalVisited);
      render(true);
      await sleep(Math.max(10, Math.floor(delay / 2.6)));
    }

    if (!data.found) {
      sfx.error();
      setStatus(`${algorithm}: No valid path exists to collect all coins!`, "error");
      setControlsDisabled(false);
      return;
    }

    // Phase 2: Smooth Robot Execution + Laser Beam
    const targetList = algorithm === "BFS" ? bfsPathCoords : ucsPathCoords;
    for (let i = 0; i < data.path.length; i++) {
      if (currentToken !== animationToken) return;
      const [r, c] = data.path[i];
      const dr = i > 0 ? r - robotPos.row : 0;
      const dc = i > 0 ? c - robotPos.col : 0;

      targetList.push([r, c]);
      robotPos = { row: r, col: c };

      if (i > 0) {
        stepsTaken = i;
        const isMud = baseGrid[r][c] === "~";
        totalCost += isMud ? 3 : 1;
        actionHistory.push(data.actions[i - 1]);
        if (isMud) spawnPopup(r, c, "-3 MUD", "mud");

        const key = `${r},${c}`;
        if (baseGrid[r][c] === "C" && !collectedCoins.has(key)) {
          collectedCoins.add(key);
          sfx.coin();
          spawnParticles(r, c, "#facc15", 16);
          spawnPopup(r, c, "+$ COIN", "coin");
        } else {
          sfx.step(isMud);
        }
      }

      render(false, dr, dc);
      await sleep(delay);
    }

    sfx.victory();
    spawnParticles(robotPos.row, robotPos.col, "#34d399", 24);
    setStatus(
      `${algorithm} solved! Steps: ${stepsTaken} | Cost: ${data.total_cost} | Expanded: ${data.expanded_count}`,
      "success"
    );
  } catch (err) {
    sfx.error();
    setStatus("Cannot reach Flask server. Run python backend\\app.py.", "error");
  } finally {
    if (currentToken === animationToken) {
      setControlsDisabled(false);
    }
  }
}

async function runCompareMode() {
  const totalCoins = countTotalCoins(baseGrid);
  if (totalCoins === 0) {
    sfx.error();
    setStatus("Place at least 1 coin to compare BFS vs UCS.", "error");
    return;
  }

  resetRunState();
  manualTrail = [];
  const currentToken = ++animationToken;
  setControlsDisabled(true);

  const delay = Number(speedSelect.value);
  setStatus("Comparing BFS (fewest steps) vs UCS (lowest cost)...", "info");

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
    if (currentToken !== animationToken) return;

    if (!bfsRes.ok || !ucsRes.ok) {
      sfx.error();
      setStatus(bfsData.error || ucsData.error || "Comparison failed.", "error");
      setControlsDisabled(false);
      return;
    }

    // Populate Comparison Matrix
    comparePanelEl.classList.remove("hidden");
    document.getElementById("cmp-bfs-steps").textContent = bfsData.found ? bfsData.actions.length : "N/A";
    document.getElementById("cmp-bfs-cost").textContent = bfsData.found ? bfsData.total_cost : "N/A";
    document.getElementById("cmp-bfs-exp").textContent = bfsData.expanded_count;

    document.getElementById("cmp-ucs-steps").textContent = ucsData.found ? ucsData.actions.length : "N/A";
    document.getElementById("cmp-ucs-cost").textContent = ucsData.found ? ucsData.total_cost : "N/A";
    document.getElementById("cmp-ucs-exp").textContent = ucsData.expanded_count;

    const verdictEl = document.getElementById("cmp-verdict");
    if (!bfsData.found || !ucsData.found) {
      verdictEl.textContent = "No valid path exists — Coins are unreachable!";
      sfx.error();
      setStatus("Comparison complete: Target coins are walled off.", "error");
      setControlsDisabled(false);
      return;
    }

    const saved = bfsData.total_cost - ucsData.total_cost;
    if (saved > 0) {
      verdictEl.textContent = `🏆 UCS wins! Saved ${saved} terrain cost by avoiding mud`;
    } else {
      verdictEl.textContent = "🤝 Tie! Both algorithms found equal-cost optimal paths";
    }

    // Overlay BFS dashed pink beam first so player sees what BFS chose
    bfsPathCoords = bfsData.path;
    expandedCount = ucsData.expanded_count;
    render(true);
    await sleep(220);

    // Animate Robot along UCS emerald optimal route
    for (let i = 0; i < ucsData.path.length; i++) {
      if (currentToken !== animationToken) return;
      const [r, c] = ucsData.path[i];
      const dr = i > 0 ? r - robotPos.row : 0;
      const dc = i > 0 ? c - robotPos.col : 0;

      ucsPathCoords.push([r, c]);
      robotPos = { row: r, col: c };

      if (i > 0) {
        stepsTaken = i;
        const isMud = baseGrid[r][c] === "~";
        totalCost += isMud ? 3 : 1;
        actionHistory.push(ucsData.actions[i - 1]);
        if (isMud) spawnPopup(r, c, "-3 MUD", "mud");

        const key = `${r},${c}`;
        if (baseGrid[r][c] === "C" && !collectedCoins.has(key)) {
          collectedCoins.add(key);
          sfx.coin();
          spawnParticles(r, c, "#facc15", 16);
          spawnPopup(r, c, "+$ COIN", "coin");
        } else {
          sfx.step(isMud);
        }
      }

      render(false, dr, dc);
      await sleep(delay);
    }

    sfx.victory();
    spawnParticles(robotPos.row, robotPos.col, "#34d399", 24);
    setStatus(
      `Battle complete! Pink = BFS (Cost ${bfsData.total_cost}) | Emerald = UCS (Cost ${ucsData.total_cost}).`,
      "success"
    );
  } catch (err) {
    sfx.error();
    setStatus("Cannot reach Flask server.", "error");
  } finally {
    if (currentToken === animationToken) {
      setControlsDisabled(false);
    }
  }
}

async function requestSingleHint() {
  const totalCoins = countTotalCoins(baseGrid);
  if (totalCoins === 0 || collectedCoins.size === totalCoins) {
    setStatus("All coins are already collected!", "info");
    return;
  }

  const algorithm = algorithmSelect.value;
  const collectedArray = Array.from(collectedCoins).map((key) => key.split(",").map(Number));

  try {
    const response = await fetch("/api/solve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        grid: baseGrid,
        algorithm,
        current_state: {
          row: robotPos.row,
          col: robotPos.col,
          collected_coins: collectedArray,
        },
      }),
    });

    const data = await response.json();
    if (!response.ok || !data.found || data.path.length < 2) {
      sfx.error();
      setStatus(data.error || "No reachable path to remaining coins from here!", "error");
      return;
    }

    const [nextR, nextC] = data.path[1];
    const nextAction = data.actions[0];
    moveRobotManually(nextR - robotPos.row, nextC - robotPos.col, nextAction);

    if (collectedCoins.size < totalCoins) {
      setStatus(`Hint (${algorithm}): Stepped ${nextAction}.`, "info");
    }
  } catch (err) {
    sfx.error();
    setStatus("Failed to fetch hint from server.", "error");
  }
}

// Event Wiring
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

document.addEventListener("keydown", (event) => {
  if (solveBtn.disabled) return;
  const keyMap = {
    ArrowUp: [-1, 0],
    w: [-1, 0],
    W: [-1, 0],
    ArrowDown: [1, 0],
    s: [1, 0],
    S: [1, 0],
    ArrowLeft: [0, -1],
    a: [0, -1],
    A: [0, -1],
    ArrowRight: [0, 1],
    d: [0, 1],
    D: [0, 1],
  };

  if (keyMap[event.key]) {
    event.preventDefault();
    const [dr, dc] = keyMap[event.key];
    moveRobotManually(dr, dc);
  }
});

solveBtn.addEventListener("click", runAISolver);
compareBtn.addEventListener("click", runCompareMode);
hintBtn.addEventListener("click", requestSingleHint);
resetBtn.addEventListener("click", () => resetRunState());

initArenaDOM();
loadPreset("mud_trap");
requestAnimationFrame(() => updateRobotPosition(true));
