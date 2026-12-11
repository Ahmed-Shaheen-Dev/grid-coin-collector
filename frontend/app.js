const GRID_SIZE = 8;
const MAX_COINS = 5;

const ROBOT_SVG = `
<svg viewBox="0 0 64 64" width="100%" height="100%" fill="none">
  <defs>
    <linearGradient id="botBody" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#60a5fa"/>
      <stop offset="100%" stop-color="#1d4ed8"/>
    </linearGradient>
  </defs>
  <line x1="32" y1="6" x2="32" y2="15" stroke="#93c5fd" stroke-width="3" stroke-linecap="round"/>
  <circle cx="32" cy="5" r="3.5" fill="#38bdf8"/>
  <rect x="12" y="15" width="40" height="36" rx="11" fill="url(#botBody)" stroke="#bfdbfe" stroke-width="2.5"/>
  <rect x="18" y="23" width="28" height="15" rx="6" fill="#090d16"/>
  <circle cx="25.5" cy="30.5" r="3.5" fill="#38bdf8"/>
  <circle cx="38.5" cy="30.5" r="3.5" fill="#38bdf8"/>
  <rect x="24" y="43" width="16" height="3" rx="1.5" fill="#93c5fd" opacity="0.85"/>
  <rect x="7" y="26" width="4" height="12" rx="2" fill="#3b82f6"/>
  <rect x="53" y="26" width="4" height="12" rx="2" fill="#3b82f6"/>
</svg>`;

const COIN_SVG = `
<svg viewBox="0 0 40 40" width="100%" height="100%">
  <defs>
    <radialGradient id="coinGrad" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="55%" stop-color="#facc15"/>
      <stop offset="100%" stop-color="#ca8a04"/>
    </radialGradient>
  </defs>
  <circle cx="20" cy="20" r="16" fill="url(#coinGrad)" stroke="#fef9c3" stroke-width="2"/>
  <circle cx="20" cy="20" r="11.5" fill="none" stroke="#a16207" stroke-width="1.2" opacity="0.55"/>
  <text x="20" y="25.5" text-anchor="middle" font-family="Segoe UI, sans-serif" font-weight="800" font-size="16" fill="#713f12">$</text>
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

let baseGrid = [];
let cellElements = [];
let robotPos = { row: 0, col: 0 };
let collectedCoins = new Set();
let visitedCells = new Set();
let pathCells = new Set();
let actionHistory = [];
let stepsTaken = 0;
let totalCost = 0;
let expandedCount = "-";
let selectedTool = "C";
let isPainting = false;
let animationToken = 0;

const boardEl = document.getElementById("grid-board");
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
const algorithmSelect = document.getElementById("algorithm-select");
const speedSelect = document.getElementById("speed-select");
const solveBtn = document.getElementById("solve-btn");
const hintBtn = document.getElementById("hint-btn");
const resetBtn = document.getElementById("reset-btn");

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
  statusBannerEl.textContent = message;
  statusBannerEl.className = `status-banner ${type}`;
}

function setControlsDisabled(disabled) {
  solveBtn.disabled = disabled;
  hintBtn.disabled = disabled;
}

function updateRobotPosition() {
  const stepPercent = 100 / GRID_SIZE;
  robotActorEl.style.left = `calc(6px + ${robotPos.col} * ((100% - 12px) / 8))`;
  robotActorEl.style.top = `calc(6px + ${robotPos.row} * ((100% - 12px) / 8))`;
}

function render() {
  const totalCoins = countTotalCoins(baseGrid);

  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      const cellVal = baseGrid[r][c];
      const key = `${r},${c}`;
      const cellEl = cellElements[r][c];

      cellEl.classList.toggle("mud", cellVal === "~");
      cellEl.classList.toggle("wall", cellVal === "#");
      cellEl.classList.toggle("visited", visitedCells.has(key));
      cellEl.classList.toggle("path", pathCells.has(key));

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

  updateRobotPosition();

  coinLimitBadge.textContent = `Coins: ${totalCoins} / ${MAX_COINS}`;
  statCoinsEl.textContent = `${collectedCoins.size} / ${totalCoins}`;
  statStepsEl.textContent = String(stepsTaken);
  statCostEl.textContent = String(totalCost);
  statExpandedEl.textContent = String(expandedCount);
  pathStripEl.textContent =
    actionHistory.length > 0 ? `Path: ${actionHistory.join(" → ")}` : "Path: Ready";
}

function resetRunState(message = "Ready. Use arrow keys to play or click Run AI Solver.") {
  animationToken++;
  setControlsDisabled(false);
  robotPos = findStartPosition(baseGrid);
  collectedCoins.clear();
  visitedCells.clear();
  pathCells.clear();
  actionHistory = [];
  stepsTaken = 0;
  totalCost = 0;
  expandedCount = "-";
  setStatus(message, "info");
  render();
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
    setStatus("Select the 'Start' tool first to relocate the starting pad.", "error");
    return;
  }

  if (selectedTool === "C") {
    if (currentVal !== "C" && countTotalCoins(baseGrid) >= MAX_COINS) {
      setStatus(`Limit reached: maximum ${MAX_COINS} coins allowed per arena.`, "error");
      return;
    }
  }

  if (baseGrid[r][c] === selectedTool) return;
  baseGrid[r][c] = selectedTool;
  resetRunState("Arena updated.");
}

function moveRobotManually(dr, dc, actionLabel = null) {
  const newR = robotPos.row + dr;
  const newC = robotPos.col + dc;

  if (newR < 0 || newR >= GRID_SIZE || newC < 0 || newC >= GRID_SIZE) return;
  if (baseGrid[newR][newC] === "#") return;

  const dirName =
    actionLabel ||
    (dr === -1 ? "UP" : dr === 1 ? "DOWN" : dc === -1 ? "LEFT" : "RIGHT");

  robotPos = { row: newR, col: newC };
  stepsTaken += 1;
  totalCost += baseGrid[newR][newC] === "~" ? 3 : 1;
  actionHistory.push(dirName);

  const key = `${newR},${newC}`;
  if (baseGrid[newR][newC] === "C" && !collectedCoins.has(key)) {
    collectedCoins.add(key);
  }

  render();

  const totalCoins = countTotalCoins(baseGrid);
  if (totalCoins > 0 && collectedCoins.size === totalCoins) {
    setStatus(
      `Stage cleared in ${stepsTaken} steps (Cost: ${totalCost})! Compare your run with AI.`,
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
    setStatus("Place at least 1 coin on the grid before running the solver.", "error");
    return;
  }

  resetRunState();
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
      setStatus(data.error || "Backend solver error.", "error");
      setControlsDisabled(false);
      return;
    }

    expandedCount = data.expanded_count;

    for (const [r, c] of data.visited_order) {
      if (currentToken !== animationToken) return;
      visitedCells.add(`${r},${c}`);
      render();
      await sleep(Math.max(12, Math.floor(delay / 2.2)));
    }

    if (!data.found) {
      setStatus(`${algorithm}: No valid path exists to reach all coins!`, "error");
      setControlsDisabled(false);
      return;
    }

    for (let i = 0; i < data.path.length; i++) {
      if (currentToken !== animationToken) return;
      const [r, c] = data.path[i];
      pathCells.add(`${r},${c}`);
      robotPos = { row: r, col: c };

      if (i > 0) {
        stepsTaken = i;
        totalCost += baseGrid[r][c] === "~" ? 3 : 1;
        actionHistory.push(data.actions[i - 1]);
      }

      if (baseGrid[r][c] === "C") {
        collectedCoins.add(`${r},${c}`);
      }

      render();
      await sleep(delay);
    }

    setStatus(
      `${algorithm} complete — Steps: ${stepsTaken} | Cost: ${data.total_cost} | Expanded Nodes: ${data.expanded_count}`,
      "success"
    );
  } catch (err) {
    setStatus("Cannot reach Flask server. Make sure python backend\\app.py is running.", "error");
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
      setStatus(data.error || "No reachable path to remaining coins from here!", "error");
      return;
    }

    const [nextR, nextC] = data.path[1];
    const nextAction = data.actions[0];
    pathCells.add(`${nextR},${nextC}`);
    moveRobotManually(nextR - robotPos.row, nextC - robotPos.col, nextAction);

    if (collectedCoins.size < totalCoins) {
      setStatus(`Hint (${algorithm}): Stepped ${nextAction}.`, "info");
    }
  } catch (err) {
    setStatus("Failed to fetch hint from server.", "error");
  }
}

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
hintBtn.addEventListener("click", requestSingleHint);
resetBtn.addEventListener("click", () => resetRunState());

initArenaDOM();
loadPreset("mud_trap");
