/* ==========================================================================
   Procedural Web Audio API Cinematic Soundscape Engine
   Zero external assets — synthesizes ambient sub-harmonic drones & micro-SFX
   ========================================================================== */

window.SoundEngine = (function () {
  let ctx = null;
  let masterGain = null;
  let droneGain = null;
  let filter = null;
  let osc1 = null;
  let osc2 = null;
  let osc3 = null;
  let enabled = false;

  // Harmonic root frequencies per act (Hz) — Hans Zimmer / Interstellar D-minor to F# Lydian lift
  const ACT_PROFILES = [
    { f1: 55.0,  f2: 82.41, f3: 110.0, cutoff: 260 }, // Act I: Tension / Void (A1, E2, A2)
    { f1: 65.41, f2: 98.00, f3: 130.8, cutoff: 420 }, // Act II: Ignition / Recursive Acceleration (C2, G2, C3)
    { f1: 73.42, f2: 110.0, f3: 146.8, cutoff: 580 }, // Act III: Transformation / Atoms & Science (D2, A2, D3)
    { f1: 49.00, f2: 73.42, f3: 123.5, cutoff: 340 }  // Act IV: Cosmic Horizon / Sublime Finale (G1, D2, B2)
  ];

  function init() {
    if (ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0;
    masterGain.connect(ctx.destination);

    filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 260;
    filter.Q.value = 1.4;

    droneGain = ctx.createGain();
    droneGain.gain.value = 0.14;

    osc1 = ctx.createOscillator();
    osc2 = ctx.createOscillator();
    osc3 = ctx.createOscillator();

    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc3.type = 'sine';

    osc1.frequency.value = 55;
    osc2.frequency.value = 82.41;
    osc3.frequency.value = 110;
    osc2.detune.value = -5;
    osc3.detune.value = 6;

    const g1 = ctx.createGain(); g1.gain.value = 0.55;
    const g2 = ctx.createGain(); g2.gain.value = 0.25;
    const g3 = ctx.createGain(); g3.gain.value = 0.20;

    osc1.connect(g1).connect(filter);
    osc2.connect(g2).connect(filter);
    osc3.connect(g3).connect(filter);

    filter.connect(droneGain).connect(masterGain);

    osc1.start();
    osc2.start();
    osc3.start();
  }

  function toggle() {
    init();
    if (!ctx) return false;
    if (ctx.state === 'suspended') ctx.resume();
    enabled = !enabled;
    const now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setTargetAtTime(enabled ? 0.85 : 0.0, now, 0.35);
    if (enabled) playClick(660);
    return enabled;
  }

  function setSlideAct(slideIndex) {
    if (!ctx || !enabled) return;
    const act = slideIndex <= 2 ? 0 : slideIndex <= 5 ? 1 : slideIndex <= 8 ? 2 : 3;
    const p = ACT_PROFILES[act];
    const now = ctx.currentTime;
    osc1.frequency.setTargetAtTime(p.f1, now, 1.4);
    osc2.frequency.setTargetAtTime(p.f2, now, 1.4);
    osc3.frequency.setTargetAtTime(p.f3, now, 1.4);
    filter.frequency.setTargetAtTime(p.cutoff, now, 1.4);
  }

  function playTransition(direction = 1) {
    if (!ctx || !enabled) return;
    const now = ctx.currentTime;

    // Subtle deep cinematic whoosh + harmonic ping
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    const startFreq = direction > 0 ? 110 : 180;
    const endFreq = direction > 0 ? 220 : 95;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.32);

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.075, now + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.45);

    osc.connect(g).connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.48);
  }

  function playClick(freq = 520) {
    if (!ctx || !enabled) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.35, now + 0.06);

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.055, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.09);

    osc.connect(g).connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  function playIgnition() {
    if (!ctx || !enabled) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(180, now);
    f.frequency.exponentialRampToValueAtTime(2400, now + 0.9);

    osc.frequency.setValueAtTime(55, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.9);

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.09, now + 0.15);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 1.15);

    osc.connect(f).connect(g).connect(masterGain);
    osc.start(now);
    osc.stop(now + 1.2);
  }

  return {
    toggle,
    setSlideAct,
    playTransition,
    playClick,
    playIgnition,
    isEnabled: () => enabled
  };
})();
