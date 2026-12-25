// THE MULTIVERSE FIGHTS - Next-Gen Multi-Layer Cinematic WebAudio Sound Engine v2
// Replaces retro oscillator beeps with studio-grade physical sound synthesis:
// - Master DynamicsCompressor + Convolver Spatial Reverb Bus + Soft-Clip Waveshaper Distortion
// - Explosions: Sub-bass seismic drop (95Hz -> 24Hz) + warm saturated mid-boom + crackle debris tail + reverb
// - Punches & Kicks: Air-cutting whoosh + chest-thud transient + bone/armor snap
// - Energy Beams & Powers: Dual-detuned plasma chorus + high-voltage electric crackle + filter sweep
// - Cinematic Percussion & Synth Soundtrack (kick drum, sub-bass, atmospheric pads & leads)

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.masterComp = null;
    this.reverbSend = null;
    this.distortionCurve = this._makeDistortionCurve(28);
    this.noiseBuffer = null;
    this.crackleBuffer = null;

    this.volumes = {
      master: 0.78,
      music: 0.36,
      sfx: 0.8,
      ui: 0.6
    };
    this.musicMode = 'none';
    this._musicTimer = null;
    this._step = 0;

    const unlock = () => this._ensure();
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    window.addEventListener('touchstart', unlock, { passive: true });
  }

  _makeDistortionCurve(amount = 25) {
    const samples = 4096;
    const curve = new Float32Array(samples);
    const deg = Math.PI / 180;
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / samples - 1;
      curve[i] = ((3 + amount) * x * 20 * deg) / (Math.PI + amount * Math.abs(x));
    }
    return curve;
  }

  _ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();
      this._buildMasterBus();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx.state === 'running';
  }

  _buildMasterBus() {
    const ctx = this.ctx;
    const sr = ctx.sampleRate;

    // Master punchy compressor/limiter
    this.masterComp = ctx.createDynamicsCompressor();
    this.masterComp.threshold.value = -16;
    this.masterComp.knee.value = 18;
    this.masterComp.ratio.value = 6;
    this.masterComp.attack.value = 0.003;
    this.masterComp.release.value = 0.18;
    this.masterComp.connect(ctx.destination);

    // Pre-computed 2-second stereo algorithmic arena reverb impulse
    const irLen = Math.floor(sr * 1.45);
    const irBuf = ctx.createBuffer(2, irLen, sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = irBuf.getChannelData(ch);
      for (let i = 0; i < irLen; i++) {
        const decay = Math.pow(1 - i / irLen, 2.8);
        d[i] = (Math.random() * 2 - 1) * decay;
      }
    }
    const convolver = ctx.createConvolver();
    convolver.buffer = irBuf;
    this.reverbSend = ctx.createGain();
    this.reverbSend.gain.value = 0.28;
    this.reverbSend.connect(convolver);
    convolver.connect(this.masterComp);

    // Pre-computed broadband white/pink noise buffer (2s) & crackle buffer (1.5s)
    const nLen = Math.floor(sr * 2.0);
    this.noiseBuffer = ctx.createBuffer(1, nLen, sr);
    const nd = this.noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < nLen; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + w * 0.099;
      b1 = 0.963 * b1 + w * 0.296;
      b2 = 0.57 * b2 + w * 1.052;
      nd[i] = (b0 + b1 + b2 + w * 0.18) * 0.28;
    }

    const cLen = Math.floor(sr * 1.5);
    this.crackleBuffer = ctx.createBuffer(1, cLen, sr);
    const cd = this.crackleBuffer.getChannelData(0);
    for (let i = 0; i < cLen; i++) {
      cd[i] = Math.random() < 0.065 ? (Math.random() * 2 - 1) * 0.95 : (Math.random() * 2 - 1) * 0.06;
    }
  }

  setVolume(channel, value) {
    if (this.volumes[channel] !== undefined) {
      this.volumes[channel] = Math.max(0, Math.min(1, Number(value)));
    }
  }

  _gain(channel, mult = 1) {
    return this.volumes.master * (this.volumes[channel] ?? 0.7) * mult;
  }

  _route(node, sendReverb = 0.25) {
    node.connect(this.masterComp);
    if (sendReverb > 0 && this.reverbSend) {
      const send = this.ctx.createGain();
      send.gain.value = sendReverb;
      node.connect(send);
      send.connect(this.reverbSend);
    }
  }

  // Modern Sleek Sci-Fi UI Click / Shimmer
  playUI(pitch = 620) {
    if (!this._ensure()) return;
    const now = this.ctx.currentTime;
    const vol = this._gain('ui', 0.28);
    if (vol <= 0.002) return;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();

    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(pitch, now);
    osc1.frequency.exponentialRampToValueAtTime(pitch * 1.5, now + 0.07);
    osc2.frequency.setValueAtTime(pitch * 2, now);
    osc2.frequency.exponentialRampToValueAtTime(pitch * 2.4, now + 0.07);

    filter.type = 'lowpass';
    filter.frequency.value = 3200;

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(g);
    this._route(g, 0.12);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.095);
    osc2.stop(now + 0.095);
  }

  // Martial Arts Air Whoosh + Heavy Sub-Thud Swing
  playPunch(heavy = false) {
    if (!this._ensure()) return;
    const now = this.ctx.currentTime;
    const vol = this._gain('sfx', heavy ? 0.62 : 0.44);
    if (vol <= 0.002) return;

    // Layer 1: Air-cutting Bandpass Whoosh
    const dur = heavy ? 0.26 : 0.16;
    const whoosh = this.ctx.createBufferSource();
    whoosh.buffer = this.noiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = heavy ? 2.2 : 3.0;
    bp.frequency.setValueAtTime(heavy ? 320 : 520, now);
    bp.frequency.exponentialRampToValueAtTime(heavy ? 1350 : 1950, now + dur * 0.45);
    bp.frequency.exponentialRampToValueAtTime(220, now + dur);

    const wg = this.ctx.createGain();
    wg.gain.setValueAtTime(0.001, now);
    wg.gain.linearRampToValueAtTime(vol * 0.85, now + dur * 0.28);
    wg.gain.exponentialRampToValueAtTime(0.001, now + dur);
    whoosh.connect(bp).connect(wg);
    this._route(wg, 0.18);
    whoosh.start(now);
    whoosh.stop(now + dur + 0.02);

    // Layer 2: Chest Sub-Punch Body
    const sub = this.ctx.createOscillator();
    const sg = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(heavy ? 165 : 210, now);
    sub.frequency.exponentialRampToValueAtTime(heavy ? 38 : 52, now + (heavy ? 0.19 : 0.12));
    sg.gain.setValueAtTime(vol * 0.9, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.2 : 0.13));
    sub.connect(sg);
    this._route(sg, 0.1);
    sub.start(now);
    sub.stop(now + 0.22);
  }

  // Bone-crunching Anime / Fighting Game Hit Impact (Sub Slam + Saturated Transient Crack)
  playImpact(strength = 0.8) {
    if (!this._ensure()) return;
    const now = this.ctx.currentTime;
    const vol = this._gain('sfx', 0.68 * Math.min(1.4, strength));
    if (vol <= 0.002) return;

    // Layer 1: Sub-bass punch thud (150Hz -> 34Hz in 110ms)
    const punchOsc = this.ctx.createOscillator();
    const shaper = this.ctx.createWaveShaper();
    shaper.curve = this.distortionCurve;
    const pg = this.ctx.createGain();
    punchOsc.type = 'triangle';
    punchOsc.frequency.setValueAtTime(175, now);
    punchOsc.frequency.exponentialRampToValueAtTime(34, now + 0.13);
    pg.gain.setValueAtTime(vol, now);
    pg.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    punchOsc.connect(shaper).connect(pg);
    this._route(pg, 0.22);
    punchOsc.start(now);
    punchOsc.stop(now + 0.16);

    // Layer 2: Crisp Armor/Impact Transient Crack
    const snap = this.ctx.createBufferSource();
    snap.buffer = this.crackleBuffer;
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(1850, now);
    hp.frequency.exponentialRampToValueAtTime(480, now + 0.11);
    hp.Q.value = 1.4;
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(vol * 0.95, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    snap.connect(hp).connect(ng);
    this._route(ng, 0.28);
    snap.start(now, Math.random() * 0.4);
    snap.stop(now + 0.13);
  }

  // High-Energy Plasma / Kamehameha Beam / Instant Teleport Synthesis
  playPower(type = 'projectile') {
    if (!this._ensure()) return;
    const now = this.ctx.currentTime;
    const vol = this._gain('sfx', 0.56);
    if (vol <= 0.002) return;

    if (type === 'beam') {
      // Dual-detuned roaring plasma beam + electric crackle layer
      const dur = 0.78;
      const oscA = this.ctx.createOscillator();
      const oscB = this.ctx.createOscillator();
      const sub = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const shaper = this.ctx.createWaveShaper();
      shaper.curve = this.distortionCurve;
      const g = this.ctx.createGain();

      oscA.type = 'sawtooth';
      oscB.type = 'sawtooth';
      sub.type = 'sine';
      oscA.frequency.setValueAtTime(130, now);
      oscA.frequency.exponentialRampToValueAtTime(290, now + 0.12);
      oscA.frequency.linearRampToValueAtTime(245, now + dur);

      oscB.frequency.setValueAtTime(133.5, now);
      oscB.frequency.exponentialRampToValueAtTime(297, now + 0.12);
      oscB.frequency.linearRampToValueAtTime(251, now + dur);

      sub.frequency.setValueAtTime(65, now);
      sub.frequency.linearRampToValueAtTime(55, now + dur);

      filter.type = 'lowpass';
      filter.Q.value = 4.5;
      filter.frequency.setValueAtTime(420, now);
      filter.frequency.exponentialRampToValueAtTime(2800, now + 0.14);
      filter.frequency.exponentialRampToValueAtTime(900, now + dur);

      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(vol * 0.75, now + 0.05);
      g.gain.setValueAtTime(vol * 0.7, now + dur * 0.65);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);

      oscA.connect(filter);
      oscB.connect(filter);
      filter.connect(shaper).connect(g);
      sub.connect(g);
      this._route(g, 0.42);

      // Electric plasma crackle overlay
      const crackle = this.ctx.createBufferSource();
      crackle.buffer = this.crackleBuffer;
      const cg = this.ctx.createGain();
      cg.gain.setValueAtTime(vol * 0.42, now);
      cg.gain.exponentialRampToValueAtTime(0.001, now + dur);
      crackle.connect(cg);
      this._route(cg, 0.35);

      oscA.start(now);
      oscB.start(now);
      sub.start(now);
      crackle.start(now);
      oscA.stop(now + dur + 0.02);
      oscB.stop(now + dur + 0.02);
      sub.stop(now + dur + 0.02);
      crackle.stop(now + dur + 0.02);
    } else if (type === 'teleport') {
      // Anime DBZ/Shunpo Instant Transmission Whip-Snap!
      const whip = this.ctx.createOscillator();
      const wg = this.ctx.createGain();
      whip.type = 'sine';
      whip.frequency.setValueAtTime(1950, now);
      whip.frequency.exponentialRampToValueAtTime(140, now + 0.085);
      whip.frequency.exponentialRampToValueAtTime(780, now + 0.14);
      wg.gain.setValueAtTime(vol * 0.65, now);
      wg.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      whip.connect(wg);
      this._route(wg, 0.35);
      whip.start(now);
      whip.stop(now + 0.17);

      const air = this.ctx.createBufferSource();
      air.buffer = this.noiseBuffer;
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 1800;
      const ag = this.ctx.createGain();
      ag.gain.setValueAtTime(vol * 0.45, now);
      ag.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      air.connect(hp).connect(ag);
      this._route(ag, 0.25);
      air.start(now);
      air.stop(now + 0.12);
    } else {
      // Repulsor / Ki Blast Launch: crisp plasma transient + punchy mid sweep + air tail
      const osc = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const lp = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc2.type = 'triangle';
      osc.frequency.setValueAtTime(740, now);
      osc.frequency.exponentialRampToValueAtTime(115, now + 0.22);
      osc2.frequency.setValueAtTime(370, now);
      osc2.frequency.exponentialRampToValueAtTime(68, now + 0.22);

      lp.type = 'lowpass';
      lp.Q.value = 3.2;
      lp.frequency.setValueAtTime(3400, now);
      lp.frequency.exponentialRampToValueAtTime(360, now + 0.22);

      g.gain.setValueAtTime(vol * 0.65, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(lp);
      osc2.connect(lp);
      lp.connect(g);
      this._route(g, 0.28);
      osc.start(now);
      osc2.start(now);
      osc.stop(now + 0.25);
      osc2.stop(now + 0.25);

      const hiss = this.ctx.createBufferSource();
      hiss.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2200, now);
      bp.frequency.exponentialRampToValueAtTime(500, now + 0.18);
      const hg = this.ctx.createGain();
      hg.gain.setValueAtTime(vol * 0.4, now);
      hg.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      hiss.connect(bp).connect(hg);
      this._route(hg, 0.2);
      hiss.start(now);
      hiss.stop(now + 0.2);
    }
  }

  // Blockbuster 3-Layer Cinematic Explosion (Seismic Sub-Drop + Saturated Blast Roar + Debris Crackle Tail)
  playExplosion(scale = 1.0) {
    if (!this._ensure()) return;
    const now = this.ctx.currentTime;
    const clampedScale = Math.min(1.8, Math.max(0.65, scale));
    const dur = 0.85 * clampedScale;
    const vol = this._gain('sfx', 0.82 * Math.min(1.25, clampedScale));
    if (vol <= 0.002) return;

    // Layer 1: Seismic Sub-Bass Drop (110Hz -> 24Hz)
    const sub = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(115, now);
    sub.frequency.exponentialRampToValueAtTime(24, now + dur * 0.75);
    subGain.gain.setValueAtTime(vol, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + dur * 0.82);
    sub.connect(subGain);
    this._route(subGain, 0.2);
    sub.start(now);
    sub.stop(now + dur * 0.85);

    // Layer 2: Warm Distorted Blast Roar (Pink noise -> sweeping resonant lowpass -> waveshaper)
    const roar = this.ctx.createBufferSource();
    roar.buffer = this.noiseBuffer;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.value = 2.4;
    lp.frequency.setValueAtTime(1650, now);
    lp.frequency.exponentialRampToValueAtTime(110, now + dur);

    const shaper = this.ctx.createWaveShaper();
    shaper.curve = this.distortionCurve;
    const rg = this.ctx.createGain();
    rg.gain.setValueAtTime(0.001, now);
    rg.gain.linearRampToValueAtTime(vol * 0.92, now + 0.015);
    rg.gain.exponentialRampToValueAtTime(0.001, now + dur);

    roar.connect(lp).connect(shaper).connect(rg);
    this._route(rg, 0.55);
    roar.start(now);
    roar.stop(now + dur + 0.05);

    // Layer 3: High-frequency Shockwave Crack & Debris Crackle
    const debris = this.ctx.createBufferSource();
    debris.buffer = this.crackleBuffer;
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(2400, now);
    hp.frequency.exponentialRampToValueAtTime(650, now + dur * 0.7);
    const dg = this.ctx.createGain();
    dg.gain.setValueAtTime(vol * 0.55, now + 0.02);
    dg.gain.exponentialRampToValueAtTime(0.001, now + dur * 0.78);
    debris.connect(hp).connect(dg);
    this._route(dg, 0.45);
    debris.start(now + 0.02);
    debris.stop(now + dur * 0.8);
  }

  // Super Saiyan / Cosmic Awakening Transformation Surge (Thunder shock + Harmonic Choir Riser)
  playTransform() {
    if (!this._ensure()) return;
    const now = this.ctx.currentTime;
    const vol = this._gain('sfx', 0.48);
    if (vol <= 0.002) return;

    // Initial shockwave boom
    this.playImpact(1.1);

    // Shimmering harmonic power chord riser
    const chord = [146.83, 220.0, 293.66, 440.0, 587.33];
    chord.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq * 0.85, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.75);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(600, now);
      filter.frequency.exponentialRampToValueAtTime(3600, now + 0.65);

      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(vol * 0.24, now + 0.14);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.82);
      osc.connect(filter).connect(g);
      this._route(g, 0.55);
      osc.start(now);
      osc.stop(now + 0.85);
    });
  }

  // Zimmer-Style Braaam Boss Arrival Horn
  playBossHorn() {
    if (!this._ensure()) return;
    const now = this.ctx.currentTime;
    const vol = this._gain('sfx', 0.58);
    if (vol <= 0.002) return;

    [55, 55.6, 110, 164.81].forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const lp = this.ctx.createBiquadFilter();
      const shaper = this.ctx.createWaveShaper();
      shaper.curve = this.distortionCurve;
      const g = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.linearRampToValueAtTime(freq * 0.93, now + 1.15);

      lp.type = 'lowpass';
      lp.Q.value = 3.0;
      lp.frequency.setValueAtTime(950, now);
      lp.frequency.exponentialRampToValueAtTime(240, now + 1.15);

      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(vol * (i < 2 ? 0.42 : 0.22), now + 0.08);
      g.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
      osc.connect(lp).connect(shaper).connect(g);
      this._route(g, 0.6);
      osc.start(now);
      osc.stop(now + 1.25);
    });
  }

  // Richer Multi-Track Synthwave / Orchestral Action Soundtrack (Kick Drum + Sub Bass + Arpeggio)
  setMusicMode(mode) {
    if (this.musicMode === mode) return;
    this.musicMode = mode;
    if (this._musicTimer) {
      clearInterval(this._musicTimer);
      this._musicTimer = null;
    }
    if (mode === 'none') return;

    const menuBass = [110, 110, 87.31, 87.31, 130.81, 130.81, 98.0, 98.0];
    const menuLead = [440, 523.25, 659.25, 587.33, 523.25, 659.25, 783.99, 587.33];
    const combatBass = [73.42, 73.42, 87.31, 73.42, 110.0, 98.0, 87.31, 82.41];
    const bossBass = [55.0, 55.0, 58.27, 55.0, 65.41, 61.74, 55.0, 51.91];

    const stepMs = mode === 'menu' ? 280 : mode === 'boss' ? 175 : 195;
    this._step = 0;

    this._musicTimer = setInterval(() => {
      if (!this.ctx || this.ctx.state !== 'running') return;
      const vol = this._gain('music', 0.24);
      if (vol <= 0.003) return;

      const s = this._step++;
      const now = this.ctx.currentTime;
      const dur = stepMs / 1000;

      // Electronic / Taiko Kick Drum on beats 0, 4 (and 2, 6 in boss/combat)
      if (mode !== 'menu' && (s % 4 === 0 || (mode === 'boss' && s % 2 === 0))) {
        const kick = this.ctx.createOscillator();
        const kg = this.ctx.createGain();
        kick.type = 'sine';
        kick.frequency.setValueAtTime(125, now);
        kick.frequency.exponentialRampToValueAtTime(36, now + 0.12);
        kg.gain.setValueAtTime(vol * 0.95, now);
        kg.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        kick.connect(kg);
        this.masterComp.connect(this.ctx.destination);
        kg.connect(this.masterComp);
        kick.start(now);
        kick.stop(now + 0.15);
      }

      // Warm Lowpass Filtered Sub-Bass Pulse
      const bassArr = mode === 'menu' ? menuBass : mode === 'boss' ? bossBass : combatBass;
      const bFreq = bassArr[s % bassArr.length];
      const bass = this.ctx.createOscillator();
      const lp = this.ctx.createBiquadFilter();
      const bg = this.ctx.createGain();
      bass.type = mode === 'menu' ? 'triangle' : 'sawtooth';
      bass.frequency.setValueAtTime(bFreq, now);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(mode === 'menu' ? 420 : 540, now);
      lp.frequency.exponentialRampToValueAtTime(160, now + dur * 0.9);
      bg.gain.setValueAtTime(vol * 0.55, now);
      bg.gain.exponentialRampToValueAtTime(0.001, now + dur * 0.92);
      bass.connect(lp).connect(bg);
      this._route(bg, 0.2);
      bass.start(now);
      bass.stop(now + dur);

      // Atmospheric Pad / Arpeggio Note every 2 steps
      if (s % 2 === 0) {
        const lFreq = mode === 'menu' ? menuLead[(s / 2) % menuLead.length] : bFreq * 4;
        const lead = this.ctx.createOscillator();
        const lg = this.ctx.createGain();
        lead.type = 'sine';
        lead.frequency.setValueAtTime(lFreq, now);
        lg.gain.setValueAtTime(0.001, now);
        lg.gain.linearRampToValueAtTime(vol * 0.2, now + 0.03);
        lg.gain.exponentialRampToValueAtTime(0.001, now + dur * 1.8);
        lead.connect(lg);
        this._route(lg, 0.55);
        lead.start(now);
        lead.stop(now + dur * 1.85);
      }
    }, stepMs);
  }
}
