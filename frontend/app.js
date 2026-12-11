const GRID_SIZE = 8;
const MAX_COINS = 5;
const DIR_ARROW = { UP: "↑", DOWN: "↓", LEFT: "←", RIGHT: "→" };

const STAR_ICON_SVG = `<svg viewBox="0 0 24 24" width="100%" height="100%"><polygon points="12,1.5 15,8.5 22.5,9.3 16.8,14.2 18.5,21.5 12,17.6 5.5,21.5 7.2,14.2 1.5,9.3 9,8.5" fill="#FACC15" stroke="#B45309" stroke-width="1.5" stroke-linejoin="round"/></svg>`;

// Twin Serrated Muddy Tank Tread SVG Stamped onto Floor Behind Muddy Robot
const MUD_TREAD_SVG = `
<svg viewBox="0 0 44 44" width="100%" height="100%" fill="none">
  <!-- Left Muddy Track -->
  <rect x="7" y="4" width="8.5" height="5" rx="1.6" fill="#6E3314"/>
  <rect x="7" y="12" width="8.5" height="5" rx="1.6" fill="#7A3A18"/>
  <rect x="7" y="20" width="8.5" height="5" rx="1.6" fill="#632D10"/>
  <rect x="7" y="28" width="8.5" height="5" rx="1.6" fill="#7A3A18"/>
  <rect x="7" y="36" width="8.5" height="4.5" rx="1.6" fill="#6E3314"/>
  <!-- Right Muddy Track -->
  <rect x="28.5" y="4" width="8.5" height="5" rx="1.6" fill="#7A3A18"/>
  <rect x="28.5" y="12" width="8.5" height="5" rx="1.6" fill="#632D10"/>
  <rect x="28.5" y="20" width="8.5" height="5" rx="1.6" fill="#7A3A18"/>
  <rect x="28.5" y="28" width="8.5" height="5" rx="1.6" fill="#6E3314"/>
  <rect x="28.5" y="36" width="8.5" height="4.5" rx="1.6" fill="#632D10"/>
  <!-- Scattered Mud Clods & Splatters -->
  <circle cx="20" cy="14" r="2.3" fill="#7C3B17"/>
  <circle cx="24" cy="28" r="1.9" fill="#5E290D"/>
  <ellipse cx="21" cy="36" rx="2.6" ry="1.5" fill="#7C3B17"/>
  <circle cx="17.5" cy="7" r="1.4" fill="#8C461F"/>
</svg>`;

// Realistic 3D-Shaded Explorer Robot + 3-Layer Heavy Mud Splatters + Dizzy Stars
function buildRoverSVG(accentColor, badgeText, badgeClass) {
  const id = badgeClass;
  return `
    <span class="rover-tag ${badgeClass}">${badgeText}</span>
    <div class="dizzy-halo" aria-hidden="true">
      <span class="d-star d-star-1">${STAR_ICON_SVG}</span>
      <span class="d-star d-star-2">${STAR_ICON_SVG}</span>
      <span class="d-star d-star-3">${STAR_ICON_SVG}</span>
    </div>
    <svg viewBox="0 0 64 64" width="100%" height="100%" fill="none" class="bot-svg">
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

      <!-- Ground Shadow -->
      <ellipse cx="32" cy="57.5" rx="19" ry="4" fill="#0F172A" opacity="0.22"/>

      <!-- Antenna -->
      <line x1="43" y1="7" x2="41" y2="14" stroke="#64748B" stroke-width="2" stroke-linecap="round"/>
      <circle cx="43.3" cy="6.2" r="2.4" fill="${accentColor}"/>

      <!-- Left & Right Motorized Treads -->
      <rect x="8.5" y="37" width="8.5" height="19" rx="4" fill="url(#darkMetal_${id})" stroke="#0F172A" stroke-width="1.3"/>
      <line x1="9.5" y1="42" x2="16" y2="42" stroke="#64748B" stroke-width="1.2"/>
      <line x1="9.5" y1="46.5" x2="16" y2="46.5" stroke="#64748B" stroke-width="1.2"/>
      <line x1="9.5" y1="51" x2="16" y2="51" stroke="#64748B" stroke-width="1.2"/>

      <rect x="47" y="37" width="8.5" height="19" rx="4" fill="url(#darkMetal_${id})" stroke="#0F172A" stroke-width="1.3"/>
      <line x1="48" y1="42" x2="54.5" y2="42" stroke="#64748B" stroke-width="1.2"/>
      <line x1="48" y1="46.5" x2="54.5" y2="46.5" stroke="#64748B" stroke-width="1.2"/>
      <line x1="48" y1="51" x2="54.5" y2="51" stroke="#64748B" stroke-width="1.2"/>

      <!-- Torso Chassis -->
      <rect x="17" y="35" width="30" height="19" rx="6" fill="url(#metal_${id})" stroke="#334155" stroke-width="1.5"/>
      <rect x="21" y="38.5" width="22" height="11.5" rx="3.5" fill="#1E293B"/>
      <circle cx="32" cy="44.2" r="4.2" fill="url(#core_${id})"/>
      <rect x="23" y="42.5" width="3.5" height="1.4" rx="0.7" fill="#64748B"/>
      <rect x="23" y="45" width="3.5" height="1.4" rx="0.7" fill="#64748B"/>
      <rect x="37.5" y="42.5" width="3.5" height="1.4" rx="0.7" fill="#64748B"/>
      <rect x="37.5" y="45" width="3.5" height="1.4" rx="0.7" fill="#64748B"/>

      <!-- Neck & Sculpted Metallic Head -->
      <rect x="26" y="31" width="12" height="4.5" rx="1.5" fill="#334155"/>
      <rect x="13" y="11" width="38" height="22" rx="9.5" fill="url(#metal_${id})" stroke="#334155" stroke-width="1.6"/>
      <rect x="10" y="17.5" width="3.5" height="9" rx="1.7" fill="${accentColor}"/>
      <rect x="50.5" y="17.5" width="3.5" height="9" rx="1.7" fill="${accentColor}"/>

      <!-- Dark Glass Visor -->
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

      <!-- Dizzy X-Eyes -->
      <g class="bot-dizzy-eyes" stroke="#FACC15" stroke-width="2.3" stroke-linecap="round">
        <line x1="22.8" y1="19.3" x2="28.2" y2="24.7"/>
        <line x1="28.2" y1="19.3" x2="22.8" y2="24.7"/>
        <line x1="35.8" y1="19.3" x2="41.2" y2="24.7"/>
        <line x1="41.2" y1="19.3" x2="35.8" y2="24.7"/>
      </g>

      <!-- LAYER 1: Heavy Caked Mud on Treads & Underneath -->
      <g class="bot-mud-treads">
        <ellipse cx="32" cy="56.5" rx="22" ry="4.5" fill="#6E3212" opacity="0.72"/>
        <path d="M7.5 44 Q12.5 39 17.5 45 L17.5 55 Q12.5 58 7.5 55 Z" fill="#6E3212" stroke="#3E1907" stroke-width="1"/>
        <path d="M46.5 43 Q51.5 38 56.5 44 L56.5 55 Q51.5 58 46.5 55 Z" fill="#6E3212" stroke="#3E1907" stroke-width="1"/>
        <circle cx="11" cy="49" r="2.2" fill="#9A4E22"/>
        <circle cx="52" cy="50" r="2.4" fill="#9A4E22"/>
      </g>

      <!-- LAYER 2: Thick Mud Splatters Across Chassis & Chest -->
      <g class="bot-mud-body">
        <path d="M16 49 Q22 44 28 49 Q34 53 41 47 Q46 44 48 51 Q40 56 26 55 Q18 55 16 49 Z" fill="#7A3815" stroke="#451D09" stroke-width="0.9"/>
        <ellipse cx="22" cy="42" rx="4.2" ry="3.2" fill="#6E3212"/>
        <circle cx="42" cy="40.5" r="3" fill="#85401B"/>
        <circle cx="30" cy="52" r="2" fill="#A6582B"/>
        <circle cx="36" cy="47" r="1.6" fill="#A6582B"/>
      </g>

      <!-- LAYER 3: Dripping Mud Splats on Head, Cheeks & Glass Visor! -->
      <g class="bot-mud-face">
        <path d="M13 24 Q17 21 21 25 Q22.5 29 19 32 Q14 33 13 28 Z" fill="#7A3815" stroke="#451D09" stroke-width="0.9"/>
        <path d="M42 14 Q47 13 49 18 Q48 22 44 21 Q41 19 42 14 Z" fill="#6E3212"/>
        <!-- Drip sliding down right side of visor -->
        <path d="M44 20 Q45.5 24 44.2 28 Q42.5 27.5 43 22 Z" fill="#8C441D"/>
        <circle cx="18.5" cy="18.5" r="2.3" fill="#8C441D"/>
        <circle cx="24" cy="30.5" r="1.8" fill="#6E3212"/>
        <circle cx="47.5" cy="27.5" r="2.4" fill="#7A3815"/>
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
  <path d="M-4 18 C 12 10, 26 26, 44 16 C 52 12, 58 14, 64 18" stroke="var(--mud-stroke)" stroke-width="1.5"/>
  <path d="M-4 32 C 14 24, 28 40, 46 30 C 54 26, 60 28, 64 32" stroke="var(--mud-stroke)" stroke-width="1.5"/>
  <path d="M-4 46 C 16 38, 30 52, 48 44 C 55 40, 60 42, 64 46" stroke="var(--mud-stroke)" stroke-width="1.5"/>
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
// Studio Audio Engine — Independent Mixer Sliders + Tactile SFX + Warm Rhodes
// ============================================================================
class StudioAudio {
  constructor() {
    this.musicOn = true;
    this.sfxOn = true;
    this.bgmLevel = 0.16;
    this.sfxLevel = 0.95;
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

    this.sfxBus = this.ctx.createGain();
    this.sfxBus.gain.value = this.sfxLevel;
    this.sfxBus.connect(comp);

    this.bgmBus = this.ctx.createGain();
    this.bgmBus.gain.value = this.bgmLevel;
    const bgmFilter = this.ctx.createBiquadFilter();
    bgmFilter.type = "lowpass";
    bgmFilter.frequency.value = 1450;
    this.bgmBus.connect(bgmFilter);
    bgmFilter.connect(comp);

    const sr = this.ctx.sampleRate;
    const len = Math.floor(sr * 0.5);
    this.noiseBuffer = this.ctx.createBuffer(1, len, sr);
    const data = this.noiseBuffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return this.ctx;
  }

  setBgmVolume(v) {
    this.bgmLevel = v;
    if (this.bgmBus) this.bgmBus.gain.value = v;
  }

  setSfxVolume(v) {
    this.sfxLevel = v;
    if (this.sfxBus) this.sfxBus.gain.value = v;
  }

  unlock() {
    const ctx = this.initContext();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      ctx.resume().then(() => { if (this.musicOn && !this.bgmTimer) this.startBGM(); }).catch(() => {});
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

  playRhodes(freq, dur, vol = 0.32, delay = 0) {
    if (!this.ctx || this.ctx.state !== "running") return;
    try {
      const t = this.ctx.currentTime + delay;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.015);
      g.gain.exponentialRampToValueAtTime(vol * 0.28, t + 0.22);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      g.connect(this.bgmBus);

      const osc1 = this.ctx.createOscillator();
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(freq, t);
      osc1.connect(g);
      osc1.start(t);
      osc1.stop(t + dur + 0.03);

      const osc2 = this.ctx.createOscillator();
      const g2 = this.ctx.createGain();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(freq * 2, t);
      g2.gain.setValueAtTime(0.0001, t);
      g2.gain.linearRampToValueAtTime(vol * 0.2, t + 0.01);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
      osc2.connect(g2);
      g2.connect(this.bgmBus);
      osc2.start(t);
      osc2.stop(t + 0.27);
    } catch (_) {}
  }

  startBGM() {
    if (this.bgmTimer || !this.musicOn) return;
    const sequence = [
      { notes: [174.61, 261.63, 329.63, 440.0], vol: 0.26 },
      { notes: [523.25], vol: 0.18 },
      { notes: [392.0], vol: 0.15 },
      { notes: [440.0], vol: 0.17 },
      { notes: [164.81, 246.94, 293.66, 392.0], vol: 0.26 },
      { notes: [493.88], vol: 0.18 },
      { notes: [392.0], vol: 0.15 },
      { notes: [329.63], vol: 0.17 },
      { notes: [146.83, 220.0, 261.63, 329.63], vol: 0.26 },
      { notes: [440.0], vol: 0.18 },
      { notes: [392.0], vol: 0.15 },
      { notes: [329.63], vol: 0.17 },
      { notes: [130.81, 196.0, 246.94, 329.63], vol: 0.26 },
      { notes: [392.0], vol: 0.18 },
      { notes: [493.88], vol: 0.17 },
      { notes: [523.25], vol: 0.14 },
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
    if (this.bgmTimer) { clearInterval(this.bgmTimer); this.bgmTimer = null; }
  }

  toggleMusic() {
    this.musicOn = !this.musicOn;
    if (this.musicOn) { this.unlock(); if (!this.bgmTimer) this.startBGM(); }
    else this.stopBGM();
    return this.musicOn;
  }

  toggleSFX() {
    this.sfxOn = !this.sfxOn;
    if (this.sfxOn) this.click();
    return this.sfxOn;
  }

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

  click() { this.sfxTone(740, 0.04, { type: "sine", vol: 0.25, slideTo: 520 }); }
  undo() { this.sfxTone(520, 0.07, { type: "sine", vol: 0.3, slideTo: 340 }); }
  cleanSparkle() { this.sfxTone(1240, 0.09, { type: "sine", vol: 0.16, slideTo: 1580 }); }

  paint(tool) {
    const f = { C: 840, "~": 260, "#": 190, S: 620, ".": 440 }[tool] || 500;
    this.sfxTone(f, 0.06, { type: "triangle", vol: 0.3, slideTo: f * 1.1 });
  }

  step(isMud, isDirtyTrack = false) {
    if (!this.sfxOn) return;
    if (isMud) {
      this.sfxNoise(0.22, { startFreq: 1150, endFreq: 210, Q: 4.2, vol: 0.72 });
      this.sfxTone(160, 0.19, { type: "triangle", vol: 0.52, slideTo: 58 });
      this.sfxTone(240, 0.1, { type: "sine", vol: 0.24, delay: 0.05, slideTo: 105 });
    } else if (isDirtyTrack) {
      this.sfxNoise(0.08, { startFreq: 950, endFreq: 380, Q: 3.5, vol: 0.35 });
      this.sfxTone(260, 0.06, { type: "sine", vol: 0.3, slideTo: 145 });
    } else {
      this.sfxNoise(0.032, { startFreq: 1800, endFreq: 900, Q: 2, vol: 0.26 });
      this.sfxTone(310, 0.055, { type: "sine", vol: 0.34, slideTo: 165 });
    }
  }

  dizzyBonk() {
    if (!this.sfxOn) return;
    this.sfxTone(150, 0.12, { type: "triangle", vol: 0.6, slideTo: 52 });
    this.sfxNoise(0.07, { startFreq: 650, endFreq: 180, Q: 1.5, vol: 0.38 });
    [660, 520, 740, 580].forEach((f, i) => {
      this.sfxTone(f, 0.085, { type: "sine", vol: 0.24, delay: 0.09 + i * 0.075, slideTo: f * 0.92 });
    });
  }

  coin(combo = 1) {
    if (!this.sfxOn) return;
    const base = [880, 987.77, 1108.73, 1174.66, 1318.51][Math.min(4, Math.max(0, combo - 1))];
    this.sfxTone(base, 0.13, { type: "sine", vol: 0.5, delay: 0 });
    this.sfxTone(base * 1.5, 0.28, { type: "triangle", vol: 0.45, delay: 0.06 });
    this.sfxTone(base * 2, 0.22, { type: "sine", vol: 0.22, delay: 0.07 });
  }

  win() {
    if (!this.sfxOn) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.sfxTone(f, i === 3 ? 0.55 : 0.22, { type: "triangle", vol: 0.44, delay: i * 0.085 });
      this.sfxTone(f * 2, 0.25, { type: "sine", vol: 0.18, delay: i * 0.085 });
    });
  }

  err() { this.sfxTone(240, 0.13, { type: "triangle", vol: 0.38, slideTo: 165 }); }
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
// State & Cached Geometry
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
let manualUndoStack = [];
let mudTrackRecords = []; // Persistent floor mud tracks: { prevR, prevC, r, c, level }
let replaySession = null; // For Time-Travel Stepper (◀ / ▶)
let stepsTaken = 0;
let totalCost = 0;
let expandedCount = "—";
let selectedTool = "C";
let selectedMode = "UCS";
let speedMs = 170;
let isPainting = false;
let isBusy = false;
let isPaused = false;
let isVictory = false;
let lastManualRun = null;
let animToken = 0;
let pauseResolvers = [];
let dizzyTimer = null;
let manualLockUntil = 0;
let primaryMudLvl = 0;
let altMudLvl = 0;

// DOM Cache
const gridStageEl = document.getElementById("grid-stage");
const boardEl = document.getElementById("grid-board");
const tracksLayerEl = document.getElementById("tracks-layer");
const pathSvgEl = document.getElementById("path-svg");
const pathLabelsEl = document.getElementById("path-labels-layer");
const fxLayerEl = document.getElementById("fx-layer");
const robotUcsEl = document.getElementById("robot-ucs");
const robotAltEl = document.getElementById("robot-bfs");
const colLabelsEl = document.getElementById("col-labels");
const rowLabelsEl = document.getElementById("row-labels");
const liveDotEl = document.getElementById("live-dot");
const scenarioTitleEl = document.getElementById("scenario-title");
const tileInspectorEl = document.getElementById("tile-inspector");
const coinCountInlineEl = document.getElementById("coin-count-inline");
const moveCountPillEl = document.getElementById("move-count-pill");
const stepperControlsEl = document.getElementById("stepper-controls");
const stepPrevBtn = document.getElementById("step-prev-btn");
const stepNextBtn = document.getElementById("step-next-btn");
const stepPosLabelEl = document.getElementById("step-pos-label");
const pathStripEl = document.getElementById("path-strip");
const stateReadoutEl = document.getElementById("state-readout");
const undoBtn = document.getElementById("undo-btn");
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
const randomMapBtn = document.getElementById("random-map-btn");
const musicToggleBtn = document.getElementById("music-toggle");
const sfxToggleBtn = document.getElementById("sfx-toggle");
const mixerToggleBtn = document.getElementById("mixer-toggle");
const audioPopoverEl = document.getElementById("audio-popover");
const bgmVolInput = document.getElementById("bgm-vol");
const sfxVolInput = document.getElementById("sfx-vol");
const shareMapBtn = document.getElementById("share-map-btn");
const shareModalEl = document.getElementById("share-modal");
const shareCloseBtn = document.getElementById("share-close-btn");
const shareTextareaEl = document.getElementById("share-textarea");
const shareCopyBtn = document.getElementById("share-copy-btn");
const shareLoadBtn = document.getElementById("share-load-btn");
const themeToggleBtn = document.getElementById("theme-toggle");
const comparePanelEl = document.getElementById("compare-panel");
const victoryOverlayEl = document.getElementById("victory-overlay");
const vicStarsEl = document.getElementById("vic-stars");
const vicEfficiencyEl = document.getElementById("vic-efficiency");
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
        updateTileInspector(r, c);
        if (isPainting && selectedTool !== "S") applyToolToCell(r, c);
      });
      boardEl.appendChild(el);
      rowArr.push(el);
    }
    cellElements.push(rowArr);
  }

  boardEl.addEventListener("mouseleave", () => {
    tileInspectorEl.textContent = "Hover any tile to inspect (r, c)";
  });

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
    redrawMudTracks();
  });
  ro.observe(gridStageEl);
}

function updateTileInspector(r, c) {
  if (!baseGrid.length) return;
  const val = baseGrid[r][c];
  const desc = {
    ".": "Floor • Cost 1",
    "~": "Mud • Cost 3 (3× Slower!)",
    "#": "Wall • Impassable",
    "S": "Start Origin • Cost 1",
    "C": "Gold Coin • Cost 1",
  }[val] || "Floor";
  tileInspectorEl.textContent = `(${r}, ${c}) • ${desc}`;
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
  if (mode === "BFS") robotUcsEl.innerHTML = buildRoverSVG("#D9385E", "BFS", "bfs");
  else if (mode === "UCS" || mode === "RACE" || mode === "VS_YOU") robotUcsEl.innerHTML = buildRoverSVG("#0D9468", "UCS", "ucs");
  else robotUcsEl.innerHTML = buildRoverSVG("#3D52D5", "YOU", "you");
}

function setAltRoverLook(mode) {
  if (mode === "YOU") robotAltEl.innerHTML = buildRoverSVG("#3D52D5", "YOU", "you");
  else robotAltEl.innerHTML = buildRoverSVG("#D9385E", "BFS", "bfs");
}

// Progressive 4-level Mud Visual Coating on Robot
function applyMudClass(actorEl, level) {
  actorEl.classList.remove("mud-1", "mud-2", "mud-3", "mud-4");
  if (level >= 1) actorEl.classList.add(`mud-${Math.min(4, level)}`);
}

// Persistent Twin Muddy Tread Tracks Stamped Onto Floor Tiles
function appendMudTrackElement(rec) {
  if (!cellMetrics.length) return;
  const m = cellMetrics[rec.r][rec.c];
  const el = document.createElement("div");
  el.className = "mud-tread-stamp";
  const horizontal = rec.prevR === rec.r && rec.prevC !== rec.c;
  const opacity = rec.level >= 4 ? 0.92 : rec.level === 3 ? 0.78 : rec.level === 2 ? 0.56 : 0.36;
  const size = Math.round(m.w * 0.86);
  el.style.width = `${size}px`;
  el.style.height = `${size}px`;
  el.style.left = `${(m.cx - size / 2).toFixed(1)}px`;
  el.style.top = `${(m.cy - size / 2).toFixed(1)}px`;
  el.style.setProperty("--track-op", String(opacity));
  el.style.opacity = String(opacity);
  el.style.transform = horizontal ? "rotate(90deg)" : "rotate(0deg)";
  el.innerHTML = MUD_TREAD_SVG;
  tracksLayerEl.appendChild(el);
}

function redrawMudTracks() {
  tracksLayerEl.innerHTML = "";
  for (const rec of mudTrackRecords) appendMudTrackElement(rec);
}

function triggerClassPulse(actorEl, cls, ms) {
  actorEl.classList.remove(cls);
  void actorEl.offsetWidth;
  actorEl.classList.add(cls);
  setTimeout(() => actorEl.classList.remove(cls), ms);
}

function handleRobotMudTransition(actorEl, isPrimary, prevR, prevC, r, c, isMud, emitFx = true) {
  let lvl = isPrimary ? primaryMudLvl : altMudLvl;
  let leftDirtyTrack = false;

  if (isMud) {
    lvl = 4;
    if (isPrimary) primaryMudLvl = lvl; else altMudLvl = lvl;
    applyMudClass(actorEl, lvl);
    if (emitFx) {
      spawnMudSplash(r, c);
      triggerClassPulse(actorEl, "is-trudging", 440);
    }
  } else if (lvl > 0) {
    // Stamp visible muddy tread tracks right onto the clean floor tile!
    const rec = { prevR, prevC, r, c, level: lvl };
    mudTrackRecords.push(rec);
    appendMudTrackElement(rec);
    leftDirtyTrack = true;

    lvl -= 1;
    if (isPrimary) primaryMudLvl = lvl; else altMudLvl = lvl;
    applyMudClass(actorEl, lvl);
    if (lvl === 0 && emitFx) audio.cleanSparkle();
  }
  return leftDirtyTrack;
}

function placeActor(actorEl, pos, instant = false, dr = 0, dc = 0, offsetX = 0, offsetY = 0, customDurationMs = null) {
  if (!cellMetrics.length) return;
  const m = cellMetrics[pos.row][pos.col];
  actorEl.classList.toggle("instant", instant);
  if (!instant) {
    const glide = customDurationMs !== null ? customDurationMs : (isBusy ? Math.max(60, Math.round(speedMs * 0.85)) : 140);
    actorEl.style.transitionDuration = `${glide}ms`;
  }
  actorEl.style.width = `${m.w}px`;
  actorEl.style.height = `${m.h}px`;
  actorEl.style.transform = `translate3d(${m.left + offsetX}px, ${m.top + offsetY}px, 0)`;

  const optics = actorEl.querySelector(".bot-optics");
  if (optics) optics.style.transform = `translate(${dc * 3}px, ${dr * 2}px)`;
}

function triggerWallDizzy(dr, dc) {
  if (!cellMetrics.length) return;
  const m = cellMetrics[robotPos.row][robotPos.col];
  robotUcsEl.classList.remove("instant");
  robotUcsEl.style.transitionDuration = "80ms";
  robotUcsEl.style.transform = `translate3d(${m.left + dc * 7}px, ${m.top + dr * 7}px, 0)`;

  robotUcsEl.classList.remove("is-dizzy");
  void robotUcsEl.offsetWidth;
  robotUcsEl.classList.add("is-dizzy");

  setTimeout(() => placeActor(robotUcsEl, robotPos, false, 0, 0, 0, 0, 120), 90);
  if (dizzyTimer) clearTimeout(dizzyTimer);
  dizzyTimer = setTimeout(() => { robotUcsEl.classList.remove("is-dizzy"); dizzyTimer = null; }, 780);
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
    if (len1 < 1 || len2 < 1) { d += ` L ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`; continue; }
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
  const draw = (coords, cls, off) => {
    if (coords.length < 2) return;
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", buildRoundedSvgPath(coords, off, 13));
    p.setAttribute("class", cls);
    pathSvgEl.appendChild(p);
  };

  const dualBfs = bfsPathCoords.length > 1 && ucsPathCoords.length > 1;
  const dualYou = youPathCoords.length > 1 && ucsPathCoords.length > 1;
  if (dualYou) {
    draw(youPathCoords, "beam-you", -3.5);
    draw(ucsPathCoords, "beam-ucs", 3.5);
  } else if (dualBfs) {
    draw(bfsPathCoords, "beam-bfs", -3.5);
    draw(ucsPathCoords, "beam-ucs", 3.5);
  } else {
    draw(bfsPathCoords, "beam-bfs", 0);
    draw(ucsPathCoords, "beam-ucs", 0);
    if (bfsPathCoords.length === 0 && ucsPathCoords.length === 0 && youPathCoords.length === 0) {
      draw(manualTrail, "beam-manual", 0);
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

function spawnConfetti(r, c) {
  if (!cellMetrics.length) return;
  const m = cellMetrics[r][c];
  const palette = ["#0D9468", "#F59E0B", "#3D52D5", "#D9385E", "#38BDF8"];
  for (let i = 0; i < 24; i++) {
    const el = document.createElement("span");
    el.className = "confetti";
    const angle = Math.random() * Math.PI * 2;
    const dist = 28 + Math.random() * 54;
    el.style.left = `${m.cx}px`;
    el.style.top = `${m.cy}px`;
    el.style.background = palette[i % palette.length];
    el.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
    el.style.setProperty("--ty", `${Math.sin(angle) * dist + 18}px`);
    el.style.setProperty("--rot", `${Math.round(Math.random() * 540 - 270)}deg`);
    fxLayerEl.appendChild(el);
    setTimeout(() => el.remove(), 980);
  }
}

function spawnMudSplash(r, c) {
  if (!cellMetrics.length) return;
  const m = cellMetrics[r][c];
  const ring = document.createElement("span");
  ring.className = "mud-ring";
  ring.style.left = `${m.cx}px`;
  ring.style.top = `${m.cy + 8}px`;
  fxLayerEl.appendChild(ring);
  setTimeout(() => ring.remove(), 560);

  for (let i = 0; i < 10; i++) {
    const drop = document.createElement("span");
    drop.className = "mud-drop";
    const angle = -Math.PI + (Math.PI * (i + 0.5)) / 10 + (Math.random() - 0.5) * 0.25;
    const dist = 16 + Math.random() * 19;
    drop.style.left = `${m.cx}px`;
    drop.style.top = `${m.cy + 10}px`;
    drop.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
    drop.style.setProperty("--ty", `${Math.sin(angle) * dist - 7}px`);
    fxLayerEl.appendChild(drop);
    setTimeout(() => drop.remove(), 640);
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
  setTimeout(() => el.remove(), 840);
}

function cloneGrid(g) { return g.map((r) => [...r]); }

function findStart(g) {
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) if (g[r][c] === "S") return { row: r, col: c };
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
  document.getElementById("cmp-row-1").className = `sb-row sb-${type}`;
  document.getElementById("cmp-r1-dot").className = `sb-dot ${type}`;
  document.getElementById("cmp-r1-name").textContent = name;
  document.getElementById("cmp-r1-steps").textContent = steps;
  document.getElementById("cmp-r1-cost").textContent = cost;
  document.getElementById("cmp-r1-exp").textContent = nodes;
}

function updateRunButtonUI() {
  runBtn.className = "btn btn-primary";
  if (selectedMode === "UCS") runBtn.textContent = "▶ Run UCS (Lowest Cost)";
  else if (selectedMode === "BFS") { runBtn.textContent = "▶ Run BFS (Fewest Steps)"; runBtn.classList.add("mode-bfs"); }
  else { runBtn.textContent = "⚔️ Race BFS vs UCS Live"; runBtn.classList.add("mode-race"); }
}

function releasePauseWaiters() {
  while (pauseResolvers.length > 0) pauseResolvers.shift()();
}

function syncControls() {
  runBtn.disabled = isBusy;
  pauseBtn.classList.toggle("hidden", !isBusy);
  pauseBtn.classList.toggle("is-paused", isPaused);
  pauseBtn.textContent = isPaused ? "▶ Resume" : "⏸ Pause";
  hintBtn.disabled = isBusy || isVictory || countCoins(baseGrid) === 0;
  undoBtn.disabled = isBusy || isVictory || manualUndoStack.length === 0;
  liveDotEl.className = "live-dot" + (isPaused ? " paused" : isBusy ? " busy" : isVictory ? " won" : "");

  if (replaySession && !isBusy) {
    stepperControlsEl.classList.remove("hidden");
    stepPosLabelEl.textContent = `${replaySession.index}/${replaySession.maxIndex}`;
    stepPrevBtn.disabled = replaySession.index <= 0;
    stepNextBtn.disabled = replaySession.index >= replaySession.maxIndex;
  } else {
    stepperControlsEl.classList.add("hidden");
  }
}

function updateHUD() {
  const total = countCoins(baseGrid);
  coinCountInlineEl.textContent = `${total}/${MAX_COINS}`;
  statCoinsEl.textContent = `${collectedCoins.size}/${total}`;
  statStepsEl.textContent = String(stepsTaken);
  statCostEl.textContent = String(totalCost);
  statExpandedEl.textContent = String(expandedCount);
  stateReadoutEl.textContent = `(${robotPos.row},${robotPos.col})`;

  moveCountPillEl.textContent = `${actionHistory.length} MOVES`;
  if (actionHistory.length === 0) {
    pathStripEl.textContent = "Arrows / WASD Move • Z Undo • H Hint • R Reset • M Random";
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
  redrawMudTracks();
  updateHUD();
}

function resetBoard(msg = "Ready! Step into Mud to feel the 3× slowdown & muddy tracks.", keepManual = false) {
  animToken++;
  isBusy = false;
  isPaused = false;
  releasePauseWaiters();
  isVictory = false;
  replaySession = null;
  manualUndoStack = [];
  manualLockUntil = 0;
  if (!keepManual) lastManualRun = null;

  if (dizzyTimer) { clearTimeout(dizzyTimer); dizzyTimer = null; }
  primaryMudLvl = 0;
  altMudLvl = 0;
  mudTrackRecords = [];
  robotUcsEl.classList.remove("is-dizzy", "is-trudging", "is-hopping", "mud-1", "mud-2", "mud-3", "mud-4");
  robotAltEl.classList.remove("is-dizzy", "is-trudging", "is-hopping", "mud-1", "mud-2", "mud-3", "mud-4");

  victoryOverlayEl.classList.add("hidden");
  robotAltEl.classList.add("hidden");
  pathLabelsEl.innerHTML = "";
  fxLayerEl.innerHTML = "";
  tracksLayerEl.innerHTML = "";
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

// ============================================================================
// #1 Smart Procedural Solvable Maze Generator (Guaranteed Solvable with Mud!)
// ============================================================================
function generateSolvableRandomMap() {
  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  for (let attempt = 0; attempt < 25; attempt++) {
    const g = Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill("."));

    // Scatter walls (~26% density) keeping corridors open
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (Math.random() < 0.27) g[r][c] = "#";
      }
    }

    // Pick Start near top-left quadrant
    const sr = Math.floor(Math.random() * 2);
    const sc = Math.floor(Math.random() * 2);
    g[sr][sc] = "S";

    // BFS flood-fill to find all reachable cells from Start
    const q = [[sr, sc]];
    const vis = new Set([`${sr},${sc}`]);
    const reachable = [];
    while (q.length) {
      const [r, c] = q.shift();
      if (!(r === sr && c === sc)) reachable.push([r, c]);
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        const k = `${nr},${nc}`;
        if (nr >= 0 && nr < GRID_SIZE && nc >= 0 && nc < GRID_SIZE && g[nr][nc] !== "#" && !vis.has(k)) {
          vis.add(k);
          q.push([nr, nc]);
        }
      }
    }

    if (reachable.length < 24) continue;

    // Shuffle reachable tiles
    for (let i = reachable.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [reachable[i], reachable[j]] = [reachable[j], reachable[i]];
    }

    // Place 3 to 5 coins preferentially spread out
    const coinTarget = 3 + Math.floor(Math.random() * 3);
    const placedCoins = [];
    for (const [r, c] of reachable) {
      if (placedCoins.length >= coinTarget) break;
      const farEnough = placedCoins.every(([cr, cc]) => Math.abs(cr - r) + Math.abs(cc - c) >= 2);
      if (farEnough) {
        g[r][c] = "C";
        placedCoins.push([r, c]);
      }
    }
    if (placedCoins.length < 3) continue;

    // Place 5 to 8 mud tiles on remaining open cells
    const mudTarget = 5 + Math.floor(Math.random() * 4);
    let mudPlaced = 0;
    for (const [r, c] of reachable) {
      if (mudPlaced >= mudTarget) break;
      if (g[r][c] === ".") {
        g[r][c] = "~";
        mudPlaced++;
      }
    }

    baseGrid = g;
    document.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("active"));
    scenarioTitleEl.textContent = `Procedural Maze (${placedCoins.length} Coins, ${mudPlaced} Mud)`;
    resetBoard("Generated a fresh solvable random arena! Try beating UCS.");
    return;
  }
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

// ============================================================================
// #2 Manual Play with 3x Mud Slowdown, Muddy Tracks, Undo & 3-Star Rating
// ============================================================================
function moveManual(dr, dc, forcedDir = null) {
  if (isBusy || isVictory) return;
  const now = performance.now();
  if (now < manualLockUntil) return; // Enforce authentic mud slowdown feel!

  const prevR = robotPos.row;
  const prevC = robotPos.col;
  const nr = prevR + dr;
  const nc = prevC + dc;

  if (nr < 0 || nr >= GRID_SIZE || nc < 0 || nc >= GRID_SIZE || baseGrid[nr][nc] === "#") {
    audio.dizzyBonk();
    triggerWallDizzy(dr, dc);
    return;
  }

  // Push Undo snapshot before applying move
  manualUndoStack.push({
    row: prevR,
    col: prevC,
    steps: stepsTaken,
    cost: totalCost,
    mudLvl: primaryMudLvl,
    collected: new Set(collectedCoins),
    trackCount: mudTrackRecords.length,
  });

  const dir = forcedDir || (dr === -1 ? "UP" : dr === 1 ? "DOWN" : dc === -1 ? "LEFT" : "RIGHT");
  robotPos = { row: nr, col: nc };
  stepsTaken++;
  const isMud = baseGrid[nr][nc] === "~";
  totalCost += isMud ? 3 : 1;
  actionHistory.push(dir);
  manualTrail.push([nr, nc]);
  modeBadgeEl.textContent = "MANUAL";

  // 3× Slower Glide & Physical Lock When Trudging into Mud!
  const glideDuration = isMud ? 430 : 135;
  manualLockUntil = now + (isMud ? 360 : 85);

  const leftTrack = handleRobotMudTransition(robotUcsEl, true, prevR, prevC, nr, nc, isMud, true);
  if (isMud) spawnTag(nr, nc, "-3 SLOW MUD", "mud");

  const key = `${nr},${nc}`;
  if (baseGrid[nr][nc] === "C" && !collectedCoins.has(key)) {
    collectedCoins.add(key);
    cellElements[nr][nc].classList.add("collected");
    triggerClassPulse(robotUcsEl, "is-hopping", 350);
    audio.coin(collectedCoins.size);
    spawnBurst(nr, nc, "#EAB338", 12);
    spawnTag(nr, nc, "+1 COIN", "coin");
  } else {
    audio.step(isMud, leftTrack);
  }

  placeActor(robotUcsEl, robotPos, false, dr, dc, 0, 0, glideDuration);
  redrawPaths();
  updateHUD();

  const total = countCoins(baseGrid);
  if (total > 0 && collectedCoins.size === total) {
    triggerManualVictory(nr, nc);
  }
}

function undoManualMove() {
  if (isBusy || isVictory || manualUndoStack.length === 0) return;
  const snap = manualUndoStack.pop();
  robotPos = { row: snap.row, col: snap.col };
  stepsTaken = snap.steps;
  totalCost = snap.cost;
  primaryMudLvl = snap.mudLvl;
  collectedCoins = snap.collected;
  actionHistory.pop();
  manualTrail.pop();
  mudTrackRecords = mudTrackRecords.slice(0, snap.trackCount);

  // Restore any coin visuals that were un-collected
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (baseGrid[r][c] === "C") {
        cellElements[r][c].classList.toggle("collected", collectedCoins.has(`${r},${c}`));
      }
    }
  }

  applyMudClass(robotUcsEl, primaryMudLvl);
  redrawMudTracks();
  placeActor(robotUcsEl, robotPos, false, 0, 0, 0, 0, 120);
  redrawPaths();
  audio.undo();
  setStatus("Undid last move.", "info");
  updateHUD();
}

async function triggerManualVictory(r, c) {
  isVictory = true;
  lastManualRun = {
    path: manualTrail.map((p) => [...p]),
    actions: [...actionHistory],
    steps: stepsTaken,
    cost: totalCost,
  };
  audio.win();
  spawnConfetti(r, c);
  vicStepsEl.textContent = String(stepsTaken);
  vicCostEl.textContent = String(totalCost);
  vicStarsEl.textContent = "★★★";
  vicEfficiencyEl.textContent = "CALCULATING RATING...";
  victoryOverlayEl.classList.remove("hidden");
  setStatus(`Cleared in ${stepsTaken} steps (Cost ${totalCost}). Click Compare vs UCS!`, "success");
  syncControls();

  // #4 Live 3-Star Efficiency Rating Against Optimal UCS
  try {
    const res = await fetch("/api/solve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ grid: baseGrid, algorithm: "UCS" }),
    });
    const ucs = await res.json();
    if (res.ok && ucs.found && ucs.total_cost > 0) {
      const eff = Math.min(100, Math.round((ucs.total_cost / totalCost) * 100));
      if (totalCost <= ucs.total_cost) {
        vicStarsEl.textContent = "★★★";
        vicEfficiencyEl.textContent = `100% OPTIMAL (MATCHED UCS!)`;
      } else if (eff >= 80) {
        vicStarsEl.textContent = "★★☆";
        vicEfficiencyEl.textContent = `${eff}% EFFICIENCY • UCS BEST: ${ucs.total_cost}`;
      } else {
        vicStarsEl.textContent = "★☆☆";
        vicEfficiencyEl.textContent = `${eff}% EFFICIENCY • UCS BEST: ${ucs.total_cost}`;
      }
    }
  } catch (_) {
    vicEfficiencyEl.textContent = "STAGE CLEARED";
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

// #5 Exploration Heatmap with Discovery Order Numbers
async function animateWave(visited, waveClass, token) {
  const unique = [];
  const seen = new Set();
  for (const [r, c] of visited) {
    const k = `${r},${c}`;
    if (!seen.has(k)) { seen.add(k); unique.push([r, c]); }
  }
  const markCell = (r, c, order) => {
    const cell = cellElements[r][c];
    cell.classList.add(waveClass);
    if (!cell.querySelector(".visit-num")) {
      const badge = document.createElement("span");
      badge.className = "visit-num";
      badge.textContent = String(order);
      cell.appendChild(badge);
    }
  };

  if (speedMs === 0) {
    unique.forEach(([r, c], idx) => markCell(r, c, idx + 1));
    return;
  }
  for (let i = 0; i < unique.length; i++) {
    if (token !== animToken) return;
    const [r, c] = unique[i];
    markCell(r, c, i + 1);
    await waitPace(0.2, token);
  }
}

// ============================================================================
// #3 Time-Travel Stepper (Inspect Any Single Step of AI Solution Back/Forward)
// ============================================================================
function renderReplayFrame(idx) {
  if (!replaySession) return;
  replaySession.index = Math.max(0, Math.min(replaySession.maxIndex, idx));
  const { algo, path, actions } = replaySession;

  robotPos = { row: path[0][0], col: path[0][1] };
  collectedCoins.clear();
  ucsPathCoords = [];
  bfsPathCoords = [];
  actionHistory = [];
  mudTrackRecords = [];
  stepsTaken = 0;
  totalCost = 0;
  primaryMudLvl = 0;

  const targetArr = algo === "BFS" ? bfsPathCoords : ucsPathCoords;
  targetArr.push([robotPos.row, robotPos.col]);

  for (let i = 1; i <= replaySession.index; i++) {
    const [prevR, prevC] = path[i - 1];
    const [r, c] = path[i];
    const isMud = baseGrid[r][c] === "~";
    stepsTaken = i;
    totalCost += isMud ? 3 : 1;
    actionHistory.push(actions[i - 1]);
    targetArr.push([r, c]);
    if (baseGrid[r][c] === "C") collectedCoins.add(`${r},${c}`);

    if (isMud) primaryMudLvl = 4;
    else if (primaryMudLvl > 0) {
      mudTrackRecords.push({ prevR, prevC, r, c, level: primaryMudLvl });
      primaryMudLvl--;
    }
    robotPos = { row: r, col: c };
  }

  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (baseGrid[r][c] === "C") cellElements[r][c].classList.toggle("collected", collectedCoins.has(`${r},${c}`));
    }
  }

  applyMudClass(robotUcsEl, primaryMudLvl);
  redrawMudTracks();
  placeActor(robotUcsEl, robotPos, false, 0, 0, 0, 0, 140);
  redrawPaths();
  updateHUD();
}

// ============================================================================
// Single Solver (BFS or UCS) with 3× Mud Slowdown & Exploration Order Numbers
// ============================================================================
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

    if (!res.ok) { audio.err(); setStatus(data.error || "Solver error.", "error"); return; }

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
      const prevR = i > 0 ? data.path[i - 1][0] : r;
      const prevC = i > 0 ? data.path[i - 1][1] : c;
      const dr = r - prevR;
      const dc = c - prevC;
      pathArr.push([r, c]);
      robotPos = { row: r, col: c };

      let isMud = false;
      if (i > 0) {
        stepsTaken = i;
        isMud = baseGrid[r][c] === "~";
        totalCost += isMud ? 3 : 1;
        actionHistory.push(data.actions[i - 1]);
        const leftTrack = handleRobotMudTransition(robotUcsEl, true, prevR, prevC, r, c, isMud, speedMs > 0);

        const key = `${r},${c}`;
        const gotCoin = baseGrid[r][c] === "C" && !collectedCoins.has(key);
        if (gotCoin) {
          collectedCoins.add(key);
          cellElements[r][c].classList.add("collected");
        }
        if (speedMs > 0) {
          if (isMud) spawnTag(r, c, "-3 SLOW MUD", "mud");
          if (gotCoin) {
            triggerClassPulse(robotUcsEl, "is-hopping", 320);
            audio.coin(collectedCoins.size);
            spawnBurst(r, c, "#EAB338", 12);
            spawnTag(r, c, "+1 COIN", "coin");
          } else {
            audio.step(isMud, leftTrack);
          }
        }
      }

      if (speedMs > 0 || i === data.path.length - 1) {
        const glide = isMud ? Math.round(speedMs * 2.5) : Math.max(60, Math.round(speedMs * 0.85));
        placeActor(robotUcsEl, robotPos, speedMs === 0, dr, dc, 0, 0, glide);
        redrawPaths();
        updateHUD();
        await waitPace(isMud ? 2.7 : 1.0, token);
      }
    }

    if (token !== animToken) return;
    placeOnBoardPathLabel(data.path, `${algo} • ${stepsTaken} steps • Cost ${data.total_cost}`, algo.toLowerCase());

    replaySession = { algo, path: data.path, actions: data.actions, index: data.path.length - 1, maxIndex: data.path.length - 1 };
    isVictory = true;
    audio.win();
    spawnConfetti(robotPos.row, robotPos.col);
    setStatus(`${algo} done — Cost ${data.total_cost}. Use ◀ ▶ below the board to inspect any step!`, "success");
  } catch (_) {
    audio.err();
    setStatus("Cannot connect to Python Flask server.", "error");
  } finally {
    if (token === animToken) { isBusy = false; isPaused = false; syncControls(); }
  }
}

// Cost-Proportional Timeline Builder (Floor = 1 tick, Mud = 3 ticks -> Real Speed Difference!)
function buildCostTimeline(path) {
  const events = [];
  let tick = 0;
  for (let i = 1; i < path.length; i++) {
    const [prevR, prevC] = path[i - 1];
    const [r, c] = path[i];
    const isMud = baseGrid[r][c] === "~";
    const cost = isMud ? 3 : 1;
    events.push({ stepIdx: i, startTick: tick, endTick: tick + cost, prevR, prevC, r, c, isMud, cost });
    tick += cost;
  }
  return { events, totalTicks: tick };
}

// ============================================================================
// Dual-Robot Real-Time Cost Race Engine (Used by BOTH "YOU vs UCS" & "BFS vs UCS")
// ============================================================================
async function executeDualCostRace({ altType, altName, altPath, altSteps, altCost, altNodes, ucsData, verdictText }) {
  const token = animToken;
  const altTL = buildCostTimeline(altPath);
  const ucsTL = buildCostTimeline(ucsData.path);
  const maxTick = Math.max(altTL.totalTicks, ucsTL.totalTicks);

  const altTargetCoords = altType === "you" ? youPathCoords : bfsPathCoords;
  altTargetCoords.push([altPath[0][0], altPath[0][1]]);
  ucsPathCoords.push([ucsData.path[0][0], ucsData.path[0][1]]);

  const altMap = new Map(altTL.events.map((e) => [e.startTick, e]));
  const ucsMap = new Map(ucsTL.events.map((e) => [e.startTick, e]));

  for (let t = 0; t <= maxTick; t++) {
    if (token !== animToken) return false;

    const aEv = altMap.get(t);
    if (aEv) {
      altBotPos = { row: aEv.r, col: aEv.c };
      altTargetCoords.push([aEv.r, aEv.c]);
      handleRobotMudTransition(robotAltEl, false, aEv.prevR, aEv.prevC, aEv.r, aEv.c, aEv.isMud, speedMs > 0);
      if (speedMs > 0 && aEv.isMud) spawnTag(aEv.r, aEv.c, `${altName} -3`, "mud");
      if (speedMs > 0 || aEv.stepIdx === altPath.length - 1) {
        const glide = aEv.isMud ? Math.round(speedMs * 2.65) : Math.max(55, Math.round(speedMs * 0.85));
        placeActor(robotAltEl, altBotPos, speedMs === 0, aEv.r - aEv.prevR, aEv.c - aEv.prevC, -4, -3, glide);
      }
    }

    const uEv = ucsMap.get(t);
    if (uEv) {
      robotPos = { row: uEv.r, col: uEv.c };
      ucsPathCoords.push([uEv.r, uEv.c]);
      stepsTaken = uEv.stepIdx;
      totalCost += uEv.cost;
      actionHistory.push(ucsData.actions[uEv.stepIdx - 1]);
      const leftTrack = handleRobotMudTransition(robotUcsEl, true, uEv.prevR, uEv.prevC, uEv.r, uEv.c, uEv.isMud, speedMs > 0);

      const key = `${uEv.r},${uEv.c}`;
      const gotCoin = baseGrid[uEv.r][uEv.c] === "C" && !collectedCoins.has(key);
      if (gotCoin) {
        collectedCoins.add(key);
        cellElements[uEv.r][uEv.c].classList.add("collected");
      }
      if (speedMs > 0) {
        if (gotCoin) {
          triggerClassPulse(robotUcsEl, "is-hopping", 300);
          audio.coin(collectedCoins.size);
          spawnBurst(uEv.r, uEv.c, "#EAB338", 10);
        } else {
          audio.step(uEv.isMud, leftTrack);
        }
      }
      if (speedMs > 0 || uEv.stepIdx === ucsData.path.length - 1) {
        const glide = uEv.isMud ? Math.round(speedMs * 2.65) : Math.max(55, Math.round(speedMs * 0.85));
        placeActor(robotUcsEl, robotPos, speedMs === 0, uEv.r - uEv.prevR, uEv.c - uEv.prevC, 4, 3, glide);
      }
    }

    if (speedMs > 0 || t === maxTick) {
      redrawPaths();
      updateHUD();
      if (t < maxTick) await waitPace(1.0, token);
    }
  }

  if (token !== animToken) return false;

  const altMid = altPath[Math.floor(altPath.length / 2)];
  const ucsMid = ucsData.path[Math.floor(ucsData.path.length / 2)];
  const overlap = altMid && ucsMid && altMid[0] === ucsMid[0] && altMid[1] === ucsMid[1];

  placeOnBoardPathLabel(altPath, `${altName} • Cost ${altCost}`, altType, overlap ? -18 : 0);
  placeOnBoardPathLabel(ucsData.path, `UCS • Cost ${ucsData.total_cost}`, "ucs", overlap ? 18 : 0);
  document.getElementById("cmp-verdict").textContent = verdictText;

  isVictory = true;
  audio.win();
  spawnConfetti(robotPos.row, robotPos.col);
  return true;
}

async function runUserVsUcsCompare() {
  if (!lastManualRun || !lastManualRun.path || lastManualRun.path.length < 2) {
    runRaceMode();
    return;
  }

  const userRun = { path: lastManualRun.path.map((p) => [...p]), steps: lastManualRun.steps, cost: lastManualRun.cost };
  resetBoard("Racing YOUR route (Blue) vs Optimal UCS (Green) — Mud slows 3×!", true);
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
    if (!ucsRes.ok || !ucsData.found) { audio.err(); setStatus(ucsData.error || "Comparison failed.", "error"); return; }

    comparePanelEl.classList.remove("hidden");
    configureScoreboardRow1("you", "YOU", userRun.steps, userRun.cost, "Manual");
    document.getElementById("cmp-ucs-steps").textContent = ucsData.actions.length;
    document.getElementById("cmp-ucs-cost").textContent = ucsData.total_cost;
    document.getElementById("cmp-ucs-exp").textContent = ucsData.expanded_count;
    expandedCount = ucsData.expanded_count;

    const diff = userRun.cost - ucsData.total_cost;
    const verdict = diff <= 0
      ? `🏆 Perfect! Your solution matched optimal UCS (Cost ${ucsData.total_cost})!`
      : `🤖 UCS saved ${diff} cost over your run (UCS: ${ucsData.total_cost} vs You: ${userRun.cost})`;

    const ok = await executeDualCostRace({
      altType: "you", altName: "YOU", altPath: userRun.path,
      altSteps: userRun.steps, altCost: userRun.cost, altNodes: "Manual",
      ucsData, verdictText: verdict,
    });
    if (ok) setStatus(`Comparison complete — YOU: Cost ${userRun.cost} vs UCS: Cost ${ucsData.total_cost}.`, "success");
  } catch (_) {
    audio.err();
    setStatus("Cannot connect to Python Flask server.", "error");
  } finally {
    if (token === animToken) { isBusy = false; isPaused = false; syncControls(); }
  }
}

async function runRaceMode() {
  if (countCoins(baseGrid) === 0) {
    audio.err();
    setStatus("Place at least 1 coin to race BFS vs UCS.", "error");
    return;
  }

  resetBoard("Live Cost Race: BFS (Rose) vs UCS (Green) — watch Mud slow BFS down 3×!");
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
      fetch("/api/solve", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ grid: baseGrid, algorithm: "BFS" }) }),
      fetch("/api/solve", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ grid: baseGrid, algorithm: "UCS" }) }),
    ]);

    const bfsData = await bfsRes.json();
    const ucsData = await ucsRes.json();
    if (token !== animToken) return;
    if (!bfsRes.ok || !ucsRes.ok) { audio.err(); setStatus(bfsData.error || ucsData.error || "Race failed.", "error"); return; }

    comparePanelEl.classList.remove("hidden");
    configureScoreboardRow1("bfs", "BFS", bfsData.found ? bfsData.actions.length : "—", bfsData.found ? bfsData.total_cost : "—", bfsData.expanded_count);
    document.getElementById("cmp-ucs-steps").textContent = ucsData.found ? ucsData.actions.length : "—";
    document.getElementById("cmp-ucs-cost").textContent = ucsData.found ? ucsData.total_cost : "—";
    document.getElementById("cmp-ucs-exp").textContent = ucsData.expanded_count;

    if (!bfsData.found || !ucsData.found) {
      document.getElementById("cmp-verdict").textContent = "Coins are unreachable — blocked by walls.";
      audio.err();
      setStatus("No valid path exists.", "error");
      return;
    }

    expandedCount = ucsData.expanded_count;
    const saved = bfsData.total_cost - ucsData.total_cost;
    const verdict = saved > 0
      ? `🏆 UCS wins! Avoided slow Mud & saved ${saved} cost`
      : "🤝 Tie — both strategies found equal optimal cost";

    const ok = await executeDualCostRace({
      altType: "bfs", altName: "BFS", altPath: bfsData.path,
      altSteps: bfsData.actions.length, altCost: bfsData.total_cost, altNodes: bfsData.expanded_count,
      ucsData, verdictText: verdict,
    });
    if (ok) setStatus(`Race finished — BFS: Cost ${bfsData.total_cost} vs UCS: Cost ${ucsData.total_cost}.`, "success");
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
    manualLockUntil = 0;
    moveManual(nr - robotPos.row, nc - robotPos.col, data.actions[0]);
    if (!isVictory) setStatus(`Hint (${algo}): Moved ${data.actions[0]}.`, "info");
  } catch (_) {
    audio.err();
    setStatus("Hint request failed.", "error");
  }
}

// ============================================================================
// #8 Export / Import Map Code
// ============================================================================
function openShareModal() {
  shareTextareaEl.value = baseGrid.map((row) => row.join("")).join("\n");
  shareModalEl.classList.remove("hidden");
}

function loadMapFromText(raw) {
  const lines = raw.trim().split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length !== GRID_SIZE || lines.some((l) => l.length !== GRID_SIZE)) {
    audio.err();
    setStatus("Invalid map code: must be 8 lines of 8 characters (., ~, #, S, C).", "error");
    return false;
  }
  const allowed = new Set([".", "~", "#", "S", "C"]);
  let starts = 0, coins = 0;
  const parsed = lines.map((line) => [...line]);
  for (const row of parsed) {
    for (const ch of row) {
      if (!allowed.has(ch)) { audio.err(); setStatus(`Invalid character '${ch}' in map.`, "error"); return false; }
      if (ch === "S") starts++;
      if (ch === "C") coins++;
    }
  }
  if (starts !== 1 || coins > MAX_COINS) {
    audio.err();
    setStatus(`Map must have exactly 1 'S' and at most ${MAX_COINS} 'C' coins.`, "error");
    return false;
  }
  baseGrid = parsed;
  document.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("active"));
  scenarioTitleEl.textContent = "Imported Custom Arena";
  resetBoard("Custom map loaded successfully!");
  return true;
}

// ============================================================================
// Event Wiring + Pro Keyboard Shortcuts
// ============================================================================
document.querySelectorAll("[data-preset]").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.blur(); audio.click();
    document.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    loadPreset(btn.dataset.preset);
  });
});

randomMapBtn.addEventListener("click", () => { randomMapBtn.blur(); audio.click(); generateSolvableRandomMap(); });

document.querySelectorAll("[data-tool]").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.blur(); audio.click();
    document.querySelectorAll("[data-tool]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedTool = btn.dataset.tool;
  });
});

undoBtn.addEventListener("click", () => { undoBtn.blur(); undoManualMove(); });

stepPrevBtn.addEventListener("click", () => {
  stepPrevBtn.blur(); audio.click();
  if (replaySession) renderReplayFrame(replaySession.index - 1);
});

stepNextBtn.addEventListener("click", () => {
  stepNextBtn.blur(); audio.click();
  if (replaySession) renderReplayFrame(replaySession.index + 1);
});

document.querySelectorAll("[data-mode]").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.blur(); audio.click();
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
    btn.blur(); audio.click();
    document.querySelectorAll("[data-speed]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    speedMs = Number(btn.dataset.speed);
  });
});

musicToggleBtn.addEventListener("click", () => { musicToggleBtn.blur(); musicToggleBtn.classList.toggle("active", audio.toggleMusic()); });
sfxToggleBtn.addEventListener("click", () => { sfxToggleBtn.blur(); sfxToggleBtn.classList.toggle("active", audio.toggleSFX()); });

mixerToggleBtn.addEventListener("click", (e) => {
  e.stopPropagation(); mixerToggleBtn.blur(); audio.click();
  audioPopoverEl.classList.toggle("hidden");
});
audioPopoverEl.addEventListener("click", (e) => e.stopPropagation());
document.addEventListener("click", () => audioPopoverEl.classList.add("hidden"));

bgmVolInput.addEventListener("input", (e) => audio.setBgmVolume(Number(e.target.value) / 100));
sfxVolInput.addEventListener("input", (e) => audio.setSfxVolume(Number(e.target.value) / 100));

shareMapBtn.addEventListener("click", () => { shareMapBtn.blur(); audio.click(); openShareModal(); });
shareCloseBtn.addEventListener("click", () => { shareCloseBtn.blur(); shareModalEl.classList.add("hidden"); });
shareCopyBtn.addEventListener("click", () => {
  shareCopyBtn.blur(); audio.click();
  navigator.clipboard?.writeText(shareTextareaEl.value);
  shareCopyBtn.textContent = "Copied ✓";
  setTimeout(() => { shareCopyBtn.textContent = "Copy Code"; }, 1200);
});
shareLoadBtn.addEventListener("click", () => {
  shareLoadBtn.blur();
  if (loadMapFromText(shareTextareaEl.value)) {
    audio.click();
    shareModalEl.classList.add("hidden");
  }
});

themeToggleBtn.addEventListener("click", () => {
  themeToggleBtn.blur(); audio.click();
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
  pauseBtn.blur(); audio.click();
  isPaused = !isPaused;
  if (!isPaused) releasePauseWaiters();
  setStatus(isPaused ? "Paused — inspect the board or click Resume." : "Resumed playback...", "info");
  syncControls();
});

hintBtn.addEventListener("click", () => { hintBtn.blur(); requestHint(); });
resetBtn.addEventListener("click", () => { resetBtn.blur(); audio.click(); resetBoard(); });

vicRaceBtn.addEventListener("click", () => { vicRaceBtn.blur(); runUserVsUcsCompare(); });
vicReplayBtn.addEventListener("click", () => { vicReplayBtn.blur(); audio.click(); resetBoard(); });
vicCloseBtn.addEventListener("click", () => { vicCloseBtn.blur(); audio.click(); victoryOverlayEl.classList.add("hidden"); });

document.addEventListener("keydown", (e) => {
  if (!shareModalEl.classList.contains("hidden")) {
    if (e.key === "Escape") shareModalEl.classList.add("hidden");
    return;
  }
  if (e.code === "Space" && isBusy) { e.preventDefault(); pauseBtn.click(); return; }
  if ((e.key === "z" || e.key === "Z") && !isBusy && !isVictory) { e.preventDefault(); undoManualMove(); return; }
  if (e.key === "r" || e.key === "R") { e.preventDefault(); audio.click(); resetBoard(); return; }
  if ((e.key === "h" || e.key === "H") && !isBusy && !isVictory) { e.preventDefault(); requestHint(); return; }
  if ((e.key === "m" || e.key === "M") && !isBusy) { e.preventDefault(); audio.click(); generateSolvableRandomMap(); return; }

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
