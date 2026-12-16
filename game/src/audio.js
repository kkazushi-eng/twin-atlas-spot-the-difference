// audio.js — every sound is synthesised with WebAudio: chime arpeggios for
// finds, a soft buzz for mistakes, a shimmer for hints, a fanfare for a
// finished plate, and a quiet pad underneath. No audio files, no network.

export class AtlasAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.padNodes = null;
  }

  ensure() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return true;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.5;
    this.master.connect(this.ctx.destination);
    return true;
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master) this.master.gain.value = muted ? 0 : 0.5;
  }

  tone(freq, { at = 0, dur = 0.25, type = 'sine', vol = 0.3, slideTo = null } = {}) {
    if (!this.ensure()) return;
    const t0 = this.ctx.currentTime + at;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    gain.gain.setValueAtTime(0, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, t0 + dur);
    osc.connect(gain).connect(this.master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  click() { this.tone(660, { dur: 0.08, type: 'triangle', vol: 0.16 }); }

  find(combo = 1) {
    const base = 523.25 * Math.pow(2, Math.min(combo - 1, 7) / 12);
    [1, 1.25, 1.5, 2].forEach((ratio, i) =>
      this.tone(base * ratio, { at: i * 0.055, dur: 0.42, type: 'sine', vol: 0.26 }));
    this.tone(base * 3, { at: 0.16, dur: 0.3, type: 'triangle', vol: 0.1 });
  }

  wrong() {
    this.tone(196, { dur: 0.22, type: 'sawtooth', vol: 0.12, slideTo: 147 });
    this.tone(98, { dur: 0.26, type: 'square', vol: 0.07, slideTo: 82 });
  }

  hint() {
    [1568, 2093, 2637].forEach((f, i) =>
      this.tone(f, { at: i * 0.09, dur: 0.5, type: 'sine', vol: 0.12 }));
  }

  tick() { this.tone(1175, { dur: 0.06, type: 'square', vol: 0.06 }); }

  complete() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5];
    notes.forEach((f, i) => this.tone(f, { at: i * 0.13, dur: 0.55, type: 'triangle', vol: 0.24 }));
    this.tone(261.63, { at: 0.78, dur: 1.1, type: 'sine', vol: 0.18 });
    this.tone(523.25, { at: 0.78, dur: 1.1, type: 'sine', vol: 0.14 });
  }

  fail() {
    [392, 329.63, 261.63].forEach((f, i) =>
      this.tone(f, { at: i * 0.2, dur: 0.5, type: 'triangle', vol: 0.2 }));
  }

  startPad() {
    if (!this.ensure() || this.padNodes) return;
    const ctx = this.ctx;
    const gain = ctx.createGain();
    gain.gain.value = 0.0;
    gain.gain.linearRampToValueAtTime(0.045, ctx.currentTime + 2.5);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 720;
    const oscs = [130.81, 196.0, 261.63].map((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = i === 2 ? 'sine' : 'triangle';
      osc.frequency.value = f;
      osc.detune.value = i * 4 - 4;
      osc.connect(filter);
      osc.start();
      return osc;
    });
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.07;
    lfoGain.gain.value = 240;
    lfo.connect(lfoGain).connect(filter.frequency);
    lfo.start();
    filter.connect(gain).connect(this.master);
    this.padNodes = { gain, oscs, lfo };
  }

  stopPad() {
    if (!this.padNodes || !this.ctx) return;
    const { gain, oscs, lfo } = this.padNodes;
    gain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.6);
    const stopAt = this.ctx.currentTime + 0.8;
    oscs.forEach((o) => o.stop(stopAt));
    lfo.stop(stopAt);
    this.padNodes = null;
  }
}
