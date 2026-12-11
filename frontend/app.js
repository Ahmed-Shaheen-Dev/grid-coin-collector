const GRID_SIZE = 8;
const MAX_COINS = 5;
const DIR_ARROW = { UP: "↑", DOWN: "↓", LEFT: "←", RIGHT: "→" };

// Precision Industrial Autonomous Rover Disc (Braun / Monument Valley Aesthetic)
function buildRoverSVG(accentColor, badgeText, badgeClass) {
  return `
    <span class="rover-tag ${badgeClass}">${badgeText}</span>
    <svg viewBox="0 0 64 64" width="100%" height="100%" fill="none">
      <circle cx="32" cy="34" r="24" fill="#0F172A" opacity="0.16"/>
      <circle cx="32" cy="32" r="23" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.2"/>
      <circle cx="32" cy="32" r="18.5" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1"/>
      <g class="rover-dial">
        <circle cx="32" cy="32" r="14" fill="#121620"/>
        <path d="M23.5 24.5 A11.5 11.5 0 0 1 40.5 24.5" stroke="${accentColor}" stroke-width="3.2" stroke-linecap="round"/>
        <polygon points="32,14 35.5,20 28.5,20" fill="${accentColor}"/>
        <circle cx="32" cy="32" r="4.8" fill="${accentColor}"/>
        <circle cx="32" cy="32" r="2" fill="#FFFFFF"/>
      </g>
    </svg>`;
}

// Faceted Golden Geometric Prism Target (No cartoonish $ coins)
const PRISM_SVG = `
<svg viewBox="0 0 48 48" width="100%" height="100%" fill="none">
  <defs>
    <linearGradient id="prismTop" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FEF3C7"/>
      <stop offset="50%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#B45309"/>
    </linearGradient>
    <linearGradient id="prismInner" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFBEB"/>
      <stop offset="100%" stop-color="#FBBF24"/>
    </linearGradient>
  </defs>
  <ellipse cx="24" cy="41.5" rx="10" ry="2.2" fill="#0F172A" opacity="0.15"/>
  <polygon points="24,6 40,22 24,38 8,22" fill="url(#prismTop)" stroke="#92400E" stroke-width="1.5" stroke-linejoin="round"/>
  <polygon points="24,12 34,22 24,32 14,22" fill="url(#prismInner)" opacity="0.88"/>
  <line x1="24" y1="6" x2="24" y2="38" stroke="#FFFFFF" stroke-width="1" opacity="0.45"/>
  <line x1="8" y1="22" x2="40" y2="22" stroke="#FFFFFF" stroke-width="1" opacity="0.35"/>
</svg>`;

// Subtle Topographic Contour SVG for Rough Mud Terrain
const MUD_TOPO_SVG = `
<svg class="mud-topo" viewBox="0 0 60 60" fill="none">
  <path d="M-4 18 C 12 10, 26 26, 44 16 C 52 12, 58 14, 64 18" stroke="var(--mud-stroke)" stroke-width="1.4"/>
  <path d="M-4 32 C 14 24, 28 40, 46 30 C 54 26, 60 28, 64 32" stroke="var(--mud-stroke)" stroke-width="1.4"/>
  <path d="M-4 46 C 16 38, 30 52, 48 44 C 55 40, 60 42, 64 46" stroke="var(--mud-stroke)" stroke-width="1.4"/>
</svg>`;

const PRESETS = {
  mud_trap: {
    title: "Mud Trap — Classic BFS vs UCS",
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
    title: "Sandbox — Sculpt Your Own Map",
    grid: Array.from({ length: GRID_SIZE }, (_, r) =>
      Array.from({ length: GRID_SIZE }, (__, c) => (r === 0 && c === 0 ? "S" : "."))
    ),
  },
};

// ============================================================================
// Lush Ambient Soundscape Engine (Warm Pad Swells + Stereo Delay Echo + Foley)
// Zero harsh arcade beeps — serene, atmospheric, Monument Valley inspired
// ============================================================================
class AmbientAudio {
  constructor() {
    this.musicOn = true;
    this.sfxOn = true;
    this.ctx = null;
    this.dryBus = null;
    this.wetInput = null;
    this.bgmTimer = null;
    this.chordIdx = 0;
  }

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();

      const comp = this.ctx.createDynamicsCompressor();
      comp.connect(this.ctx.destination);

      this.dryBus = this.ctx.createGain();
      this.dryBus.gain.value = 0.72;
      this.dryBus.connect(comp);

      // Warm stereo-like feedback echo bus for dreamy spatial tail
      this.wetInput = this.ctx.createGain();
      this.wetInput.gain.value = 0.42;

      const delay = this.ctx.createDelay(1.0);
      delay.delayTime.value = 0.42;

      const echoFilter = this.ctx.createBiquadFilter();
      echoFilter.type = "lowpass";
      echoFilter.frequency.value = 1250;

      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.36;

      this.wetInput.connect(delay);
      delay.connect(echoFilter);
      echoFilter.connect(feedback);
      feedback.connect(delay);
      echoFilter.connect(comp);
    }

    if (this.ctx.state === "suspended") {
      this.ctx.resume().then(() => {
        if (this.musicOn && !this.bgmTimer) this.startAmbient();
      });
    } else if (this.musicOn && !this.bgmTimer) {
      this.startAmbient();
    }
    return this.ctx;
  }

  // Warm lush synth voice with gentle lowpass filtering and optional reverb send
  playPad(freq, dur, { vol = 0.06, attack = 0.9, delay = 0, detune = 0, wet = true } = {}) {
    try {
      const ctx = this.unlock();
      if (!ctx) return;
      const t = ctx.currentTime + delay;

      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      osc.detune.setValueAtTime(detune, t);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(950, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(vol, t + attack);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.dryBus);
      if (wet) gain.connect(this.wetInput);

      osc.start(t);
      osc.stop(t + dur + 0.08);
    } catch (_) {}
  }

  // Crisp bell / tactile tone for interactive feedback
  playTone(freq, dur, { type = "sine", vol = 0.14, delay = 0, slideTo = null, cutoff = 2200, wet = true } = {}) {
    try {
      const ctx = this.unlock();
      if (!ctx) return;
      const t = ctx.currentTime + delay;

      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      if (slideTo !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t + dur);
      }

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(cutoff, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(vol, t + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.dryBus);
      if (wet) gain.connect(this.wetInput);

      osc.start(t);
      osc.stop(t + dur + 0.05);
    } catch (_) {}
  }

  // Slow, hypnotic 4-chord ambient progression (no rigid beeps!)
  startAmbient() {
    if (this.bgmTimer || !this.musicOn) return;

    const progression = [
      { chord: [130.81, 196.00, 246.94, 293.66], sparkle: [523.25, 587.33] }, // Cmaj9
      { chord: [110.00, 164.81, 246.94, 261.63], sparkle: [493.88, 659.25] }, // Am9
      { chord: [174.61, 220.00, 261.63, 329.63], sparkle: [523.25, 659.25] }, // Fmaj7
      { chord: [146.83, 196.00, 246.94, 329.63], sparkle: [587.33, 493.88] }, // G6/D
    ];

    const swell = () => {
      if (!this.musicOn || !this.ctx || this.ctx.state !== "running") return;
      const bar = progression[this.chordIdx % progression.length];
      bar.chord.forEach((f, idx) => {
        this.playPad(f, 4.4, {
          vol: idx === 0 ? 0.085 : 0.042,
          attack: 1.15,
          detune: idx % 2 === 0 ? -4 : 4,
          wet: true,
        });
      });

      // One delicate distant piano/celesta droplet halfway through the swell
      const sparkNote = bar.sparkle[this.chordIdx % bar.sparkle.length];
      this.playTone(sparkNote, 1.35, {
        type: "sine",
        vol: 0.045,
        delay: 1.4,
        cutoff: 1600,
        wet: true,
      });

      this.chordIdx++;
    };

    swell();
    this.bgmTimer = setInterval(swell, 3900);
  }

  stopAmbient() {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  toggleMusic() {
    this.musicOn = !this.musicOn;
    if (this.musicOn) {
      this.unlock();
      this.startAmbient();
    } else {
      this.stopAmbient();
    }
    return this.musicOn;
  }

  toggleSFX() {
    this.sfxOn = !this.sfxOn;
    if (this.sfxOn) this.click();
    return this.sfxOn;
  }

  // Soft mechanical wooden UI click
  click() {
    if (!this.sfxOn) return;
    this.playTone(460, 0.038, { type: "sine", vol: 0.11, slideTo: 310, cutoff: 1500, wet: false });
  }

  paint(tool) {
    if (!this.sfxOn) return;
    const f = { C: 660, "~": 210, "#": 155, S: 520, ".": 340 }[tool] || 400;
    this.playTone(f, 0.06, { type: "sine", vol: 0.12, slideTo: f * 0.85, cutoff: 1400, wet: false });
  }

  // Tactile soft chess-piece step on ceramic vs cushioned mud thud
  step(isMud) {
    if (!this.sfxOn) return;
    if (isMud) {
      this.playTone(125, 0.13, { type: "triangle", vol: 0.22, slideTo: 58, cutoff: 420, wet: false });
    } else {
      this.playTone(230, 0.045, { type: "sine", vol: 0.13, slideTo: 140, cutoff: 1100, wet: false });
    }
  }

  bump() {
    if (!this.sfxOn) return;
    this.playTone(105, 0.09, { type: "triangle", vol: 0.2, slideTo: 52, cutoff: 380, wet: false });
  }

  // Shimmering crystal bell chime with harmonic echo
  coin(combo = 1) {
    if (!this.sfxOn) return;
    const notes = [523.25, 587.33, 659.25, 783.99, 880.0];
    const f = notes[Math.min(notes.length - 1, Math.max(0, combo - 1))];
    this.playTone(f, 0.45, { type: "sine", vol: 0.16, delay: 0, cutoff: 2600, wet: true });
    this.playTone(f * 1.5, 0.55, { type: "sine", vol: 0.1, delay: 0.06, cutoff: 2600, wet: true });
  }

  // Warm luminous completion chord swell
  win() {
    if (!this.sfxOn) return;
    [392.0, 493.88, 587.33, 783.99].forEach((f, i) => {
      this.playTone(f, 0.9, { type: "sine", vol: 0.12, delay: i * 0.09, cutoff: 2200, wet: true });
    });
  }

  err() {
    if (!this.sfxOn) return;
    this.playTone(210, 0.12, { type: "triangle", vol: 0.16, slideTo: 155, cutoff: 700, wet: false });
  }
}

const audio = new AmbientAudio();

const firstInteraction = () => {
  audio.unlock();
  document.removeEventListener("pointerdown", firstInteraction);
  document.removeEventListener("keydown", firstInteraction);
};
document.addEventListener("pointerdown", firstInteraction);
document.addEventListener("keydown", firstInteraction);

// ============================================================================
// State & Smooth Playback Control (With Pause / Resume)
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
let selectedMode = "UCS";
let speedMs = 220;
let isPainting = false;
let isBusy = false;
let isPaused = false;
let isVictory = false;
let lastManualRun = null;
let animToken = 0;
let pauseResolvers = [];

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
const pauseBtn = document.getElementById("pause-btn");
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

  robotUcsEl.innerHTML = buildRoverSVG("#3D52D5", "YOU", "you");
  robotBfsEl.innerHTML = buildRoverSVG("#D9385E", "BFS", "bfs");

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

function setPrimaryRoverLook(mode) {
  if (mode === "BFS") {
    robotUcsEl.innerHTML = buildRoverSVG("#D9385E", "BFS", "bfs");
  } else if (mode === "UCS" || mode === "RACE") {
    robotUcsEl.innerHTML = buildRoverSVG("#0D9468", "UCS", "ucs");
  } else {
    robotUcsEl.innerHTML = buildRoverSVG("#3D52D5", "YOU", "you");
  }
}

function placeActor(actorEl, pos, instant = false, dr = 0, dc = 0, offsetX = 0, offsetY = 0) {
  if (!cellMetrics.length) return;
  const m = cellMetrics[pos.row][pos.col];
  actorEl.classList.toggle("instant", instant);
  if (!instant) {
    // Sync physical glide duration with playback pace so Slow glides gracefully!
    const glideMs = isBusy ? Math.max(60, Math.min(360, Math.round(speedMs * 0.82))) : 150;
    actorEl.style.transitionDuration = `${glideMs}ms`;
  }
  actorEl.style.width = `${m.w}px`;
  actorEl.style.height = `${m.h}px`;
  actorEl.style.transform = `translate3d(${m.left + offsetX}px, ${m.top + offsetY}px, 0)`;

  const dial = actorEl.querySelector(".rover-dial");
  if (dial && (dr !== 0 || dc !== 0)) {
    const angle = dr === -1 ? 0 : dc === 1 ? 90 : dr === 1 ? 180 : -90;
    dial.style.transform = `rotate(${angle}deg)`;
  }
}

function bumpActor(dr, dc) {
  if (!cellMetrics.length) return;
  const m = cellMetrics[robotPos.row][robotPos.col];
  robotUcsEl.classList.remove("instant");
  robotUcsEl.style.transitionDuration = "85ms";
  robotUcsEl.style.transform = `translate3d(${m.left + dc * 6}px, ${m.top + dr * 6}px, 0)`;
  setTimeout(() => placeActor(robotUcsEl, robotPos, false, dr, dc), 95);
}

// Smooth Rounded-Corner SVG Path Builder (Eliminates jagged Atari lines!)
function buildRoundedSvgPath(coords, offset = 0, radius = 12) {
  if (coords.length < 2) return "";
  const pts = coords.map(([r, c]) => {
    const m = cellMetrics[r][c];
    return { x: m.cx + offset, y: m.cy + offset };
  });

  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const next = pts[i + 1];

    const v1x = prev.x - curr.x, v1y = prev.y - curr.y;
    const v2x = next.x - curr.x, v2y = next.y - curr.y;
    const len1 = Math.hypot(v1x, v1y);
    const len2 = Math.hypot(v2x, v2y);

    if (len1 < 1 || len2 < 1) {
      d += ` L ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
      continue;
    }

    const r = Math.min(radius, len1 / 2.2, len2 / 2.2);
    const p1x = curr.x + (v1x / len1) * r;
    const p1y = curr.y + (v1y / len1) * r;
    const p2x = curr.x + (v2x / len2) * r;
    const p2y = curr.y + (v2y / len2) * r;

    d += ` L ${p1x.toFixed(1)} ${p1y.toFixed(1)} Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`;
  }

  const last = pts[pts.length - 1];
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

function redrawPaths() {
  if (!cellMetrics.length) return;
  pathSvgEl.innerHTML = "";
  const both = bfsPathCoords.length > 1 && ucsPathCoords.length > 1;

  const drawPath = (coords, cls, off) => {
    if (coords.length < 2) return;
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", buildRoundedSvgPath(coords, off, 13));
    p.setAttribute("class", cls);
    pathSvgEl.appendChild(p);
  };

  drawPath(bfsPathCoords, "beam-bfs", both ? -3.5 : 0);
  drawPath(ucsPathCoords, "beam-ucs", both ? 3.5 : 0);
  if (!both && bfsPathCoords.length === 0 && ucsPathCoords.length === 0) {
    drawPath(manualTrail, "beam-manual", 0);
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
    const d = 16 + Math.random() * 18;
    p.style.left = `${m.cx}px`;
    p.style.top = `${m.cy}px`;
    p.style.background = color;
    p.style.setProperty("--tx", `${Math.cos(a) * d}px`);
    p.style.setProperty("--ty", `${Math.sin(a) * d}px`);
    fxLayerEl.appendChild(p);
    setTimeout(() => p.remove(), 580);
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
  setTimeout(() => el.remove(), 800);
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
  runBtn.className = "btn btn-primary";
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

function releasePauseWaiters() {
  while (pauseResolvers.length > 0) {
    const fn = pauseResolvers.shift();
    fn();
  }
}

function syncControls() {
  runBtn.disabled = isBusy;
  pauseBtn.classList.toggle("hidden", !isBusy);
  pauseBtn.classList.toggle("is-paused", isPaused);
  pauseBtn.textContent = isPaused ? "▶ Resume" : "⏸ Pause";
  hintBtn.disabled = isBusy || isVictory || countCoins(baseGrid) === 0;
  liveDotEl.className = "live-dot" + (isPaused ? " paused" : isBusy ? " busy" : isVictory ? " won" : "");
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
    pathStripEl.textContent = "Use Arrow Keys / WASD for manual control, or launch an AI solver →";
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

      if (val === "C") {
        el.classList.add("has-item");
        el.innerHTML = `<div class="prism-wrap">${PRISM_SVG}</div>`;
      } else if (val === "S") {
        el.classList.add("has-item");
        el.innerHTML = `<div class="origin-mark">ORIGIN</div>`;
      } else if (val === "~") {
        el.innerHTML = `${MUD_TOPO_SVG}<span class="mud-tag">3×</span>`;
      } else {
        el.innerHTML = "";
      }
    }
  }
  placeActor(robotUcsEl, robotPos, true);
  redrawPaths();
  updateHUD();
}

function resetBoard(msg = "Ready. Select Slow pace to trace every single step clearly.", keepManual = false) {
  animToken++;
  isBusy = false;
  isPaused = false;
  releasePauseWaiters();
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
  modeBadgeEl.textContent = "IDLE";
  comparePanelEl.classList.add("hidden");
  setPrimaryRoverLook("MANUAL");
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
    audio.paint("S");
    resetBoard("Origin position updated.");
    return;
  }
  if (cur === "S") {
    audio.err();
    setStatus("Select the 'Origin' brush to relocate the starting point.", "error");
    return;
  }
  if (selectedTool === "C" && cur !== "C" && countCoins(baseGrid) >= MAX_COINS) {
    audio.err();
    setStatus(`Maximum ${MAX_COINS} targets allowed for instant state-space search.`, "error");
    return;
  }
  if (cur === selectedTool) return;
  baseGrid[r][c] = selectedTool;
  audio.paint(selectedTool);
  resetBoard("Terrain updated.");
}

function moveManual(dr, dc, forcedDir = null) {
  if (isBusy || isVictory) return;
  const nr = robotPos.row + dr;
  const nc = robotPos.col + dc;
  if (nr < 0 || nr >= GRID_SIZE || nc < 0 || nc >= GRID_SIZE || baseGrid[nr][nc] === "#") {
    audio.bump();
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
    audio.coin(collectedCoins.size);
    spawnBurst(nr, nc, "#EAB338", 12);
    spawnTag(nr, nc, "+1 TARGET", "coin");
  } else {
    audio.step(isMud);
  }

  placeActor(robotUcsEl, robotPos, false, dr, dc);
  redrawPaths();
  updateHUD();

  const total = countCoins(baseGrid);
  if (total > 0 && collectedCoins.size === total) {
    isVictory = true;
    lastManualRun = { steps: stepsTaken, cost: totalCost };
    audio.win();
    spawnBurst(nr, nc, "#0D9468", 16);
    vicStepsEl.textContent = String(stepsTaken);
    vicCostEl.textContent = String(totalCost);
    victoryOverlayEl.classList.remove("hidden");
    setStatus(`Cleared in ${stepsTaken} steps (Cost ${totalCost}). Movement locked — compare with AI!`, "success");
    syncControls();
  }
}

// Pause-aware step timer (respects live speed changes & Pause button!)
async function waitPace(factor, token) {
  if (speedMs === 0) return;
  let elapsed = 0;
  const slice = 25;
  while (elapsed < speedMs * factor) {
    if (token !== animToken) return;
    if (isPaused) {
      await new Promise((resolve) => pauseResolvers.push(resolve));
      if (token !== animToken) return;
      continue;
    }
    if (speedMs === 0) return;
    await new Promise((r) => setTimeout(r, slice));
    elapsed += slice;
  }
}

async function animateWave(visited, waveClass, token) {
  const unique = [];
  const seen = new Set();
  for (const [r, c] of visited) {
    const k = `${r},${c}`;
    if (!seen.has(k)) { seen.add(k); unique.push([r, c]); }
  }
  if (speedMs === 0) {
    for (const [r, c] of unique) cellElements[r][c].classList.add(waveClass);
    return;
  }

  for (let i = 0; i < unique.length; i++) {
    if (token !== animToken) return;
    const [r, c] = unique[i];
    cellElements[r][c].classList.add(waveClass);
    await waitPace(0.22, token);
  }
}

async function runSingleSolver(algo) {
  if (countCoins(baseGrid) === 0) {
    audio.err();
    setStatus("Place at least 1 target prism on the board first.", "error");
    return;
  }

  resetBoard(`Exploring state space with ${algo}...`);
  manualTrail = [];
  setPrimaryRoverLook(algo);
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
      audio.err();
      setStatus(data.error || "Solver error.", "error");
      return;
    }

    expandedCount = data.expanded_count;
    updateHUD();

    await animateWave(data.visited_order, algo === "BFS" ? "wave-bfs" : "wave-ucs", token);
    if (token !== animToken) return;

    if (!data.found) {
      audio.err();
      setStatus(`${algo}: Targets are walled off — no valid route exists.`, "error");
      return;
    }

    setStatus(`${algo} executing route (${data.actions.length} steps)...`, "info");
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
          if (isMud) spawnTag(r, c, "-3 MUD", "mud");
          if (gotCoin) {
            audio.coin(collectedCoins.size);
            spawnBurst(r, c, "#EAB338", 12);
            spawnTag(r, c, "+1 TARGET", "coin");
          } else {
            audio.step(isMud);
          }
        }
      }

      if (speedMs > 0 || i === data.path.length - 1) {
        placeActor(robotUcsEl, robotPos, speedMs === 0, dr, dc);
        redrawPaths();
        updateHUD();
        await waitPace(1.0, token);
      }
    }

    if (token !== animToken) return;
    placeOnBoardPathLabel(data.path, `${algo} • ${stepsTaken} steps • Cost ${data.total_cost}`, algo.toLowerCase());

    isVictory = true;
    audio.win();
    spawnBurst(robotPos.row, robotPos.col, algo === "BFS" ? "#D9385E" : "#0D9468", 16);
    setStatus(`${algo} complete — ${stepsTaken} steps | Cost ${data.total_cost} | Expanded ${data.expanded_count} nodes.`, "success");
  } catch (_) {
    audio.err();
    setStatus("Cannot connect to Python Flask server.", "error");
  } finally {
    if (token === animToken) { isBusy = false; isPaused = false; syncControls(); }
  }
}

async function runRaceMode(keepManual = false) {
  if (countCoins(baseGrid) === 0) {
    audio.err();
    setStatus("Place at least 1 target prism to race BFS vs UCS.", "error");
    return;
  }

  const manualSnap = keepManual ? lastManualRun : null;
  resetBoard("Racing BFS (Rose) vs UCS (Emerald) — click Pause anytime to inspect.", keepManual);
  manualTrail = [];
  setPrimaryRoverLook("UCS");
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
      audio.err();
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
      verdictEl.textContent = "Targets are unreachable — blocked by walls.";
      audio.err();
      setStatus("No valid path exists.", "error");
      return;
    }

    expandedCount = ucsData.expanded_count;
    const maxLen = Math.max(bfsData.path.length, ucsData.path.length);

    for (let i = 0; i < maxLen; i++) {
      if (token !== animToken) return;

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
              audio.coin(collectedCoins.size);
              spawnBurst(ur, uc, "#EAB338", 10);
            } else {
              audio.step(isMud);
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
        await waitPace(1.0, token);
      }
    }

    if (token !== animToken) return;
    const bfsMid = bfsData.path[Math.floor(bfsData.path.length / 2)];
    const ucsMid = ucsData.path[Math.floor(ucsData.path.length / 2)];
    const overlap = bfsMid && ucsMid && bfsMid[0] === ucsMid[0] && bfsMid[1] === ucsMid[1];

    placeOnBoardPathLabel(bfsData.path, `BFS • Cost ${bfsData.total_cost}`, "bfs", overlap ? -18 : 0);
    placeOnBoardPathLabel(ucsData.path, `UCS • Cost ${ucsData.total_cost}`, "ucs", overlap ? 18 : 0);

    const saved = bfsData.total_cost - ucsData.total_cost;
    let verdict = saved > 0
      ? `UCS wins — saved ${saved} cost by avoiding mud`
      : "Tie — both strategies found equal optimal cost";
    if (manualSnap) {
      verdict = manualSnap.cost === ucsData.total_cost
        ? `Optimal! Your manual cost (${manualSnap.cost}) matched UCS`
        : `UCS optimal cost: ${ucsData.total_cost} (Your run: ${manualSnap.cost})`;
    }
    verdictEl.textContent = verdict;

    isVictory = true;
    audio.win();
    spawnBurst(robotPos.row, robotPos.col, "#0D9468", 16);
    setStatus(`Race complete — BFS: Cost ${bfsData.total_cost} vs UCS: Cost ${ucsData.total_cost}.`, "success");
  } catch (_) {
    audio.err();
    setStatus("Cannot connect to Python Flask server.", "error");
  } finally {
    if (token === animToken) { isBusy = false; isPaused = false; syncControls(); }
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
      audio.err();
      setStatus(data.error || "No reachable path from current position.", "error");
      return;
    }
    const [nr, nc] = data.path[1];
    moveManual(nr - robotPos.row, nc - robotPos.col, data.actions[0]);
    if (!isVictory) setStatus(`Hint (${algo}): Moved ${data.actions[0]}.`, "info");
  } catch (_) {
    audio.err();
    setStatus("Hint request failed.", "error");
  }
}

// ============================================================================
// Event Wiring
// ============================================================================
document.querySelectorAll("[data-preset]").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.blur();
    audio.click();
    document.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    loadPreset(btn.dataset.preset);
  });
});

document.querySelectorAll("[data-tool]").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.blur();
    audio.click();
    document.querySelectorAll("[data-tool]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedTool = btn.dataset.tool;
  });
});

document.querySelectorAll("[data-mode]").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.blur();
    audio.click();
    document.querySelectorAll("[data-mode]").forEach((b) => {
      b.classList.remove("active");
      b.querySelector(".mc-check").textContent = "Select";
    });
    btn.classList.add("active");
    btn.querySelector(".mc-check").textContent = "Active";
    selectedMode = btn.dataset.mode;
    updateRunButtonUI();
  });
});

document.querySelectorAll("[data-speed]").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.blur();
    audio.click();
    document.querySelectorAll("[data-speed]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    speedMs = Number(btn.dataset.speed);
  });
});

musicToggleBtn.addEventListener("click", () => {
  musicToggleBtn.blur();
  musicToggleBtn.classList.toggle("active", audio.toggleMusic());
});

sfxToggleBtn.addEventListener("click", () => {
  sfxToggleBtn.blur();
  sfxToggleBtn.classList.toggle("active", audio.toggleSFX());
});

themeToggleBtn.addEventListener("click", () => {
  themeToggleBtn.blur();
  audio.click();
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

pauseBtn.addEventListener("click", () => {
  pauseBtn.blur();
  audio.click();
  isPaused = !isPaused;
  if (!isPaused) releasePauseWaiters();
  setStatus(isPaused ? "Paused — inspect the board or click Resume." : "Resumed playback...", "info");
  syncControls();
});

hintBtn.addEventListener("click", () => { hintBtn.blur(); requestHint(); });
resetBtn.addEventListener("click", () => { resetBtn.blur(); audio.click(); resetBoard(); });

vicRaceBtn.addEventListener("click", () => {
  vicRaceBtn.blur();
  document.querySelector('[data-mode="RACE"]').click();
  runRaceMode(true);
});
vicReplayBtn.addEventListener("click", () => { vicReplayBtn.blur(); audio.click(); resetBoard(); });
vicCloseBtn.addEventListener("click", () => { vicCloseBtn.blur(); audio.click(); victoryOverlayEl.classList.add("hidden"); });

document.addEventListener("keydown", (e) => {
  if (e.code === "Space" && isBusy) {
    e.preventDefault();
    pauseBtn.click();
    return;
  }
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
