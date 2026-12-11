const GRID_SIZE = 8;
const MAX_COINS = 5;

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
let robotPos = { row: 0, col: 0 };
let collectedCoins = new Set();
let visitedCells = new Set();
let pathCells = new Set();
let stepsTaken = 0;
let totalCost = 0;
let expandedCount = "-";
let selectedTool = "C";
let animationToken = 0;

const boardEl = document.getElementById("grid-board");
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

function resetRunState(message = "Ready! Move with arrow keys or run an AI algorithm.") {
  animationToken++;
  setControlsDisabled(false);
  robotPos = findStartPosition(baseGrid);
  collectedCoins.clear();
  visitedCells.clear();
  pathCells.clear();
  stepsTaken = 0;
  totalCost = 0;
  expandedCount = "-";
  setStatus(message, "info");
  render();
}

function loadPreset(presetKey) {
  baseGrid = cloneGrid(PRESETS[presetKey]);
  resetRunState(`Loaded preset map: ${presetKey.replace("_", " ")}.`);
}

function setControlsDisabled(disabled) {
  solveBtn.disabled = disabled;
  hintBtn.disabled = disabled;
}

function render() {
  boardEl.innerHTML = "";
  const totalCoins = countTotalCoins(baseGrid);

  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      const cellVal = baseGrid[r][c];
      const key = `${r},${c}`;
      const cellEl = document.createElement("div");
      cellEl.className = "cell";

      if (cellVal === "~") cellEl.classList.add("mud");
      if (cellVal === "#") cellEl.classList.add("wall");
      if (visitedCells.has(key)) cellEl.classList.add("visited");
      if (pathCells.has(key)) cellEl.classList.add("path");

      const isRobotHere = robotPos.row === r && robotPos.col === c;
      if (isRobotHere) {
        cellEl.classList.add("robot");
        cellEl.textContent = "🤖";
      } else if (cellVal === "C" && !collectedCoins.has(key)) {
        cellEl.innerHTML = '<span class="coin-token">$</span>';
      } else if (cellVal === "S") {
        cellEl.textContent = "🚩";
      }

      cellEl.addEventListener("click", () => handleCellClick(r, c));
      boardEl.appendChild(cellEl);
    }
  }

  coinLimitBadge.textContent = `Coins: ${totalCoins} / ${MAX_COINS}`;
  statCoinsEl.textContent = `${collectedCoins.size} / ${totalCoins}`;
  statStepsEl.textContent = String(stepsTaken);
  statCostEl.textContent = String(totalCost);
  statExpandedEl.textContent = String(expandedCount);
}

function handleCellClick(r, c) {
  const currentVal = baseGrid[r][c];

  if (selectedTool === "S") {
    const oldStart = findStartPosition(baseGrid);
    baseGrid[oldStart.row][oldStart.col] = ".";
    baseGrid[r][c] = "S";
    resetRunState("Updated robot starting position.");
    return;
  }

  if (currentVal === "S") {
    setStatus("Select the 'Start' tool to move the robot's starting flag first.", "error");
    return;
  }

  if (selectedTool === "C") {
    if (currentVal !== "C" && countTotalCoins(baseGrid) >= MAX_COINS) {
      setStatus(`Maximum ${MAX_COINS} coins allowed to prevent state-space explosion.`, "error");
      return;
    }
  }

  baseGrid[r][c] = selectedTool;
  resetRunState("Map updated.");
}

function moveRobotManually(dr, dc) {
  const newR = robotPos.row + dr;
  const newC = robotPos.col + dc;

  if (newR < 0 || newR >= GRID_SIZE || newC < 0 || newC >= GRID_SIZE) return;
  if (baseGrid[newR][newC] === "#") return;

  robotPos = { row: newR, col: newC };
  stepsTaken += 1;
  totalCost += baseGrid[newR][newC] === "~" ? 3 : 1;

  const key = `${newR},${newC}`;
  if (baseGrid[newR][newC] === "C" && !collectedCoins.has(key)) {
    collectedCoins.add(key);
  }

  render();

  const totalCoins = countTotalCoins(baseGrid);
  if (totalCoins > 0 && collectedCoins.size === totalCoins) {
    setStatus(
      `Victory! You collected all coins in ${stepsTaken} steps (Total Cost: ${totalCost}). Now test how AI solves it!`,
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
    setStatus("Place at least 1 coin on the grid before running the AI solver.", "error");
    return;
  }

  resetRunState();
  const currentToken = ++animationToken;
  setControlsDisabled(true);

  const algorithm = algorithmSelect.value;
  const delay = Number(speedSelect.value);
  setStatus(`Running ${algorithm} search on backend...`, "info");

  try {
    const response = await fetch("/api/solve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ grid: baseGrid, algorithm }),
    });

    const data = await response.json();
    if (currentToken !== animationToken) return;

    if (!response.ok) {
      setStatus(data.error || "Server error while solving.", "error");
      setControlsDisabled(false);
      return;
    }

    expandedCount = data.expanded_count;

    for (const [r, c] of data.visited_order) {
      if (currentToken !== animationToken) return;
      visitedCells.add(`${r},${c}`);
      render();
      await sleep(Math.max(10, Math.floor(delay / 2)));
    }

    if (!data.found) {
      setStatus(`${algorithm} finished: No valid path exists to reach all coins!`, "error");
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
      }

      if (baseGrid[r][c] === "C") {
        collectedCoins.add(`${r},${c}`);
      }

      render();
      await sleep(delay);
    }

    setStatus(
      `${algorithm} solved! Steps: ${stepsTaken} | Total Cost: ${data.total_cost} | Expanded Nodes: ${data.expanded_count}`,
      "success"
    );
  } catch (err) {
    setStatus("Failed to connect to Python Flask server.", "error");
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
    moveRobotManually(nextR - robotPos.row, nextC - robotPos.col);

    if (collectedCoins.size < totalCoins) {
      setStatus(`Hint (${algorithm}): Moved ${nextAction}.`, "info");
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

loadPreset("mud_trap");

