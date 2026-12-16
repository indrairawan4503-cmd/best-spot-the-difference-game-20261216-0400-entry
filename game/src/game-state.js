(() => {
// Game state for The Lantern Market Twins: scene progress, found
// differences, timer, score, streaks and hints. Pure logic, no DOM.

const { SCENES } = window.LMT;

function createGameState() {
  return {
    sceneIndex: 0,
    found: new Set(),
    foundAt: new Map(),
    clearedScenes: new Set(),
    score: 0,
    streak: 0,
    bestStreak: 0,
    hintsLeft: 3,
    timeLeft: SCENES[0].seconds,
    phase: 'playing', // playing | cleared | timeup | won
    toast: '',
    toastKind: 'info',
    hintDiff: -1,
    hintUntil: 0,
    wrongMark: null,
    shakeUntil: 0,
    muted: false,
    shotMode: false,
  };
}

function currentScene(state) {
  return SCENES[state.sceneIndex];
}

function startScene(state, index, now) {
  state.sceneIndex = index;
  state.found = new Set();
  state.foundAt = new Map();
  state.hintsLeft = 3;
  state.timeLeft = SCENES[index].seconds;
  state.phase = 'playing';
  state.hintDiff = -1;
  state.wrongMark = null;
  state.toast = SCENES[index].name + ' — find ' + SCENES[index].diffs.length + ' differences!';
  state.toastKind = 'info';
  return now;
}

// Mark a point in panel coordinates. Returns an event describing what
// happened so the caller can play sounds and refresh the HUD.
function markAt(state, x, y, now) {
  if (state.phase !== 'playing') return { type: 'ignored' };
  const diffs = currentScene(state).diffs;
  let best = -1;
  let bestDist = Infinity;
  diffs.forEach((d, i) => {
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist <= d.r && dist < bestDist) {
      best = i;
      bestDist = dist;
    }
  });
  if (best === -1) {
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.wrongMark = { x, y, until: now + 650 };
    state.shakeUntil = now + 320;
    state.toast = 'Not there — minus 5 seconds!';
    state.toastKind = 'wrong';
    if (state.timeLeft <= 0) state.phase = 'timeup';
    return { type: 'wrong' };
  }
  if (state.found.has(best)) return { type: 'already', index: best };
  state.found.add(best);
  state.foundAt.set(best, now);
  const points = 100 + state.streak * 25;
  state.score += points;
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.toast = 'Found: ' + diffs[best].label + '  +' + points;
  state.toastKind = 'found';
  if (state.hintDiff === best) state.hintDiff = -1;
  if (state.found.size === diffs.length) {
    const timeBonus = Math.round(state.timeLeft) * 2;
    state.score += timeBonus;
    state.clearedScenes.add(state.sceneIndex);
    state.phase = state.clearedScenes.size === SCENES.length ? 'won' : 'cleared';
    return { type: 'clear', index: best, points, timeBonus };
  }
  return { type: 'found', index: best, points };
}

function useHint(state, now) {
  if (state.phase !== 'playing') return { type: 'ignored' };
  if (state.hintsLeft <= 0) {
    state.toast = 'No hints left in this scene!';
    state.toastKind = 'wrong';
    return { type: 'none' };
  }
  const diffs = currentScene(state).diffs;
  const unfound = diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  if (unfound.length === 0) return { type: 'ignored' };
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1;
  state.hintDiff = pick;
  state.hintUntil = now + 2400;
  state.toast = 'Hint: ' + diffs[pick].hint + ' — watch the pulsing ring';
  state.toastKind = 'hint';
  return { type: 'hint', index: pick };
}

function tickTimer(state, dtSeconds) {
  if (state.phase !== 'playing' || state.shotMode) return;
  state.timeLeft = Math.max(0, state.timeLeft - dtSeconds);
  if (state.timeLeft <= 0) {
    state.phase = 'timeup';
    state.toast = 'Time up! The lanterns dim…';
    state.toastKind = 'wrong';
  }
}

function remainingCount(state) {
  return currentScene(state).diffs.length - state.found.size;
}

Object.assign(window.LMT, {
  createGameState, currentScene, startScene, markAt, useHint, tickTimer, remainingCount,
});
})();
