// paint.js — drawing primitives shared by every atlas plate.
// All painters are deterministic: a seeded rng is reset for each panel, so
// the left and right pictures match exactly except for the planted lies.

export function makeRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function skyGradient(ctx, w, h, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function rrect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function strokeLine(ctx, x1, y1, x2, y2, colour, width) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = colour; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.stroke();
}

export function glow(ctx, x, y, r, colour) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, colour);
  g.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

export function star(ctx, x, y, r, fill, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function crescent(ctx, x, y, r, fill, flip = 1) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(flip, 1);
  ctx.beginPath();
  ctx.arc(0, 0, r, Math.PI * 0.35, Math.PI * 1.65);
  ctx.arc(r * 0.45, 0, r * 0.82, Math.PI * 1.55, Math.PI * 0.45, true);
  ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
  ctx.restore();
}

export function cloud(ctx, x, y, s, fill) {
  ellipse(ctx, x, y, 46 * s, 20 * s, fill);
  ellipse(ctx, x - 30 * s, y + 6 * s, 30 * s, 15 * s, fill);
  ellipse(ctx, x + 32 * s, y + 6 * s, 32 * s, 16 * s, fill);
  ellipse(ctx, x + 2 * s, y - 13 * s, 30 * s, 19 * s, fill);
}

export function gull(ctx, x, y, s, colour) {
  ctx.beginPath();
  ctx.arc(x - 11 * s, y, 11 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.arc(x + 11 * s, y, 11 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.strokeStyle = colour; ctx.lineWidth = 3 * s; ctx.lineCap = 'round'; ctx.stroke();
}

export function starField(ctx, rng, w, maxY, count, colour = 'rgba(255,246,220,0.9)') {
  for (let i = 0; i < count; i++) {
    const x = rng() * w, y = rng() * maxY, r = 0.8 + rng() * 1.8;
    circle(ctx, x, y, r, colour);
    if (rng() > 0.86) star(ctx, x, y, r * 3.2, 'rgba(255,240,200,0.55)');
  }
}

export function litWindow(ctx, x, y, w, h, lit, frame = '#3a2b4a') {
  rrect(ctx, x - 2, y - 2, w + 4, h + 4, 3, frame);
  rrect(ctx, x, y, w, h, 2, lit ? '#ffd97a' : '#2c3550');
  if (lit) glow(ctx, x + w / 2, y + h / 2, w * 1.5, 'rgba(255,205,110,0.35)');
  strokeLine(ctx, x + w / 2, y, x + w / 2, y + h, frame, 2);
  strokeLine(ctx, x, y + h / 2, x + w, y + h / 2, frame, 2);
}

export function pineTree(ctx, x, y, s, dark = '#1e4d3f', light = '#2c6e57') {
  rrect(ctx, x - 4 * s, y - 14 * s, 8 * s, 16 * s, 2, '#5a3d2b');
  const tiers = [[46, 0], [38, -34], [29, -64], [19, -90]];
  for (const [half, dy] of tiers) {
    poly(ctx, [[x - half * s, y - 8 * s + dy * s], [x + half * s, y - 8 * s + dy * s], [x, y - 52 * s + dy * s]], dark);
    poly(ctx, [[x, y - 52 * s + dy * s], [x + half * s, y - 8 * s + dy * s], [x + 6 * s, y - 8 * s + dy * s]], light);
  }
}

export function sittingCat(ctx, x, y, s, body = '#2e2a3d', accent = '#ffb35c') {
  ellipse(ctx, x, y, 20 * s, 24 * s, body);                       // haunches
  circle(ctx, x, y - 30 * s, 15 * s, body);                       // head
  poly(ctx, [[x - 13 * s, y - 38 * s], [x - 15 * s, y - 54 * s], [x - 2 * s, y - 44 * s]], body);
  poly(ctx, [[x + 13 * s, y - 38 * s], [x + 15 * s, y - 54 * s], [x + 2 * s, y - 44 * s]], body);
  ctx.beginPath();                                                // tail curl
  ctx.arc(x + 22 * s, y + 8 * s, 14 * s, Math.PI * 0.9, Math.PI * 2.1);
  ctx.strokeStyle = body; ctx.lineWidth = 7 * s; ctx.lineCap = 'round'; ctx.stroke();
  circle(ctx, x - 5.5 * s, y - 31 * s, 2.2 * s, accent);          // eyes
  circle(ctx, x + 5.5 * s, y - 31 * s, 2.2 * s, accent);
  ellipse(ctx, x, y + 12 * s, 9 * s, 13 * s, 'rgba(255,255,255,0.14)');
}

export function owl(ctx, x, y, s, body = '#7a5230', belly = '#e8cf9f') {
  ellipse(ctx, x, y, 20 * s, 26 * s, body);
  ellipse(ctx, x, y + 8 * s, 13 * s, 17 * s, belly);
  poly(ctx, [[x - 17 * s, y - 18 * s], [x - 20 * s, y - 32 * s], [x - 6 * s, y - 24 * s]], body);
  poly(ctx, [[x + 17 * s, y - 18 * s], [x + 20 * s, y - 32 * s], [x + 6 * s, y - 24 * s]], body);
  circle(ctx, x - 8 * s, y - 12 * s, 7.5 * s, '#fff6e0');
  circle(ctx, x + 8 * s, y - 12 * s, 7.5 * s, '#fff6e0');
  circle(ctx, x - 8 * s, y - 12 * s, 3.4 * s, '#241a12');
  circle(ctx, x + 8 * s, y - 12 * s, 3.4 * s, '#241a12');
  poly(ctx, [[x - 4 * s, y - 4 * s], [x + 4 * s, y - 4 * s], [x, y + 3 * s]], '#e8963c');
  ellipse(ctx, x - 20 * s, y + 4 * s, 6 * s, 15 * s, body, 0.35);
  ellipse(ctx, x + 20 * s, y + 4 * s, 6 * s, 15 * s, body, -0.35);
}

export function flagOnPole(ctx, x, y, h, colour, dir = 1) {
  strokeLine(ctx, x, y, x, y - h, '#4a3a2c', 3);
  circle(ctx, x, y - h, 3.5, '#ffd97a');
  ctx.beginPath();
  ctx.moveTo(x, y - h + 2);
  ctx.quadraticCurveTo(x + 16 * dir, y - h + 6, x + 30 * dir, y - h + 3);
  ctx.quadraticCurveTo(x + 16 * dir, y - h + 13, x, y - h + 16);
  ctx.closePath();
  ctx.fillStyle = colour; ctx.fill();
}

export function gear(ctx, x, y, r, teeth, colour, hole = '#241a33') {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = colour;
  for (let i = 0; i < teeth; i++) {
    ctx.save(); ctx.rotate((i / teeth) * Math.PI * 2);
    ctx.fillRect(-r * 0.16, -r * 1.18, r * 0.32, r * 0.4);
    ctx.restore();
  }
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
  ctx.fillStyle = hole; ctx.fill();
  ctx.restore();
}

export function barrel(ctx, x, y, s, wood = '#8a5a34') {
  rrect(ctx, x - 17 * s, y - 42 * s, 34 * s, 44 * s, 7 * s, wood);
  ellipse(ctx, x, y - 42 * s, 17 * s, 6 * s, '#a9713f');
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.fillRect(x - 17 * s, y - 32 * s, 34 * s, 4 * s);
  ctx.fillRect(x - 17 * s, y - 12 * s, 34 * s, 4 * s);
  strokeLine(ctx, x - 6 * s, y - 40 * s, x - 6 * s, y, 'rgba(0,0,0,0.18)', 2);
  strokeLine(ctx, x + 6 * s, y - 40 * s, x + 6 * s, y, 'rgba(0,0,0,0.18)', 2);
}

export function crate(ctx, x, y, s, wood = '#a9713f') {
  rrect(ctx, x - 24 * s, y - 24 * s, 48 * s, 48 * s, 3, wood);
  ctx.strokeStyle = 'rgba(60,35,15,0.55)'; ctx.lineWidth = 3;
  ctx.strokeRect(x - 24 * s, y - 24 * s, 48 * s, 48 * s);
  strokeLine(ctx, x - 24 * s, y - 24 * s, x + 24 * s, y + 24 * s, 'rgba(60,35,15,0.45)', 3);
  strokeLine(ctx, x + 24 * s, y - 24 * s, x - 24 * s, y + 24 * s, 'rgba(60,35,15,0.45)', 3);
}

export function lantern(ctx, x, y, s, colour) {
  glow(ctx, x, y, 30 * s, 'rgba(255,205,110,0.30)');
  ellipse(ctx, x, y, 13 * s, 16 * s, colour);
  ctx.strokeStyle = 'rgba(70,40,20,0.5)'; ctx.lineWidth = 1.6;
  for (const k of [-0.55, 0, 0.55]) {
    ctx.beginPath(); ctx.ellipse(x, y, 13 * s * Math.abs(k) + 2, 16 * s, 0, 0, Math.PI * 2); ctx.stroke();
  }
  rrect(ctx, x - 6 * s, y - 19 * s, 12 * s, 4 * s, 2, '#5a3d2b');
  rrect(ctx, x - 6 * s, y + 15 * s, 12 * s, 4 * s, 2, '#5a3d2b');
}

export function buntingString(ctx, x1, y1, x2, y2, sag, colours, swapIndex = -1, swapColour = null) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.strokeStyle = 'rgba(40,28,50,0.7)'; ctx.lineWidth = 2; ctx.stroke();
  const n = 9;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    const colour = i === swapIndex && swapColour ? swapColour : colours[i % colours.length];
    poly(ctx, [[px - 11, py], [px + 11, py], [px, py + 24]], colour);
  }
}
