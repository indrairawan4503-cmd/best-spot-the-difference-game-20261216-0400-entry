(() => {
// Deterministic ?shot= states used to take the entry screenshots.
// Each preset freezes the timer and sets up a readable mid-hunt moment:
// cover (scene 1), river (scene 5), hint (scene 4 with hint ring and
// magnifier), finale (scene 6 cleared, win overlay).

const { SCENES } = window.LMT;

function readShotName() {
  const params = new URLSearchParams(window.location.search);
  return params.get('shot');
}

function preset(state, input, cfg) {
  state.shotMode = true;
  state.sceneIndex = cfg.scene;
  state.found = new Set(cfg.found);
  state.foundAt = new Map(cfg.found.map((i) => [i, 0]));
  state.clearedScenes = new Set(cfg.cleared || []);
  state.score = cfg.score;
  state.streak = cfg.streak;
  state.bestStreak = cfg.streak;
  state.hintsLeft = cfg.hints;
  state.timeLeft = cfg.timeLeft;
  state.phase = cfg.phase || 'playing';
  state.toast = cfg.toast;
  state.toastKind = cfg.toastKind || 'found';
  if (cfg.hintDiff !== undefined) {
    state.hintDiff = cfg.hintDiff;
    state.hintUntil = Number.MAX_SAFE_INTEGER;
  }
  if (cfg.magnifier) {
    input.magnifierToggled = true;
    input.mouse = cfg.magnifier;
  }
}

function applyShotState(name, state, input) {
  if (name === 'cover') {
    preset(state, input, {
      scene: 0, found: [0, 1, 2, 4], score: 625, streak: 4, hints: 3,
      timeLeft: 132, toast: 'Found: the TEA sign now reads SEA  +175',
    });
  } else if (name === 'river') {
    preset(state, input, {
      scene: 4, found: [0, 5, 8], cleared: [0, 1, 2, 3], score: 2875, streak: 3,
      hints: 2, timeLeft: 98, toast: 'Found: LUNA became LUNB on the hull  +150',
    });
  } else if (name === 'hint') {
    preset(state, input, {
      scene: 3, found: [0, 5], cleared: [0, 1, 2], score: 2140, streak: 2,
      hints: 2, timeLeft: 121, hintDiff: 2,
      toast: 'Hint: count the balloons — watch the pulsing ring',
      toastKind: 'hint',
      magnifier: { panel: 0, x: 472, y: 428, cx: 472, cy: 428 },
    });
  } else if (name === 'spice') {
    preset(state, input, {
      scene: 1, found: [0, 2, 6], cleared: [0], score: 1180, streak: 3,
      hints: 3, timeLeft: 141, toast: 'Found: the parasol swapped stripes for dots  +150',
    });
  } else if (name === 'noodle') {
    preset(state, input, {
      scene: 2, found: [0, 3, 6], cleared: [0, 1], score: 1765, streak: 3,
      hints: 2, timeLeft: 118, toast: 'Found: the menu price jumped 12 to 17  +150',
    });
  } else if (name === 'finale') {
    preset(state, input, {
      scene: 5, found: SCENES[5].diffs.map((d, i) => i),
      cleared: [0, 1, 2, 3, 4, 5], score: 5210, streak: 10,
      hints: 1, timeLeft: 74, phase: 'won',
      toast: 'Found: the clock hands jumped past midnight  +325',
    });
  } else {
    return false;
  }
  return true;
}

Object.assign(window.LMT, { readShotName, applyShotState });
})();
