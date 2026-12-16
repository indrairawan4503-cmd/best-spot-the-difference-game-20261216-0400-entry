(() => {
// The Lantern Market Twins — main entry point.
// Pre-renders both panels of every scene, runs the render loop, draws
// markers / hint ring / magnifier / reticle over the panels, and wires
// state, HUD, input and audio together.

const {
  SCENES, PANEL_W, PANEL_H, createGameState, startScene, markAt, useHint,
  tickTimer, currentScene, paintLanternRow, paintSpiceTea, paintNoodleCart,
  paintKiteToy, paintRiverBoats, paintMidnightFinale, grabHudElements,
  buildSceneDots, refreshHud, createInputState, bindInput, magnifierActive,
  panelOffsetX, playFoundChime, playWrongBuzz, playHintChime,
  playClearFanfare, playTimeUp, readShotName, applyShotState,
} = window.LMT;

const PAINTERS = [
  paintLanternRow, paintSpiceTea, paintNoodleCart,
  paintKiteToy, paintRiverBoats, paintMidnightFinale,
];

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');
const els = grabHudElements();
const state = createGameState();
const input = createInputState();

// Pre-render left (original) and right (twin) panel for every scene.
const panelImages = PAINTERS.map((paint) => [false, true].map((right) => {
  const off = document.createElement('canvas');
  off.width = PANEL_W;
  off.height = PANEL_H;
  paint(off.getContext('2d'), right);
  return off;
}));

function now() {
  return performance.now();
}

const actions = {
  mark(x, y) {
    const event = markAt(state, x, y, now());
    if (event.type === 'found') playFoundChime(state.streak, state.muted);
    else if (event.type === 'clear') playClearFanfare(state.muted);
    else if (event.type === 'wrong') {
      playWrongBuzz(state.muted);
      if (state.phase === 'timeup') playTimeUp(state.muted);
    }
    refreshHud(els, state);
  },
  hint() {
    const event = useHint(state, now());
    if (event.type === 'hint') playHintChime(state.muted);
    refreshHud(els, state);
  },
  toggleMute() {
    state.muted = !state.muted;
    refreshHud(els, state);
  },
  restart() {
    if (state.phase === 'won') {
      state.clearedScenes = new Set();
      state.score = 0;
      state.streak = 0;
      startScene(state, 0, now());
    } else {
      startScene(state, state.sceneIndex, now());
    }
    refreshHud(els, state);
  },
  next() {
    if (state.phase === 'cleared') {
      const nextIndex = SCENES.findIndex((s, i) => !state.clearedScenes.has(i));
      startScene(state, nextIndex === -1 ? 0 : nextIndex, now());
      refreshHud(els, state);
    }
  },
  pickScene(index) {
    startScene(state, index, now());
    refreshHud(els, state);
  },
};

buildSceneDots(els, actions.pickScene);
bindInput(canvas, input, actions);
els.hintBtn.addEventListener('click', actions.hint);
els.muteBtn.addEventListener('click', actions.toggleMute);
document.getElementById('restartBtn').addEventListener('click', actions.restart);
els.overlayBtn.addEventListener('click', () => {
  if (state.phase === 'cleared') actions.next();
  else actions.restart();
});

startScene(state, 0, now());
const shotName = readShotName();
if (shotName) applyShotState(shotName, state, input);
refreshHud(els, state);

// ---- Rendering -----------------------------------------------------------

function drawMarker(cx, cy, popScale) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(popScale, popScale);
  ctx.beginPath();
  ctx.arc(0, 0, 30, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(10,20,40,0.85)';
  ctx.lineWidth = 11;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 30, 0, Math.PI * 2);
  ctx.strokeStyle = '#22e6ff';
  ctx.lineWidth = 6.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 21, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.95)';
  ctx.lineWidth = 3;
  ctx.stroke();
  // Check badge at the ring's top-right.
  ctx.fillStyle = '#0aa86e';
  ctx.beginPath();
  ctx.arc(22, -22, 12.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(16.5, -22);
  ctx.lineTo(20.5, -17.5);
  ctx.lineTo(28, -27);
  ctx.stroke();
  ctx.restore();
}

function drawHintRing(cx, cy, t) {
  const pulse = 1 + Math.sin(t / 180) * 0.16;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, 58 * pulse, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,210,63,0.95)';
  ctx.lineWidth = 5;
  ctx.setLineDash([14, 10]);
  ctx.lineDashOffset = -t / 28;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, 58 * pulse, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.8)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

function drawWrongX(cx, cy) {
  ctx.save();
  ctx.strokeStyle = 'rgba(20,10,20,0.8)';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  for (const pass of [0, 1]) {
    ctx.strokeStyle = pass === 0 ? 'rgba(20,10,20,0.8)' : '#ff3b4e';
    ctx.lineWidth = pass === 0 ? 11 : 6.5;
    ctx.beginPath();
    ctx.moveTo(cx - 17, cy - 17);
    ctx.lineTo(cx + 17, cy + 17);
    ctx.moveTo(cx + 17, cy - 17);
    ctx.lineTo(cx - 17, cy + 17);
    ctx.stroke();
  }
  ctx.restore();
}

function drawReticle() {
  const r = input.reticle;
  if (!r.visible) return;
  const cx = panelOffsetX(r.panel) + r.x;
  ctx.save();
  ctx.strokeStyle = '#ffd23f';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.arc(cx, r.y, 20, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - 30, r.y);
  ctx.lineTo(cx - 12, r.y);
  ctx.moveTo(cx + 12, r.y);
  ctx.lineTo(cx + 30, r.y);
  ctx.moveTo(cx, r.y - 30);
  ctx.lineTo(cx, r.y - 12);
  ctx.moveTo(cx, r.y + 12);
  ctx.lineTo(cx, r.y + 30);
  ctx.stroke();
  ctx.restore();
}

function drawMagnifier() {
  if (!magnifierActive(input)) return;
  const m = input.mouse;
  const lensR = 96;
  const zoom = 2.15;
  const src = panelImages[state.sceneIndex][m.panel];
  ctx.save();
  // Faint correspondence ring on the other panel.
  const otherX = panelOffsetX(1 - m.panel) + m.x;
  ctx.beginPath();
  ctx.arc(otherX, m.y, 34, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,210,63,0.85)';
  ctx.lineWidth = 3.4;
  ctx.setLineDash([8, 7]);
  ctx.stroke();
  ctx.setLineDash([]);
  // Zoom lens.
  ctx.beginPath();
  ctx.arc(m.cx, m.cy, lensR, 0, Math.PI * 2);
  ctx.clip();
  const srcSize = (lensR * 2) / zoom;
  ctx.drawImage(src, m.x - srcSize / 2, m.y - srcSize / 2, srcSize, srcSize,
    m.cx - lensR, m.cy - lensR, lensR * 2, lensR * 2);
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.arc(m.cx, m.cy, lensR, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffd23f';
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(m.cx, m.cy, lensR + 4, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(20,16,40,0.9)';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.strokeStyle = '#ffd23f';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(m.cx + lensR * 0.72, m.cy + lensR * 0.72);
  ctx.lineTo(m.cx + lensR * 0.72 + 34, m.cy + lensR * 0.72 + 34);
  ctx.stroke();
  ctx.restore();
}

function render(t) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  let shakeX = 0;
  if (t < state.shakeUntil) shakeX = Math.sin(t / 22) * 5;
  ctx.save();
  ctx.translate(shakeX, 0);
  for (let panel = 0; panel < 2; panel++) {
    const ox = panelOffsetX(panel);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(ox, 0, PANEL_W, PANEL_H, 14);
    ctx.clip();
    ctx.drawImage(panelImages[state.sceneIndex][panel], ox, 0);
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,210,120,0.55)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.roundRect(ox + 1, 1, PANEL_W - 2, PANEL_H - 2, 14);
    ctx.stroke();
    // Panel label.
    ctx.fillStyle = 'rgba(14,12,36,0.72)';
    ctx.beginPath();
    ctx.roundRect(ox + 12, 10, panel === 0 ? 118 : 96, 30, 15);
    ctx.fill();
    ctx.fillStyle = '#ffe9b8';
    ctx.font = 'bold 16px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(panel === 0 ? 'ORIGINAL' : 'TWIN', ox + 26, 26);
  }
  // Found markers on both panels.
  const diffs = currentScene(state).diffs;
  state.found.forEach((i) => {
    const d = diffs[i];
    const age = t - (state.foundAt.get(i) || 0);
    const pop = age < 260 ? 1.45 - 0.45 * (age / 260) : 1;
    drawMarker(d.x, d.y, pop);
    drawMarker(panelOffsetX(1) + d.x, d.y, pop);
  });
  // Hint ring on both panels.
  if (state.hintDiff >= 0 && t < state.hintUntil) {
    const d = diffs[state.hintDiff];
    drawHintRing(d.x, d.y, state.shotMode ? 900 : t);
    drawHintRing(panelOffsetX(1) + d.x, d.y, state.shotMode ? 900 : t);
  }
  if (state.wrongMark && t < state.wrongMark.until) {
    drawWrongX(state.wrongMark.x, state.wrongMark.y);
    drawWrongX(panelOffsetX(1) + state.wrongMark.x, state.wrongMark.y);
  }
  drawReticle();
  drawMagnifier();
  ctx.restore();
}

let lastTime = performance.now();
let hudClock = 0;
function frame(t) {
  const dt = Math.min(0.1, (t - lastTime) / 1000);
  lastTime = t;
  const wasPlaying = state.phase === 'playing';
  tickTimer(state, dt);
  if (wasPlaying && state.phase === 'timeup') playTimeUp(state.muted);
  hudClock += dt;
  if (hudClock > 0.12) {
    hudClock = 0;
    refreshHud(els, state);
  }
  render(t);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
