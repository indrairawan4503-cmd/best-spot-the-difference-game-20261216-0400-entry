(() => {
// HUD and overlay rendering for The Lantern Market Twins: the big
// found-counter pill, timer bar, score, scene dots, toast and the
// scene-clear / time-up / win overlays.

const { SCENES, TOTAL_DIFFS, currentScene, remainingCount } = window.LMT;

function grabHudElements() {
  const ids = [
    'sceneName', 'sceneCount', 'counterPill', 'timerBar', 'timerText',
    'scoreText', 'streakText', 'hintBtn', 'muteBtn', 'dots', 'toast',
    'overlay', 'overlayTitle', 'overlayText', 'overlayBtn',
  ];
  const els = {};
  for (const id of ids) els[id] = document.getElementById(id);
  return els;
}

function buildSceneDots(els, onPick) {
  els.dots.innerHTML = '';
  SCENES.forEach((scene, i) => {
    const dot = document.createElement('button');
    dot.className = 'dot';
    dot.type = 'button';
    dot.title = scene.name;
    dot.textContent = String(i + 1);
    dot.addEventListener('click', () => onPick(i));
    els.dots.appendChild(dot);
  });
}

function refreshHud(els, state) {
  const scene = currentScene(state);
  const total = scene.diffs.length;
  els.sceneName.textContent = scene.name;
  els.sceneCount.textContent = 'Scene ' + (state.sceneIndex + 1) + '/6 · ' + scene.tagline;
  els.counterPill.textContent =
    'Found ' + state.found.size + '/' + total + ' · ' + remainingCount(state) + ' left';
  const seconds = Math.ceil(state.timeLeft);
  els.timerText.textContent = seconds + 's';
  const frac = Math.max(0, Math.min(1, state.timeLeft / scene.seconds));
  els.timerBar.style.width = (frac * 100).toFixed(1) + '%';
  els.timerBar.className = 'timer-fill' + (state.timeLeft <= 30 ? ' danger' : state.timeLeft <= 60 ? ' warn' : '');
  els.scoreText.textContent = 'Score ' + state.score;
  els.streakText.textContent = state.streak >= 2 ? 'Streak x' + state.streak : '';
  els.hintBtn.textContent = 'Hint (' + state.hintsLeft + ')';
  els.muteBtn.textContent = state.muted ? 'Sound off' : 'Sound on';
  els.toast.textContent = state.toast;
  els.toast.className = 'toast ' + state.toastKind;
  [...els.dots.children].forEach((dot, i) => {
    dot.className = 'dot'
      + (i === state.sceneIndex ? ' active' : '')
      + (state.clearedScenes.has(i) ? ' cleared' : '');
    dot.textContent = state.clearedScenes.has(i) ? '✓' : String(i + 1);
  });
  refreshOverlay(els, state);
}

function refreshOverlay(els, state) {
  if (state.phase === 'playing') {
    els.overlay.classList.add('hidden');
    return;
  }
  els.overlay.classList.remove('hidden');
  if (state.phase === 'cleared') {
    els.overlayTitle.textContent = 'Scene clear!';
    els.overlayText.textContent =
      'Every difference in ' + currentScene(state).name + ' found. Score ' + state.score + '.';
    els.overlayBtn.textContent = 'Next scene (N)';
  } else if (state.phase === 'won') {
    els.overlayTitle.textContent = 'Market Master!';
    els.overlayText.textContent =
      'All 6 scenes cleared — ' + TOTAL_DIFFS + ' differences found. Final score ' + state.score +
      ', best streak x' + state.bestStreak + '.';
    els.overlayBtn.textContent = 'Play again (R)';
  } else {
    els.overlayTitle.textContent = 'Time up!';
    els.overlayText.textContent =
      remainingCount(state) + ' differences stayed hidden in ' + currentScene(state).name + '.';
    els.overlayBtn.textContent = 'Retry scene (R)';
  }
}

Object.assign(window.LMT, { grabHudElements, buildSceneDots, refreshHud });
})();
