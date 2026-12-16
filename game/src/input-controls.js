(() => {
// Mouse and keyboard controls for The Lantern Market Twins.
// Click either panel to mark; hold Shift (or toggle Z) for the magnifier;
// arrows/WASD drive a keyboard reticle, Enter/Space marks with it.

const PANEL_GAP = 24;

function panelOffsetX(panel) {
  return panel === 0 ? 0 : 600 + PANEL_GAP;
}

// Convert a mouse event on the canvas into panel coordinates, or null
// when the click landed in the gap between panels.
function eventToPanelPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const cx = (event.clientX - rect.left) * scaleX;
  const cy = (event.clientY - rect.top) * scaleY;
  return canvasPointToPanel(cx, cy);
}

function canvasPointToPanel(cx, cy) {
  if (cy < 0 || cy > 580) return null;
  if (cx >= 0 && cx <= 600) return { panel: 0, x: cx, y: cy, cx, cy };
  if (cx >= 600 + PANEL_GAP && cx <= 1200 + PANEL_GAP) {
    return { panel: 1, x: cx - 600 - PANEL_GAP, y: cy, cx, cy };
  }
  return null;
}

function createInputState() {
  return {
    mouse: null, // {panel, x, y, cx, cy}
    magnifierHeld: false,
    magnifierToggled: false,
    reticle: { panel: 0, x: 300, y: 290, visible: false },
  };
}

function magnifierActive(input) {
  return (input.magnifierHeld || input.magnifierToggled) && !!input.mouse;
}

function bindInput(canvas, input, actions) {
  canvas.addEventListener('mousemove', (event) => {
    input.mouse = eventToPanelPoint(canvas, event);
  });
  canvas.addEventListener('mouseleave', () => {
    input.mouse = null;
  });
  canvas.addEventListener('click', (event) => {
    const point = eventToPanelPoint(canvas, event);
    if (point) actions.mark(point.x, point.y);
  });
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (event.key === 'Shift') input.magnifierHeld = true;
    const reticle = input.reticle;
    const step = event.altKey ? 4 : 16;
    let moved = true;
    if (key === 'arrowleft' || key === 'a') reticle.x -= step;
    else if (key === 'arrowright' || key === 'd') reticle.x += step;
    else if (key === 'arrowup' || key === 'w') reticle.y -= step;
    else if (key === 'arrowdown' || key === 's') reticle.y += step;
    else moved = false;
    if (moved) {
      event.preventDefault();
      reticle.visible = true;
      if (reticle.x < 0 && reticle.panel === 1) { reticle.panel = 0; reticle.x += 600; }
      if (reticle.x > 600 && reticle.panel === 0) { reticle.panel = 1; reticle.x -= 600; }
      reticle.x = Math.max(4, Math.min(596, reticle.x));
      reticle.y = Math.max(4, Math.min(576, reticle.y));
      return;
    }
    if (key === 'enter' || key === ' ') {
      event.preventDefault();
      reticle.visible = true;
      actions.mark(reticle.x, reticle.y);
    } else if (key === 'z') {
      input.magnifierToggled = !input.magnifierToggled;
    } else if (key === 'h') actions.hint();
    else if (key === 'm') actions.toggleMute();
    else if (key === 'r') actions.restart();
    else if (key === 'n') actions.next();
    else if (key >= '1' && key <= '6') actions.pickScene(Number(key) - 1);
  });
  window.addEventListener('keyup', (event) => {
    if (event.key === 'Shift') input.magnifierHeld = false;
  });
}

Object.assign(window.LMT, {
  PANEL_GAP, panelOffsetX, createInputState, magnifierActive, bindInput,
});
})();
