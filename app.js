/* ==========================================================================
   THE LAST BORING SLIDE — Master Theatrical Choreography & Hash Router
   Act I (#office-1..3) -> 1.4s Live Chart Fracture -> 80-Shard 3D Explosion
   -> 11 Full-Stage 3D Cinema Worlds (#rupture .. #horizon)
   ========================================================================== */

import { createWorld3D } from './world3d.js?v=lbs3';
import { createOfficeChart } from './office.js?v=lbs3';

const SCENES_META = [
  { id: 'office-1',  num: '01', title: 'Enterprise AI Outlook',       act: 'ACT I · THE OFFICE',      office: 0, world: 0, mood: -1, notes: 'Play it completely straight and deadpan. Let the room think they are watching a painfully ordinary corporate strategy deck.' },
  { id: 'office-2',  num: '02', title: 'Baseline Assumptions',        act: 'ACT I · THE OFFICE',      office: 1, world: 0, mood: -1, notes: 'Read two bullets in a dry boardroom tone: "2–4% annual productivity", "25-year policy cycle". This is peak human anchor bias.' },
  { id: 'office-3',  num: '03', title: 'AI Progress (Projected)',     act: 'ACT I · THE LAST SLIDE',  office: 2, world: 0, mood: -1, notes: 'Pause on the polite blue Series 1 line from 2025 to 2070. Say: "This is what every committee expects..." then click to SHATTER REALITY.' },
  { id: 'rupture',   num: '04', title: 'The Rupture',                 act: 'ACT II · REALITY BREACH', card: 0, world: 0, mood: 0, notes: 'Let the 80 shattered PowerPoint shards tumble past the audience in 3D space as the bass drops. The corporate illusion is dead.' },
  { id: 'curve',     num: '05', title: 'The Knee of the Curve',       act: 'ACT II · SUPER-EXPONENTIAL', card: 1, world: 1, mood: 0, notes: 'Ride the 3D luminous highway as 4 billion years of biology compress into the floor — then launch 90° straight into the sky.' },
  { id: 'cathedral', num: '06', title: 'Recursive Ignition',          act: 'ACT II · RECURSION',      card: 2, world: 2, mood: 1, notes: 'Beat 1 frames the symmetrical obsidian compute cathedral in cool cyan. Click again to IGNITE R₀ > 1.0 and shake the room.' },
  { id: 'dilation',  num: '07', title: 'Time Dilation',               act: 'ACT II · RELATIVITY',     card: 3, world: 3, mood: 1, notes: 'Left half: slow golden 200 Hz biological pulse. Right half: photonic light-speed tunnel. Next click accelerates to 1,000,000× subjective time.' },
  { id: 'mitosis',   num: '08', title: 'The Copy-Paste Species',      act: 'ACT II · HIVE MIND',      card: 4, world: 4, mood: 1, notes: 'Beat 1 shows one solitary crystal mind. Next click detonates explosive mitosis into 1,800 synchronized crystalline minds at 10 Tbps.' },
  { id: 'atoms',     num: '09', title: 'Matter Compiler',             act: 'ACT III · NANOFACTORY',   card: 5, world: 5, mood: 2, notes: 'Dismantle the skeptic’s anchor that AI stays on a screen: watch 6 volumetric lasers assemble diamondoid matter atom by atom.' },
  { id: 'science',   num: '10', title: 'A Millennium Before 2035',    act: 'ACT III · DISCOVERY',     card: 6, world: 6, mood: 2, notes: 'Click any bare domain label along the bottom to aim the 3D celestial armillary beam across Biology, Nanotech, Fusion, BCI, Physics, and Space.' },
  { id: 'economy',   num: '11', title: 'The Economic Shockwave',      act: 'ACT III · MACRO SHIFT',   card: 7, world: 7, mood: 2, notes: 'Beat 1 sits in the flat industrial era. Click again to sweep the 3D caliper up the liquid-gold exponential GDP cliff as cognitive cost hits zero.' },
  { id: 'alignment', num: '12', title: "The Razor's Edge",            act: 'ACT IV · ALIGNMENT',      card: 8, world: 8, mood: 3, notes: 'Beat 1 confronts the dead-center crimson superintelligence core breaching containment. Click again to lock the crystalline emerald formal-verification shield.' },
  { id: 'dyson',     num: '13', title: 'Kardashev Escape',            act: 'ACT IV · DYSON SWARM',    card: 9, world: 9, mood: 4, notes: 'Look at the tiny blue dot of Earth on the left dwarfed by 2,200 golden Dyson collector mirrors orbiting a boiling star. Earth was just the bootloader.' },
  { id: 'horizon',   num: '14', title: 'The Human Choice',            act: 'EPILOGUE · HORIZON',      card: 10, world: 10, mood: 4, notes: 'Deliver the final line in stillness. One last click dissolves all typography into pure ascending starlight and the monolith.' }
];

const SCIENCE_DOMAINS = [
  { label: 'Biology & Aging', text: 'LONGEVITY ESCAPE VELOCITY (2028–2033) — Full in-silico cellular simulation solves epigenetics, cancer, and neurodegeneration 100,000× faster than human wet-labs.' },
  { label: 'Nanotech',        text: 'ATOMICALLY PRECISE MATTER (2029–2036) — 10⁸ crystals screened daily: room-temperature superconductors, diamondoid composites, and desktop molecular nanofactories.' },
  { label: 'Fusion',          text: 'ZERO-MARGINAL-COST ENERGY (2028–2034) — RL-stabilized compact net-positive fusion paired with orbital solar arrays drops power below $0.002/kWh.' },
  { label: 'Mind Merge',      text: 'HIGH-BANDWIDTH SYMBIOSIS (2030–2038) — Full connectome mapping and nanoscale neural laces unlock gigabit human-AI mind merge — 1,000,000× spoken speech.' },
  { label: 'Physics',         text: 'BEYOND THE STANDARD MODEL (2031–2040) — Superhuman formal mathematics synthesizes 10,000+ proofs weekly, unifying quantum gravity and exotic vacuum physics.' },
  { label: 'Space',           text: 'SOLAR SYSTEM INDUSTRY (2032–2045) — Autonomous self-replicating lunar and asteroid factories construct orbital compute rings and 0.2c relativistic probes.' }
];

const canvas = document.getElementById('webgl-canvas');
const world = createWorld3D(canvas);
const officeChart = createOfficeChart(document.getElementById('office-slide3-canvas'));

const officeFrame = document.getElementById('office-frame');
const officeSlides = [
  document.getElementById('office-1'),
  document.getElementById('office-2'),
  document.getElementById('office-3')
];
const ruptureFlash = document.getElementById('rupture-flash');
const sceneCards = Array.from(document.querySelectorAll('.scene-card'));
const actEl = document.getElementById('hud-act');
const counterEl = document.getElementById('hud-counter');
const titleEl = document.getElementById('hud-title');
const progressEl = document.getElementById('progress-fill');
const drawerEl = document.getElementById('chapter-drawer');
const indexGridEl = document.getElementById('chapter-index-grid');
const notesEl = document.getElementById('notes-overlay');
const notesTitleEl = document.getElementById('notes-title');
const notesBodyEl = document.getElementById('notes-body');

function swapText(id, html) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('swapping');
  setTimeout(() => { el.innerHTML = html; el.classList.remove('swapping'); }, 220);
}

// 20 Choreographed Theatrical Beats
let dilationMult = 1000;
let dilationHumanSec = 0;

const TIMELINE = [
  // ACT I: THE MUNDANE OFFICE
  { scene: 0 }, // #office-1
  { scene: 1 }, // #office-2
  { scene: 2 }, // #office-3 (clicking next from here triggers the LIVE 1.4s CHART FRACTURE -> 80-SHARD 3D EXPLOSION!)

  // ACT II: THE RUPTURE & SUPER-EXPONENTIAL
  { scene: 3 }, // #rupture
  { scene: 4 }, // #curve

  // 06 · Compute Cathedral (Sub-critical -> Supercritical Ignition!)
  {
    scene: 5,
    enter() {
      world.getWorld(2).setGain(0.85);
      world.setBeatCamera(0, 0, 0);
      swapText('cat-title', 'Until AI designs <span class="serif-italic text-cyan">the next AI.</span>');
      swapText('cat-sub', 'While progress waits on human PhDs, intelligence crawls at biological speed. Below R₀ = 1.0, humanity still holds the throttle.');
      swapText('cat-m1', 'R₀ 0.85');
      swapText('cat-m2', '10 yrs/day');
      swapText('cat-m3', '10²⁶ FLOP');
    }
  },
  {
    scene: 5,
    enter() {
      world.getWorld(2).setGain(2.35);
      world.setBeatCamera(0, -10.0, 0.55);
      world.triggerShake(1.25);
      world.triggerShockwave(0.85);
      window.SoundEngine?.playIgnition();
      swapText('cat-title', 'The Ignition: <span class="serif-italic text-flare">R₀ crosses 1.0.</span>');
      swapText('cat-sub', 'Millions of tireless AI researchers rewrite their own architectures, kernels, and photonic chips 24/7 — compressing a century of science into a weekend.');
      swapText('cat-m1', 'R₀ 2.35');
      swapText('cat-m2', '6.5M yrs/day');
      swapText('cat-m3', '10³² FLOP');
    }
  },

  // 07 · Time Dilation (1,000x -> 1,000,000x Photonic Warp!)
  {
    scene: 6,
    enter() {
      dilationMult = 1000;
      dilationHumanSec = 0;
      world.getWorld(3).setMultiplier(1000);
      world.setBeatCamera(0, 0, 0);
      swapText('dil-title', 'Biology crawls at <span class="serif-italic text-amber">200 hertz.</span>');
      swapText('dil-mult', '1,000×');
    }
  },
  {
    scene: 6,
    enter() {
      dilationMult = 1000000;
      world.getWorld(3).setMultiplier(1000000);
      world.setBeatCamera(0.14, -5.0, 0.35);
      window.SoundEngine?.playIgnition();
      swapText('dil-title', 'A century of science, <span class="serif-italic text-cyan">before lunch.</span>');
      swapText('dil-mult', '1,000,000×');
    }
  },

  // 08 · Copy-Paste Species (1 Mind -> 1,800-Crystal Explosive Mitosis!)
  {
    scene: 7,
    enter() {
      world.getWorld(4).setMitosis(false);
      world.setBeatCamera(0, 0, 0);
      swapText('mit-title', 'Humans die with <span class="serif-italic text-amber">their weights.</span>');
      swapText('mit-sub', 'Every child spends twenty years downloading civilization through spoken speech at 39 bits per second. One mind learns; eight billion remain unchanged.');
      swapText('mit-m1', '39 bps');
      swapText('mit-m2', '20 YEARS');
      swapText('mit-m3', '1 MIND');
    }
  },
  {
    scene: 7,
    enter() {
      world.getWorld(4).setMitosis(true);
      world.setBeatCamera(-0.22, -4.5, 0.45);
      world.triggerShockwave(0.75);
      window.SoundEngine?.playIgnition();
      swapText('mit-title', 'The <span class="serif-italic text-cyan">copy-paste</span> species.');
      swapText('mit-sub', 'Train one Nobel-level polymath once. Fork ten million parallel instances in forty milliseconds. Merge every breakthrough back into the hive instantaneously.');
      swapText('mit-m1', '10 Tbps');
      swapText('mit-m2', '40 MS FORK');
      swapText('mit-m3', '10⁷ MINDS');
    }
  },

  // 09 · Matter Compiler
  { scene: 8, enter() { world.setBeatCamera(0.1, 0, 0.1); } },

  // 10 · Science Armillary (Biology -> Fusion)
  { scene: 9, enter() { selectScience(0); } },
  { scene: 9, enter() { selectScience(2); world.setBeatCamera(-0.18, -2.5, 0.15); } },

  // 11 · Economic Shockwave (Industrial -> Liquid-Gold Cliff)
  {
    scene: 10,
    enter() {
      world.getWorld(7).setScrub(0.42);
      world.setBeatCamera(0, 0, 0);
      swapText('eco-title', 'Ten millennia of <span class="serif-italic text-amber">slow compounding.</span>');
      swapText('eco-sub', 'The Industrial Revolution multiplied human muscle and lifted growth from 0.1% to 2.5% per year — doubling civilization once every generation.');
      swapText('eco-m1', '2.5% / yr');
      swapText('eco-m2', '26 YEARS');
      swapText('eco-m3', '$85 / hr');
    }
  },
  {
    scene: 10,
    enter() {
      world.getWorld(7).setScrub(0.95);
      world.setBeatCamera(0.28, -4.0, 0.32);
      window.SoundEngine?.playIgnition();
      swapText('eco-title', '<span class="strike-anchor">2.5% GDP</span><br /><span class="serif-italic text-flare">Doubling in weeks.</span>');
      swapText('eco-sub', 'When both cognitive and robotic labor collapse toward the price of electricity, world GDP hits a thermodynamic phase transition.');
      swapText('eco-m1', '300%+ / yr');
      swapText('eco-m2', '6 WEEKS');
      swapText('eco-m3', '$0.00001');
    }
  },

  // 12 · The Razor's Edge (HAL-9000 Breach -> Emerald Provable Shield)
  {
    scene: 11,
    enter() {
      world.getWorld(8).setSafety(20);
      world.setBeatCamera(0, 0, 0.35);
      world.triggerShake(0.6);
      swapText('ali-title', 'Can ants align <span class="serif-italic text-crimson">a god?</span>');
      swapText('ali-sub', 'You do not get a second draft on superintelligence. A mind thinking a million times faster outgrows human committees before we can convene a meeting.');
      swapText('ali-m1', '<span class="text-crimson">BREACH</span>');
      swapText('ali-m2', '20%');
    }
  },
  {
    scene: 11,
    enter() {
      world.getWorld(8).setSafety(96);
      world.setBeatCamera(-0.18, -2.5, 0.12);
      swapText('ali-title', 'Only <span class="serif-italic text-emerald">provable safety</span> survives.');
      swapText('ali-sub', 'Mechanistic interpretability, formal mathematical verification, and global coordination must scale super-linearly — locking alignment before capability goes vertical.');
      swapText('ali-m1', '<span class="text-emerald">LOCKED</span>');
      swapText('ali-m2', '96%');
    }
  },

  // 13 · Kardashev II Dyson Swarm
  { scene: 12, enter() { world.setBeatCamera(0.14, -2.5, 0.18); } },

  // 14 · Epilogue -> Pure Unobstructed Monolith
  { scene: 13, enter() { document.body.classList.remove('mode-pure'); } },
  { scene: 13, enter() { document.body.classList.add('mode-pure'); world.setBeatCamera(0, -7.5, 0.3); } }
];

// Build bare interactive Science Tabs (Scene 10)
const sciStrip = document.getElementById('science-strip');
const sciCallout = document.getElementById('sci-callout');
function selectScience(idx) {
  sciCallout.textContent = SCIENCE_DOMAINS[idx].text;
  world.getWorld(6).setDomain(idx);
  Array.from(sciStrip.children).forEach((el, i) => el.classList.toggle('active', i === idx));
}
SCIENCE_DOMAINS.forEach((d, idx) => {
  const b = document.createElement('button');
  b.className = 'sci-tab' + (idx === 0 ? ' active' : '');
  b.textContent = d.label;
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    selectScience(idx);
  });
  sciStrip.appendChild(b);
});

// Build Director's Index Drawer [G]
SCENES_META.forEach((sc, sIdx) => {
  const b = document.createElement('button');
  b.className = 'index-jump' + (sIdx === 0 ? ' current' : '');
  b.innerHTML = `<span class="mono text-flare" style="font-size:11px;">${sc.num}</span><span style="font-size:15px;font-weight:500;">${sc.title}</span>`;
  b.addEventListener('click', () => {
    toggleIndex(false);
    const firstBeat = TIMELINE.findIndex((t) => t.scene === sIdx);
    if (firstBeat >= 0) goToBeat(firstBeat, true);
  });
  indexGridEl.appendChild(b);
});

// State Machine
let beatIdx = 0;
let activeSceneIdx = 0;
let rupturing = false;
let autoTimer = null;

function syncHud(sIdx, bIdx) {
  const meta = SCENES_META[sIdx];
  actEl.textContent = meta.act;
  counterEl.textContent = `${meta.num} / ${String(SCENES_META.length).padStart(2, '0')}`;
  titleEl.textContent = meta.title.toUpperCase();
  notesTitleEl.textContent = `DIRECTOR'S NOTES · ${meta.num} — ${meta.title}`;
  notesBodyEl.textContent = meta.notes;
  progressEl.style.width = `${((bIdx + 1) / TIMELINE.length) * 100}%`;
  Array.from(indexGridEl.children).forEach((el, i) => el.classList.toggle('current', i === sIdx));
  if (location.hash !== `#${meta.id}`) {
    history.replaceState(null, '', `#${meta.id}`);
  }
}

// THE SIGNATURE MOMENT: 1.4s Live Fracture on Office Slide 3 -> 80-Shard 3D Explosion!
function runTheRuptureSequence() {
  if (rupturing) return;
  rupturing = true;
  officeFrame.classList.add('shaking');
  window.SoundEngine?.playChartTension();

  const start = performance.now();
  const dur = 1350;

  function step(now) {
    const p = Math.min(1, (now - start) / dur);
    officeChart.draw(p);
    if (p < 1) {
      requestAnimationFrame(step);
    } else {
      // DETONATE INTO 80 REAL 3D TEXTURED SHARDS!
      officeFrame.classList.remove('shaking');
      world.flyToWorld(0, true);
      world.getWorld(0).shatterFromCanvas(officeChart.canvas);
      world.triggerShake(1.6);
      world.triggerShockwave(1.0);
      window.SoundEngine?.playRuptureExplosion();

      // Split-second flashbang frame
      ruptureFlash.classList.add('boom');
      requestAnimationFrame(() => {
        document.body.classList.remove('mode-office');
        requestAnimationFrame(() => ruptureFlash.classList.remove('boom'));
      });

      rupturing = false;
      enterBeatDirect(3, false);
    }
  }
  requestAnimationFrame(step);
}

function enterBeatDirect(targetBeat, instantCamera = false) {
  const prevScene = activeSceneIdx;
  const nextB = TIMELINE[targetBeat];
  const nextScene = nextB.scene;
  const meta = SCENES_META[nextScene];

  document.body.classList.remove('mode-pure');

  if (typeof meta.office === 'number') {
    // Back inside the sterile Corporate PowerPoint Office!
    document.body.classList.add('mode-office');
    officeSlides.forEach((s, i) => s.classList.toggle('is-active', i === meta.office));
    sceneCards.forEach((c) => c.classList.remove('is-active'));
    officeChart.draw(0);
    world.getWorld(0).resetShatter();
    world.flyToWorld(0, true);
    window.SoundEngine?.setScoreMood(-1);
    if (targetBeat !== beatIdx) window.SoundEngine?.playOfficeClick();
  } else {
    // Full-Stage 3D Cinema Universe!
    document.body.classList.remove('mode-office');
    if (nextScene !== prevScene || !sceneCards[meta.card].classList.contains('is-active')) {
      sceneCards.forEach((c, i) => c.classList.toggle('is-active', i === meta.card));
      world.flyToWorld(meta.world, instantCamera);
      window.SoundEngine?.setScoreMood(meta.mood);
      if (nextScene > 3 && nextScene !== prevScene) {
        window.SoundEngine?.playWarp(targetBeat > beatIdx ? 1 : -1);
      }
    }
  }

  activeSceneIdx = nextScene;
  beatIdx = targetBeat;
  nextB.enter?.();
  syncHud(activeSceneIdx, beatIdx);
}

function goToBeat(targetBeat, skipRuptureAnim = false) {
  if (rupturing) return;
  if (targetBeat < 0) return;
  if (targetBeat >= TIMELINE.length) targetBeat = 0;

  // Trigger the iconic 1.4s Chart Fracture -> 80-Shard 3D Shatter when advancing from #office-3 -> #rupture!
  if (!skipRuptureAnim && beatIdx === 2 && targetBeat === 3) {
    runTheRuptureSequence();
    return;
  }
  enterBeatDirect(targetBeat, skipRuptureAnim);
}

const nextBeat = () => goToBeat(beatIdx + 1);
const prevBeat = () => goToBeat(beatIdx - 1, true);

// Auto-Play Director's Cut [P]
function toggleAutoPlay() {
  const btn = document.getElementById('btn-play');
  if (autoTimer) {
    clearInterval(autoTimer);
    autoTimer = null;
    btn.textContent = 'AUTO-PLAY [P]';
    btn.classList.remove('active-flare');
  } else {
    btn.textContent = '■ PLAYING [P]';
    btn.classList.add('active-flare');
    autoTimer = setInterval(() => nextBeat(), 6000);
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
  const on = window.SoundEngine?.toggleMute();
  const btn = document.getElementById('btn-sound');
  if (btn) {
    btn.textContent = on ? 'SOUND: ON [M]' : 'SOUND: OFF [M]';
    btn.classList.toggle('active', on);
  }
}

function toggleFullscreen() {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
  else document.exitFullscreen?.().catch(() => {});
}

// Click anywhere on Office Layer -> advance slide
document.getElementById('office-layer')?.addEventListener('click', () => nextBeat());

// Smart Click-to-Advance vs Drag-to-Orbit on the 3D Stage
let downX = 0, downY = 0;
canvas.addEventListener('pointerdown', (e) => { downX = e.clientX; downY = e.clientY; canvas.classList.add('dragging'); });
window.addEventListener('pointerup', (e) => {
  canvas.classList.remove('dragging');
  if (e.target !== canvas || drawerEl.classList.contains('open')) return;
  if (Math.hypot(e.clientX - downX, e.clientY - downY) < 6) nextBeat();
});

// Auto-fade letterbox utility links after 2.6s of stillness
let idleTimer = null;
function wakeUi() {
  document.body.classList.remove('ui-idle');
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => document.body.classList.add('ui-idle'), 2600);
}
window.addEventListener('mousemove', wakeUi, { passive: true });
wakeUi();

// Wire controls & keyboard shortcuts
document.getElementById('btn-play')?.addEventListener('click', toggleAutoPlay);
document.getElementById('btn-sound')?.addEventListener('click', toggleSound);
document.getElementById('btn-notes')?.addEventListener('click', () => toggleNotes());
document.getElementById('btn-index')?.addEventListener('click', () => toggleIndex());
document.getElementById('btn-close-index')?.addEventListener('click', () => toggleIndex(false));
document.getElementById('btn-full')?.addEventListener('click', toggleFullscreen);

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
  else if (e.key === 'Escape') { toggleIndex(false); toggleNotes(false); document.body.classList.remove('mode-pure'); }
});

let lastWheel = 0;
window.addEventListener('wheel', (e) => {
  if (drawerEl.classList.contains('open')) return;
  const now = Date.now();
  if (now - lastWheel < 850) return;
  if (Math.abs(e.deltaY) > 42) { lastWheel = now; if (e.deltaY > 0) nextBeat(); else prevBeat(); }
}, { passive: true });

// Live Time Dilation Clock Ticker (Scene 07)
let lastClockTick = performance.now();
function tickClocks(now) {
  const dt = Math.min(0.1, (now - lastClockTick) / 1000);
  lastClockTick = now;
  if (activeSceneIdx === 6) {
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

// Respect initial URL hash (e.g. #office-3, #cathedral, #dyson!)
const initialHash = location.hash.replace('#', '');
const hashSceneIdx = SCENES_META.findIndex((s) => s.id === initialHash);
const startBeat = hashSceneIdx >= 0 ? Math.max(0, TIMELINE.findIndex((t) => t.scene === hashSceneIdx)) : 0;
enterBeatDirect(startBeat, true);
