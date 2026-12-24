// === ПРОЦЕДУРНЫЙ АУДИО-СИНТЕЗАТОР СИНГУЛЯРНОСТИ 2.0 (WEB AUDIO API) ===
window.SoundFX = {
  ctx: null,
  init() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  },
  playTone(freq, type, dur, vol = 0.14) {
    if (typeof isMuted !== 'undefined' && isMuted) return;
    try {
      this.init();
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, this.ctx.currentTime);
      g.gain.setValueAtTime(vol, this.ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + dur);
      o.connect(g); g.connect(this.ctx.destination);
      o.start(); o.stop(this.ctx.currentTime + dur);
    } catch (e) {}
  },
  win()  { this.playTone(523.25, 'triangle', 0.18); setTimeout(() => this.playTone(659.25, 'triangle', 0.25), 110); },
  fail() { this.playTone(146.83, 'sawtooth', 0.35, 0.18); },
  door() { this.playTone(110.0, 'sine', 0.45, 0.2); }
};

if (typeof triggerHit === 'function') {
  const prevHitSfx = triggerHit;
  triggerHit = function(isGood, msg) {
    if (isGood) window.SoundFX.win(); else window.SoundFX.fail();
    prevHitSfx(isGood, msg);
  };
}
