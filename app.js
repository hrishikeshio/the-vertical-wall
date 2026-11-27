/* ==========================================================================
   THE VERTICAL WALL — Pure Anamorphic 3D Keynote Choreography Engine
   20 Directed Cinematic Beats across 12 Continuous 3D WebGL Chapters
   ========================================================================== */

import { createWorld3D } from './world3d.js';

const CHAPTERS = [
  { num: '01', title: 'The Vertical Wall', act: 'ACT I · SINGULARITY', notes: 'Let the 3D Gargantua Singularity breathe. Click or press Space to launch the flight — audio will gently awaken.' },
  { num: '02', title: 'Anchor Bias', act: 'ACT I · COGNITIVE TRAP', notes: 'Beat 1 shows the comforting linear slope our savanna brains assume. Click again to violently bend the 3D coordinate plane into the 90° vertical wall.' },
  { num: '03', title: 'The Hardware Engine', act: 'ACT I · SUBSTRATE', notes: 'Beat 1 hovers over 2024 megawatt silicon. Click again to erupt all 400 obsidian monoliths into gigawatt cathedrals and deploy orbital solar compute rings.' },
  { num: '04', title: 'The Ignition', act: 'ACT II · RECURSION', notes: 'Beat 1 spins sub-critically in cool cyan. Click again to IGNITE R₀ > 1.0 — feel the camera shake and watch the tokamak core go supernova white-gold.' },
  { num: '05', title: 'Time Dilation', act: 'ACT II · RELATIVITY', notes: 'Beat 1 contrasts 200 Hz biology against 1,000× silicon. Click again to accelerate the 3D photonic tunnel to 1,000,000× and watch subjective centuries fly past.' },
  { num: '06', title: 'The Copy-Paste Species', act: 'ACT II · HIVE MIND', notes: 'Beat 1 crawls slowly at 39 bits/sec. Click again to detonate an instant 10 Tbps weight-merge shockwave across all 84 crystalline 3D minds.' },
  { num: '07', title: 'From Bits to Atoms', act: 'ACT III · NANOFACTORY', notes: 'Watch triple assembly lasers levitate 320 diamondoid atoms off the photonic wafer into a floating crystal lattice. Atoms are just slow software.' },
  { num: '08', title: 'The Compression of Science', act: 'ACT III · DISCOVERY', notes: 'The 3D Celestial Orrery locks onto each domain. Click any line in the bare typographic index to aim the volumetric beam and contrast anchor vs. physical limit.' },
  { num: '09', title: 'Economic Phase Transition', act: 'ACT III · MACRO SHOCK', notes: 'Beat 1 sits in the flat 2.5%/yr industrial era. Click again to sweep the 3D laser caliper right up the towering vermilion GDP cliff.' },
  { num: '10', title: 'The Control Horizon', act: 'ACT IV · ALIGNMENT', notes: 'Beat 1 opens in a violent crimson containment breach. Click again to scale formal verification and lock the emerald geodesic shield around the core.' },
  { num: '11', title: 'Kardashev Escape', act: 'ACT IV · DYSON SWARM', notes: 'Orbit the live GLSL star encircled by 1,200 Keplerian gold-obsidian Dyson mirrors streaming optical power outward. Earth is merely the bootloader.' },
  { num: '12', title: 'The Human Choice', act: 'EPILOGUE · HORIZON', notes: 'Deliver the final line in stillness. One more click dissolves all typography into pure cosmos and the ascending vertical monolith.' }
];

const SCIENCE_DOMAINS = [
  { name: 'Biology & Aging — Longevity Escape Velocity', eta: '2028–2033', text: 'Full in-silico cellular simulation turns biological aging, cancer, and neurodegeneration into solvable software parameters — 100,000× faster than human wet labs.' },
  { name: 'Materials & Nanotech — Atomically Precise Matter', eta: '2029–2036', text: '10⁸ candidate crystals screened daily: room-temperature superconductors, diamondoid composites 100× stronger than steel, and zero-waste desktop nanofactories.' },
  { name: 'Energy & Fusion — Zero-Marginal-Cost Power', eta: '2028–2034', text: 'RL-stabilized net-positive compact fusion paired with orbital solar arrays drops industrial baseload below $0.002/kWh — energy too cheap to meter.' },
  { name: 'Neuroscience & BCI — High-Bandwidth Mind Merge', eta: '2030–2038', text: 'Full connectome mapping and non-invasive nanoscale neural laces unlock gigabit human-AI symbiosis — 1,000,000× the bandwidth of spoken speech.' },
  { name: 'Fundamental Physics — Beyond the Standard Model', eta: '2031–2040', text: 'Superhuman formal mathematics synthesizes 10,000+ novel proofs weekly, unifying quantum gravity and designing tabletop experiments humans never conceived.' },
  { name: 'Space & Propulsion — Solar System Industry', eta: '2032–2045', text: 'Autonomous self-replicating lunar and asteroid factories build orbital compute rings and laser-pushed 0.2c relativistic probes across the light cone.' }
];

const canvas = document.getElementById('webgl-canvas');
const world = createWorld3D(canvas);

const slideEls = Array.from(document.querySelectorAll('.slide'));
const actEl = document.getElementById('hud-act');
const counterEl = document.getElementById('hud-counter');
const titleEl = document.getElementById('hud-title');
const progressEl = document.getElementById('progress-fill');
const drawerEl = document.getElementById('chapter-drawer');
const indexGridEl = document.getElementById('chapter-index-grid');
const notesEl = document.getElementById('notes-overlay');
const notesTitleEl = document.getElementById('notes-title');
const notesBodyEl = document.getElementById('notes-body');

// Helper for crisp cinema text swaps on mid-slide Keynote beats
function swapText(id, html) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('swapping');
  setTimeout(() => {
    el.innerHTML = html;
    el.classList.remove('swapping');
  }, 240);
}

// 20 Choreographed Cinematic Beats across 12 3D Chapters
let dilationMult = 1000;
let dilationHumanSec = 0;

const TIMELINE = [
  // 01
  { chapter: 0, enter() { document.body.classList.remove('mode-pure'); } },

  // 02 · Anchor Bias (Linear -> Vertical Wall)
  {
    chapter: 1,
    enter() {
      world.getChapter(1).setMode(false);
      world.setBeatCamera(0, 0, 0);
      swapText('s2-title', 'Linear brains in a <span class="serif-italic text-cyan">quiet past.</span>');
      swapText('s2-sub', 'Human intuition evolved on the savanna where nothing doubled faster than a generation. We look at 2026 and project a polite +10% slope.');
      swapText('s2-m3', '+10% / yr');
      swapText('s2-m3-cap', 'Human Assumption');
    }
  },
  {
    chapter: 1,
    enter() {
      world.getChapter(1).setMode(true);
      world.setBeatCamera(0.22, -2.5, 0.25);
      world.triggerShake(0.42);
      window.SoundEngine?.playIgnition();
      swapText('s2-title', 'Trying to read a <span class="serif-italic text-flare">vertical wall.</span>');
      swapText('s2-sub', 'Super-exponentials compress four billion years of biology into a flat line along the floor — then tear straight up through the ceiling in months.');
      swapText('s2-m3', 'MONTHS');
      swapText('s2-m3-cap', 'Recursive Doubling');
    }
  },

  // 03 · Hardware Engine (2024 Silicon -> 2035 Orbital Cathedrals)
  {
    chapter: 2,
    enter() {
      world.getChapter(2).setYear(2024);
      world.setBeatCamera(0, 0, 0);
      swapText('s3-title', 'First, the <span class="serif-italic text-cyan">silicon scales.</span>');
      swapText('s3-sub', 'Megawatt training clusters were only the warm-up. Physical compute multiplies 4× annually while algorithmic efficiency doubles every eight months.');
      swapText('s3-m1', '10²⁵');
      swapText('s3-m2', '25×');
      swapText('s3-m3', '100 MW');
    }
  },
  {
    chapter: 2,
    enter() {
      world.getChapter(2).setYear(2035.5);
      world.setBeatCamera(-0.28, 3.0, 0.28);
      window.SoundEngine?.playClick(580);
      swapText('s3-title', 'Ten orders of magnitude <span class="serif-italic text-amber">in a decade.</span>');
      swapText('s3-sub', 'Multiply two exponentials: gigawatt obsidian factories, wafer-scale photonics, and orbital solar compute rings yield 10,000,000,000× effective intelligence.');
      swapText('s3-m1', '10³²');
      swapText('s3-m2', '100,000×');
      swapText('s3-m3', 'ORBITAL TW');
    }
  },

  // 04 · The Ignition (Sub-critical -> Supercritical R0 > 1.0)
  {
    chapter: 3,
    enter() {
      world.getChapter(3).setGain(0.85);
      world.setBeatCamera(0, 0, 0);
      swapText('s4-title', 'Until AI designs <span class="serif-italic text-cyan">the next AI.</span>');
      swapText('s4-sub', 'As long as breakthroughs wait on human PhDs, progress crawls at biological speed. Below R₀ = 1.0, humanity still holds the throttle.');
      swapText('s4-m1', 'R₀ 0.85');
      swapText('s4-m2', '10 yrs/day');
      swapText('s4-m3', 'HUMAN');
    }
  },
  {
    chapter: 3,
    enter() {
      world.getChapter(3).setGain(2.28);
      world.setBeatCamera(0.24, -4.0, 0.55);
      world.triggerShake(1.1);
      window.SoundEngine?.playIgnition();
      swapText('s4-title', 'The Ignition: <span class="serif-italic text-flare">R₀ crosses 1.0.</span>');
      swapText('s4-sub', 'Millions of tireless AI researchers rewrite their own architectures, kernels, and photonic chips 24/7 — compressing a century of science into a weekend.');
      swapText('s4-m1', 'R₀ 2.28');
      swapText('s4-m2', '6.5M yrs/day');
      swapText('s4-m3', 'PHYSICS');
    }
  },

  // 05 · Time Dilation (1,000x -> 1,000,000x Photonic Warp)
  {
    chapter: 4,
    enter() {
      dilationMult = 1000;
      dilationHumanSec = 0;
      world.getChapter(4).setMultiplier(1000);
      world.setBeatCamera(0, 0, 0);
      swapText('s5-title', 'Biology crawls at <span class="serif-italic text-amber">200 hertz.</span>');
      swapText('s5-sub', 'Electrochemical axons propagate at 100 meters per second. Silicon and photonics operate at gigahertz frequencies and the speed of light.');
      swapText('s5-mult', '1,000×');
    }
  },
  {
    chapter: 4,
    enter() {
      dilationMult = 1000000;
      world.getChapter(4).setMultiplier(1000000);
      world.setBeatCamera(0.18, -5.0, 0.35);
      window.SoundEngine?.playIgnition();
      swapText('s5-title', 'A century of science, <span class="serif-italic text-cyan">before lunch.</span>');
      swapText('s5-sub', 'At one million times subjective clock speed, every quiet second you spend reading this sentence is twelve full days of uninterrupted superhuman thought.');
      swapText('s5-mult', '1,000,000×');
    }
  },

  // 06 · The Copy-Paste Species (39 bps -> 10 Tbps Hive Flash)
  {
    chapter: 5,
    enter() {
      world.getChapter(5).setMode('human');
      world.setBeatCamera(0, 0, 0);
      swapText('s6-title', 'Humans die with <span class="serif-italic text-amber">their weights.</span>');
      swapText('s6-sub', 'Every newborn spends twenty years downloading civilization through spoken language at 39 bits per second. One mind learns; eight billion remain unchanged.');
      swapText('s6-m1', '39 bps');
      swapText('s6-m2', '20 YEARS');
    }
  },
  {
    chapter: 5,
    enter() {
      world.getChapter(5).setMode('ai');
      world.getChapter(5).trigger();
      world.setBeatCamera(-0.24, -3.0, 0.32);
      window.SoundEngine?.playClick(760);
      swapText('s6-title', 'The <span class="serif-italic text-cyan">copy-paste</span> species.');
      swapText('s6-sub', 'Train one Nobel-level polymath once. Fork ten million parallel instances in forty milliseconds. Merge every breakthrough back into the hive instantaneously.');
      swapText('s6-m1', '10 Tbps');
      swapText('s6-m2', '40 MS FORK');
    }
  },

  // 07 · From Bits to Atoms
  { chapter: 6, enter() { world.setBeatCamera(0.12, 0, 0.1); } },

  // 08 · Compression of Science (Biology -> Fusion)
  { chapter: 7, enter() { selectScience(0); } },
  { chapter: 7, enter() { selectScience(2); world.setBeatCamera(-0.18, -2.5, 0.15); } },

  // 09 · Economic Phase Transition (Industrial -> Post-AGI Cliff)
  {
    chapter: 8,
    enter() {
      world.getChapter(8).setScrub(0.45);
      world.setBeatCamera(0, 0, 0);
      swapText('s9-title', 'Ten millennia of <span class="serif-italic text-amber">slow compounding.</span>');
      swapText('s9-sub', 'The Industrial Revolution multiplied human muscle and lifted growth from 0.1% to 2.5% per year — doubling civilization once every generation.');
      swapText('s9-m1', '2.5% / yr');
      swapText('s9-m2', '26 YRS');
      swapText('s9-m3', '$85 / hr');
    }
  },
  {
    chapter: 8,
    enter() {
      world.getChapter(8).setScrub(0.94);
      world.setBeatCamera(0.28, -3.5, 0.28);
      window.SoundEngine?.playIgnition();
      swapText('s9-title', 'Intelligence drops to <span class="serif-italic text-flare">the cost of watts.</span>');
      swapText('s9-sub', 'When both cognitive and robotic labor collapse toward the price of electricity, world GDP hits a thermodynamic phase transition — doubling in weeks, not decades.');
      swapText('s9-m1', '300%+ / yr');
      swapText('s9-m2', '6 WEEKS');
      swapText('s9-m3', '$0.00001');
    }
  },

  // 10 · Control Horizon (Containment Breach -> Provable Shield)
  {
    chapter: 9,
    enter() {
      world.getChapter(9).setSafety(24);
      world.setBeatCamera(0, 0, 0.25);
      world.triggerShake(0.55);
      swapText('s10-title', 'Alignment at <span class="serif-italic text-crimson">escape velocity.</span>');
      swapText('s10-sub', 'You do not get a second draft on superintelligence. A mind thinking a million times faster outgrows human committee oversight before we blink.');
      swapText('s10-m1', '<span class="text-crimson">BREACH</span>');
      swapText('s10-m2', '24%');
    }
  },
  {
    chapter: 9,
    enter() {
      world.getChapter(9).setSafety(96);
      world.setBeatCamera(-0.22, -2.0, 0.12);
      window.SoundEngine?.playClick(640);
      swapText('s10-title', 'Only <span class="serif-italic text-emerald">provable safety</span> survives.');
      swapText('s10-sub', 'Mechanistic interpretability, formal mathematical verification, and global coordination must scale super-linearly — locking alignment before capability goes vertical.');
      swapText('s10-m1', '<span class="text-emerald">LOCKED</span>');
      swapText('s10-m2', '96%');
    }
  },

  // 11 · Kardashev Escape
  { chapter: 10, enter() { world.setBeatCamera(0.14, -2.0, 0.15); } },

  // 12 · The Human Choice (Title -> Pure Unobstructed Monolith)
  { chapter: 11, enter() { document.body.classList.remove('mode-pure'); } },
  { chapter: 11, enter() { document.body.classList.add('mode-pure'); world.setBeatCamera(0, -6.5, 0.28); } }
];

// Build bare typographic Science Domain Index (Slide 8)
const domainListEl = document.getElementById('domain-list');
const domainCalloutEl = document.getElementById('domain-callout');
function selectScience(idx) {
  const d = SCIENCE_DOMAINS[idx];
  domainCalloutEl.textContent = d.text;
  world.getChapter(7).setDomain(idx);
  Array.from(domainListEl.children).forEach((row, i) => row.classList.toggle('active', i === idx));
}
SCIENCE_DOMAINS.forEach((d, idx) => {
  const row = document.createElement('button');
  row.className = 'domain-row' + (idx === 0 ? ' active' : '');
  row.innerHTML = `<span class="domain-row-name">${d.name}</span><span class="domain-row-eta">${d.eta}</span>`;
  row.addEventListener('click', (e) => {
    e.stopPropagation();
    selectScience(idx);
    window.SoundEngine?.playClick(500 + idx * 45);
  });
  domainListEl.appendChild(row);
});

// Build Director's Chapter Index Drawer [G]
CHAPTERS.forEach((ch, chIdx) => {
  const btn = document.createElement('button');
  btn.className = 'index-jump' + (chIdx === 0 ? ' current' : '');
  btn.innerHTML = `<span class="mono text-flare" style="font-size:11px;">${ch.num}</span><span style="font-size:16px;font-weight:500;">${ch.title}</span>`;
  btn.addEventListener('click', () => {
    toggleIndex(false);
    const firstBeat = TIMELINE.findIndex((b) => b.chapter === chIdx);
    if (firstBeat >= 0) goToBeat(firstBeat);
  });
  indexGridEl.appendChild(btn);
});

// State Machine
let beatIdx = 0;
let activeChapter = 0;
let autoPlayTimer = null;

function syncHud(chIdx, bIdx) {
  const meta = CHAPTERS[chIdx];
  actEl.textContent = meta.act;
  counterEl.textContent = `${meta.num} / ${String(CHAPTERS.length).padStart(2, '0')}`;
  titleEl.textContent = meta.title.toUpperCase();
  notesTitleEl.textContent = `DIRECTOR'S NOTES · ${meta.num} — ${meta.title}`;
  notesBodyEl.textContent = meta.notes;
  progressEl.style.width = `${((bIdx + 1) / TIMELINE.length) * 100}%`;
  Array.from(indexGridEl.children).forEach((el, i) => el.classList.toggle('current', i === chIdx));
}

function goToBeat(targetBeat) {
  if (targetBeat < 0) return;
  if (targetBeat >= TIMELINE.length) {
    // Clean loop back to opening title
    targetBeat = 0;
  }
  const prevChapter = activeChapter;
  const nextBeat = TIMELINE[targetBeat];
  const nextChapter = nextBeat.chapter;

  document.body.classList.remove('mode-pure');

  if (nextChapter !== prevChapter) {
    slideEls[prevChapter].classList.remove('is-active');
    slideEls[nextChapter].classList.add('is-active');
    activeChapter = nextChapter;
    world.flyToChapter(activeChapter);
    if (window.SoundEngine) {
      window.SoundEngine.setSlideAct(activeChapter);
      window.SoundEngine.playTransition(targetBeat > beatIdx ? 1 : -1);
    }
  }

  beatIdx = targetBeat;
  nextBeat.enter?.();
  syncHud(activeChapter, beatIdx);
}

const nextBeat = () => goToBeat(beatIdx + 1);
const prevBeat = () => goToBeat(beatIdx - 1);

// Auto-Play Director's Film Mode [P]
function toggleAutoPlay() {
  const btn = document.getElementById('btn-play');
  if (autoPlayTimer) {
    clearInterval(autoPlayTimer);
    autoPlayTimer = null;
    btn.textContent = 'AUTO-PLAY [P]';
    btn.classList.remove('active-flare');
  } else {
    if (window.SoundEngine && !window.SoundEngine.isEnabled()) toggleSound();
    btn.textContent = '■ PLAYING [P]';
    btn.classList.add('active-flare');
    autoPlayTimer = setInterval(() => nextBeat(), 6200);
  }
}

function toggleIndex(force) {
  const open = typeof force === 'boolean' ? force : !drawerEl.classList.contains('open');
  drawerEl.classList.toggle('open', open);
  document.getElementById('btn-index')?.classList.toggle('active', open);
}

function toggleNotes(force) {
  const open = typeof force === 'boolean' ? force : !notesEl.classList.contains('open');
  notesEl.classList.toggle('open', open);
  document.getElementById('btn-notes')?.classList.toggle('active', open);
}

function toggleSound() {
  if (!window.SoundEngine) return;
  const on = window.SoundEngine.toggle();
  if (on) window.SoundEngine.setSlideAct(activeChapter);
  const btn = document.getElementById('btn-sound');
  btn.textContent = on ? 'AUDIO: ON [M]' : 'AUDIO [M]';
  btn.classList.toggle('active', on);
}

function toggleFullscreen() {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
  else document.exitFullscreen?.().catch(() => {});
}

// Smart Click-to-Advance vs Drag-to-Orbit on the 3D Stage!
let downX = 0, downY = 0;
canvas.addEventListener('pointerdown', (e) => {
  downX = e.clientX;
  downY = e.clientY;
  canvas.classList.add('dragging');
});
window.addEventListener('pointerup', (e) => {
  canvas.classList.remove('dragging');
  if (e.target !== canvas) return;
  if (drawerEl.classList.contains('open')) return;
  const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
  if (moved < 6) {
    // Pure Keynote click -> advance next cinematic beat!
    nextBeat();
  }
});

// Auto-fade letterbox utility links after 2.6 seconds of stillness for pure cinema immersion
let idleTimer = null;
function wakeUi() {
  document.body.classList.remove('ui-idle');
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => document.body.classList.add('ui-idle'), 2600);
}
window.addEventListener('mousemove', wakeUi, { passive: true });
wakeUi();

// Wire minimal letterbox controls
document.getElementById('btn-play')?.addEventListener('click', toggleAutoPlay);
document.getElementById('btn-sound')?.addEventListener('click', toggleSound);
document.getElementById('btn-notes')?.addEventListener('click', () => toggleNotes());
document.getElementById('btn-index')?.addEventListener('click', () => toggleIndex());
document.getElementById('btn-close-index')?.addEventListener('click', () => toggleIndex(false));
document.getElementById('btn-full')?.addEventListener('click', toggleFullscreen);

// Keyboard & Wheel Controls
window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
    if (drawerEl.classList.contains('open')) return;
    e.preventDefault(); nextBeat();
  } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
    if (drawerEl.classList.contains('open')) return;
    e.preventDefault(); prevBeat();
  } else if (e.key.toLowerCase() === 'p') toggleAutoPlay();
  else if (e.key.toLowerCase() === 'm') toggleSound();
  else if (e.key.toLowerCase() === 'g') toggleIndex();
  else if (e.key.toLowerCase() === 'n') toggleNotes();
  else if (e.key.toLowerCase() === 'c') document.body.classList.toggle('mode-pure');
  else if (e.key.toLowerCase() === 'r') world.resetOrbit();
  else if (e.key.toLowerCase() === 'f') toggleFullscreen();
  else if (e.key === 'Escape') {
    toggleIndex(false);
    toggleNotes(false);
    document.body.classList.remove('mode-pure');
  }
});

let lastWheel = 0;
window.addEventListener('wheel', (e) => {
  if (drawerEl.classList.contains('open')) return;
  const now = Date.now();
  if (now - lastWheel < 850) return;
  if (Math.abs(e.deltaY) > 42) {
    lastWheel = now;
    if (e.deltaY > 0) nextBeat(); else prevBeat();
  }
}, { passive: true });

// Live Time Dilation Clock Ticker (Slide 5)
let lastClockTick = performance.now();
function tickClocks(now) {
  const dt = Math.min(0.1, (now - lastClockTick) / 1000);
  lastClockTick = now;
  if (activeChapter === 4) {
    dilationHumanSec += dt;
    const aiSec = dilationHumanSec * dilationMult;
    const days = aiSec / 86400;
    const yrs = days / 365.25;
    document.getElementById('clock-human').textContent = `${dilationHumanSec.toFixed(1)} sec`;
    document.getElementById('clock-ai').textContent =
      yrs >= 1 ? `${yrs.toFixed(2)} YRS` : days >= 1 ? `${days.toFixed(1)} DAYS` : `${(aiSec / 3600).toFixed(1)} HRS`;
  }
  requestAnimationFrame(tickClocks);
}
requestAnimationFrame(tickClocks);

// Boot Presentation
syncHud(0, 0);
TIMELINE[0].enter();
requestAnimationFrame(() => {
  setTimeout(() => document.getElementById('loader')?.classList.add('hidden'), 320);
});
