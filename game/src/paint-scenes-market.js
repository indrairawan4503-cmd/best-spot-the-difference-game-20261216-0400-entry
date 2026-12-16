(() => {
// Painters for scenes 1-3 of The Lantern Market Twins, plus the shared
// market backdrop (sky, rooftops, lantern strings, three stalls, ground).
// Each painter takes (ctx, right): right=false paints the original panel,
// right=true paints the twin with that scene's differences applied.

const {
  PANEL_W, PANEL_H, paintSky, paintMoon, paintLantern, paintLanternString,
  paintRooftops, paintStall, paintGround, paintCrate, paintCat, paintJar,
  paintBowlStack, paintFruitPile, paintSign, paintPerson, seededRandom,
  shade, roundRect,
} = window.LMT;

function paintMarketBase(ctx, cfg) {
  paintSky(ctx, PANEL_W, PANEL_H, cfg.skyTop, cfg.skyBottom, cfg.seed, cfg.stars || 80);
  if (cfg.moon) paintMoon(ctx, cfg.moon.x, cfg.moon.y, cfg.moon.r, cfg.moon.crescent);
  paintRooftops(ctx, PANEL_W, 338, cfg.seed + 11, cfg.darkWindowAt || null);
  paintLanternString(ctx, -6, 52, 606, 78, 46, 11, cfg.seed + 21, 13);
  paintLanternString(ctx, -6, 142, 606, 118, 40, 10, cfg.seed + 31, 11);
  if (cfg.thirdString) paintLanternString(ctx, -6, 206, 606, 226, 34, 12, cfg.seed + 41, 9);
  cfg.stalls.forEach((stall, i) => {
    paintStall(ctx, 18 + i * 194, 292, 176, stall);
  });
  paintGround(ctx, PANEL_W, 528, 52, cfg.seed + 51);
}

// Scene 1 — Lantern Row at Dusk (7 differences)
function paintLanternRow(ctx, right) {
  paintMarketBase(ctx, {
    skyTop: '#1b2450', skyBottom: '#5a2d52', seed: 101,
    moon: { x: 516, y: 64, r: 26, crescent: right },
    stalls: [
      { awningA: '#c83a2e', awningB: '#f3e2b8', sign: 'BUNS', goods: 'none', seed: 111 },
      { awningA: '#1f7a6d', awningB: '#f3e2b8', sign: right ? 'SEA' : 'TEA', goods: 'jars', seed: 112 },
      { awningA: right ? '#7a4fa3' : '#e8862e', awningB: '#f3e2b8', sign: 'CAKE', goods: 'fruit', seed: 113 },
    ],
  });
  // Left counter: the bowl stack that loses two bowls in the twin.
  paintJar(ctx, 52, 438, 1, '#2f8f83');
  paintFruitPile(ctx, 100, 452, '#ff9a3c', 121);
  paintBowlStack(ctx, 150, 448, right ? 2 : 4, '#3a7bd5');
  // Foreground crates, barrels and shoppers.
  paintCrate(ctx, 36, 500, 76, 36, '#ff5a3c');
  if (!right) paintCat(ctx, 74, 488, 1.05, '#241c38');
  paintCrate(ctx, 486, 502, 70, 34, '#ffc93c');
  paintCrate(ctx, 500, 472, 54, 32, null);
  paintPerson(ctx, 238, 512, 0.95, '#7a2d4d', '#e8b64c');
  paintPerson(ctx, 372, 516, 0.9, '#1f5a6d', '#c83a2e');
  // The big gate lantern that turns teal, plus its twin on the right.
  paintLantern(ctx, 86, 96, 31, right ? '#2fd4c4' : '#ff5a3c', { letter: 'A' });
  paintLantern(ctx, 560, 150, 24, '#ffb03a', {});
  // An extra lantern joins the string in the twin.
  if (right) paintLantern(ctx, 428, 186, 17, '#ff7ab0', {});
  else paintLantern(ctx, 428, 186, 0.1, '#ff7ab0', { glow: false, string: false });
}

// Scene 2 — Spice & Tea Stalls (8 differences)
function paintSpiceTea(ctx, right) {
  paintMarketBase(ctx, {
    skyTop: '#16204a', skyBottom: '#4d2a4a', seed: 202,
    moon: { x: 528, y: 58, r: 21, crescent: true },
    stalls: [
      { awningA: '#b03030', awningB: '#f7d774', sign: right ? 'CHILL' : 'CHILI', goods: 'none', seed: 211 },
      { awningA: '#2e7d5b', awningB: '#f3e2b8', sign: 'TEA', goods: 'none', seed: 212 },
      { awningA: '#8a5a1d', awningB: '#f3e2b8', sign: right ? 'HERBS' : 'HERB', goods: 'jars', seed: 213 },
    ],
  });
  // Parasol over the middle stall: stripes in one twin, dots in the other.
  paintParasol(ctx, 300, 268, right);
  // Left counter jars; hanging chilli bunch on the left stall post.
  paintJar(ctx, 56, 438, 1.05, '#c8552e');
  paintJar(ctx, 96, 440, 0.9, '#e8a13a');
  paintFruitPile(ctx, 148, 452, '#ff5a3c', 221);
  if (!right) paintChilliBunch(ctx, 196, 412);
  // Middle counter: teapot that blushes red, cups, tea jars.
  paintJar(ctx, 252, 438, 1, '#2f8f83');
  paintTeapot(ctx, 356, 428, right ? '#d93a2e' : '#1f8a7d');
  paintBowlStack(ctx, 318, 448, 3, '#e8b64c');
  // Foreground spice sacks with coloured mounds.
  paintSpiceSack(ctx, 168, 536, '#c83a2e');
  paintSpiceSack(ctx, 250, 540, right ? '#c83a2e' : '#f2b01e');
  paintSpiceSack(ctx, 332, 536, '#7a9a3a');
  paintSpiceSack(ctx, 414, 540, '#8a4a6d');
  // Tall storage jar that vanishes in the twin, beside smaller jars.
  paintJar(ctx, 528, 512, 1.15, '#7a4fa3');
  if (!right) paintJar(ctx, 472, 498, 1.5, '#2f6d8f');
  paintPerson(ctx, 118, 518, 0.92, '#5d3a7a', '#f3e2b8');
  // Gate lantern: round in one twin, stretched long in the other.
  paintLantern(ctx, 86, 96, 29, '#ff8a3c', { long: right, letter: 'S' });
  paintLantern(ctx, 556, 158, 22, '#2fd4c4', {});
}

function paintParasol(ctx, x, y, dotted) {
  ctx.save();
  ctx.strokeStyle = '#5d3a22';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, y + 34);
  ctx.lineTo(x, y - 6);
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a0 = Math.PI + (i / 6) * Math.PI;
    const a1 = Math.PI + ((i + 1) / 6) * Math.PI;
    ctx.fillStyle = dotted ? '#e86a9a' : (i % 2 === 0 ? '#e86a9a' : '#f7e3ee');
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.arc(x, y, 56, a0, a1);
    ctx.closePath();
    ctx.fill();
  }
  if (dotted) {
    ctx.fillStyle = '#fff3f8';
    const rand = seededRandom(77);
    for (let i = 0; i < 16; i++) {
      const a = Math.PI + rand() * Math.PI;
      const r = 14 + rand() * 36;
      ctx.beginPath();
      ctx.arc(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.92, 4.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.strokeStyle = 'rgba(90,30,50,0.5)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(x, y, 56, Math.PI, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function paintChilliBunch(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = '#3a6d2e';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x, y - 26);
  ctx.lineTo(x, y - 8);
  ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const cx = x + (i % 3 - 1) * 9;
    const cy = y - 4 + Math.floor(i / 3) * 13;
    ctx.fillStyle = i % 2 ? '#d93a2e' : '#b02820';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 7, 4.6, 10, (i % 3 - 1) * 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3a6d2e';
    ctx.fillRect(cx - 2.4, cy - 5, 4.8, 4.4);
  }
  ctx.restore();
}

function paintTeapot(ctx, x, y, colour) {
  ctx.save();
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, 25, 19, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 20, y - 6);
  ctx.quadraticCurveTo(x + 40, y - 14, x + 42, y - 24);
  ctx.lineTo(x + 34, y - 26);
  ctx.quadraticCurveTo(x + 30, y - 12, x + 18, y + 2);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = shade(colour, -30);
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x - 27, y - 2, 11, Math.PI * 0.55, Math.PI * 1.55);
  ctx.stroke();
  ctx.fillStyle = shade(colour, -35);
  ctx.beginPath();
  ctx.ellipse(x, y - 18, 12, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y - 24, 4.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.beginPath();
  ctx.ellipse(x - 9, y - 7, 6, 9, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function paintSpiceSack(ctx, x, baseY, moundColour) {
  ctx.save();
  ctx.fillStyle = '#b08a58';
  ctx.beginPath();
  ctx.moveTo(x - 34, baseY);
  ctx.quadraticCurveTo(x - 38, baseY - 34, x - 24, baseY - 42);
  ctx.lineTo(x + 24, baseY - 42);
  ctx.quadraticCurveTo(x + 38, baseY - 34, x + 34, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,60,30,0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 30, baseY - 16);
  ctx.quadraticCurveTo(x, baseY - 8, x + 30, baseY - 16);
  ctx.stroke();
  const mound = ctx.createRadialGradient(x - 6, baseY - 52, 4, x, baseY - 44, 30);
  mound.addColorStop(0, shade(moundColour, 45));
  mound.addColorStop(1, moundColour);
  ctx.fillStyle = mound;
  ctx.beginPath();
  ctx.moveTo(x - 26, baseY - 40);
  ctx.quadraticCurveTo(x, baseY - 72, x + 26, baseY - 40);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// Scene 3 — Noodle Cart Alley (9 differences)
function paintNoodleCart(ctx, right) {
  paintMarketBase(ctx, {
    skyTop: '#141e48', skyBottom: '#43284e', seed: 303,
    moon: { x: 84, y: 62, r: 20, crescent: true },
    stalls: [
      { awningA: '#1f6d8f', awningB: '#f3e2b8', sign: 'SOUP', goods: 'jars', seed: 311 },
      { awningA: '#6d3a5d', awningB: '#f3e2b8', sign: 'DUMPLING', goods: 'fruit', seed: 312 },
      { awningA: '#2e7d5b', awningB: '#f7d774', sign: 'BUNS', goods: 'jars', seed: 313 },
    ],
  });
  // Dormer window above the right stall: lit in one twin, dark in the other.
  ctx.fillStyle = '#10173c';
  ctx.fillRect(496, 240, 52, 46);
  ctx.beginPath();
  ctx.moveTo(490, 240);
  ctx.lineTo(522, 218);
  ctx.lineTo(554, 240);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = right ? '#232c5e' : '#ffd98a';
  ctx.fillRect(513, 250, 18, 24);
  ctx.strokeStyle = 'rgba(0,0,0,0.4)';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(513, 250, 18, 24);
  ctx.beginPath();
  ctx.moveTo(522, 250);
  ctx.lineTo(522, 274);
  ctx.stroke();
  // The cart itself, centre foreground.
  paintCart(ctx, right);
  // Stools in front of the cart; the twin gains one.
  paintStool(ctx, 238, 548, '#c83a2e');
  paintStool(ctx, 308, 552, '#1f7a6d');
  paintStool(ctx, 378, 548, '#e8862e');
  if (right) paintStool(ctx, 456, 532, '#7a4fa3');
  // Alley cat that wanders off in the twin.
  paintCrate(ctx, 92, 538, 66, 34, null);
  if (!right) paintCat(ctx, 132, 540, 0.95, '#3a2c50');
  paintPerson(ctx, 512, 520, 0.94, '#8a3b2e', '#f3e2b8');
  paintLantern(ctx, 556, 120, 25, '#ff5a3c', { letter: 'N' });
}

function paintCart(ctx, right) {
  ctx.save();
  // Poles and canopy.
  ctx.fillStyle = '#5d3a22';
  ctx.fillRect(188, 348, 7, 196);
  ctx.fillRect(405, 348, 7, 196);
  ctx.fillStyle = '#b03030';
  ctx.beginPath();
  ctx.moveTo(172, 372);
  ctx.lineTo(300, 330);
  ctx.lineTo(428, 372);
  ctx.lineTo(412, 384);
  ctx.lineTo(300, 348);
  ctx.lineTo(188, 384);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f7d774';
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.arc(196 + i * 35, 380 - Math.abs(i - 3) * -2, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  // Cart sign: NOODLE in one twin, NOODLF in the other.
  paintSign(ctx, 300, 398, 148, 34, right ? 'NOODLF' : 'NOODLE', '#7a1f1f', '#ffe9b8');
  // Cart lantern on the left pole turns green in the twin.
  paintLantern(ctx, 192, 356, 19, right ? '#3ecf6e' : '#ff5a3c', {});
  paintLantern(ctx, 408, 356, 19, '#ffb03a', {});
  // Cook behind the counter; the twin swaps the white hat for a red one.
  paintPerson(ctx, 300, 470, 0.88, '#f3ead8', right ? '#d93a2e' : '#ffffff');
  // Counter and body.
  ctx.fillStyle = '#8a5a30';
  ctx.fillRect(182, 486, 236, 14);
  ctx.fillStyle = '#6e4520';
  ctx.fillRect(190, 500, 220, 44);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(190 + i * 36.6, 500);
    ctx.lineTo(190 + i * 36.6, 544);
    ctx.stroke();
  }
  // Wheels.
  for (const wx of [222, 378]) {
    ctx.strokeStyle = '#3a2a1c';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(wx, 552, 17, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI;
      ctx.beginPath();
      ctx.moveTo(wx - Math.cos(a) * 15, 552 - Math.sin(a) * 15);
      ctx.lineTo(wx + Math.cos(a) * 15, 552 + Math.sin(a) * 15);
      ctx.stroke();
    }
  }
  // Big steaming pot.
  ctx.fillStyle = '#9aa4b8';
  ctx.beginPath();
  ctx.ellipse(300, 470, 42, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#6d7688';
  ctx.fillRect(258, 470, 84, 18);
  ctx.beginPath();
  ctx.ellipse(300, 488, 42, 10, 0, 0, Math.PI);
  ctx.fill();
  ctx.fillStyle = '#f7d774';
  ctx.beginPath();
  ctx.ellipse(300, 468, 36, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  paintSteam(ctx, 282, 448, 1);
  paintSteam(ctx, 318, 448, -1);
  // Served bowl with egg halves that vanish in the twin.
  paintServedBowl(ctx, 238, 480, !right, true);
  // Second bowl; its chopsticks vanish in the twin.
  paintServedBowl(ctx, 334, 480, false, !right);
  // Menu board with the price that jumps.
  ctx.fillStyle = '#2e2a3d';
  roundRect(ctx, 372, 428, 52, 56, 5);
  ctx.fill();
  ctx.strokeStyle = '#e8b64c';
  ctx.lineWidth = 2;
  roundRect(ctx, 372, 428, 52, 56, 5);
  ctx.stroke();
  ctx.fillStyle = '#ffe9b8';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('MENU', 398, 446);
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText(right ? '17' : '12', 398, 472);
  ctx.restore();
}

function paintSteam(ctx, x, y, dir) {
  ctx.save();
  ctx.strokeStyle = 'rgba(240,244,255,0.85)';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x + 14 * dir, y - 22, x - 14 * dir, y - 40, x + 4 * dir, y - 62);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(240,244,255,0.45)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x, y - 4);
  ctx.bezierCurveTo(x + 16 * dir, y - 26, x - 16 * dir, y - 44, x + 6 * dir, y - 68);
  ctx.stroke();
  ctx.restore();
}

function paintServedBowl(ctx, x, y, withEgg, withSticks) {
  ctx.save();
  ctx.fillStyle = '#2e6db0';
  ctx.beginPath();
  ctx.arc(x, y, 24, 0.08 * Math.PI, 0.92 * Math.PI);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f7d774';
  ctx.beginPath();
  ctx.ellipse(x, y, 24, 6.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e8a13a';
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(x - 10 + i * 10, y, 5.4, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  if (withEgg) {
    for (const dx of [-11, 9]) {
      ctx.fillStyle = '#fffaf0';
      ctx.beginPath();
      ctx.ellipse(x + dx, y - 3, 8, 5.6, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f2a81e';
      ctx.beginPath();
      ctx.arc(x + dx, y - 3.4, 3.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  if (withSticks) {
    ctx.strokeStyle = '#7a4a26';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + 4, y - 4);
    ctx.lineTo(x + 30, y - 30);
    ctx.moveTo(x + 11, y - 3);
    ctx.lineTo(x + 38, y - 24);
    ctx.stroke();
  }
  ctx.restore();
}

function paintStool(ctx, x, y, colour) {
  ctx.save();
  ctx.fillStyle = colour;
  roundRect(ctx, x - 21, y - 12, 42, 11, 4);
  ctx.fill();
  ctx.fillStyle = shade(colour, -35);
  ctx.fillRect(x - 17, y - 1, 7, 22);
  ctx.fillRect(x + 10, y - 1, 7, 22);
  ctx.restore();
}

Object.assign(window.LMT, {
  paintMarketBase, paintLanternRow, paintSpiceTea, paintNoodleCart,
});
})();
