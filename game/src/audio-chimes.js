(() => {
// Tiny WebAudio chimes for The Lantern Market Twins. All sounds are
// synthesized oscillators — no audio files, no network.

let audioCtx = null;

function ensureContext() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function tone(freq, startOffset, duration, type, volume) {
  const ctx = ensureContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const t0 = ctx.currentTime + startOffset;
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(volume || 0.16, t0 + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.05);
}

function playFoundChime(streak, muted) {
  if (muted) return;
  const base = 660 + Math.min(streak, 8) * 45;
  tone(base, 0, 0.28, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.34, 'sine', 0.16);
  tone(base * 2, 0.14, 0.4, 'triangle', 0.12);
}

function playWrongBuzz(muted) {
  if (muted) return;
  tone(150, 0, 0.24, 'sawtooth', 0.07);
  tone(118, 0.05, 0.28, 'sawtooth', 0.06);
}

function playHintChime(muted) {
  if (muted) return;
  tone(880, 0, 0.3, 'triangle', 0.12);
  tone(1174, 0.1, 0.36, 'triangle', 0.1);
}

function playClearFanfare(muted) {
  if (muted) return;
  [523, 659, 784, 1046, 1318].forEach((freq, i) => {
    tone(freq, i * 0.11, 0.5, 'triangle', 0.16);
  });
}

function playTimeUp(muted) {
  if (muted) return;
  [392, 330, 262].forEach((freq, i) => tone(freq, i * 0.16, 0.42, 'sine', 0.14));
}

Object.assign(window.LMT, {
  playFoundChime, playWrongBuzz, playHintChime, playClearFanfare, playTimeUp,
});
})();
