const GRID_SIZE = 8;
const MAX_COINS = 5;
const DIR_ARROW = { UP: "↑", DOWN: "↓", LEFT: "←", RIGHT: "→" };

const STAR_ICON_SVG = `<svg viewBox="0 0 24 24" width="100%" height="100%"><polygon points="12,1.5 15,8.5 22.5,9.3 16.8,14.2 18.5,21.5 12,17.6 5.5,21.5 7.2,14.2 1.5,9.3 9,8.5" fill="#FACC15" stroke="#B45309" stroke-width="1.5" stroke-linejoin="round"/></svg>`;

// Realistic 3D-Shaded Explorer Robot + Built-in Dizzy Stars Halo + Mud Splatter Layer
function buildRoverSVG(accentColor, badgeText, badgeClass) {
  const id = badgeClass;
  return `
    <span class="rover-tag ${badgeClass}">${badgeText}</span>
    <div class="dizzy-halo" aria-hidden="true">
      <span class="d-star d-star-1">${STAR_ICON_SVG}</span>
      <span class="d-star d-star-2">${STAR_ICON_SVG}</span>
      <span class="d-star d-star-3">${STAR_ICON_SVG}</span>
    </div>
    <svg viewBox="0 0 64 64" width="100%" height="100%" fill="none" class="bot-svg" style="transition: transform 0.16s ease-out;">
      <defs>
        <linearGradient id="metal_${id}" x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="45%" stop-color="#E2E8F0"/>
          <stop offset="100%" stop-color="#94A3B8"/>
        </linearGradient>
        <linearGradient id="darkMetal_${id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#475569"/>
          <stop offset="100%" stop-color="#1E293B"/>
        </linearGradient>
        <linearGradient id="visor_${id}" x1="16" y1="14" x2="48" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#1E293B"/>
          <stop offset="50%" stop-color="#0F172A"/>
          <stop offset="100%" stop-color="#020617"/>
        </linearGradient>
        <radialGradient id="core_${id}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="45%" stop-color="${accentColor}"/>
          <stop offset="100%" stop-color="${accentColor}" stop-opacity="0.25"/>
        </radialGradient>
      </defs>

      <!-- Cast Shadow -->
      <ellipse cx="32" cy="57.5" rx="19" ry="4" fill="#0F172A" opacity="0.22"/>

      <!-- Antenna -->
      <line x1="43" y1="7" x2="41" y2="14" stroke="#64748B" stroke-width="2" stroke-linecap="round"/>
      <circle cx="43.3" cy="6.2" r="2.4" fill="${accentColor}"/>

      <!-- Left & Right Treads -->
      <rect x="8.5" y="37" width="8.5" height="19" rx="4" fill="url(#darkMetal_${id})" stroke="#0F172A" stroke-width="1.3"/>
      <line x1="9.5" y1="42" x2="16" y2="42" stroke="#64748B" stroke-width="1.2"/>
      <line x1="9.5" y1="46.5" x2="16" y2="46.5" stroke="#64748B" stroke-width="1.2"/>
      <line x1="9.5" y1="51" x2="16" y2="51" stroke="#64748B" stroke-width="1.2"/>

      <rect x="47" y="37" width="8.5" height="19" rx="4" fill="url(#darkMetal_${id})" stroke="#0F172A" stroke-width="1.3"/>
      <line x1="48" y1="42" x2="54.5" y2="42" stroke="#64748B" stroke-width="1.2"/>
      <line x1="48" y1="46.5" x2="54.5" y2="46.5" stroke="#64748B" stroke-width="1.2"/>
      <line x1="48" y1="51" x2="54.5" y2="51" stroke="#64748B" stroke-width="1.2"/>

      <!-- Chassis -->
      <rect x="17" y="35" width="30" height="19" rx="6" fill="url(#metal_${id})" stroke="#334155" stroke-width="1.5"/>
      <rect x="21" y="38.5" width="22" height="11.5" rx="3.5" fill="#1E293B"/>
      <circle cx="32" cy="44.2" r="4.2" fill="url(#core_${id})"/>
      <rect x="23" y="42.5" width="3.5" height="1.4" rx="0.7" fill="#64748B"/>
      <rect x="23" y="45" width="3.5" height="1.4" rx="0.7" fill="#64748B"/>
      <rect x="37.5" y="42.5" width="3.5" height="1.4" rx="0.7" fill="#64748B"/>
      <rect x="37.5" y="45" width="3.5" height="1.4" rx="0.7" fill="#64748B"/>

      <!-- Neck & Metallic Head -->
      <rect x="26" y="31" width="12" height="4.5" rx="1.5" fill="#334155"/>
      <rect x="13" y="11" width="38" height="22" rx="9.5" fill="url(#metal_${id})" stroke="#334155" stroke-width="1.6"/>
      <rect x="10" y="17.5" width="3.5" height="9" rx="1.7" fill="${accentColor}"/>
      <rect x="50.5" y="17.5" width="3.5" height="9" rx="1.7" fill="${accentColor}"/>

      <!-- Glossy Dark Visor -->
      <rect x="17.5" y="15" width="29" height="14" rx="6" fill="url(#visor_${id})" stroke="#475569" stroke-width="1"/>
      <path d="M21 16.5 L28 16.5 L23 27.5 L19.5 27.5 Z" fill="#FFFFFF" opacity="0.14"/>

      <!-- Normal Optical Eyes -->
      <g class="bot-optics" style="transition: transform 0.14s ease-out, opacity 0.12s ease;">
        <circle cx="25.5" cy="22" r="3.8" fill="${accentColor}" opacity="0.28"/>
        <circle cx="25.5" cy="22" r="2.7" fill="${accentColor}"/>
        <circle cx="26.3" cy="21.1" r="1" fill="#FFFFFF"/>

        <circle cx="38.5" cy="22" r="3.8" fill="${accentColor}" opacity="0.28"/>
        <circle cx="38.5" cy="22" r="2.7" fill="${accentColor}"/>
        <circle cx="39.3" cy="21.1" r="1" fill="#FFFFFF"/>
      </g>

      <!-- Dizzy X-Eyes (Visible on Wall Bonk) -->
      <g class="bot-dizzy-eyes" stroke="#FACC15" stroke-width="2.3" stroke-linecap="round">
        <line x1="22.8" y1="19.3" x2="28.2" y2="24.7"/>
        <line x1="28.2" y1="19.3" x2="22.8" y2="24.7"/>
        <line x1="35.8" y1="19.3" x2="41.2" y2="24.7"/>
        <line x1="41.2" y1="19.3" x2="35.8" y2="24.7"/>
      </g>

      <!-- Mud Splatter Layer (Visible when stepping into Mud!) -->
      <g class="bot-mud-layer">
        <!-- Mud coated on treads -->
        <path d="M8.5 47 Q13 44 17 48 L17 53 Q12 56 8.5 53 Z" fill="#7C3F1C" opacity="0.92"/>
        <path d="M47 46 Q51.5 43 55.5 47 L55.5 53 Q51 56 47 53 Z" fill="#7C3F1C" opacity="0.92"/>
        <!-- Splatters on lower torso -->
        <ellipse cx="21" cy="51.5" rx="4.2" ry="2.4" fill="#6E3515"/>
        <circle cx="26" cy="52.5" r="1.7" fill="#8C4820"/>
        <ellipse cx="42" cy="50.5" rx="3.8" ry="2.2" fill="#6E3515"/>
        <circle cx="38" cy="48" r="1.4" fill="#9A5226"/>
        <!-- Cute mud smudge on cheek/head -->
        <ellipse cx="17.5" cy="29.5" rx="3.2" ry="2" fill="#7C3F1C" opacity="0.88"/>
        <circle cx="21.5" cy="31" r="1.2" fill="#9A5226" opacity="0.85"/>
        <circle cx="45" cy="27.5" r="1.9" fill="#7C3F1C" opacity="0.82"/>
      </g>
    </svg>`;
}

const PRISM_SVG = `
<svg viewBox="0 0 48 48" width="100%" height="100%" fill="none">
  <defs>
    <linearGradient id="coinFace3D" x1="8" y1="6" x2="40" y2="38" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FEF9C3"/>
      <stop offset="35%" stop-color="#FACC15"/>
      <stop offset="75%" stop-color="#D97706"/>
      <stop offset="100%" stop-color="#92400E"/>
    </linearGradient>
    <linearGradient id="coinInner3D" x1="36" y1="34" x2="12" y2="10" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="100%" stop-color="#B45309"/>
    </linearGradient>
  </defs>
  <ellipse cx="24" cy="41.5" rx="13" ry="3" fill="#0F172A" opacity="0.2"/>
  <circle cx="24" cy="25" r="15.5" fill="#92400E"/>
  <circle cx="24" cy="22.5" r="15.5" fill="url(#coinFace3D)" stroke="#B45309" stroke-width="1.2"/>
  <circle cx="24" cy="22.5" r="11.5" fill="url(#coinInner3D)" stroke="#FEF08A" stroke-width="1.1" opacity="0.9"/>
  <polygon points="24,14.5 26.3,19.4 31.6,20.1 27.7,23.8 28.7,29 24,26.5 19.3,29 20.3,23.8 16.4,20.1 21.7,19.4" fill="#FEF9C3" stroke="#92400E" stroke-width="0.8" stroke-linejoin="round"/>
  <path d="M14 14 Q20 10 27 11 L15 26 Q11 20 14 14 Z" fill="#FFFFFF" opacity="0.26"/>
</svg>`;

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
// Studio Audio Engine — Separate Soft BGM Bus (0.14) + Loud Crisp SFX Bus (0.95)
// Realistic filtered-noise mud squelch, crisp footsteps, dizzy bonk, cozy Rhodes
// ============================================================================
class StudioAudio {
  constructor() {
    this.musicOn = true;
    this.sfxOn = true;
    this.ctx = null;
    this.sfxBus = null;
    this.bgmBus = null;
    this.noiseBuffer = null;
    this.bgmTimer = null;
    this.bgmStep = 0;
  }

  initContext() {
    if (this.ctx) return this.ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    this.ctx = new AC();

    const comp = this.ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.ratio.value = 4;
    comp.connect(this.ctx.destination);

    // Loud, punchy SFX bus
    this.sfxBus = this.ctx.createGain();
    this.sfxBus.gain.value = 0.95;
    this.sfxBus.connect(comp);

    // Whisper-soft, warm BGM bus (never overpowers SFX!)
    this.bgmBus = this.ctx.createGain();
    this.bgmBus.gain.value = 0.14;
    const bgmFilter = this.ctx.createBiquadFilter();
    bgmFilter.type = "lowpass";
    bgmFilter.frequency.value = 1450;
    this.bgmBus.connect(bgmFilter);
    bgmFilter.connect(comp);

    // Reusable 0.5s white noise buffer for realistic foley (mud squelch & clicks)
    const sampleRate = this.ctx.sampleRate;
    const len = Math.floor(sampleRate * 0.5);
    this.noiseBuffer = this.ctx.createBuffer(1, len, sampleRate);
    const data = this.noiseBuffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;

    return this.ctx;
  }

  unlock() {
    const ctx = this.initContext();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      ctx.resume()
        .then(() => { if (this.musicOn && !this.bgmTimer) this.startBGM(); })
        .catch(() => {});
    } else if (this.musicOn && !this.bgmTimer) {
      this.startBGM();
    }
  }

  ready() {
    if (!this.ctx) this.initContext();
    if (!this.ctx) return false;
    if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
    return this.ctx.state === "running";
  }

  // Warm Rhodes-like Electric Piano Key (gentle plucked bell + warm body)
  playRhodes(freq, dur, vol = 0.35, delay = 0) {
    if (!this.ctx || this.ctx.state !== "running") return;
    try {
      const t = this.ctx.currentTime + delay;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.015);
      g.gain.exponentialRampToValueAtTime(vol * 0.28, t + 0.22);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      g.connect(this.bgmBus);

      // Fundamental warm sine
      const osc1 = this.ctx.createOscillator();
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(freq, t);
      osc1.connect(g);
      osc1.start(t);
      osc1.stop(t + dur + 0.03);

      // Delicate bell tine (2nd harmonic, short decay)
      const osc2 = this.ctx.createOscillator();
      const g2 = this.ctx.createGain();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(freq * 2, t);
      g2.gain.setValueAtTime(0.0001, t);
      g2.gain.linearRampToValueAtTime(vol * 0.22, t + 0.01);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
      osc2.connect(g2);
      g2.connect(this.bgmBus);
      osc2.start(t);
      osc2.stop(t + 0.28);
    } catch (_) {}
  }

  // Calm, cozy Lo-Fi Rhodes Loop (Quiet & musical in the background)
  startBGM() {
    if (this.bgmTimer || !this.musicOn) return;
    const sequence = [
      // Bar 1: Fmaj7
      { notes: [174.61, 261.63, 329.63, 440.0], vol: 0.28 },
      { notes: [523.25], vol: 0.2 },
      { notes: [392.0], vol: 0.16 },
      { notes: [440.0], vol: 0.18 },
      // Bar 2: Em7
      { notes: [164.81, 246.94, 293.66, 392.0], vol: 0.28 },
      { notes: [493.88], vol: 0.2 },
      { notes: [392.0], vol: 0.16 },
      { notes: [329.63], vol: 0.18 },
      // Bar 3: Dm9
      { notes: [146.83, 220.0, 261.63, 329.63], vol: 0.28 },
      { notes: [440.0], vol: 0.2 },
      { notes: [392.0], vol: 0.16 },
      { notes: [329.63], vol: 0.18 },
      // Bar 4: Cmaj7
      { notes: [130.81, 196.0, 246.94, 329.63], vol: 0.28 },
      { notes: [392.0], vol: 0.2 },
      { notes: [493.88], vol: 0.18 },
      { notes: [523.25], vol: 0.15 },
    ];

    const tick = () => {
      if (!this.musicOn || !this.ctx || this.ctx.state !== "running") return;
      const step = sequence[this.bgmStep % sequence.length];
      step.notes.forEach((f, idx) => {
        this.playRhodes(f, step.notes.length > 1 ? 1.65 : 0.85, step.vol, idx * 0.028);
      });
      this.bgmStep++;
    };

    this.bgmTimer = setInterval(tick, 480);
    tick();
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
      if (!this.bgmTimer) this.startBGM();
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

  // Helper for crisp SFX oscillators routed to loud sfxBus
  sfxTone(freq, dur, { type = "sine", vol = 0.42, delay = 0, slideTo = null } = {}) {
    if (!this.sfxOn || !this.ready()) return;
    try {
      const t = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      if (slideTo !== null) osc.frequency.exponentialRampToValueAtTime(Math.max(25, slideTo), t + dur);

      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      osc.connect(g);
      g.connect(this.sfxBus);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    } catch (_) {}
  }

  // Helper for filtered noise bursts (tactile footsteps & realistic wet mud!)
  sfxNoise(dur, { startFreq = 900, endFreq = 300, Q = 2.5, vol = 0.38, delay = 0 } = {}) {
    if (!this.sfxOn || !this.ready() || !this.noiseBuffer) return;
    try {
      const t = this.ctx.currentTime + delay;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.value = Q;
      filter.frequency.setValueAtTime(startFreq, t);
      filter.frequency.exponentialRampToValueAtTime(Math.max(80, endFreq), t + dur);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      src.connect(filter);
      filter.connect(g);
      g.connect(this.sfxBus);
      src.start(t);
      src.stop(t + dur + 0.02);
    } catch (_) {}
  }

  click() {
    this.sfxTone(740, 0.04, { type: "sine", vol: 0.25, slideTo: 520 });
  }

  paint(tool) {
    const f = { C: 840, "~": 260, "#": 190, S: 620, ".": 440 }[tool] || 500;
    this.sfxTone(f, 0.06, { type: "triangle", vol: 0.3, slideTo: f * 1.1 });
  }

  // Loud, tactile robot servo footstep vs wet mud squelch!
  step(isMud) {
    if (!this.sfxOn) return;
    if (isMud) {
      // Wet squishy mud splat + low thump
      this.sfxNoise(0.16, { startFreq: 1100, endFreq: 240, Q: 4.5, vol: 0.65 });
      this.sfxTone(170, 0.14, { type: "triangle", vol: 0.48, slideTo: 65 });
      this.sfxTone(260, 0.09, { type: "sine", vol: 0.22, delay: 0.04, slideTo: 120 });
    } else {
      // Crisp, clean robotic mechanical step
      this.sfxNoise(0.032, { startFreq: 1800, endFreq: 900, Q: 2, vol: 0.26 });
      this.sfxTone(310, 0.055, { type: "sine", vol: 0.34, slideTo: 165 });
    }
  }

  // Comical wall bonk + dizzy starry warble!
  dizzyBonk() {
    if (!this.sfxOn) return;
    // Solid impact thud
    this.sfxTone(150, 0.12, { type: "triangle", vol: 0.58, slideTo: 52 });
    this.sfxNoise(0.07, { startFreq: 650, endFreq: 180, Q: 1.5, vol: 0.35 });
    // Cute dizzy star twinkles
    [660, 520, 740, 580].forEach((f, i) => {
      this.sfxTone(f, 0.085, { type: "sine", vol: 0.22, delay: 0.09 + i * 0.075, slideTo: f * 0.92 });
    });
  }

  // Punchy, super-satisfying coin pickup chime (ascending combo!)
  coin(combo = 1) {
    if (!this.sfxOn) return;
    const base = [880, 987.77, 1108.73, 1174.66, 1318.51][Math.min(4, Math.max(0, combo - 1))];
    this.sfxTone(base, 0.13, { type: "sine", vol: 0.48, delay: 0 });
    this.sfxTone(base * 1.5, 0.28, { type: "triangle", vol: 0.44, delay: 0.06 });
    this.sfxTone(base * 2, 0.22, { type: "sine", vol: 0.2, delay: 0.07 });
  }

  // Bright, clean victory fanfare
  win() {
    if (!this.sfxOn) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      this.sfxTone(f, i === 3 ? 0.55 : 0.22, { type: "triangle", vol: 0.42, delay: i * 0.085 });
      this.sfxTone(f * 2, 0.25, { type: "sine", vol: 0.16, delay: i * 0.085 });
    });
  }

  err() {
    this.sfxTone(240, 0.13, { type: "triangle", vol: 0.38, slideTo: 165 });
  }
}

const audio = new StudioAudio();

const firstInteraction = () => {
  audio.unlock();
  document.removeEventListener("pointerdown", firstInteraction);
  document.removeEventListener("keydown", firstInteraction);
};
document.addEventListener("pointerdown", firstInteraction);
document.addEventListener("keydown", firstInteraction);

// ============================================================================
// State & Smooth Playback Control
// ============================================================================
let baseGrid = [];
let cellElements = [];
let cellMetrics = [];
let robotPos = { row: 0, col: 0 };
let altBotPos = { row: 0, col: 0 };
let collectedCoins = new Set();
let ucsPathCoords = [];
let bfsPathCoords = [];
let youPathCoords = [];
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
let dizzyTimer = null;
let primaryMudSteps = 0;
let altMudSteps = 0;

// DOM Cache
const gridStageEl = document.getElementById("grid-stage");
const boardEl = document.getElementById("grid-board");
const pathSvgEl = document.getElementById("path-svg");
const pathLabelsEl = document.getElementById("path-labels-layer");
const fxLayerEl = document.getElementById("fx-layer");
const robotUcsEl = document.getElementById("robot-ucs");
const robotAltEl = document.getElementById("robot-bfs");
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
  robotAltEl.innerHTML = buildRoverSVG("#D9385E", "BFS", "bfs");

  const endPaint = () => { isPainting = false; };
  window.addEventListener("mouseup", endPaint);
  window.addEventListener("blur", endPaint);

  const ro = new ResizeObserver(() => {
    measureGrid();
    placeActor(robotUcsEl, robotPos, true);
    placeActor(robotAltEl, altBotPos, true);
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
  } else if (mode === "UCS" || mode === "RACE" || mode === "VS_YOU") {
    robotUcsEl.innerHTML = buildRoverSVG("#0D9468", "UCS", "ucs");
  } else {
    robotUcsEl.innerHTML = buildRoverSVG("#3D52D5", "YOU", "you");
  }
}

function setAltRoverLook(mode) {
  if (mode === "YOU") {
    robotAltEl.innerHTML = buildRoverSVG("#3D52D5", "YOU", "you");
  } else {
    robotAltEl.innerHTML = buildRoverSVG("#D9385E", "BFS", "bfs");
  }
}

function setMudVisual(actorEl, stepsLeft) {
  actorEl.classList.toggle("is-muddy", stepsLeft >= 2);
  actorEl.classList.toggle("is-muddy-light", stepsLeft === 1);
}

function handleRobotMudStep(actorEl, isPrimary, r, c, isMud, emitFx = true) {
  if (isMud) {
    if (isPrimary) primaryMudSteps = 3; else altMudSteps = 3;
    setMudVisual(actorEl, 3);
    if (emitFx) spawnMudSplash(r, c);
  } else {
    let left = isPrimary ? primaryMudSteps : altMudSteps;
    if (left > 0) {
      if (emitFx) spawnMudFootprint(r, c);
      left--;
      if (isPrimary) primaryMudSteps = left; else altMudSteps = left;
      setMudVisual(actorEl, left);
    }
  }
}

function placeActor(actorEl, pos, instant = false, dr = 0, dc = 0, offsetX = 0, offsetY = 0) {
  if (!cellMetrics.length) return;
  const m = cellMetrics[pos.row][pos.col];
  actorEl.classList.toggle("instant", instant);
  if (!instant) {
    const glideMs = isBusy ? Math.max(60, Math.min(360, Math.round(speedMs * 0.82))) : 150;
    actorEl.style.transitionDuration = `${glideMs}ms`;
  }
  actorEl.style.width = `${m.w}px`;
  actorEl.style.height = `${m.h}px`;
  actorEl.style.transform = `translate3d(${m.left + offsetX}px, ${m.top + offsetY}px, 0)`;

  const optics = actorEl.querySelector(".bot-optics");
  if (optics) optics.style.transform = `translate(${dc * 3}px, ${dr * 2}px)`;
  const svg = actorEl.querySelector(".bot-svg");
  if (svg && !actorEl.classList.contains("is-dizzy")) {
    svg.style.transform = `rotate(${dc * 4}deg)`;
  }
}

function triggerWallDizzy(dr, dc) {
  if (!cellMetrics.length) return;
  const m = cellMetrics[robotPos.row][robotPos.col];

  // Physical impact bounce into wall
  robotUcsEl.classList.remove("instant");
  robotUcsEl.style.transitionDuration = "80ms";
  robotUcsEl.style.transform = `translate3d(${m.left + dc * 7}px, ${m.top + dr * 7}px, 0)`;

  // Restart dizzy stars & X-eyes cleanly
  robotUcsEl.classList.remove("is-dizzy");
  void robotUcsEl.offsetWidth;
  robotUcsEl.classList.add("is-dizzy");

  setTimeout(() => placeActor(robotUcsEl, robotPos, false, 0, 0), 90);

  if (dizzyTimer) clearTimeout(dizzyTimer);
  dizzyTimer = setTimeout(() => {
    robotUcsEl.classList.remove("is-dizzy");
    dizzyTimer = null;
  }, 760);
}

function buildRoundedSvgPath(coords, offset = 0, radius = 12) {
  if (coords.length < 2) return "";
  const pts = coords.map(([r, c]) => {
    const m = cellMetrics[r][c];
    return { x: m.cx + offset, y: m.cy + offset };
  });

  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const prev = pts[i - 1], curr = pts[i], next = pts[i + 1];
    const v1x = prev.x - curr.x, v1y = prev.y - curr.y;
    const v2x = next.x - curr.x, v2y = next.y - curr.y;
    const len1 = Math.hypot(v1x, v1y), len2 = Math.hypot(v2x, v2y);

    if (len1 < 1 || len2 < 1) {
      d += ` L ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
      continue;
    }

    const r = Math.min(radius, len1 / 2.2, len2 / 2.2);
    const p1x = curr.x + (v1x / len1) * r, p1y = curr.y + (v1y / len1) * r;
    const p2x = curr.x + (v2x / len2) * r, p2y = curr.y + (v2y / len2) * r;
    d += ` L ${p1x.toFixed(1)} ${p1y.toFixed(1)} Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`;
  }

  const last = pts[pts.length - 1];
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

function redrawPaths() {
  if (!cellMetrics.length) return;
  pathSvgEl.innerHTML = "";

  const drawPath = (coords, cls, off) => {
    if (coords.length < 2) return;
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", buildRoundedSvgPath(coords, off, 13));
    p.setAttribute("class", cls);
    pathSvgEl.appendChild(p);
  };

  const dualBfs = bfsPathCoords.length > 1 && ucsPathCoords.length > 1;
  const dualYou = youPathCoords.length > 1 && ucsPathCoords.length > 1;

  if (dualYou) {
    drawPath(youPathCoords, "beam-you", -3.5);
    drawPath(ucsPathCoords, "beam-ucs", 3.5);
  } else if (dualBfs) {
    drawPath(bfsPathCoords, "beam-bfs", -3.5);
    drawPath(ucsPathCoords, "beam-ucs", 3.5);
  } else {
    drawPath(bfsPathCoords, "beam-bfs", 0);
    drawPath(ucsPathCoords, "beam-ucs", 0);
    if (bfsPathCoords.length === 0 && ucsPathCoords.length === 0 && youPathCoords.length === 0) {
      drawPath(manualTrail, "beam-manual", 0);
    }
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
    setTimeout(() => p.remove(), 550);
  }
}

function spawnMudSplash(r, c) {
  if (!cellMetrics.length) return;
  const m = cellMetrics[r][c];

  // Expanding mud ripple
  const ring = document.createElement("span");
  ring.className = "mud-ring";
  ring.style.left = `${m.cx}px`;
  ring.style.top = `${m.cy + 8}px`;
  fxLayerEl.appendChild(ring);
  setTimeout(() => ring.remove(), 500);

  // Flying brown mud droplets
  for (let i = 0; i < 8; i++) {
    const drop = document.createElement("span");
    drop.className = "mud-drop";
    const angle = -Math.PI + (Math.PI * (i + 0.5)) / 8 + (Math.random() - 0.5) * 0.25;
    const dist = 14 + Math.random() * 16;
    drop.style.left = `${m.cx}px`;
    drop.style.top = `${m.cy + 10}px`;
    drop.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
    drop.style.setProperty("--ty", `${Math.sin(angle) * dist - 6}px`);
    fxLayerEl.appendChild(drop);
    setTimeout(() => drop.remove(), 580);
  }
}

function spawnMudFootprint(r, c) {
  if (!cellMetrics.length) return;
  const m = cellMetrics[r][c];
  const mark = document.createElement("span");
  mark.className = "mud-track-mark";
  mark.style.left = `${m.cx}px`;
  mark.style.top = `${m.cy + 12}px`;
  fxLayerEl.appendChild(mark);
  setTimeout(() => mark.remove(), 2250);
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

function configureScoreboardRow1(type, name, steps, cost, nodes) {
  const row1 = document.getElementById("cmp-row-1");
  const dot1 = document.getElementById("cmp-r1-dot");
  row1.className = `sb-row sb-${type}`;
  dot1.className = `sb-dot ${type}`;
  document.getElementById("cmp-r1-name").textContent = name;
  document.getElementById("cmp-r1-steps").textContent = steps;
  document.getElementById("cmp-r1-cost").textContent = cost;
  document.getElementById("cmp-r1-exp").textContent = nodes;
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
    pathStripEl.textContent = "Use Arrow Keys / WASD for manual play, or launch an AI solver →";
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
        el.innerHTML = `<div class="origin-mark">START</div>`;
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

function resetBoard(msg = "Ready! Play manually with Arrow Keys, then Compare vs UCS.", keepManual = false) {
  animToken++;
  isBusy = false;
  isPaused = false;
  releasePauseWaiters();
  isVictory = false;
  if (!keepManual) lastManualRun = null;

  if (dizzyTimer) { clearTimeout(dizzyTimer); dizzyTimer = null; }
  primaryMudSteps = 0;
  altMudSteps = 0;
  robotUcsEl.classList.remove("is-dizzy", "is-muddy", "is-muddy-light");
  robotAltEl.classList.remove("is-dizzy", "is-muddy", "is-muddy-light");

  victoryOverlayEl.classList.add("hidden");
  robotAltEl.classList.add("hidden");
  pathLabelsEl.innerHTML = "";
  fxLayerEl.innerHTML = "";
  robotPos = findStart(baseGrid);
  altBotPos = { ...robotPos };
  collectedCoins.clear();
  ucsPathCoords = [];
  bfsPathCoords = [];
  youPathCoords = [];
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
    resetBoard("Start position updated.");
    return;
  }
  if (cur === "S") {
    audio.err();
    setStatus("Select the 'Start' brush to relocate the starting point.", "error");
    return;
  }
  if (selectedTool === "C" && cur !== "C" && countCoins(baseGrid) >= MAX_COINS) {
    audio.err();
    setStatus(`Maximum ${MAX_COINS} coins allowed for instant state-space search.`, "error");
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
    audio.dizzyBonk();
    triggerWallDizzy(dr, dc);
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

  handleRobotMudStep(robotUcsEl, true, nr, nc, isMud, true);
  if (isMud) spawnTag(nr, nc, "-3 MUD", "mud");

  const key = `${nr},${nc}`;
  if (baseGrid[nr][nc] === "C" && !collectedCoins.has(key)) {
    collectedCoins.add(key);
    cellElements[nr][nc].classList.add("collected");
    audio.coin(collectedCoins.size);
    spawnBurst(nr, nc, "#EAB338", 12);
    spawnTag(nr, nc, "+1 COIN", "coin");
  } else {
    audio.step(isMud);
  }

  placeActor(robotUcsEl, robotPos, false, dr, dc);
  redrawPaths();
  updateHUD();

  const total = countCoins(baseGrid);
  if (total > 0 && collectedCoins.size === total) {
    isVictory = true;
    lastManualRun = {
      path: manualTrail.map((p) => [...p]),
      actions: [...actionHistory],
      steps: stepsTaken,
      cost: totalCost,
    };
    audio.win();
    spawnBurst(nr, nc, "#0D9468", 16);
    vicStepsEl.textContent = String(stepsTaken);
    vicCostEl.textContent = String(totalCost);
    victoryOverlayEl.classList.remove("hidden");
    setStatus(`Cleared in ${stepsTaken} steps (Cost ${totalCost}). Click Compare vs UCS to race your route!`, "success");
    syncControls();
  }
}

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
    setStatus("Place at least 1 coin on the board first.", "error");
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
      setStatus(`${algo}: Coins are walled off — no valid route exists.`, "error");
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
        handleRobotMudStep(robotUcsEl, true, r, c, isMud, speedMs > 0);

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
            spawnTag(r, c, "+1 COIN", "coin");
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

// ============================================================================
// Dedicated YOUR Solution vs Optimal UCS Comparison Race!
// ============================================================================
async function runUserVsUcsCompare() {
  if (!lastManualRun || !lastManualRun.path || lastManualRun.path.length < 2) {
    runRaceMode();
    return;
  }

  const userRun = {
    path: lastManualRun.path.map((p) => [...p]),
    steps: lastManualRun.steps,
    cost: lastManualRun.cost,
  };

  resetBoard("Comparing YOUR manual route (Blue) vs Optimal UCS (Green)...", true);
  manualTrail = [];
  setPrimaryRoverLook("VS_YOU");
  setAltRoverLook("YOU");
  robotAltEl.classList.remove("hidden");
  altBotPos = { ...robotPos };
  placeActor(robotUcsEl, robotPos, true, 0, 0, 4, 3);
  placeActor(robotAltEl, altBotPos, true, 0, 0, -4, -3);

  const token = ++animToken;
  isBusy = true;
  modeBadgeEl.textContent = "YOU vs UCS";
  syncControls();

  try {
    const ucsRes = await fetch("/api/solve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ grid: baseGrid, algorithm: "UCS" }),
    });
    const ucsData = await ucsRes.json();
    if (token !== animToken) return;

    if (!ucsRes.ok || !ucsData.found) {
      audio.err();
      setStatus(ucsData.error || "UCS comparison failed.", "error");
      return;
    }

    comparePanelEl.classList.remove("hidden");
    configureScoreboardRow1("you", "YOU", userRun.steps, userRun.cost, "Manual");
    document.getElementById("cmp-ucs-steps").textContent = ucsData.actions.length;
    document.getElementById("cmp-ucs-cost").textContent = ucsData.total_cost;
    document.getElementById("cmp-ucs-exp").textContent = ucsData.expanded_count;

    expandedCount = ucsData.expanded_count;
    const maxLen = Math.max(userRun.path.length, ucsData.path.length);

    for (let i = 0; i < maxLen; i++) {
      if (token !== animToken) return;

      // Replay YOUR Robot (Blue)
      if (i < userRun.path.length) {
        const [yr, yc] = userRun.path[i];
        const ydr = i > 0 ? yr - altBotPos.row : 0;
        const ydc = i > 0 ? yc - altBotPos.col : 0;
        altBotPos = { row: yr, col: yc };
        youPathCoords.push([yr, yc]);
        if (i > 0) {
          const yMud = baseGrid[yr][yc] === "~";
          handleRobotMudStep(robotAltEl, false, yr, yc, yMud, speedMs > 0);
          if (speedMs > 0 && yMud) spawnTag(yr, yc, "YOU -3", "mud");
        }
        if (speedMs > 0 || i === userRun.path.length - 1) {
          placeActor(robotAltEl, altBotPos, speedMs === 0, ydr, ydc, -4, -3);
        }
      }

      // Advance Optimal UCS Robot (Emerald)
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
          handleRobotMudStep(robotUcsEl, true, ur, uc, isMud, speedMs > 0);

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

    const youMid = userRun.path[Math.floor(userRun.path.length / 2)];
    const ucsMid = ucsData.path[Math.floor(ucsData.path.length / 2)];
    const overlap = youMid && ucsMid && youMid[0] === ucsMid[0] && youMid[1] === ucsMid[1];

    placeOnBoardPathLabel(userRun.path, `YOU • Cost ${userRun.cost}`, "you", overlap ? -18 : 0);
    placeOnBoardPathLabel(ucsData.path, `UCS • Cost ${ucsData.total_cost}`, "ucs", overlap ? 18 : 0);

    const diff = userRun.cost - ucsData.total_cost;
    const verdictEl = document.getElementById("cmp-verdict");
    if (diff === 0) {
      verdictEl.textContent = `🏆 Perfect! Your solution matched optimal UCS (Cost ${ucsData.total_cost})!`;
    } else {
      verdictEl.textContent = `🤖 UCS saved ${diff} cost over your run (UCS: ${ucsData.total_cost} vs You: ${userRun.cost})`;
    }

    isVictory = true;
    audio.win();
    spawnBurst(robotPos.row, robotPos.col, "#0D9468", 16);
    setStatus(`Comparison done — YOU (Blue): Cost ${userRun.cost} vs UCS (Green): Cost ${ucsData.total_cost}.`, "success");
  } catch (_) {
    audio.err();
    setStatus("Cannot connect to Python Flask server.", "error");
  } finally {
    if (token === animToken) { isBusy = false; isPaused = false; syncControls(); }
  }
}

// ============================================================================
// BFS vs UCS Head-to-Head Mode (Available anytime from Strategy panel)
// ============================================================================
async function runRaceMode() {
  if (countCoins(baseGrid) === 0) {
    audio.err();
    setStatus("Place at least 1 coin to race BFS vs UCS.", "error");
    return;
  }

  resetBoard("Racing BFS (Rose) vs UCS (Emerald) — click Pause anytime to inspect.");
  manualTrail = [];
  setPrimaryRoverLook("UCS");
  setAltRoverLook("BFS");
  robotAltEl.classList.remove("hidden");
  altBotPos = { ...robotPos };
  placeActor(robotUcsEl, robotPos, true, 0, 0, 4, 3);
  placeActor(robotAltEl, altBotPos, true, 0, 0, -4, -3);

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
    configureScoreboardRow1(
      "bfs",
      "BFS",
      bfsData.found ? bfsData.actions.length : "—",
      bfsData.found ? bfsData.total_cost : "—",
      bfsData.expanded_count
    );
    document.getElementById("cmp-ucs-steps").textContent = ucsData.found ? ucsData.actions.length : "—";
    document.getElementById("cmp-ucs-cost").textContent = ucsData.found ? ucsData.total_cost : "—";
    document.getElementById("cmp-ucs-exp").textContent = ucsData.expanded_count;

    const verdictEl = document.getElementById("cmp-verdict");
    if (!bfsData.found || !ucsData.found) {
      verdictEl.textContent = "Coins are unreachable — blocked by walls.";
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
        const bdr = i > 0 ? br - altBotPos.row : 0;
        const bdc = i > 0 ? bc - altBotPos.col : 0;
        altBotPos = { row: br, col: bc };
        bfsPathCoords.push([br, bc]);
        if (i > 0) {
          const bMud = baseGrid[br][bc] === "~";
          handleRobotMudStep(robotAltEl, false, br, bc, bMud, speedMs > 0);
          if (speedMs > 0 && bMud) spawnTag(br, bc, "BFS -3", "mud");
        }
        if (speedMs > 0 || i === bfsData.path.length - 1) {
          placeActor(robotAltEl, altBotPos, speedMs === 0, bdr, bdc, -4, -3);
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
          handleRobotMudStep(robotUcsEl, true, ur, uc, isMud, speedMs > 0);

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
    verdictEl.textContent = saved > 0
      ? `UCS wins — saved ${saved} cost by avoiding mud`
      : "Tie — both strategies found equal optimal cost";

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

// Event Wiring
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
  if (selectedMode === "RACE") runRaceMode();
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
  runUserVsUcsCompare();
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
