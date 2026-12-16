(() => {
// Shared painting helpers for the lantern market: seeded randomness,
// lanterns, stalls, signs, crates, cats and other market props.
// Everything is drawn procedurally on canvas; no images, no network.

function seededRandom(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

const LANTERN_COLOURS = ['#ff5a3c', '#ffb03a', '#ffcf5c', '#2fd4c4', '#ff7ab0', '#ff8a3c'];

function paintSky(ctx, w, h, top, bottom, seed, starCount) {
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, top);
  grad.addColorStop(1, bottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  const rand = seededRandom(seed);
  for (let i = 0; i < starCount; i++) {
    const x = rand() * w;
    const y = rand() * h * 0.52;
    const r = 0.7 + rand() * 1.7;
    ctx.globalAlpha = 0.35 + rand() * 0.65;
    ctx.fillStyle = '#fff6d8';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    if (rand() > 0.86) {
      ctx.fillRect(x - r * 3, y - 0.6, r * 6, 1.2);
      ctx.fillRect(x - 0.6, y - r * 3, 1.2, r * 6);
    }
  }
  ctx.globalAlpha = 1;
}

function paintMoon(ctx, x, y, r, crescent) {
  ctx.save();
  const glow = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * 2.6);
  glow.addColorStop(0, 'rgba(255,240,190,0.5)');
  glow.addColorStop(1, 'rgba(255,240,190,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - r * 2.6, y - r * 2.6, r * 5.2, r * 5.2);
  ctx.fillStyle = '#ffedb8';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(214,178,110,0.55)';
  ctx.beginPath();
  ctx.arc(x - r * 0.35, y - r * 0.2, r * 0.16, 0, Math.PI * 2);
  ctx.arc(x + r * 0.3, y + r * 0.38, r * 0.12, 0, Math.PI * 2);
  ctx.arc(x + r * 0.45, y - r * 0.42, r * 0.09, 0, Math.PI * 2);
  ctx.fill();
  if (crescent) {
    ctx.fillStyle = '#1b2450';
    ctx.beginPath();
    ctx.arc(x + r * 0.55, y - r * 0.3, r * 0.82, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function paintLantern(ctx, x, y, r, colour, options) {
  const opts = options || {};
  const squash = opts.long ? 1.45 : 0.88;
  ctx.save();
  if (opts.glow !== false) {
    const glow = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 2.4);
    glow.addColorStop(0, colour + '55');
    glow.addColorStop(1, colour + '00');
    ctx.fillStyle = glow;
    ctx.fillRect(x - r * 2.4, y - r * 2.4, r * 4.8, r * 4.8);
  }
  if (opts.string !== false) {
    ctx.strokeStyle = 'rgba(20,16,40,0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y - r * squash - 26);
    ctx.lineTo(x, y - r * squash);
    ctx.stroke();
  }
  const body = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.2, x, y, r * 1.25);
  body.addColorStop(0, '#fff3cf');
  body.addColorStop(0.35, colour);
  body.addColorStop(1, shade(colour, -45));
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.ellipse(x, y, r, r * squash, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,30,20,0.45)';
  ctx.lineWidth = 1.4;
  for (const f of [-0.66, -0.33, 0, 0.33, 0.66]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(1.5, r * Math.sqrt(1 - f * f) * 0.98), r * squash, 0, 0, Math.PI * 2);
    ctx.globalAlpha = 0.35;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  ctx.fillStyle = '#7a2d1d';
  ctx.fillRect(x - r * 0.34, y - r * squash - 5, r * 0.68, 6);
  ctx.fillRect(x - r * 0.34, y + r * squash - 1, r * 0.68, 6);
  ctx.strokeStyle = '#e8b64c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y + r * squash + 5);
  ctx.lineTo(x, y + r * squash + 16);
  ctx.stroke();
  ctx.fillStyle = '#e8b64c';
  ctx.beginPath();
  ctx.arc(x, y + r * squash + 19, 3.4, 0, Math.PI * 2);
  ctx.fill();
  if (opts.letter) {
    ctx.fillStyle = 'rgba(90,20,16,0.9)';
    ctx.font = 'bold ' + Math.round(r * 0.95) + 'px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(opts.letter, x, y + 1);
  }
  ctx.restore();
}

function shade(hex, amount) {
  const n = parseInt(hex.slice(1), 16);
  const clamp = (v) => Math.max(0, Math.min(255, v));
  const r = clamp((n >> 16) + amount);
  const g = clamp(((n >> 8) & 0xff) + amount);
  const b = clamp((n & 0xff) + amount);
  return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
}

function paintLanternString(ctx, x0, y0, x1, y1, sag, count, seed, rBase) {
  const rand = seededRandom(seed);
  ctx.save();
  ctx.strokeStyle = 'rgba(12,10,34,0.9)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const x = x0 + (x1 - x0) * t;
    const y = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const x = x0 + (x1 - x0) * t;
    const y = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag;
    const colour = LANTERN_COLOURS[Math.floor(rand() * LANTERN_COLOURS.length)];
    const r = rBase * (0.82 + rand() * 0.4);
    paintLantern(ctx, x, y + r + 7, r, colour, { glow: r > 12 });
  }
  ctx.restore();
}

function paintRooftops(ctx, w, baseY, seed, darkWindowAt) {
  const rand = seededRandom(seed);
  ctx.save();
  let x = -10;
  while (x < w + 10) {
    const bw = 62 + rand() * 70;
    const bh = 52 + rand() * 78;
    ctx.fillStyle = '#141b42';
    ctx.fillRect(x, baseY - bh, bw, bh);
    ctx.fillStyle = '#0d1233';
    ctx.beginPath();
    ctx.moveTo(x - 6, baseY - bh);
    ctx.lineTo(x + bw / 2, baseY - bh - 20 - rand() * 12);
    ctx.lineTo(x + bw + 6, baseY - bh);
    ctx.closePath();
    ctx.fill();
    const cols = Math.max(2, Math.floor(bw / 24));
    const rows = Math.max(2, Math.floor(bh / 30));
    for (let cx = 0; cx < cols; cx++) {
      for (let cy = 0; cy < rows; cy++) {
        const wx = x + 9 + cx * 24;
        const wy = baseY - bh + 12 + cy * 30;
        const isDarkSpot = darkWindowAt && Math.abs(wx + 6 - darkWindowAt.x) < 13 && Math.abs(wy + 8 - darkWindowAt.y) < 16;
        const lit = rand() > 0.42 && !isDarkSpot;
        ctx.fillStyle = lit ? '#ffd98a' : '#232c5e';
        ctx.fillRect(wx, wy, 12, 16);
        ctx.strokeStyle = 'rgba(0,0,0,0.35)';
        ctx.lineWidth = 1;
        ctx.strokeRect(wx, wy, 12, 16);
        ctx.beginPath();
        ctx.moveTo(wx + 6, wy);
        ctx.lineTo(wx + 6, wy + 16);
        ctx.stroke();
      }
    }
    x += bw + 4 + rand() * 10;
  }
  ctx.restore();
}

function paintSign(ctx, cx, cy, w, h, text, board, ink) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  roundRect(ctx, cx - w / 2 + 3, cy - h / 2 + 4, w, h, 6);
  ctx.fill();
  ctx.fillStyle = board;
  roundRect(ctx, cx - w / 2, cy - h / 2, w, h, 6);
  ctx.fill();
  ctx.strokeStyle = '#e8b64c';
  ctx.lineWidth = 2;
  roundRect(ctx, cx - w / 2 + 3, cy - h / 2 + 3, w - 6, h - 6, 4);
  ctx.stroke();
  ctx.fillStyle = ink;
  ctx.font = 'bold ' + Math.round(h * 0.58) + 'px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, cy + 1);
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r);
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h);
  ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}

function paintAwning(ctx, x, y, w, colourA, colourB) {
  ctx.save();
  const stripes = 8;
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? colourA : colourB;
    ctx.beginPath();
    ctx.moveTo(x + i * sw, y + 26);
    ctx.lineTo(x + i * sw + 8, y);
    ctx.lineTo(x + (i + 1) * sw + 8, y);
    ctx.lineTo(x + (i + 1) * sw, y + 26);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + i * sw + sw / 2, y + 26, sw / 2, 0, Math.PI);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.fillRect(x, y + 24, w, 5);
  ctx.restore();
}

function paintJar(ctx, x, y, s, colour, lid) {
  ctx.save();
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, 13 * s, 16 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = shade(colour, 28);
  ctx.beginPath();
  ctx.ellipse(x - 4 * s, y - 5 * s, 5 * s, 9 * s, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = lid || '#7a4a26';
  ctx.fillRect(x - 8 * s, y - 19 * s, 16 * s, 6 * s);
  ctx.fillStyle = '#f3e2b8';
  ctx.fillRect(x - 8 * s, y - 3 * s, 16 * s, 9 * s);
  ctx.restore();
}

function paintBowlStack(ctx, x, baseY, count, colour) {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const y = baseY - i * 11;
    ctx.fillStyle = i % 2 === 0 ? colour : shade(colour, 30);
    ctx.beginPath();
    ctx.arc(x, y, 19, 0.12 * Math.PI, 0.88 * Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#fff6e0';
    ctx.beginPath();
    ctx.ellipse(x, y, 19, 4.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(70,40,30,0.5)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(x, y, 19, 4.6, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

function paintFruitPile(ctx, x, baseY, colour, seed) {
  const rand = seededRandom(seed);
  ctx.save();
  ctx.fillStyle = '#8a5a30';
  ctx.beginPath();
  ctx.moveTo(x - 30, baseY);
  ctx.lineTo(x + 30, baseY);
  ctx.lineTo(x + 22, baseY - 14);
  ctx.lineTo(x - 22, baseY - 14);
  ctx.closePath();
  ctx.fill();
  const rows = [5, 4, 3];
  rows.forEach((n, row) => {
    for (let i = 0; i < n; i++) {
      const fx = x + (i - (n - 1) / 2) * 13 + (rand() - 0.5) * 3;
      const fy = baseY - 16 - row * 11;
      ctx.fillStyle = shade(colour, Math.floor((rand() - 0.5) * 36));
      ctx.beginPath();
      ctx.arc(fx, fy, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.beginPath();
      ctx.arc(fx - 2.4, fy - 2.6, 2.1, 0, Math.PI * 2);
      ctx.fill();
    }
  });
  ctx.restore();
}

function paintCrate(ctx, x, y, w, h, fillColour) {
  ctx.save();
  ctx.fillStyle = '#9a6838';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#6e4520';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(x + 1.5, y + 1.5, w - 3, h - 3);
  ctx.beginPath();
  ctx.moveTo(x, y + h / 2);
  ctx.lineTo(x + w, y + h / 2);
  ctx.moveTo(x + w / 3, y);
  ctx.lineTo(x + w / 3, y + h);
  ctx.moveTo(x + (2 * w) / 3, y);
  ctx.lineTo(x + (2 * w) / 3, y + h);
  ctx.stroke();
  if (fillColour) {
    const rand = seededRandom(Math.floor(x + y));
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = shade(fillColour, Math.floor((rand() - 0.5) * 30));
      ctx.beginPath();
      ctx.arc(x + 10 + rand() * (w - 20), y - 2 - rand() * 5, 7, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function paintCat(ctx, x, y, s, colour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = colour || '#2b2340';
  ctx.beginPath();
  ctx.ellipse(0, 0, 20, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(17, -11, 10.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(9, -18);
  ctx.lineTo(11, -29);
  ctx.lineTo(17, -20);
  ctx.moveTo(20, -20);
  ctx.lineTo(26, -29);
  ctx.lineTo(27, -17);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = colour || '#2b2340';
  ctx.lineWidth = 5.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-18, -2);
  ctx.quadraticCurveTo(-34, -8, -30, -26);
  ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(20.5, -12, 1.9, 0, Math.PI * 2);
  ctx.arc(13.5, -12, 1.9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function paintStall(ctx, x, topY, w, opts) {
  const counterY = topY + 160;
  const bottomY = topY + 236;
  ctx.save();
  const wall = ctx.createLinearGradient(0, topY, 0, bottomY);
  wall.addColorStop(0, '#4a2c3d');
  wall.addColorStop(1, '#33203a');
  ctx.fillStyle = wall;
  ctx.fillRect(x + 6, topY + 30, w - 12, counterY - topY - 30);
  const rand = seededRandom(opts.seed);
  for (let i = 0; i < 7; i++) {
    const gx = x + 16 + rand() * (w - 32);
    const gy = topY + 84 + rand() * 44;
    paintLantern(ctx, gx, gy, 7 + rand() * 4, LANTERN_COLOURS[Math.floor(rand() * 6)], { glow: false });
  }
  ctx.fillStyle = '#5d3a22';
  ctx.fillRect(x + 2, topY + 26, 7, bottomY - topY - 26);
  ctx.fillRect(x + w - 9, topY + 26, 7, bottomY - topY - 26);
  paintAwning(ctx, x - 4, topY, w + 8, opts.awningA, opts.awningB);
  paintSign(ctx, x + w / 2, topY + 61, Math.min(118, w - 34), 32, opts.sign, opts.signBoard || '#5d1f24', '#ffe9b8');
  ctx.fillStyle = '#7a4a26';
  ctx.fillRect(x - 2, counterY, w + 4, 12);
  ctx.fillStyle = '#5d3620';
  ctx.fillRect(x + 4, counterY + 12, w - 8, bottomY - counterY - 12);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(x + 4 + ((w - 8) / 5) * i, counterY + 12);
    ctx.lineTo(x + 4 + ((w - 8) / 5) * i, bottomY);
    ctx.stroke();
  }
  for (let i = 0; i < 4; i++) {
    const tx = x + 24 + i * ((w - 48) / 3);
    ctx.fillStyle = '#f3e2b8';
    ctx.fillRect(tx - 9, counterY + 26, 18, 24);
    ctx.fillStyle = '#8a3b2e';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(3 + ((opts.seed + i * 7) % 9)), tx, counterY + 43);
  }
  if (opts.goods === 'jars') {
    paintJar(ctx, x + 34, counterY - 14, 1, '#2f8f83');
    paintJar(ctx, x + 68, counterY - 12, 0.82, '#c8552e');
    paintJar(ctx, x + w - 36, counterY - 14, 1, '#7a4fa3');
    paintFruitPile(ctx, x + w / 2 + 8, counterY, '#ff9a3c', opts.seed + 5);
  } else if (opts.goods === 'fruit') {
    paintFruitPile(ctx, x + 42, counterY, '#ff5a3c', opts.seed + 1);
    paintFruitPile(ctx, x + w / 2, counterY, '#ffc93c', opts.seed + 2);
    paintFruitPile(ctx, x + w - 42, counterY, '#7ed957', opts.seed + 3);
  } else if (opts.goods === 'toys') {
    paintJar(ctx, x + 34, counterY - 13, 0.9, '#ff7ab0');
    paintBowlStack(ctx, x + w - 40, counterY - 4, 3, '#2fd4c4');
    const rand2 = seededRandom(opts.seed + 9);
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = LANTERN_COLOURS[i % LANTERN_COLOURS.length];
      ctx.beginPath();
      ctx.arc(x + 62 + i * 16, counterY - 9 - rand2() * 8, 8, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (opts.goods === 'none') {
    // Scene painter places its own counter goods (used where a
    // difference lives on the counter).
  } else {
    paintBowlStack(ctx, x + 42, counterY - 4, 3, '#3a7bd5');
    paintJar(ctx, x + w / 2, counterY - 14, 1, '#c8552e');
    paintFruitPile(ctx, x + w - 44, counterY, '#ffcf5c', opts.seed + 4);
  }
  ctx.restore();
  return { counterY, bottomY };
}

function paintGround(ctx, w, y, h, seed) {
  ctx.save();
  const grad = ctx.createLinearGradient(0, y, 0, y + h);
  grad.addColorStop(0, '#3a2b4d');
  grad.addColorStop(1, '#241a38');
  ctx.fillStyle = grad;
  ctx.fillRect(0, y, w, h);
  const rand = seededRandom(seed);
  for (let i = 0; i < 44; i++) {
    const cx = rand() * w;
    const cy = y + 6 + rand() * (h - 12);
    const rw = 14 + rand() * 26;
    ctx.strokeStyle = 'rgba(150,130,200,0.16)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rw, rw * 0.32, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (let i = 0; i < 16; i++) {
    const cx = rand() * w;
    const cy = y + 8 + rand() * (h - 16);
    ctx.fillStyle = LANTERN_COLOURS[Math.floor(rand() * 6)] + '2e';
    ctx.beginPath();
    ctx.ellipse(cx, cy, 22 + rand() * 30, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function paintPerson(ctx, x, y, s, coat, hat) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-11, 34);
  ctx.quadraticCurveTo(-13, -6, -6, -14);
  ctx.lineTo(7, -14);
  ctx.quadraticCurveTo(13, -4, 11, 34);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8b48c';
  ctx.beginPath();
  ctx.arc(0, -22, 8.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = hat;
  ctx.beginPath();
  ctx.ellipse(0, -28, 14, 4.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-7, -38, 14, 10);
  ctx.restore();
}

Object.assign(window.LMT, {
  seededRandom, LANTERN_COLOURS, paintSky, paintMoon, paintLantern, shade,
  paintLanternString, paintRooftops, paintSign, roundRect, paintAwning,
  paintJar, paintBowlStack, paintFruitPile, paintCrate, paintCat,
  paintStall, paintGround, paintPerson,
});
})();
