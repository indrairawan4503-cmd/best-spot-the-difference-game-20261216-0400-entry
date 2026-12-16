(() => {
// Painters for scenes 4-6 of The Lantern Market Twins: the kite corner,
// the riverfront boats and the midnight finale. Same contract as the
// market scenes: (ctx, right) paints original or twin panel.

const {
  PANEL_W, PANEL_H, paintSky, paintMoon, paintLantern, paintLanternString,
  paintRooftops, paintStall, paintGround, paintCrate, paintCat, paintPerson,
  seededRandom, shade, roundRect, paintMarketBase,
} = window.LMT;

// Scene 4 — Kite & Toy Corner (9 differences)
function paintKiteToy(ctx, right) {
  paintMarketBase(ctx, {
    skyTop: '#1d2a5e', skyBottom: '#6d3560', seed: 404, stars: 55,
    moon: { x: 548, y: 56, r: 19, crescent: true },
    stalls: [
      { awningA: '#e8862e', awningB: '#f3e2b8', sign: 'KITE', goods: 'toys', seed: 411 },
      { awningA: '#c83a6d', awningB: '#f7e3ee', sign: right ? 'TOYZ' : 'TOYS', goods: 'none', seed: 412 },
      { awningA: '#1f7a6d', awningB: '#f3e2b8', sign: 'BALL', goods: 'none', seed: 413 },
    ],
  });
  // Kites in the sky.
  paintDiamondKite(ctx, 138, 112, right ? '#3a7bd5' : '#e83a2e', '#ffc93c');
  paintFishKite(ctx, 436, 92, right ? 3 : 4);
  paintDiamondKite(ctx, 262, 66, '#2fd4c4', '#ff7ab0');
  if (right) paintDiamondKite(ctx, 302, 150, '#ffc93c', '#e83a2e');
  paintDiamondKite(ctx, 64, 216, '#7a4fa3', '#f3e2b8');
  // Hanging toy plane that flips direction in the twin.
  paintToyPlane(ctx, 204, 214, right ? -1 : 1);
  // Balloon bunch at the right stall; one balloon floats away in the twin.
  paintBalloons(ctx, 542, 298, right ? 4 : 5);
  // Middle counter: the toy drum, stripes vs dots.
  paintToyDrum(ctx, 300, 438, right);
  paintPinwheel(ctx, 248, 436, 15, ['#e83a2e', '#ffc93c', '#2fd4c4', '#ff7ab0'], 0.4);
  paintPinwheel(ctx, 356, 436, 15, ['#3a7bd5', '#f3e2b8', '#e8862e', '#7ed957'], 1.1);
  // Right counter: teddy bear whose bow changes colour.
  paintTeddy(ctx, 472, 428, right ? '#3ecf6e' : '#e83a6d');
  paintPinwheel(ctx, 530, 440, 13, ['#ffc93c', '#e83a2e', '#7a4fa3', '#2fd4c4'], 0.9);
  // Foreground pinwheel garden; the big one changes colours in the twin.
  paintPinwheel(ctx, 92, 472, 27,
    right ? ['#3a7bd5', '#7ed957', '#f3e2b8', '#e8862e'] : ['#e83a2e', '#ffc93c', '#ff7ab0', '#2fd4c4'], 0.2);
  paintPinwheel(ctx, 160, 512, 19, ['#2fd4c4', '#f3e2b8', '#e83a6d', '#ffc93c'], 0.8);
  paintPinwheel(ctx, 452, 520, 20, ['#e8862e', '#7a4fa3', '#ffc93c', '#3a7bd5'], 1.4);
  paintCrate(ctx, 238, 534, 64, 34, '#ff7ab0');
  paintPerson(ctx, 356, 522, 0.9, '#2e5d8a', '#ffc93c');
}

function paintDiamondKite(ctx, x, y, colourA, colourB) {
  ctx.save();
  ctx.strokeStyle = 'rgba(240,240,255,0.55)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x, y + 34);
  ctx.quadraticCurveTo(x + 26, y + 78, x + 8, y + 118);
  ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const tx = x + 14 - i * 3;
    const ty = y + 52 + i * 20;
    ctx.fillStyle = i % 2 ? colourA : colourB;
    ctx.beginPath();
    ctx.moveTo(tx - 8, ty);
    ctx.lineTo(tx + 8, ty);
    ctx.lineTo(tx, ty + 9);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = colourA;
  ctx.beginPath();
  ctx.moveTo(x, y - 38);
  ctx.lineTo(x + 27, y);
  ctx.lineTo(x, y + 38);
  ctx.lineTo(x - 27, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = colourB;
  ctx.beginPath();
  ctx.moveTo(x, y - 38);
  ctx.lineTo(x + 27, y);
  ctx.lineTo(x, y);
  ctx.closePath();
  ctx.moveTo(x, y + 38);
  ctx.lineTo(x - 27, y);
  ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(40,20,60,0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y - 38);
  ctx.lineTo(x + 27, y);
  ctx.lineTo(x, y + 38);
  ctx.lineTo(x - 27, y);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

function paintFishKite(ctx, x, y, bowCount) {
  ctx.save();
  ctx.fillStyle = '#2e8fb0';
  ctx.beginPath();
  ctx.ellipse(x, y, 42, 20, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffc93c';
  ctx.beginPath();
  ctx.moveTo(x - 38, y - 4);
  ctx.lineTo(x - 62, y - 22);
  ctx.lineTo(x - 58, y + 2);
  ctx.lineTo(x - 62, y + 24);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ff7ab0';
  ctx.beginPath();
  ctx.ellipse(x + 4, y - 16, 16, 8, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(x + 26, y - 6, 6.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c2440';
  ctx.beginPath();
  ctx.arc(x + 27.5, y - 6, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(20,60,80,0.6)';
  ctx.lineWidth = 2;
  for (const dx of [-16, 0, 14]) {
    ctx.beginPath();
    ctx.arc(x + dx, y, 13, -1.1, 1.1);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(240,240,255,0.55)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x - 58, y + 4);
  ctx.quadraticCurveTo(x - 84, y + 44, x - 66, y + 84);
  ctx.stroke();
  for (let i = 0; i < bowCount; i++) {
    const bx = x - 72 + (i % 2) * 12;
    const by = y + 30 + i * 17;
    ctx.fillStyle = i % 2 ? '#e83a2e' : '#ffc93c';
    ctx.beginPath();
    ctx.moveTo(bx - 9, by);
    ctx.lineTo(bx + 9, by);
    ctx.lineTo(bx, by + 10);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function paintToyPlane(ctx, x, y, dir) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir, 1);
  ctx.strokeStyle = 'rgba(20,16,40,0.8)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.lineTo(0, -8);
  ctx.stroke();
  ctx.fillStyle = '#e83a2e';
  ctx.beginPath();
  ctx.ellipse(0, 0, 30, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffc93c';
  ctx.beginPath();
  ctx.moveTo(-4, -4);
  ctx.lineTo(8, -26);
  ctx.lineTo(18, -26);
  ctx.lineTo(12, -4);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-26, -3);
  ctx.lineTo(-38, -18);
  ctx.lineTo(-30, -19);
  ctx.lineTo(-18, -5);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#bfe8ff';
  for (const dx of [-8, 4, 15]) {
    ctx.beginPath();
    ctx.arc(dx, -2, 3.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#f3e2b8';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(31, -13);
  ctx.lineTo(31, 13);
  ctx.stroke();
  ctx.restore();
}

function paintBalloons(ctx, x, y, count) {
  const spots = [[0, -34], [-24, -16], [24, -18], [-12, 8], [16, 6]];
  const colours = ['#e83a6d', '#ffc93c', '#2fd4c4', '#7a4fa3', '#ff8a3c'];
  ctx.save();
  ctx.strokeStyle = 'rgba(240,240,255,0.6)';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < count; i++) {
    ctx.beginPath();
    ctx.moveTo(x, y + 52);
    ctx.quadraticCurveTo(x + spots[i][0] * 0.6, y + 26, x + spots[i][0], y + spots[i][1] + 20);
    ctx.stroke();
  }
  for (let i = 0; i < count; i++) {
    const bx = x + spots[i][0];
    const by = y + spots[i][1];
    ctx.fillStyle = colours[i];
    ctx.beginPath();
    ctx.ellipse(bx, by, 17, 21, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.beginPath();
    ctx.ellipse(bx - 6, by - 8, 4.6, 8, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = shade(colours[i], -30);
    ctx.beginPath();
    ctx.moveTo(bx - 4, by + 20);
    ctx.lineTo(bx + 4, by + 20);
    ctx.lineTo(bx, by + 27);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function paintToyDrum(ctx, x, y, dotted) {
  ctx.save();
  ctx.fillStyle = dotted ? '#3a7bd5' : '#c83a2e';
  roundRect(ctx, x - 30, y - 20, 60, 40, 7);
  ctx.fill();
  ctx.fillStyle = '#f7ecd2';
  ctx.beginPath();
  ctx.ellipse(x, y - 20, 30, 8.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,50,30,0.6)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(x, y - 20, 30, 8.4, 0, 0, Math.PI * 2);
  ctx.stroke();
  if (dotted) {
    ctx.fillStyle = '#fff3cf';
    for (const [dx, dy] of [[-18, -6], [0, 2], [18, -6], [-9, 12], [10, 12]]) {
      ctx.beginPath();
      ctx.arc(x + dx, y + dy, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    ctx.fillStyle = '#ffc93c';
    for (let i = 0; i < 4; i++) ctx.fillRect(x - 24 + i * 15, y - 14, 7, 30);
  }
  ctx.strokeStyle = '#7a4a26';
  ctx.lineWidth = 3.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 34, y - 38);
  ctx.lineTo(x - 10, y - 22);
  ctx.moveTo(x + 36, y - 40);
  ctx.lineTo(x + 12, y - 23);
  ctx.stroke();
  ctx.restore();
}

function paintPinwheel(ctx, x, y, r, colours, phase) {
  ctx.save();
  ctx.strokeStyle = '#8a6a42';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y + r + 30);
  ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const a = phase + (i / 4) * Math.PI * 2;
    ctx.fillStyle = colours[i % colours.length];
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    ctx.lineTo(x + Math.cos(a + 0.9) * r * 0.72, y + Math.sin(a + 0.9) * r * 0.72);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#fff3cf';
  ctx.beginPath();
  ctx.arc(x, y, 4.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function paintTeddy(ctx, x, y, bowColour) {
  ctx.save();
  ctx.fillStyle = '#a06a3c';
  ctx.beginPath();
  ctx.arc(x - 15, y - 30, 9, 0, Math.PI * 2);
  ctx.arc(x + 15, y - 30, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d9a86c';
  ctx.beginPath();
  ctx.arc(x - 15, y - 30, 4.6, 0, Math.PI * 2);
  ctx.arc(x + 15, y - 30, 4.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#a06a3c';
  ctx.beginPath();
  ctx.ellipse(x, y + 8, 20, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y - 18, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8c898';
  ctx.beginPath();
  ctx.ellipse(x, y + 12, 12, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x, y - 11, 8.6, 6.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2b1c12';
  ctx.beginPath();
  ctx.arc(x - 6.4, y - 22, 2.4, 0, Math.PI * 2);
  ctx.arc(x + 6.4, y - 22, 2.4, 0, Math.PI * 2);
  ctx.arc(x, y - 13.4, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = bowColour;
  ctx.beginPath();
  ctx.moveTo(x, y - 1);
  ctx.lineTo(x - 13, y - 9);
  ctx.lineTo(x - 13, y + 7);
  ctx.closePath();
  ctx.moveTo(x, y - 1);
  ctx.lineTo(x + 13, y - 9);
  ctx.lineTo(x + 13, y + 7);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y - 1, 4.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Scene 5 — Riverfront Festival Boats (9 differences)
function paintRiverBoats(ctx, right) {
  paintSky(ctx, PANEL_W, PANEL_H, '#131e4a', '#3d2a55', 505, 90);
  paintMoon(ctx, 518, 62, 24, false);
  paintRooftops(ctx, PANEL_W, 300, 516, null);
  // Bridge silhouette with lamps; the centre lamp goes out in the twin.
  ctx.save();
  ctx.strokeStyle = '#0d1233';
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.arc(300, 330, 215, Math.PI * 1.12, Math.PI * 1.88);
  ctx.stroke();
  ctx.lineWidth = 5;
  for (let i = 0; i < 7; i++) {
    const bx = 128 + i * 57;
    ctx.beginPath();
    ctx.moveTo(bx, 252 - Math.sin((i / 6) * Math.PI) * 34);
    ctx.lineTo(bx, 300);
    ctx.stroke();
  }
  ctx.restore();
  for (let i = 0; i < 5; i++) {
    const lx = 156 + i * 72;
    const ly = 238 - Math.sin((i / 4) * Math.PI) * 26;
    const isCentre = i === 2;
    if (isCentre && right) {
      ctx.fillStyle = '#232c5e';
      ctx.beginPath();
      ctx.arc(lx, ly, 7, 0, Math.PI * 2);
      ctx.fill();
    } else {
      paintLantern(ctx, lx, ly, 9.5, '#ffb03a', { string: false });
    }
  }
  paintLanternString(ctx, -6, 96, 606, 76, 40, 10, 521, 11);
  // Waterfront shops (smaller stalls) along the dock.
  paintStall(ctx, 18, 252, 176, {
    awningA: '#1f6d8f', awningB: '#f3e2b8',
    sign: right ? 'DISH' : 'FISH', goods: 'jars', seed: 511,
  });
  paintStall(ctx, 212, 252, 176, {
    awningA: '#b03030', awningB: '#f7d774', sign: 'BOATS', goods: 'fruit', seed: 512,
  });
  paintStall(ctx, 406, 252, 176, {
    awningA: '#2e7d5b', awningB: '#f3e2b8', sign: 'PEARL', goods: 'jars', seed: 513,
  });
  // Dock planks.
  ctx.fillStyle = '#5d4028';
  ctx.fillRect(0, 488, PANEL_W, 18);
  ctx.strokeStyle = 'rgba(0,0,0,0.4)';
  ctx.lineWidth = 2;
  for (let x = 24; x < PANEL_W; x += 42) {
    ctx.beginPath();
    ctx.moveTo(x, 488);
    ctx.lineTo(x, 506);
    ctx.stroke();
  }
  // Water with lantern reflections.
  const water = ctx.createLinearGradient(0, 506, 0, PANEL_H);
  water.addColorStop(0, '#1c2c5e');
  water.addColorStop(1, '#101a3e');
  ctx.fillStyle = water;
  ctx.fillRect(0, 506, PANEL_W, PANEL_H - 506);
  const rand = seededRandom(531);
  const reflColours = ['#ff8a3c', '#2fd4c4', '#ff7ab0', '#ffc93c'];
  for (let i = 0; i < 42; i++) {
    ctx.fillStyle = reflColours[Math.floor(rand() * 4)] + '44';
    const rx = rand() * PANEL_W;
    const ry = 512 + rand() * 60;
    ctx.fillRect(rx, ry, 14 + rand() * 34, 2.6);
  }
  // Moon reflection: a shimmering column that breaks apart in the twin.
  ctx.fillStyle = 'rgba(255,237,184,0.75)';
  const moonRand = seededRandom(541);
  for (let i = 0; i < 9; i++) {
    if (right && i % 2 === 0) continue;
    const wobble = right ? (moonRand() - 0.5) * 44 : (moonRand() - 0.5) * 10;
    ctx.fillRect(518 - 16 + wobble, 512 + i * 7.4, 32 - i * 1.6, 3.2);
  }
  // Three festival boats.
  paintBoat(ctx, 118, right ? '#2fd4c4' : '#e83a2e', 'MIRA', 2, '#e83a2e');
  paintBoat(ctx, 300, '#ffc93c', right ? 'LUNB' : 'LUNA', right ? 3 : 2, '#2fd4c4');
  paintBoat(ctx, 484, '#ff7ab0', 'SOLA', 2, right ? '#ffc93c' : '#e83a2e');
  // Ducks on the water; a third joins in the twin.
  paintDuck(ctx, 196, 546, 1);
  paintDuck(ctx, 232, 554, 0.85);
  if (right) paintDuck(ctx, 212, 536, 0.75);
  // Dock cat beside a fish crate; gone in the twin.
  paintCrate(ctx, 34, 452, 64, 36, '#9fd8e8');
  if (!right) paintCat(ctx, 66, 438, 1.0, '#241c38');
  paintCrate(ctx, 512, 456, 58, 32, '#ffc93c');
  paintPerson(ctx, 420, 466, 0.88, '#7a2d4d', '#f3e2b8');
}

function paintBoat(ctx, cx, sailStripe, name, mastLanterns, flagColour) {
  ctx.save();
  // Mast and sail.
  ctx.strokeStyle = '#4a3220';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx, 330);
  ctx.lineTo(cx, 486);
  ctx.stroke();
  ctx.fillStyle = '#f7ecd2';
  ctx.beginPath();
  ctx.moveTo(cx + 5, 344);
  ctx.quadraticCurveTo(cx + 62, 398, cx + 52, 452);
  ctx.lineTo(cx + 5, 452);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = sailStripe;
  ctx.beginPath();
  ctx.moveTo(cx + 5, 386);
  ctx.quadraticCurveTo(cx + 44, 408, cx + 54, 424);
  ctx.lineTo(cx + 5, 424);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8d9b8';
  ctx.beginPath();
  ctx.moveTo(cx - 5, 356);
  ctx.quadraticCurveTo(cx - 48, 404, cx - 40, 452);
  ctx.lineTo(cx - 5, 452);
  ctx.closePath();
  ctx.fill();
  // Flag at the mast top.
  ctx.fillStyle = flagColour;
  ctx.beginPath();
  ctx.moveTo(cx, 330);
  ctx.lineTo(cx + 30, 338);
  ctx.lineTo(cx, 348);
  ctx.closePath();
  ctx.fill();
  // Mast lanterns strung down the rigging.
  const lanternSpots = [[cx - 34, 392], [cx + 36, 404], [cx, 356]];
  for (let i = 0; i < mastLanterns; i++) {
    paintLantern(ctx, lanternSpots[i][0], lanternSpots[i][1], 12.5,
      ['#ff5a3c', '#ffb03a', '#2fd4c4'][i], {});
  }
  // Hull with the boat's name.
  ctx.fillStyle = '#7a3b26';
  ctx.beginPath();
  ctx.moveTo(cx - 74, 470);
  ctx.lineTo(cx + 74, 470);
  ctx.quadraticCurveTo(cx + 58, 512, cx + 30, 518);
  ctx.lineTo(cx - 30, 518);
  ctx.quadraticCurveTo(cx - 58, 512, cx - 74, 470);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8b64c';
  ctx.fillRect(cx - 74, 470, 148, 7);
  ctx.fillStyle = '#ffe9b8';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(name, cx, 496);
  for (const dx of [-52, 52]) {
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.arc(cx + dx, 492, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  // Reflection streaks under the hull.
  ctx.fillStyle = 'rgba(255,150,80,0.35)';
  ctx.fillRect(cx - 52, 526, 104, 3.4);
  ctx.fillRect(cx - 36, 534, 72, 3);
  ctx.restore();
}

function paintDuck(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#f7ecd2';
  ctx.beginPath();
  ctx.ellipse(0, 0, 17, 10.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-14, -3);
  ctx.lineTo(-24, -12);
  ctx.lineTo(-12, -12);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(13, -10, 7.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2a81e';
  ctx.beginPath();
  ctx.moveTo(19, -11);
  ctx.lineTo(29, -8);
  ctx.lineTo(19, -5);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1c2440';
  ctx.beginPath();
  ctx.arc(14.5, -12, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(180,220,255,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 10, 22, 4.6, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

// Scene 6 — Midnight Market Finale (10 differences)
function paintMidnightFinale(ctx, right) {
  paintSky(ctx, PANEL_W, PANEL_H, '#0e1436', '#3a2350', 606, 110);
  if (!right) paintMoon(ctx, 66, 58, 21, true);
  // Fireworks.
  paintFirework(ctx, 108, 88, right ? '#2fd4c4' : '#ff5a8a', 48);
  paintFirework(ctx, 468, 74, '#ffc93c', 38);
  paintFirework(ctx, 356, 120, '#7ab8ff', 30);
  // Clock tower behind the stalls.
  paintClockTower(ctx, right);
  paintRooftops(ctx, PANEL_W, 338, 616, null);
  paintLanternString(ctx, -6, 150, 606, 132, 38, 11, 621, 11);
  paintLanternString(ctx, -6, 214, 606, 232, 32, 12, 631, 9);
  // One string lantern turns violet in the twin (drawn over the string).
  if (right) paintLantern(ctx, 189, 192, 13, '#9a5cff', {});
  // Banner across the market.
  ctx.save();
  ctx.fillStyle = '#7a1f2e';
  roundRect(ctx, 196, 234, 208, 36, 8);
  ctx.fill();
  ctx.strokeStyle = '#e8b64c';
  ctx.lineWidth = 2.4;
  roundRect(ctx, 196, 234, 208, 36, 8);
  ctx.stroke();
  ctx.fillStyle = '#ffe9b8';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(right ? 'FINALF' : 'FINALE', 300, 253);
  ctx.restore();
  // Stalls.
  paintStall(ctx, 18, 292, 176, {
    awningA: '#b03030', awningB: '#f7d774', sign: 'GOLD', goods: 'jars', seed: 611,
  });
  paintStall(ctx, 212, 292, 176, {
    awningA: '#5d3a8a', awningB: '#f3e2b8', sign: 'STAR', goods: 'fruit', seed: 612,
  });
  paintStall(ctx, 406, 292, 176, {
    awningA: '#1f7a6d', awningB: '#f7d774', sign: 'MOON', goods: 'jars', seed: 613,
  });
  paintGround(ctx, PANEL_W, 528, 52, 651);
  // Dragon dance across the foreground.
  paintDragon(ctx, right);
  // Festival drum with the cat on top; pattern and cat both change.
  paintFestivalDrum(ctx, 468, 542, right);
  paintCrate(ctx, 492, 506, 64, 34, null);
  if (!right) paintCat(ctx, 524, 494, 0.95, '#241c38');
  // Big letter lantern.
  paintLantern(ctx, 516, 112, 30, '#ff5a3c', { letter: right ? 'B' : 'A' });
  paintLantern(ctx, 84, 196, 22, '#ffb03a', { letter: 'Z' });
  // Confetti in the air.
  const rand = seededRandom(661);
  const confetti = ['#ff5a8a', '#ffc93c', '#2fd4c4', '#7ab8ff', '#ff8a3c'];
  for (let i = 0; i < 70; i++) {
    ctx.save();
    ctx.translate(rand() * PANEL_W, 120 + rand() * 380);
    ctx.rotate(rand() * Math.PI);
    ctx.fillStyle = confetti[Math.floor(rand() * confetti.length)];
    ctx.globalAlpha = 0.75;
    ctx.fillRect(-4, -1.8, 8, 3.6);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

function paintFirework(ctx, x, y, colour, r) {
  ctx.save();
  const glow = ctx.createRadialGradient(x, y, 2, x, y, r * 1.5);
  glow.addColorStop(0, colour + '40');
  glow.addColorStop(1, colour + '00');
  ctx.fillStyle = glow;
  ctx.fillRect(x - r * 1.5, y - r * 1.5, r * 3, r * 3);
  ctx.strokeStyle = colour;
  ctx.lineCap = 'round';
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const inner = r * 0.24;
    const outer = r * (i % 2 ? 0.78 : 1);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * inner, y + Math.sin(a) * inner);
    ctx.lineTo(x + Math.cos(a) * outer, y + Math.sin(a) * outer);
    ctx.stroke();
    ctx.fillStyle = '#fff3cf';
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * outer, y + Math.sin(a) * outer, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#fff3cf';
  ctx.beginPath();
  ctx.arc(x, y, 4.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function paintClockTower(ctx, right) {
  ctx.save();
  ctx.fillStyle = '#1a2150';
  ctx.fillRect(262, 118, 76, 224);
  ctx.fillStyle = '#12183e';
  ctx.beginPath();
  ctx.moveTo(254, 118);
  ctx.lineTo(300, 66);
  ctx.lineTo(346, 118);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8b64c';
  ctx.beginPath();
  ctx.arc(300, 62, 5.4, 0, Math.PI * 2);
  ctx.fill();
  // Clock face; hands jump past midnight in the twin.
  ctx.fillStyle = '#f7ecd2';
  ctx.beginPath();
  ctx.arc(300, 148, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e8b64c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(300, 148, 30, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#3a2a4d';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(300 + Math.sin(a) * 24, 148 - Math.cos(a) * 24, i % 3 === 0 ? 2.8 : 1.7, 0, Math.PI * 2);
    ctx.fill();
  }
  const minuteAngle = right ? (5 / 60) * Math.PI * 2 : (55 / 60) * Math.PI * 2;
  const hourAngle = right ? (0.1 / 12) * Math.PI * 2 : (11.92 / 12) * Math.PI * 2;
  ctx.strokeStyle = '#2b1c3d';
  ctx.lineCap = 'round';
  ctx.lineWidth = 4.6;
  ctx.beginPath();
  ctx.moveTo(300, 148);
  ctx.lineTo(300 + Math.sin(hourAngle) * 16, 148 - Math.cos(hourAngle) * 16);
  ctx.stroke();
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(300, 148);
  ctx.lineTo(300 + Math.sin(minuteAngle) * 23, 148 - Math.cos(minuteAngle) * 23);
  ctx.stroke();
  // Tower windows.
  for (const wy of [200, 238, 276]) {
    ctx.fillStyle = '#ffd98a';
    ctx.fillRect(290, wy, 20, 26);
    ctx.strokeStyle = 'rgba(0,0,0,0.4)';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(290, wy, 20, 26);
  }
  ctx.restore();
}

function paintDragon(ctx, right) {
  ctx.save();
  // Body segments snaking across the foreground.
  const segments = [
    [196, 522], [248, 538], [300, 526], [352, 540], [402, 528],
  ];
  segments.forEach(([sx, sy], i) => {
    ctx.fillStyle = i % 2 ? '#c83a2e' : '#e8862e';
    ctx.beginPath();
    ctx.ellipse(sx, sy, 34, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f7d774';
    ctx.beginPath();
    ctx.ellipse(sx, sy + 9, 26, 13, 0, 0, Math.PI);
    ctx.fill();
    // Spots on the body; one spot on the middle segment vanishes in the twin.
    ctx.fillStyle = '#7a1f2e';
    const spots = [[-14, -8], [2, -14], [16, -6]];
    spots.forEach(([dx, dy], j) => {
      if (right && i === 2 && j === 1) return;
      ctx.beginPath();
      ctx.arc(sx + dx, sy + dy, 5.4, 0, Math.PI * 2);
      ctx.fill();
    });
    // Back spikes.
    ctx.fillStyle = '#2e7d5b';
    for (const dx of [-18, 0, 18]) {
      ctx.beginPath();
      ctx.moveTo(sx + dx - 7, sy - 18);
      ctx.lineTo(sx + dx, sy - 34);
      ctx.lineTo(sx + dx + 7, sy - 18);
      ctx.closePath();
      ctx.fill();
    }
  });
  // Legs with claws.
  ctx.strokeStyle = '#c83a2e';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  for (const [lx, ly] of [[222, 548], [326, 552], [392, 550]]) {
    ctx.beginPath();
    ctx.moveTo(lx, ly - 12);
    ctx.lineTo(lx - 4, ly + 12);
    ctx.stroke();
  }
  // Head: big, friendly, one eye that turns gold in the twin.
  const hx = 148;
  const hy = 498;
  ctx.fillStyle = '#c83a2e';
  ctx.beginPath();
  ctx.ellipse(hx, hy, 42, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8862e';
  ctx.beginPath();
  ctx.ellipse(hx - 26, hy + 14, 24, 16, 0.2, 0, Math.PI * 2);
  ctx.fill();
  // Snout and teeth.
  ctx.fillStyle = '#f7d774';
  ctx.beginPath();
  ctx.ellipse(hx - 38, hy + 6, 15, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(hx - 48 + i * 11, hy + 16);
    ctx.lineTo(hx - 43 + i * 11, hy + 26);
    ctx.lineTo(hx - 38 + i * 11, hy + 16);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#7a1f2e';
  ctx.beginPath();
  ctx.arc(hx - 44, hy + 1, 3.6, 0, Math.PI * 2);
  ctx.fill();
  // Horns and mane.
  ctx.fillStyle = '#f7d774';
  for (const dx of [-8, 22]) {
    ctx.beginPath();
    ctx.moveTo(hx + dx, hy - 28);
    ctx.quadraticCurveTo(hx + dx + 4, hy - 52, hx + dx + 16, hy - 56);
    ctx.quadraticCurveTo(hx + dx + 10, hy - 40, hx + dx + 14, hy - 26);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#2e7d5b';
  for (let i = 0; i < 5; i++) {
    const a = -0.6 + i * 0.42;
    ctx.beginPath();
    ctx.ellipse(hx + 34 + Math.cos(a) * 12, hy - 6 + Math.sin(a) * 26, 10, 15, a, 0, Math.PI * 2);
    ctx.fill();
  }
  // Eyes.
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(hx - 12, hy - 14, 11, 0, Math.PI * 2);
  ctx.arc(hx + 18, hy - 16, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = right ? '#f2a81e' : '#1c2440';
  ctx.beginPath();
  ctx.arc(hx - 13, hy - 14, 5.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c2440';
  ctx.beginPath();
  ctx.arc(hx + 17, hy - 16, 5, 0, Math.PI * 2);
  ctx.fill();
  // Whiskers.
  ctx.strokeStyle = '#f7d774';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(hx - 48, hy + 10);
  ctx.quadraticCurveTo(hx - 78, hy + 2, hx - 84, hy - 16);
  ctx.moveTo(hx - 46, hy + 16);
  ctx.quadraticCurveTo(hx - 74, hy + 22, hx - 82, hy + 8);
  ctx.stroke();
  ctx.restore();
}

function paintFestivalDrum(ctx, x, y, dotted) {
  ctx.save();
  ctx.fillStyle = '#8a2d2d';
  roundRect(ctx, x - 34, y - 26, 68, 52, 9);
  ctx.fill();
  ctx.fillStyle = '#f7ecd2';
  ctx.beginPath();
  ctx.ellipse(x, y - 26, 34, 9.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,50,30,0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(x, y - 26, 34, 9.4, 0, 0, Math.PI * 2);
  ctx.stroke();
  if (dotted) {
    ctx.fillStyle = '#ffc93c';
    for (const [dx, dy] of [[-20, -8], [0, 0], [20, -8], [-11, 13], [12, 13]]) {
      ctx.beginPath();
      ctx.arc(x + dx, y + dy, 5.6, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    ctx.strokeStyle = '#ffc93c';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x - 34, y - 10);
    ctx.lineTo(x + 34, y - 10);
    ctx.moveTo(x - 34, y + 12);
    ctx.lineTo(x + 34, y + 12);
    ctx.stroke();
    ctx.fillStyle = '#ffc93c';
    ctx.beginPath();
    ctx.arc(x, y + 1, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

Object.assign(window.LMT, { paintKiteToy, paintRiverBoats, paintMidnightFinale });
})();
