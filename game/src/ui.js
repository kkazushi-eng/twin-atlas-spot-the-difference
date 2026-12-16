// ui.js — the atlas frame around the hunt: parchment-dark background,
// brass panel frames, the big remaining counter, buttons, found markers
// and overlay cards. Pure drawing; main.js owns state and input.

export const VIEW_W = 1280;
export const VIEW_H = 800;
export const PANEL_Y = 122;
export const PANEL_X = [32, 668];

export const THEME = {
  ink: '#f4e8d0',
  inkDim: '#c9b896',
  parchment: '#f6ecd4',
  brass: '#d9a84e',
  brassDark: '#9a7434',
  deep: '#1c1433',
  deep2: '#2a1e47',
  accent: '#ffb35c',
  good: '#7dd87d',
  bad: '#ff7a7a',
};

export function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function drawBackground(ctx, t) {
  const g = ctx.createRadialGradient(640, 330, 120, 640, 420, 900);
  g.addColorStop(0, '#32245a');
  g.addColorStop(0.6, '#211740');
  g.addColorStop(1, '#150f2b');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  // faint chart grid + latitude rings, like an old map
  ctx.strokeStyle = 'rgba(217,168,78,0.07)';
  ctx.lineWidth = 1;
  for (let x = 80; x < VIEW_W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VIEW_H); ctx.stroke(); }
  for (let y = 80; y < VIEW_H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VIEW_W, y); ctx.stroke(); }
  compassRose(ctx, 640, 402, 150, 'rgba(217,168,78,0.10)', t * 0.008);
  compassRose(ctx, 96, 84, 44, 'rgba(217,168,78,0.16)', -t * 0.01);
  compassRose(ctx, 1196, 716, 52, 'rgba(217,168,78,0.13)', t * 0.01);
}

export function compassRose(ctx, x, y, r, colour, rot = 0) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = colour;
  for (let i = 0; i < 8; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 4);
    const len = i % 2 === 0 ? r : r * 0.55;
    ctx.beginPath();
    ctx.moveTo(0, -len); ctx.lineTo(r * 0.09, 0); ctx.lineTo(-r * 0.09, 0);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.beginPath(); ctx.arc(0, 0, r * 0.16, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function panelFrame(ctx, x, y, w, h, label) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 26;
  ctx.shadowOffsetY = 10;
  roundRectPath(ctx, x - 7, y - 7, w + 14, h + 14, 14);
  ctx.fillStyle = '#3a2a18';
  ctx.fill();
  ctx.restore();
  roundRectPath(ctx, x - 7, y - 7, w + 14, h + 14, 14);
  ctx.strokeStyle = THEME.brass;
  ctx.lineWidth = 2.4;
  ctx.stroke();
  roundRectPath(ctx, x - 2.5, y - 2.5, w + 5, h + 5, 9);
  ctx.strokeStyle = 'rgba(246,236,212,0.75)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  // corner rivets
  for (const [cx, cy] of [[x - 7, y - 7], [x + w + 7, y - 7], [x - 7, y + h + 7], [x + w + 7, y + h + 7]]) {
    ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fillStyle = THEME.brass; ctx.fill();
  }
  if (label) {
    ctx.font = '600 15px Georgia, serif';
    const tw = ctx.measureText(label).width + 30;
    roundRectPath(ctx, x + w / 2 - tw / 2, y - 19, tw, 24, 12);
    ctx.fillStyle = '#2a1e47'; ctx.fill();
    ctx.strokeStyle = THEME.brass; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = THEME.parchment;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(label, x + w / 2, y - 6.5);
  }
}

export function drawButton(ctx, rect, label, { hover = false, disabled = false, primary = false, fontSize = 19 } = {}) {
  const { x, y, w, h } = rect;
  ctx.save();
  if (disabled) ctx.globalAlpha = 0.45;
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = hover ? 14 : 8;
  ctx.shadowOffsetY = hover ? 4 : 2;
  roundRectPath(ctx, x, y, w, h, h / 2);
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  if (primary) { g.addColorStop(0, '#f2c063'); g.addColorStop(1, '#c98f3e'); }
  else if (hover) { g.addColorStop(0, '#4a3870'); g.addColorStop(1, '#382a5c'); }
  else { g.addColorStop(0, '#3a2c5e'); g.addColorStop(1, '#2a1e47'); }
  ctx.fillStyle = g;
  ctx.fill();
  ctx.restore();
  roundRectPath(ctx, x, y, w, h, h / 2);
  ctx.strokeStyle = primary ? '#ffe9b0' : 'rgba(217,168,78,0.75)';
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.fillStyle = primary ? '#3a2a10' : THEME.parchment;
  ctx.font = `700 ${fontSize}px Georgia, serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w / 2, y + h / 2 + 1);
}

export function drawCounter(ctx, cx, cy, remaining, total) {
  // the big "N to find" medallion, readable across the room
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 16; ctx.shadowOffsetY = 5;
  roundRectPath(ctx, cx - 132, cy - 42, 264, 84, 42);
  const g = ctx.createLinearGradient(0, cy - 42, 0, cy + 42);
  g.addColorStop(0, '#f8efdb'); g.addColorStop(1, '#ecd9ae');
  ctx.fillStyle = g; ctx.fill();
  ctx.restore();
  roundRectPath(ctx, cx - 132, cy - 42, 264, 84, 42);
  ctx.strokeStyle = THEME.brassDark; ctx.lineWidth = 3; ctx.stroke();
  roundRectPath(ctx, cx - 124, cy - 34, 248, 68, 34);
  ctx.strokeStyle = 'rgba(154,116,52,0.55)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#4a3418';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '700 44px Georgia, serif';
  const words = remaining === 1 ? '1 to find' : `${remaining} to find`;
  ctx.fillText(words, cx, cy - 12);
  // pips: filled = found, hollow = still hiding
  const pipR = 7, gap = 21;
  const startX = cx - ((total - 1) * gap) / 2;
  for (let i = 0; i < total; i++) {
    const px = startX + i * gap, py = cy + 24;
    ctx.beginPath(); ctx.arc(px, py, pipR, 0, Math.PI * 2);
    if (i < total - remaining) {
      ctx.fillStyle = '#3fae5a'; ctx.fill();
      ctx.strokeStyle = '#2e7a42'; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(px - 3.4, py); ctx.lineTo(px - 1, py + 3); ctx.lineTo(px + 3.8, py - 3.2);
      ctx.stroke();
    } else {
      ctx.fillStyle = 'rgba(154,116,52,0.14)'; ctx.fill();
      ctx.strokeStyle = '#9a7434'; ctx.lineWidth = 1.8; ctx.stroke();
    }
  }
}

export function drawMarker(ctx, x, y, r, pop = 1, t = 0) {
  const rr = r * (1 + 0.35 * Math.max(0, pop - 1)) * (1 + Math.sin(t * 3 + x) * 0.015);
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, rr + 3.5, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(30,20,10,0.55)'; ctx.lineWidth = 7; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, rr, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffd94e'; ctx.lineWidth = 4.6; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, rr - 4.6, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 2; ctx.stroke();
  // check badge
  const bx = x + rr * 0.74, by = y - rr * 0.74;
  ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2);
  ctx.fillStyle = '#3fae5a'; ctx.fill();
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.6; ctx.stroke();
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 6, by + 0.5); ctx.lineTo(bx - 1.6, by + 5); ctx.lineTo(bx + 6.4, by - 5);
  ctx.stroke();
  ctx.restore();
}

export function drawStars(ctx, cx, cy, earned, size = 30) {
  for (let i = 0; i < 3; i++) {
    const x = cx + (i - 1) * (size * 2.3);
    ctx.save();
    ctx.translate(x, cy);
    ctx.beginPath();
    for (let k = 0; k < 10; k++) {
      const rad = k % 2 === 0 ? size : size * 0.46;
      const a = -Math.PI / 2 + (k * Math.PI) / 5;
      const px = Math.cos(a) * rad, py = Math.sin(a) * rad;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    if (i < earned) {
      const g = ctx.createLinearGradient(0, -size, 0, size);
      g.addColorStop(0, '#ffe9a8'); g.addColorStop(1, '#e8a83e');
      ctx.fillStyle = g; ctx.fill();
      ctx.strokeStyle = '#9a7434'; ctx.lineWidth = 2.4; ctx.stroke();
    } else {
      ctx.fillStyle = 'rgba(246,236,212,0.16)'; ctx.fill();
      ctx.strokeStyle = 'rgba(217,168,78,0.6)'; ctx.lineWidth = 2.2; ctx.stroke();
    }
    ctx.restore();
  }
}

export function overlayCard(ctx, w, h) {
  ctx.fillStyle = 'rgba(16,10,34,0.72)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  const x = (VIEW_W - w) / 2, y = (VIEW_H - h) / 2;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.65)';
  ctx.shadowBlur = 40; ctx.shadowOffsetY = 14;
  roundRectPath(ctx, x, y, w, h, 22);
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#3d2c66'); g.addColorStop(1, '#261b47');
  ctx.fillStyle = g; ctx.fill();
  ctx.restore();
  roundRectPath(ctx, x, y, w, h, 22);
  ctx.strokeStyle = THEME.brass; ctx.lineWidth = 2.6; ctx.stroke();
  roundRectPath(ctx, x + 9, y + 9, w - 18, h - 18, 16);
  ctx.strokeStyle = 'rgba(217,168,78,0.4)'; ctx.lineWidth = 1.4; ctx.stroke();
  return { x, y, w, h };
}

export function titleText(ctx, text, x, y, size, colour = THEME.parchment, align = 'center') {
  ctx.fillStyle = colour;
  ctx.font = `700 ${size}px Georgia, serif`;
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

export function bodyText(ctx, text, x, y, size = 19, colour = '#e4d6b8', align = 'center') {
  ctx.fillStyle = colour;
  ctx.font = `${size}px Georgia, serif`;
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}
