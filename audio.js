/* ==========================================================================
   THE LAST BORING SLIDE — Theatrical Web Audio Cinema Sound Engine
   Deadpan Office Click -> Rising Fracture Hum -> Glass Shatter + Sub-Bass Drop
   -> Evolving Zimmer-Style Harmonic Score
   ========================================================================== */

window.SoundEngine = (function () {
  let ctx = null;
  let master = null;
  let droneGain = null;
  let droneFilter = null;
  let oscs = [];
  let muted = false;
  let scoreActive = false;

  const ACT_CHORDS = [
    // Act II: Post-Rupture Awe (D1, A1, D2, F2)
    { freqs: [36.71, 55.0, 73.42, 87.31], cutoff: 280 },
    // Act II-B: Acceleration / Ignition (E1, B1, E2, G#2)
    { freqs: [41.20, 61.74, 82.41, 103.83], cutoff: 460 },
    // Act III: Physical Transcendence / Gold (C1, G1, C2, E2)
    { freqs: [32.70, 49.0, 65.41, 82.41], cutoff: 380 },
    // Act IV: Alignment Tension (C#1, G1 tritone, C#2, D2)
    { freqs: [34.65, 49.0, 69.30, 73.42], cutoff: 520 },
    // Act V: Cosmic Sublime Finale (D1, A1, E2, F#2 Lydian)
    { freqs: [36.71, 55.0, 82.41, 92.50], cutoff: 320 }
  ];

  function ensure() {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume();
      return true;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.85;
    master.connect(ctx.destination);

    droneFilter = ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.value = 220;
    droneFilter.Q.value = 1.6;

    droneGain = ctx.createGain();
    droneGain.gain.value = 0.0;
    droneFilter.connect(droneGain).connect(master);

    const types = ['sine', 'sawtooth', 'triangle', 'sine'];
    const gains = [0.45, 0.14, 0.22, 0.19];
    const detunes = [0, -7, 6, 4];

    for (let i = 0; i < 4; i++) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = types[i];
      o.frequency.value = ACT_CHORDS[0].freqs[i];
      o.detune.value = detunes[i];
      g.gain.value = gains[i];
      o.connect(g).connect(droneFilter);
      o.start();
      oscs.push(o);
    }
    return true;
  }

  // Deadpan mechanical PowerPoint slide clicker sound
  function playOfficeClick() {
    if (muted || !ensure()) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(1400, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.018);
    g.gain.setValueAtTime(0.04, now);
    g.gain.exponentialRampToValueAtTime(0.0005, now + 0.025);
    osc.connect(g).connect(master);
    osc.start(now);
    osc.stop(now + 0.03);
  }

  // Rising ominous electrical instability as the blue chart line breaks the box
  function playChartTension() {
    if (muted || !ensure()) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(180, now);
    f.frequency.exponentialRampToValueAtTime(2200, now + 1.35);
    f.Q.value = 3.5;

    osc.frequency.setValueAtTime(65, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 1.35);

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.11, now + 1.25);
    g.gain.exponentialRampToValueAtTime(0.001, now + 1.45);

    osc.connect(f).connect(g).connect(master);
    osc.start(now);
    osc.stop(now + 1.5);
  }

  // MASSIVE GLASS SHATTER + SUB-BASS DROP + CINEMA BRAAAM (Slide 3 -> 4 Rupture!)
  function playRuptureExplosion() {
    if (muted || !ensure()) return;
    const now = ctx.currentTime;

    // 1. Sub-bass seismic drop
    const sub = ctx.createOscillator();
    const subG = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(115, now);
    sub.frequency.exponentialRampToValueAtTime(28, now + 1.6);
    subG.gain.setValueAtTime(0.36, now);
    subG.gain.exponentialRampToValueAtTime(0.001, now + 2.2);
    sub.connect(subG).connect(master);
    sub.start(now);
    sub.stop(now + 2.3);

    // 2. High-frequency crystalline glass shatter burst (filtered white noise + metallic pings)
    const bufSize = ctx.sampleRate * 0.85;
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.16));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 1800;
    const nG = ctx.createGain();
    nG.gain.setValueAtTime(0.24, now);
    nG.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
    noise.connect(hp).connect(nG).connect(master);
    noise.start(now);

    // Sparkling glass shard chimes
    [2480, 3120, 4180, 5240, 6190].forEach((freq, idx) => {
      const ping = ctx.createOscillator();
      const pg = ctx.createGain();
      ping.type = 'triangle';
      const t0 = now + idx * 0.032;
      ping.frequency.setValueAtTime(freq, t0);
      ping.frequency.exponentialRampToValueAtTime(freq * 0.86, t0 + 0.25);
      pg.gain.setValueAtTime(0.045, t0);
      pg.gain.exponentialRampToValueAtTime(0.0005, t0 + 0.28);
      ping.connect(pg).connect(master);
      ping.start(t0);
      ping.stop(t0 + 0.3);
    });

    // 3. Awaken the deep Zimmer harmonic drone score!
    scoreActive = true;
    droneGain.gain.cancelScheduledValues(now);
    droneGain.gain.setTargetAtTime(0.18, now + 0.35, 1.2);
  }

  function setScoreMood(moodIdx) {
    if (!ctx) return;
    const now = ctx.currentTime;
    if (moodIdx < 0) {
      // Back in the silent corporate office
      scoreActive = false;
      droneGain.gain.cancelScheduledValues(now);
      droneGain.gain.setTargetAtTime(0.0, now, 0.35);
      return;
    }
    const chord = ACT_CHORDS[Math.min(ACT_CHORDS.length - 1, moodIdx)];
    if (!scoreActive) {
      scoreActive = true;
      droneGain.gain.cancelScheduledValues(now);
      droneGain.gain.setTargetAtTime(0.17, now, 1.0);
    }
    oscs.forEach((o, i) => o.frequency.setTargetAtTime(chord.freqs[i], now, 1.4));
    droneFilter.frequency.setTargetAtTime(chord.cutoff, now, 1.4);
  }

  function playWarp(dir = 1) {
    if (muted || !ensure()) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(dir > 0 ? 75 : 145, now);
    osc.frequency.exponentialRampToValueAtTime(dir > 0 ? 175 : 68, now + 0.45);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.09, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
    osc.connect(g).connect(master);
    osc.start(now);
    osc.stop(now + 0.58);
  }

  function playIgnition() {
    if (muted || !ensure()) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const f = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    f.type = 'lowpass';
    f.frequency.setValueAtTime(160, now);
    f.frequency.exponentialRampToValueAtTime(3200, now + 0.9);
    osc.frequency.setValueAtTime(48, now);
    osc.frequency.exponentialRampToValueAtTime(192, now + 0.9);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.12, now + 0.2);
    g.gain.exponentialRampToValueAtTime(0.001, now + 1.3);
    osc.connect(f).connect(g).connect(master);
    osc.start(now);
    osc.stop(now + 1.35);
  }

  function toggleMute() {
    ensure();
    muted = !muted;
    if (master && ctx) {
      master.gain.setTargetAtTime(muted ? 0 : 0.85, ctx.currentTime, 0.12);
    }
    return !muted;
  }

  return {
    playOfficeClick,
    playChartTension,
    playRuptureExplosion,
    setScoreMood,
    playWarp,
    playIgnition,
    toggleMute,
    isSoundOn: () => !muted
  };
})();
