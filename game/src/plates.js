// plates.js — the six atlas plates, each painted from scratch on canvas.
// paint(ctx, has): has('id') is true only on the twin panel when that
// difference is in play, so one painter draws both pictures and the lies
// are exactly the branches below. Panel space is 580x560.

import {
  makeRng, skyGradient, circle, ellipse, rrect, poly, strokeLine, glow,
  star, crescent, cloud, gull, starField, litWindow, pineTree, sittingCat,
  owl, flagOnPole, gear, barrel, crate, lantern, buntingString,
} from './paint.js';

const W = 580, H = 560;

/* ------------------------------------------------ Plate I: Clockwork Port */
function paintPort(ctx, has) {
  const rng = makeRng(1101);
  skyGradient(ctx, W, H, [[0, '#26335f'], [0.45, '#7a4a72'], [0.68, '#e8835a'], [0.72, '#f2a65e']]);
  starField(ctx, rng, W, 150, 46, 'rgba(255,240,210,0.75)');
  glow(ctx, 428, 352, 120, 'rgba(255,170,90,0.55)');
  circle(ctx, 428, 352, 34, '#ffb35c');
  circle(ctx, 428, 352, 27, '#ffd97a');
  cloud(ctx, 330, 70, 0.9, 'rgba(90,60,110,0.75)');
  cloud(ctx, 520, 150, 0.7, 'rgba(120,70,110,0.65)');
  cloud(ctx, 60, 60, 0.65, 'rgba(70,55,105,0.7)');

  // distant harbour silhouettes
  ctx.fillStyle = '#3d2c55';
  ctx.fillRect(0, 330, 150, 80); ctx.fillRect(430, 345, 150, 65);
  poly(ctx, [[0, 330], [40, 292], [80, 330]], '#35264b');
  poly(ctx, [[430, 345], [480, 310], [530, 345]], '#35264b');

  // clock tower, left
  rrect(ctx, 38, 196, 76, 214, 4, '#4c3866');
  poly(ctx, [[30, 200], [76, 148], [122, 200]], '#2e2148');
  circle(ctx, 76, 216, 17, '#f4e3bb');
  circle(ctx, 76, 216, 17, null);
  ctx.strokeStyle = '#2e2148'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(76, 216, 17, 0, Math.PI * 2); ctx.stroke();
  strokeLine(ctx, 76, 216, 76, 204, '#2e2148', 3);
  strokeLine(ctx, 76, 216, 85, 220, '#2e2148', 3);
  litWindow(ctx, 66, 240, 20, 24, !has('window'));
  litWindow(ctx, 66, 288, 20, 24, true);
  litWindow(ctx, 66, 336, 20, 24, true);
  gear(ctx, 76, 392, 15, 8, '#c98f4e', '#4c3866');

  // sea
  const sea = ctx.createLinearGradient(0, 400, 0, 512);
  sea.addColorStop(0, '#e8835a'); sea.addColorStop(0.25, '#8a5a7d'); sea.addColorStop(1, '#2c3a63');
  ctx.fillStyle = sea; ctx.fillRect(0, 402, W, 110);
  for (let i = 0; i < 42; i++) {
    const y = 412 + rng() * 92, x = rng() * W, len = 14 + rng() * 42;
    strokeLine(ctx, x, y, x + len, y, rng() > 0.5 ? 'rgba(255,190,120,0.5)' : 'rgba(190,220,255,0.35)', 2.4);
  }
  ellipse(ctx, 428, 430, 46, 7, 'rgba(255,190,110,0.55)');
  ellipse(ctx, 428, 452, 34, 6, 'rgba(255,190,110,0.4)');
  ellipse(ctx, 428, 474, 24, 5, 'rgba(255,190,110,0.3)');

  // lighthouse, right
  if (!has('lamp')) {
    poly(ctx, [[486, 128], [250, 84], [250, 168]], 'rgba(255,224,150,0.20)');
    glow(ctx, 498, 128, 74, 'rgba(255,214,130,0.65)');
  }
  for (let i = 0; i < 5; i++) {
    const y = 150 + i * 56, wTop = 26 - i * 1.6;
    poly(ctx, [[498 - wTop - 4, y + 56], [498 + wTop + 4, y + 56], [498 + wTop, y], [498 - wTop, y]],
      i % 2 ? '#f2e4c8' : '#c94f4f');
  }
  rrect(ctx, 468, 140, 60, 12, 3, '#2e2148');
  rrect(ctx, 480, 108, 36, 34, 3, has('lamp') ? '#39415e' : '#ffe9a8');
  ctx.strokeStyle = '#2e2148'; ctx.lineWidth = 3; ctx.strokeRect(480, 108, 36, 34);
  strokeLine(ctx, 498, 108, 498, 142, '#2e2148', 3);
  poly(ctx, [[472, 110], [498, 82], [524, 110]], '#2e2148');
  circle(ctx, 498, 80, 4, '#ffd97a');
  litWindow(ctx, 490, 232, 16, 20, true);
  litWindow(ctx, 490, 344, 16, 20, true);
  // keeper's house with the gear on its wall
  rrect(ctx, 436, 356, 128, 84, 4, '#5a4370');
  poly(ctx, [[428, 360], [500, 318], [572, 360]], '#33254e');
  litWindow(ctx, 452, 386, 20, 24, true);
  if (has('gear')) { circle(ctx, 512, 322, 19, '#c98f4e'); circle(ctx, 512, 322, 8, '#33254e'); }
  else gear(ctx, 512, 322, 16, 9, '#c98f4e', '#33254e');
  rrect(ctx, 520, 392, 24, 48, 8, '#3a2b4a');

  // crane
  ctx.strokeStyle = '#33254e'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  strokeLine(ctx, 204, 500, 212, 238, '#33254e', 8);
  strokeLine(ctx, 232, 500, 216, 238, '#33254e', 8);
  for (let i = 0; i < 6; i++) strokeLine(ctx, 206 + i * 1.4, 470 - i * 40, 230 - i * 2.2, 440 - i * 40, '#453361', 4);
  strokeLine(ctx, 214, 242, 330, 196, '#33254e', 8);
  strokeLine(ctx, 214, 242, 168, 262, '#33254e', 6);
  circle(ctx, 214, 240, 11, '#c98f4e'); circle(ctx, 214, 240, 5, '#33254e');
  strokeLine(ctx, 238, 232, 238, 262, '#241a33', 3);
  crate(ctx, 238, 286, 1, has('crate') ? '#5f8a6e' : '#a9713f');

  // airship
  const stripe = has('airship') ? '#c94f4f' : '#2e8a8a';
  ctx.save();
  ctx.beginPath(); ctx.ellipse(150, 104, 82, 35, 0, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = '#f2e4c8'; ctx.fillRect(60, 62, 180, 86);
  ctx.fillStyle = stripe;
  for (const dx of [-58, -20, 18, 56]) ctx.fillRect(150 + dx - 11, 62, 22, 86);
  ctx.fillStyle = 'rgba(120,60,40,0.18)'; ctx.fillRect(60, 122, 180, 26);
  ctx.restore();
  ctx.beginPath(); ctx.ellipse(150, 104, 82, 35, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(60,35,60,0.55)'; ctx.lineWidth = 2.5; ctx.stroke();
  poly(ctx, [[228, 88], [254, 70], [252, 104]], '#c94f4f');
  poly(ctx, [[228, 120], [254, 138], [252, 104]], '#a83e3e');
  strokeLine(ctx, 104, 132, 118, 152, '#4a3a2c', 2);
  strokeLine(ctx, 196, 132, 182, 152, '#4a3a2c', 2);
  rrect(ctx, 112, 150, 76, 24, 9, '#7a4a34');
  for (let i = 0; i < 4; i++) litWindow(ctx, 122 + i * 17, 156, 11, 12, true);
  circle(ctx, 150, 104, 12, '#ffd97a'); star(ctx, 150, 104, 8, '#c94f4f');
  // small airship, far right
  ctx.save();
  ctx.beginPath(); ctx.ellipse(452, 62, 36, 16, 0, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = '#d9c8e8'; ctx.fillRect(412, 42, 80, 42);
  ctx.fillStyle = '#8a6bb8';
  for (const dx of [-22, 0, 22]) ctx.fillRect(452 + dx - 6, 42, 12, 42);
  ctx.restore();
  poly(ctx, [[486, 54], [502, 44], [501, 62]], '#8a6bb8');
  poly(ctx, [[486, 70], [502, 80], [501, 62]], '#6e549c');
  strokeLine(ctx, 434, 74, 440, 84, '#4a3a2c', 2);
  strokeLine(ctx, 470, 74, 464, 84, '#4a3a2c', 2);
  rrect(ctx, 436, 84, 32, 11, 4, '#5a4370');
  litWindow(ctx, 446, 86, 11, 8, true);

  gull(ctx, 336, 66, 1, '#2e2148');
  gull(ctx, 438, 112, 0.8, '#2e2148');
  gull(ctx, 286, 128, 0.7, '#453361');
  if (has('gull')) gull(ctx, 392, 84, 0.95, '#2e2148');

  // fishing boat
  strokeLine(ctx, 318, 452, 318, 300, '#4a3a2c', 5);
  flagOnPole(ctx, 318, 330, 26, has('flag') ? '#c94f4f' : '#2e8a8a');
  poly(ctx, [[322, 330], [322, 438], [392, 438]], '#f6ecd4');
  poly(ctx, [[314, 344], [314, 438], [258, 438]], '#e8d9b8');
  if (has('sail')) crescent(ctx, 340, 402, 17, '#c94f4f');
  else star(ctx, 340, 402, 18, '#e8963c');
  poly(ctx, [[238, 452], [402, 452], [378, 490], [262, 490]], '#7a3b3b');
  ctx.fillStyle = '#5a2c2c'; ctx.fillRect(238, 452, 164, 9);
  for (let i = 0; i < 4; i++) { circle(ctx, 282 + i * 30, 470, 6, '#ffd97a'); }
  lantern(ctx, 402, 442, 0.8, '#ffb35c');
  ellipse(ctx, 320, 498, 92, 7, 'rgba(20,24,50,0.35)');

  // dock foreground
  ctx.fillStyle = '#4c3428'; ctx.fillRect(0, 500, W, 60);
  ctx.fillStyle = '#5f4232'; ctx.fillRect(0, 500, W, 10);
  for (let x = 8; x < W; x += 46) strokeLine(ctx, x, 512, x, 560, 'rgba(0,0,0,0.28)', 3);
  for (const x of [60, 300, 540]) { rrect(ctx, x - 7, 492, 14, 22, 4, '#33241c'); ellipse(ctx, x, 492, 9, 4, '#6e4f3a'); }
  crate(ctx, 66, 508, 0.9); crate(ctx, 66, 464, 0.75, '#96653a');
  barrel(ctx, 408, 538, 1);
  barrel(ctx, 492, 540, 0.92, '#7a4f2e');
  if (has('barrel')) barrel(ctx, 452, 540, 0.96, '#96653a');
  lantern(ctx, 168, 452, 1, '#ffb35c');
  strokeLine(ctx, 168, 470, 168, 512, '#33254e', 5);
  if (!has('cat')) sittingCat(ctx, 118, 502, 1.15);
  ellipse(ctx, 118, 528, 30, 6, 'rgba(0,0,0,0.3)');
  // rope coil + fish basket
  ctx.strokeStyle = '#c9a86a'; ctx.lineWidth = 4;
  for (const r of [16, 11, 6]) { ctx.beginPath(); ctx.ellipse(262, 534, r + 6, r * 0.55, 0, 0, Math.PI * 2); ctx.stroke(); }
  poly(ctx, [[330, 516], [376, 516], [368, 544], [338, 544]], '#8a6a42');
  ellipse(ctx, 346, 514, 13, 6, '#b8c9d9', -0.4); ellipse(ctx, 364, 514, 13, 6, '#9fb4c9', 0.4);
}

/* ------------------------------------------ Plate II: Mushroom Post Office */
function paintPost(ctx, has) {
  const rng = makeRng(2202);
  skyGradient(ctx, W, H, [[0, '#1d2347'], [0.55, '#3d3568'], [1, '#5a4a7d']]);
  starField(ctx, rng, W, 260, 70);
  glow(ctx, 512, 78, 66, 'rgba(240,230,190,0.4)');
  crescent(ctx, 512, 78, 30, '#f6ecd4', has('moon') ? -1 : 1);
  cloud(ctx, 120, 66, 0.8, 'rgba(60,52,105,0.8)');
  cloud(ctx, 340, 44, 0.6, 'rgba(60,52,105,0.7)');
  // far hills + trees
  ellipse(ctx, 90, 430, 260, 130, '#2c3a5e');
  ellipse(ctx, 500, 440, 280, 140, '#26355a');
  for (const [x, s] of [[30, 1.1], [556, 1.2], [492, 0.8]]) pineTree(ctx, x, 420, s, '#1c3350', '#26466b');

  // meadow
  const meadow = ctx.createLinearGradient(0, 400, 0, H);
  meadow.addColorStop(0, '#2e6e57'); meadow.addColorStop(1, '#1e4d3f');
  ctx.fillStyle = meadow; ctx.fillRect(0, 408, W, H - 408);
  ellipse(ctx, 290, 420, 330, 40, '#35755e');
  // winding path
  ctx.beginPath();
  ctx.moveTo(150, 560); ctx.quadraticCurveTo(210, 500, 196, 462);
  ctx.lineTo(238, 462); ctx.quadraticCurveTo(268, 508, 330, 560); ctx.closePath();
  ctx.fillStyle = '#c9b18a'; ctx.fill();
  for (let i = 0; i < 16; i++) ellipse(ctx, 190 + rng() * 110, 470 + rng() * 84, 7 + rng() * 8, 4, 'rgba(140,115,80,0.55)');

  // great toadstool house
  poly(ctx, [[128, 462], [140, 300], [220, 300], [232, 462]], '#f0e2c4');
  poly(ctx, [[196, 300], [220, 300], [232, 462], [208, 462]], '#ddc9a2');
  ellipse(ctx, 180, 222, 138, 82, '#c94f4f');
  ellipse(ctx, 180, 208, 128, 72, '#d95f57');
  ctx.beginPath(); ctx.ellipse(180, 222, 138, 82, 0, Math.PI * 0.08, Math.PI * 0.92);
  ctx.strokeStyle = 'rgba(120,40,40,0.5)'; ctx.lineWidth = 4; ctx.stroke();
  const spots = [[104, 196, 17], [248, 200, 15], [140, 238, 13], [222, 240, 12], [180, 252, 10]];
  for (const [x, y, r] of spots) ellipse(ctx, x, y, r, r * 0.72, '#f6ecd4');
  if (!has('capspot')) ellipse(ctx, 180, 158, 19, 14, '#f6ecd4');
  rrect(ctx, 238, 150, 20, 42, 4, '#8a6a52');           // chimney
  ellipse(ctx, 250, 138, 10, 8, 'rgba(240,235,255,0.75)');
  ellipse(ctx, 262, 122, 13, 10, 'rgba(240,235,255,0.55)');
  // arched door
  ctx.beginPath();
  ctx.moveTo(152, 462); ctx.lineTo(152, 402); ctx.arc(180, 402, 28, Math.PI, 0); ctx.lineTo(208, 462); ctx.closePath();
  ctx.fillStyle = has('door') ? '#7a4a8a' : '#2e7a7a'; ctx.fill();
  ctx.strokeStyle = '#4a3a2c'; ctx.lineWidth = 4; ctx.stroke();
  circle(ctx, 196, 428, 4.5, '#ffd97a');
  circle(ctx, 180, 392, 11, '#ffd97a');
  ctx.strokeStyle = '#4a3a2c'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(180, 392, 11, 0, Math.PI * 2); ctx.stroke();
  // round windows on the stem
  for (const [x, y] of [[140, 342], [222, 342]]) {
    glow(ctx, x, y, 30, 'rgba(255,205,110,0.4)');
    circle(ctx, x, y, 15, '#ffd97a');
    ctx.strokeStyle = '#6e4f3a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x, y, 15, 0, Math.PI * 2); ctx.stroke();
    strokeLine(ctx, x - 15, y, x + 15, y, '#6e4f3a', 3);
    strokeLine(ctx, x, y - 15, x, y + 15, '#6e4f3a', 3);
  }
  rrect(ctx, 128, 452, 104, 12, 5, '#8a6a52');
  // hanging sign: an envelope
  strokeLine(ctx, 252, 300, 286, 300, '#4a3a2c', 4);
  rrect(ctx, 258, 302, 52, 36, 4, '#f6ecd4');
  poly(ctx, [[258, 304], [310, 304], [284, 326]], '#e8d9b8');
  circle(ctx, 300, 310, 5, '#c94f4f');

  // smaller teal-cap cottage
  poly(ctx, [[352, 452], [360, 340], [424, 340], [432, 452]], '#eeddbe');
  ellipse(ctx, 392, 306, 88, 54, '#2e8a8a');
  ellipse(ctx, 392, 296, 80, 47, '#37a3a3');
  for (const [x, y, r] of [[348, 292, 11], [430, 300, 10], [392, 272, 12]]) ellipse(ctx, x, y, r, r * 0.7, '#eaf6f0');
  if (!has('window')) glow(ctx, 392, 330, 34, 'rgba(255,205,110,0.45)');
  circle(ctx, 392, 330, 17, has('window') ? '#2c3550' : '#ffd97a');
  ctx.strokeStyle = '#4a3a2c'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(392, 330, 17, 0, Math.PI * 2); ctx.stroke();
  strokeLine(ctx, 375, 330, 409, 330, '#4a3a2c', 3);
  ctx.beginPath();
  ctx.moveTo(376, 452); ctx.lineTo(376, 406); ctx.arc(392, 406, 16, Math.PI, 0); ctx.lineTo(408, 452); ctx.closePath();
  ctx.fillStyle = '#a85a3c'; ctx.fill(); ctx.stroke();
  lantern(ctx, 446, 392, 0.9, '#ffb35c');

  // signpost
  strokeLine(ctx, 92, 452, 92, 348, '#5a3d2b', 7);
  circle(ctx, 92, 344, 6, '#8a6a52');
  const dir = has('sign') ? -1 : 1;
  poly(ctx, [[92, 372], [92 + 58 * dir, 372], [92 + 72 * dir, 384], [92 + 58 * dir, 396], [92, 396]], '#a9713f');
  poly(ctx, [[92, 404], [92 - 48 * dir, 404], [92 - 60 * dir, 414], [92 - 48 * dir, 424], [92, 424]], '#8a5a34');
  star(ctx, 92 + 26 * dir, 384, 8, '#f6ecd4');

  // mailbox
  strokeLine(ctx, 470, 500, 470, 448, '#5a3d2b', 7);
  rrect(ctx, 438, 404, 64, 46, 20, '#c94f4f');
  rrect(ctx, 438, 404, 64, 14, 7, '#a83e3e');
  circle(ctx, 470, 430, 9, '#f6ecd4');
  if (has('mailflag')) { rrect(ctx, 500, 428, 8, 26, 3, '#ffd97a'); }
  else { strokeLine(ctx, 504, 424, 504, 392, '#ffd97a', 5); rrect(ctx, 504, 384, 24, 14, 3, '#ffd97a'); }
  rrect(ctx, 446, 492, 48, 10, 4, '#6e4f3a');

  // mail snails
  const snail = (x, y, s, shellColour, withLetter) => {
    ellipse(ctx, x, y, 44 * s, 17 * s, '#a8c69a');
    ellipse(ctx, x + 40 * s, y - 12 * s, 15 * s, 13 * s, '#bcd6ac');
    strokeLine(ctx, x + 46 * s, y - 22 * s, x + 54 * s, y - 40 * s, '#a8c69a', 4 * s);
    strokeLine(ctx, x + 36 * s, y - 24 * s, x + 38 * s, y - 42 * s, '#a8c69a', 4 * s);
    circle(ctx, x + 55 * s, y - 42 * s, 4.5 * s, '#2e2a3d');
    circle(ctx, x + 38 * s, y - 44 * s, 4.5 * s, '#2e2a3d');
    circle(ctx, x - 8 * s, y - 30 * s, 30 * s, shellColour);
    ctx.strokeStyle = 'rgba(60,35,50,0.55)'; ctx.lineWidth = 3.4 * s;
    for (const r of [21, 13, 6]) { ctx.beginPath(); ctx.arc(x - 8 * s, y - 30 * s, r * s, 0.4, Math.PI * 1.9); ctx.stroke(); }
    rrect(ctx, x + 16 * s, y - 26 * s, 26 * s, 22 * s, 4, '#8a5a34');   // mail bag
    if (withLetter) {
      ctx.save(); ctx.translate(x + 29 * s, y - 30 * s); ctx.rotate(-0.18);
      rrect(ctx, -13 * s, -9 * s, 26 * s, 18 * s, 2, '#f6ecd4');
      poly(ctx, [[-13 * s, -9 * s], [13 * s, -9 * s], [0, 2 * s]], '#e8d9b8');
      ctx.restore();
    }
  };
  snail(330, 508, 1.05, has('shell') ? '#7a4a8a' : '#e8835a', true);
  snail(248, 524, 0.72, '#37a3a3', !has('letter'));

  // little toadstools, grass, flowers
  const shroom = (x, y, s, cap) => {
    rrect(ctx, x - 6 * s, y - 22 * s, 12 * s, 24 * s, 5 * s, '#f0e2c4');
    ctx.beginPath(); ctx.ellipse(x, y - 22 * s, 24 * s, 15 * s, 0, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = cap; ctx.fill();
    ellipse(ctx, x - 8 * s, y - 30 * s, 5 * s, 3.6 * s, '#f6ecd4');
    ellipse(ctx, x + 9 * s, y - 27 * s, 4 * s, 3 * s, '#f6ecd4');
  };
  shroom(52, 522, 1, '#c94f4f');
  shroom(96, 540, 0.7, '#e8963c');
  if (!has('shroom')) shroom(520, 518, 0.95, '#7a4a8a');
  shroom(556, 542, 0.65, '#c94f4f');
  for (let i = 0; i < 70; i++) {
    const x = rng() * W, y = 440 + rng() * 112;
    strokeLine(ctx, x, y, x - 3, y - 10 - rng() * 8, 'rgba(120,200,150,0.6)', 2);
    if (rng() > 0.82) circle(ctx, x, y - 12, 3, ['#ffb3c9', '#ffd97a', '#c9b8ff'][i % 3]);
  }
  // fireflies
  for (let i = 0; i < 26; i++) {
    const x = 30 + rng() * 520, y = 180 + rng() * 260;
    glow(ctx, x, y, 9, 'rgba(255,240,160,0.5)');
    circle(ctx, x, y, 2.2, '#fff3b0');
  }
  if (has('firefly')) {
    for (const [x, y] of [[428, 196], [452, 182], [476, 200], [440, 226], [466, 232], [452, 212], [486, 224]]) {
      glow(ctx, x, y, 15, 'rgba(255,240,160,0.75)');
      circle(ctx, x, y, 3.2, '#fff8cc');
    }
  }
  owl(ctx, 540, 330, 0.85);
  strokeLine(ctx, 500, 356, 572, 348, '#4a3a2c', 6);
}

/* ------------------------------------------- Plate III: Desert Observatory */
function paintDesert(ctx, has) {
  const rng = makeRng(3303);
  skyGradient(ctx, W, H, [[0, '#141b3d'], [0.55, '#2c2a5e'], [0.8, '#6e4470']]);
  starField(ctx, rng, W, 330, 110);
  glow(ctx, 84, 84, 70, 'rgba(240,230,190,0.4)');
  if (has('moon')) { circle(ctx, 84, 84, 30, '#f6ecd4'); circle(ctx, 98, 76, 25, '#232452'); }
  else crescent(ctx, 84, 84, 32, '#f6ecd4');
  // constellation (the fox, naturally)
  const con = [[372, 130], [398, 104], [420, 96], [446, 112], [466, 92], [452, 140], [420, 150]];
  ctx.strokeStyle = 'rgba(200,215,255,0.45)'; ctx.lineWidth = 1.6;
  ctx.beginPath();
  con.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
  for (const [x, y] of con) { star(ctx, x, y, 6, '#fff3cc'); }
  if (has('star')) { glow(ctx, 420, 96, 26, 'rgba(255,240,180,0.8)'); star(ctx, 420, 96, 13, '#ffe9a8'); }
  // shooting star
  strokeLine(ctx, 250, 60, 300, 86, 'rgba(255,246,220,0.8)', 2.6);
  star(ctx, 304, 88, 6, '#fff6dc');
  cloud(ctx, 210, 120, 0.65, 'rgba(52,48,105,0.75)');
  cloud(ctx, 540, 180, 0.55, 'rgba(52,48,105,0.65)');

  // mesas and dunes
  poly(ctx, [[0, 380], [70, 330], [170, 330], [220, 380]], '#4a3358');
  poly(ctx, [[420, 380], [490, 338], [580, 338], [580, 380]], '#42305a');
  const sand = ctx.createLinearGradient(0, 370, 0, H);
  sand.addColorStop(0, '#c98a5a'); sand.addColorStop(0.4, '#a9714a'); sand.addColorStop(1, '#7a4f3a');
  ctx.fillStyle = sand; ctx.fillRect(0, 380, W, H - 380);
  ellipse(ctx, 120, 404, 300, 52, '#d99a63');
  ellipse(ctx, 480, 428, 300, 58, '#c98a5a');
  ctx.beginPath();
  ctx.moveTo(238, 560); ctx.quadraticCurveTo(280, 500, 272, 466);
  ctx.lineTo(322, 466); ctx.quadraticCurveTo(340, 512, 410, 560); ctx.closePath();
  ctx.fillStyle = '#e0aa72'; ctx.fill();
  for (let i = 0; i < 30; i++) ellipse(ctx, rng() * W, 440 + rng() * 110, 8 + rng() * 16, 3, 'rgba(90,55,35,0.25)');

  // observatory: drum + dome
  rrect(ctx, 72, 330, 156, 138, 6, '#e8dcc2');
  rrect(ctx, 72, 330, 40, 138, 6, '#d9c9a8');
  ctx.beginPath(); ctx.arc(150, 332, 84, Math.PI, 0); ctx.closePath();
  const domeGrad = ctx.createLinearGradient(66, 248, 234, 332);
  domeGrad.addColorStop(0, '#8fb8c9'); domeGrad.addColorStop(1, '#4a7a94');
  ctx.fillStyle = domeGrad; ctx.fill();
  ctx.strokeStyle = 'rgba(30,50,70,0.5)'; ctx.lineWidth = 3; ctx.stroke();
  rrect(ctx, 196, 258, 26, 74, 8, '#2c3a52');              // dome slit
  flagOnPole(ctx, 150, 252, 52, has('flag') ? '#2e8a8a' : '#c94f4f');
  if (!has('domewin')) glow(ctx, 150, 302, 30, 'rgba(255,205,110,0.45)');
  circle(ctx, 150, 302, 16, has('domewin') ? '#2c3550' : '#ffd97a');
  ctx.strokeStyle = '#5a4a3a'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(150, 302, 16, 0, Math.PI * 2); ctx.stroke();
  strokeLine(ctx, 134, 302, 166, 302, '#5a4a3a', 3);
  litWindow(ctx, 92, 372, 20, 26, true);
  litWindow(ctx, 188, 372, 20, 26, true);
  ctx.beginPath();
  ctx.moveTo(132, 468); ctx.lineTo(132, 418); ctx.arc(150, 418, 18, Math.PI, 0); ctx.lineTo(168, 468); ctx.closePath();
  ctx.fillStyle = '#7a4a34'; ctx.fill();
  circle(ctx, 161, 442, 3.6, '#ffd97a');
  lantern(ctx, 112, 430, 0.75, '#ffb35c');

  // great telescope on its terrace
  rrect(ctx, 238, 448, 150, 20, 5, '#8a6a52');
  rrect(ctx, 252, 468, 14, 34, 3, '#6e4f3a');
  rrect(ctx, 360, 468, 14, 34, 3, '#6e4f3a');
  strokeLine(ctx, 300, 448, 272, 392, '#4a3a2c', 8);
  strokeLine(ctx, 300, 448, 330, 392, '#4a3a2c', 8);
  circle(ctx, 300, 388, 17, '#5a4a3a');
  circle(ctx, 300, 388, 8, '#c98f4e');
  ctx.save();
  ctx.translate(300, 322); ctx.rotate(-0.72);
  const tube = has('scope') ? '#2e8a8a' : '#c98f4e';
  rrect(ctx, -17, -118, 34, 168, 14, tube);
  rrect(ctx, -21, -124, 42, 26, 8, '#5a4a3a');
  circle(ctx, 0, -112, 13, '#bfe3f2');
  rrect(ctx, -17, -52, 34, 13, 4, '#8a5a34');
  rrect(ctx, -17, 18, 34, 13, 4, '#8a5a34');
  rrect(ctx, -8, 50, 16, 30, 6, '#5a4a3a');
  ctx.restore();
  // star charts + stool
  rrect(ctx, 392, 440, 40, 28, 3, '#f6ecd4');
  star(ctx, 404, 452, 6, '#7a4a8a'); star(ctx, 420, 460, 4.5, '#c94f4f');
  circle(ctx, 258, 486, 12, '#7a4a34');

  // listening dish
  strokeLine(ctx, 478, 448, 478, 348, '#5a6a7d', 9);
  strokeLine(ctx, 478, 448, 452, 486, '#5a6a7d', 6);
  strokeLine(ctx, 478, 448, 504, 486, '#5a6a7d', 6);
  ctx.save();
  ctx.translate(478, 306); ctx.rotate(has('dish') ? 0.85 : -0.85);
  ctx.beginPath(); ctx.ellipse(0, 0, 52, 20, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#d9e4ec'; ctx.fill();
  ctx.strokeStyle = '#7d94a8'; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0, 36, 13, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(125,148,168,0.6)'; ctx.lineWidth = 2; ctx.stroke();
  strokeLine(ctx, 0, 0, 0, -30, '#5a6a7d', 4);
  circle(ctx, 0, -32, 6, '#c94f4f');
  ctx.restore();

  // cacti
  const cactus = (x, y, s, flower) => {
    ctx.fillStyle = '#2e7a57';
    rrect(ctx, x - 13 * s, y - 108 * s, 26 * s, 110 * s, 13 * s, '#2e7a57');
    rrect(ctx, x - 38 * s, y - 74 * s, 15 * s, 38 * s, 7 * s, '#2e7a57');
    rrect(ctx, x - 38 * s, y - 52 * s, 28 * s, 14 * s, 7 * s, '#2e7a57');
    rrect(ctx, x + 24 * s, y - 88 * s, 15 * s, 42 * s, 7 * s, '#35855f');
    rrect(ctx, x + 10 * s, y - 60 * s, 28 * s, 14 * s, 7 * s, '#35855f');
    ctx.strokeStyle = 'rgba(20,70,45,0.55)'; ctx.lineWidth = 2.4;
    for (const dx of [-6, 0, 6]) strokeLine(ctx, x + dx * s, y - 100 * s, x + dx * s, y - 8 * s, 'rgba(20,70,45,0.4)', 2.2);
    if (flower) {
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        ellipse(ctx, x + Math.cos(a) * 9 * s, y - 112 * s + Math.sin(a) * 7 * s, 7 * s, 5 * s, '#ff8fab', a);
      }
      circle(ctx, x, y - 112 * s, 5.5 * s, '#ffd97a');
    }
  };
  cactus(96, 522, 1, !has('flower'));
  cactus(548, 530, 0.72, true);
  cactus(36, 540, 0.55, false);
  // barrel cacti + shrubs
  for (const [x, y, s] of [[196, 516, 1], [420, 528, 0.8]]) {
    ellipse(ctx, x, y, 20 * s, 17 * s, '#35855f');
    star(ctx, x, y - 18 * s, 7 * s, '#ffb3c9');
  }
  for (let i = 0; i < 12; i++) {
    const x = rng() * W, y = 486 + rng() * 62;
    for (let k = -2; k <= 2; k++) strokeLine(ctx, x, y, x + k * 6, y - 12 - rng() * 8, 'rgba(70,110,70,0.8)', 2.4);
  }
  // rocks
  const rock = (x, y, s) => {
    poly(ctx, [[x - 26 * s, y], [x - 14 * s, y - 20 * s], [x + 8 * s, y - 26 * s], [x + 26 * s, y - 8 * s], [x + 24 * s, y]], '#8a7a72');
    poly(ctx, [[x - 14 * s, y - 20 * s], [x + 8 * s, y - 26 * s], [x + 4 * s, y]], '#a08a7d');
  };
  rock(150, 536, 0.9);
  rock(512, 544, 0.8);
  if (has('rock')) rock(210, 524, 1);

  // path lantern
  strokeLine(ctx, 512, 512, 512, 462, '#4a3a2c', 6);
  lantern(ctx, 512, 452, 1, has('lantern') ? '#7dd87d' : '#ffb35c');

  // the fox
  if (!has('fox')) {
    const x = 452, y = 486;
    ellipse(ctx, x - 44, y - 6, 30, 15, '#d97b3c', -0.5);          // tail
    ellipse(ctx, x - 66, y - 18, 14, 9, '#f6ecd4', -0.5);
    ellipse(ctx, x, y, 40, 21, '#e8894a');                          // body
    ellipse(ctx, x + 4, y + 9, 30, 13, '#f2c49a');
    for (const dx of [-26, -12, 20, 32]) rrect(ctx, x + dx - 4, y + 12, 8, 24, 4, '#c96a32');
    circle(ctx, x + 42, y - 18, 19, '#e8894a');                     // head
    poly(ctx, [[x + 30, y - 30], [x + 28, y - 52], [x + 44, y - 36]], '#e8894a');
    poly(ctx, [[x + 48, y - 32], [x + 54, y - 52], [x + 60, y - 30]], '#e8894a');
    poly(ctx, [[x + 33, y - 34], [x + 32, y - 46], [x + 41, y - 36]], '#5a3a2c');
    ellipse(ctx, x + 56, y - 10, 13, 9, '#f6ecd4');                 // muzzle
    circle(ctx, x + 67, y - 13, 4, '#2e2a3d');
    circle(ctx, x + 46, y - 22, 3.4, '#2e2a3d');
  } else {
    for (let i = 0; i < 4; i++) ellipse(ctx, 408 + i * 26, 512 - (i % 2) * 7, 6, 4, 'rgba(90,55,35,0.5)');
  }
}

/* --------------------------------------------- Plate IV: Snow Tram Depot */
function paintTram(ctx, has) {
  const rng = makeRng(4404);
  skyGradient(ctx, W, H, [[0, '#a8c8e8'], [0.5, '#cfe0f2'], [1, '#eef3fa']]);
  circle(ctx, 520, 62, 26, '#fff3cc');
  glow(ctx, 520, 62, 70, 'rgba(255,240,190,0.55)');
  cloud(ctx, 130, 60, 0.9, 'rgba(255,255,255,0.9)');
  cloud(ctx, 350, 44, 0.7, 'rgba(255,255,255,0.85)');
  // mountains
  poly(ctx, [[-20, 300], [110, 150], [240, 300]], '#8fb0d4');
  poly(ctx, [[80, 190], [110, 150], [142, 190], [122, 182], [108, 196], [94, 182]], '#ffffff');
  poly(ctx, [[360, 300], [500, 170], [620, 300]], '#7d9fc9');
  poly(ctx, [[472, 206], [500, 170], [530, 206], [512, 198], [498, 212], [486, 198]], '#ffffff');
  // snowfield
  ctx.fillStyle = '#f4f8fc'; ctx.fillRect(0, 300, W, H - 300);
  ellipse(ctx, 140, 330, 280, 46, '#e4eef8');
  ellipse(ctx, 470, 356, 280, 52, '#eaf2fa');

  // station building
  rrect(ctx, 176, 196, 228, 150, 5, '#b85a4a');
  rrect(ctx, 176, 196, 52, 150, 5, '#a34e3e');
  poly(ctx, [[162, 200], [290, 118], [418, 200]], '#5a4a6e');
  poly(ctx, [[162, 200], [290, 118], [418, 200], [400, 200], [290, 134], [180, 200]], '#ffffff');
  circle(ctx, 290, 150, 30, '#f6ecd4');
  ctx.strokeStyle = '#4a3a2c'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(290, 150, 30, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 290 + Math.cos(a) * 24, 150 + Math.sin(a) * 24, 2, '#4a3a2c');
  }
  if (has('clock')) {           // ten past ten becomes half past four
    strokeLine(ctx, 290, 150, 302, 162, '#2e2a3d', 4.5);
    strokeLine(ctx, 290, 150, 290, 170, '#2e2a3d', 3.5);
  } else {
    strokeLine(ctx, 290, 150, 276, 138, '#2e2a3d', 4.5);
    strokeLine(ctx, 290, 150, 304, 138, '#2e2a3d', 3.5);
  }
  circle(ctx, 290, 150, 4, '#c94f4f');
  for (const x of [206, 252, 328, 368]) litWindow(ctx, x, 232, 24, 34, true, '#6e3a30');
  ctx.beginPath();
  ctx.moveTo(272, 346); ctx.lineTo(272, 292); ctx.arc(290, 292, 18, Math.PI, 0); ctx.lineTo(308, 346); ctx.closePath();
  ctx.fillStyle = '#4a5a7d'; ctx.fill();
  circle(ctx, 301, 320, 3.6, '#ffd97a');
  rrect(ctx, 196, 286, 66, 20, 4, '#f6ecd4');
  ctx.fillStyle = '#4a3a2c'; ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('DEPOT', 229, 301);
  // canopy
  poly(ctx, [[176, 346], [404, 346], [428, 372], [152, 372]], '#5a4a6e');
  poly(ctx, [[176, 346], [404, 346], [416, 360], [164, 360]], '#ffffff');

  // cottage right with smoking chimney
  rrect(ctx, 438, 262, 104, 92, 5, '#7a8ab0');
  poly(ctx, [[428, 266], [490, 214], [552, 266]], '#4a3a5e');
  poly(ctx, [[428, 266], [490, 214], [552, 266], [536, 266], [490, 228], [444, 266]], '#ffffff');
  rrect(ctx, 444, 196, 16, 34, 3, '#8a5a4a');
  ellipse(ctx, 452, 184, 11, 9, 'rgba(255,255,255,0.9)');
  ellipse(ctx, 464, 166, 14, 11, 'rgba(255,255,255,0.75)');
  if (has('smoke')) ellipse(ctx, 442, 150, 17, 13, 'rgba(255,255,255,0.9)');
  litWindow(ctx, 462, 292, 22, 28, true, '#3a4a6e');
  litWindow(ctx, 504, 292, 22, 28, true, '#3a4a6e');

  // pines
  pineTree(ctx, 84, 478, 1.85, '#2c5e4e', '#38755f');
  ellipse(ctx, 84, 356, 52, 12, 'rgba(255,255,255,0.75)');
  ellipse(ctx, 84, 300, 38, 10, 'rgba(255,255,255,0.7)');
  if (!has('treestar')) { glow(ctx, 84, 206, 30, 'rgba(255,220,140,0.6)'); star(ctx, 84, 206, 15, '#ffd97a'); }
  for (const [x, y, r, c] of [[60, 330, 6, '#c94f4f'], [104, 360, 6, '#ffd97a'], [72, 404, 6, '#7ab8e8'], [100, 430, 6, '#ffb3c9']])
    circle(ctx, x, y, r, c);
  pineTree(ctx, 556, 470, 1.25, '#2c5e4e', '#38755f');
  pineTree(ctx, 24, 420, 0.95, '#35755e', '#40856a');

  // lantern string across the platform
  ctx.beginPath();
  ctx.moveTo(96, 238);
  ctx.quadraticCurveTo(290, 306, 478, 244);
  ctx.strokeStyle = 'rgba(70,55,80,0.75)'; ctx.lineWidth = 2.4; ctx.stroke();
  const lampColours = ['#ffb35c', '#ff8fab', '#7ab8e8', '#ffd97a', '#a8e8b0', '#ffb35c', '#ff8fab'];
  for (let i = 0; i < 7; i++) {
    const t = (i + 0.5) / 7;
    const px = (1 - t) * (1 - t) * 96 + 2 * (1 - t) * t * 290 + t * t * 478;
    const py = (1 - t) * (1 - t) * 238 + 2 * (1 - t) * t * 306 + t * t * 244;
    const colour = i === 1 && has('lantern') ? '#7dd87d' : lampColours[i];
    lantern(ctx, px, py + 16, 0.82, colour);
  }

  // overhead wire + tram
  strokeLine(ctx, 0, 316, W, 300, 'rgba(70,55,80,0.6)', 2.4);
  strokeLine(ctx, 290, 336, 252, 310, '#3a3a4e', 4);
  strokeLine(ctx, 290, 336, 328, 309, '#3a3a4e', 4);
  ellipse(ctx, 290, 486, 190, 14, 'rgba(120,150,190,0.35)');
  rrect(ctx, 126, 336, 328, 132, 18, '#c94f4f');
  rrect(ctx, 126, 336, 328, 30, 15, '#e8e2d4');
  ctx.fillStyle = '#f4f8fc'; ctx.fillRect(126, 330, 328, 12);
  // windows with passengers
  for (let i = 0; i < 5; i++) {
    const x = 146 + i * 62;
    rrect(ctx, x, 348, 48, 50, 7, '#bfe0f2');
    ctx.strokeStyle = '#7a3030'; ctx.lineWidth = 3.4; ctx.strokeRect(x, 348, 48, 50);
    const hasRider = i !== 1 || !has('rider');
    if (hasRider && i !== 3) {
      circle(ctx, x + 24, 378, 11, ['#8a5a3c', '#5a3a2c', '#c98a5a', '#8a5a3c', '#5a3a2c'][i]);
      ctx.beginPath(); ctx.arc(x + 24, 378, 11, Math.PI, 0); ctx.fillStyle = ['#2e2a3d', '#c94f4f', '#2e7a7a', '#2e2a3d', '#e8963c'][i]; ctx.fill();
      ellipse(ctx, x + 24, 398, 14, 8, ['#4a5a7d', '#7a4a8a', '#2e6e57', '#4a5a7d', '#a85a3c'][i]);
    }
    if (i === 3) sittingCat(ctx, x + 24, 392, 0.62);
  }
  ctx.fillStyle = has('stripe') ? '#2e8a8a' : '#ffd97a';
  ctx.fillRect(126, 420, 328, 16);
  circle(ctx, 290, 452, 13, '#f6ecd4');
  ctx.fillStyle = '#7a3030'; ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText('7', 290, 458);
  glow(ctx, 448, 404, 34, 'rgba(255,230,160,0.7)');
  circle(ctx, 448, 404, 10, '#ffe9a8');
  for (const x of [176, 404]) {
    circle(ctx, x, 474, 17, '#2e2a3d');
    circle(ctx, x, 474, 7, '#8a94a8');
  }
  // tracks
  strokeLine(ctx, 0, 492, W, 492, '#7d94a8', 4);
  strokeLine(ctx, 0, 506, W, 506, '#7d94a8', 4);
  for (let x = 10; x < W; x += 42) rrect(ctx, x, 488, 24, 22, 3, '#6e5a4a');

  // platform sign
  strokeLine(ctx, 96, 530, 96, 424, '#4a3a2c', 6);
  const dir = has('sign') ? -1 : 1;
  poly(ctx, [[96, 440], [96 + 54 * dir, 440], [96 + 68 * dir, 452], [96 + 54 * dir, 464], [96, 464]], '#4a5a7d');
  star(ctx, 96 + 24 * dir, 452, 8, '#ffd97a');

  // bench + parcel
  rrect(ctx, 372, 502, 96, 10, 4, '#7a4a34');
  rrect(ctx, 372, 480, 96, 9, 4, '#8a5a3c');
  for (const x of [382, 448]) rrect(ctx, x, 512, 9, 26, 3, '#5a3d2b');
  ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillRect(372, 474, 96, 7);
  if (!has('gift')) {
    rrect(ctx, 402, 456, 36, 26, 3, '#2e8a8a');
    ctx.fillStyle = '#ffd97a'; ctx.fillRect(416, 456, 8, 26); ctx.fillRect(402, 466, 36, 7);
    ellipse(ctx, 412, 452, 8, 5, '#ffd97a', -0.5);
    ellipse(ctx, 428, 452, 8, 5, '#ffd97a', 0.5);
  }

  // snowman
  ellipse(ctx, 492, 540, 52, 10, 'rgba(120,150,190,0.4)');
  circle(ctx, 492, 498, 42, '#ffffff');
  circle(ctx, 492, 438, 30, '#ffffff');
  circle(ctx, 492, 394, 22, '#ffffff');
  ctx.strokeStyle = 'rgba(150,180,215,0.8)'; ctx.lineWidth = 2.6;
  for (const [y, r] of [[498, 42], [438, 30], [394, 22]]) {
    ctx.beginPath(); ctx.arc(492, y, r, 0.25, Math.PI * 0.85); ctx.stroke();
  }
  circle(ctx, 485, 390, 3, '#2e2a3d');
  circle(ctx, 499, 390, 3, '#2e2a3d');
  if (!has('nose')) poly(ctx, [[494, 396], [522, 401], [494, 404]], '#e87a2e');
  circle(ctx, 478, 402, 5, 'rgba(255,150,160,0.65)');
  circle(ctx, 506, 402, 5, 'rgba(255,150,160,0.65)');
  const scarf = has('scarf') ? '#2e8a8a' : '#c94f4f';
  rrect(ctx, 466, 412, 52, 15, 7, scarf);
  rrect(ctx, 500, 424, 15, 34, 5, scarf);
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fillRect(500, 436, 15, 5); ctx.fillRect(500, 448, 15, 5);
  for (const y of [446, 468, 490]) circle(ctx, 492, y, 4, '#2e2a3d');
  strokeLine(ctx, 466, 438, 428, 408, '#6e4f3a', 5);
  strokeLine(ctx, 518, 438, 550, 414, '#6e4f3a', 5);
  rrect(ctx, 470, 362, 44, 9, 4, '#2e2a3d');
  rrect(ctx, 478, 334, 28, 30, 4, '#3a3a4e');
  ctx.fillStyle = '#c94f4f'; ctx.fillRect(478, 356, 28, 7);

  // falling snow, footprints, sled
  for (let i = 0; i < 90; i++) circle(ctx, rng() * W, rng() * 500, 1.4 + rng() * 2.4, 'rgba(255,255,255,0.9)');
  for (let i = 0; i < 6; i++) ellipse(ctx, 150 + i * 30, 540 - (i % 2) * 9, 7, 4.4, 'rgba(150,180,215,0.55)');
  strokeLine(ctx, 238, 548, 306, 548, '#c94f4f', 5);
  rrect(ctx, 248, 532, 48, 10, 4, '#a85a3c');
}

/* --------------------------------------------- Plate V: Coral Lighthouse */
function paintCoral(ctx, has) {
  const rng = makeRng(5505);
  skyGradient(ctx, W, H, [[0, '#3fa8b8'], [0.45, '#1f7a94'], [1, '#144a6e']]);
  // god rays
  for (const [x, w] of [[70, 60], [210, 84], [380, 66], [500, 52]]) {
    poly(ctx, [[x, 0], [x + w, 0], [x + w + 70, 430], [x + 30, 430]], 'rgba(190,240,240,0.13)');
  }
  ellipse(ctx, 290, -26, 330, 54, 'rgba(220,250,250,0.5)');
  for (let i = 0; i < 60; i++) circle(ctx, rng() * W, rng() * 470, 1 + rng() * 2, 'rgba(220,250,250,0.5)');
  // distant reef silhouettes
  ellipse(ctx, 40, 470, 170, 90, '#175a7d');
  ellipse(ctx, 550, 460, 180, 100, '#175a7d');
  // sand
  const sand = ctx.createLinearGradient(0, 470, 0, H);
  sand.addColorStop(0, '#e8d9a8'); sand.addColorStop(1, '#c9b078');
  ctx.fillStyle = sand; ctx.fillRect(0, 486, W, H - 486);
  ellipse(ctx, 290, 494, 340, 34, '#efe0b4');
  for (let i = 0; i < 26; i++) ellipse(ctx, rng() * W, 500 + rng() * 52, 5 + rng() * 9, 2.6, 'rgba(150,125,80,0.4)');

  // lighthouse on its rock
  poly(ctx, [[222, 500], [248, 440], [332, 440], [362, 500]], '#5a6a7d');
  poly(ctx, [[248, 440], [290, 452], [290, 500], [222, 500]], '#6e7f94');
  glow(ctx, 290, 168, 96, 'rgba(255,230,160,0.55)');
  poly(ctx, [[302, 168], [520, 110], [520, 216]], 'rgba(255,236,180,0.18)');
  poly(ctx, [[278, 168], [66, 118], [66, 214]], 'rgba(255,236,180,0.14)');
  for (let i = 0; i < 5; i++) {
    const y = 196 + i * 50, wTop = 30 - i * 1.4;
    poly(ctx, [[290 - wTop - 4, y + 50], [290 + wTop + 4, y + 50], [290 + wTop, y], [290 - wTop, y]],
      i % 2 ? '#f2e4c8' : '#2e8a8a');
  }
  rrect(ctx, 252, 184, 76, 13, 4, '#2c3a52');
  rrect(ctx, 266, 148, 48, 38, 4, '#ffe9a8');
  ctx.strokeStyle = '#2c3a52'; ctx.lineWidth = 3.4; ctx.strokeRect(266, 148, 48, 38);
  strokeLine(ctx, 290, 148, 290, 186, '#2c3a52', 3.4);
  poly(ctx, [[258, 150], [290, 120], [322, 150]], '#c94f4f');
  circle(ctx, 290, 118, 4.5, '#ffd97a');
  if (!has('window')) glow(ctx, 290, 302, 30, 'rgba(255,205,110,0.45)');
  circle(ctx, 290, 302, 15, has('window') ? '#2c3550' : '#ffd97a');
  ctx.strokeStyle = '#2c3a52'; ctx.lineWidth = 3.6;
  ctx.beginPath(); ctx.arc(290, 302, 15, 0, Math.PI * 2); ctx.stroke();
  litWindow(ctx, 281, 378, 18, 22, true, '#2c3a52');
  ctx.beginPath();
  ctx.moveTo(274, 446); ctx.lineTo(274, 410); ctx.arc(290, 410, 16, Math.PI, 0); ctx.lineTo(306, 446); ctx.closePath();
  ctx.fillStyle = '#5a3a2c'; ctx.fill();

  // turtle
  const tx = 180, ty = 222;
  ellipse(ctx, tx - 52, ty + 26, 24, 11, '#5a9a72', 0.7);
  ellipse(ctx, tx + 46, ty + 30, 24, 11, '#5a9a72', -0.6);
  ellipse(ctx, tx - 44, ty - 30, 20, 10, '#6aab82', -0.7);
  ellipse(ctx, tx, ty, 64, 42, '#3f7d57');
  ellipse(ctx, tx, ty - 4, 55, 35, '#4c9166');
  const shellSpots = has('turtle')
    ? [[-30, -14], [2, -22], [32, -10], [-14, 8], [20, 12]]
    : [[-34, -8], [-8, -20], [20, -18], [38, 2], [-20, 12], [12, 10]];
  for (const [dx, dy] of shellSpots) {
    poly(ctx, [[tx + dx - 13, ty + dy], [tx + dx - 6, ty + dy - 11], [tx + dx + 8, ty + dy - 11],
               [tx + dx + 14, ty + dy], [tx + dx + 6, ty + dy + 11], [tx + dx - 8, ty + dy + 11]],
      has('turtle') ? '#e8b34c' : '#2e5e42');
  }
  circle(ctx, tx + 72, ty - 8, 17, '#6aab82');
  circle(ctx, tx + 78, ty - 13, 3.4, '#1e2e28');
  ctx.beginPath(); ctx.arc(tx + 80, ty - 2, 7, 0.15, Math.PI * 0.7);
  ctx.strokeStyle = '#2e5e42'; ctx.lineWidth = 2.6; ctx.stroke();
  ellipse(ctx, tx + 62, ty + 2, 6, 4, 'rgba(255,170,160,0.7)');

  // jellyfish
  const jelly = (x, y, s, colour) => {
    glow(ctx, x, y, 44 * s, 'rgba(255,190,220,0.3)');
    ctx.beginPath(); ctx.ellipse(x, y, 30 * s, 24 * s, 0, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = colour; ctx.fill();
    ellipse(ctx, x - 10 * s, y - 12 * s, 9 * s, 6 * s, 'rgba(255,255,255,0.55)');
    ctx.strokeStyle = colour; ctx.lineWidth = 4 * s; ctx.lineCap = 'round';
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(x + i * 11 * s, y + 2);
      ctx.quadraticCurveTo(x + i * 13 * s + 6, y + 26 * s, x + i * 11 * s, y + 50 * s);
      ctx.stroke();
    }
  };
  jelly(102, 138, 0.9, 'rgba(255,150,190,0.9)');
  jelly(398, 104, 0.7, 'rgba(170,160,255,0.9)');
  if (has('jelly')) jelly(478, 150, 0.95, 'rgba(255,190,120,0.92)');

  // fish school
  const fish = (x, y, s, colour, dir = 1) => {
    ellipse(ctx, x, y, 17 * s, 9 * s, colour);
    poly(ctx, [[x - 15 * s * dir, y], [x - 27 * s * dir, y - 10 * s], [x - 27 * s * dir, y + 10 * s]], colour);
    circle(ctx, x + 9 * s * dir, y - 2 * s, 2.4 * s, '#1e2e3a');
    ctx.beginPath(); ctx.arc(x + 4 * s * dir, y, 8 * s, -1.1, 1.1);
    ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 2.4 * s; ctx.stroke();
  };
  const school = [[286, 128], [330, 150], [372, 126], [306, 176], [356, 178], [262, 156], [398, 158]];
  school.forEach(([x, y], i) => {
    const colour = i === 1 && has('fish') ? '#ff8fab' : '#ffb35c';
    fish(x, y, 0.95, colour);
  });
  fish(90, 300, 1.1, '#7ab8e8', 1);
  fish(492, 300, 1, '#a8e8b0', -1);
  fish(452, 356, 0.85, '#ffd97a', -1);

  // coral garden, left
  const coralBranch = (x, y, s, colour) => {
    ctx.strokeStyle = colour; ctx.lineCap = 'round';
    const limb = (x1, y1, x2, y2, w) => strokeLine(ctx, x1, y1, x2, y2, colour, w);
    limb(x, y, x, y - 54 * s, 13 * s);
    limb(x, y - 34 * s, x - 30 * s, y - 66 * s, 10 * s);
    limb(x, y - 44 * s, x + 28 * s, y - 80 * s, 10 * s);
    limb(x - 30 * s, y - 66 * s, x - 40 * s, y - 92 * s, 7 * s);
    limb(x + 28 * s, y - 80 * s, x + 40 * s, y - 104 * s, 7 * s);
    for (const [cx, cy] of [[x, y - 58 * s], [x - 40 * s, y - 94 * s], [x + 40 * s, y - 106 * s]])
      circle(ctx, cx, cy, 7 * s, colour);
  };
  if (!has('coral')) coralBranch(84, 452, 1, '#ff7a8a');
  else {
    ctx.strokeStyle = '#ff7a8a'; ctx.lineCap = 'round';
    strokeLine(ctx, 84, 452, 84, 404, '#ff7a8a', 13);
    strokeLine(ctx, 84, 418, 56, 388, '#ff7a8a', 10);
    circle(ctx, 84, 400, 7, '#ff7a8a'); circle(ctx, 54, 386, 7, '#ff7a8a');
  }
  coralBranch(140, 470, 0.62, '#ff9e6e');
  coralBranch(528, 476, 0.78, '#c98ae8');
  // seaweed + anemone
  for (const x of [36, 196, 386, 556]) {
    ctx.beginPath();
    ctx.moveTo(x, 512);
    ctx.quadraticCurveTo(x - 14, 462, x + 4, 418);
    ctx.quadraticCurveTo(x + 16, 388, x + 2, 356);
    ctx.strokeStyle = 'rgba(60,160,110,0.85)'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.stroke();
  }
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI - Math.PI;
    strokeLine(ctx, 222, 500, 222 + Math.cos(a) * 24, 500 + Math.sin(a) * 24, '#ff8fab', 5);
  }
  circle(ctx, 222, 500, 9, '#ffb3c9');

  // clam with (or without) its pearl
  ellipse(ctx, 110, 516, 46, 20, '#c98ae8');
  ctx.save(); ctx.translate(110, 512); ctx.rotate(-0.5);
  ellipse(ctx, 0, -16, 46, 20, '#b87ad8');
  ctx.restore();
  ellipse(ctx, 110, 508, 36, 14, '#f2d9f2');
  if (!has('pearl')) { glow(ctx, 110, 492, 30, 'rgba(255,250,230,0.8)'); circle(ctx, 110, 492, 13, '#fff8ec'); circle(ctx, 105, 487, 4, '#ffffff'); }

  // starfish
  star(ctx, 262, 516, 24, has('starfish') ? '#9a6ee8' : '#ff9e6e', -Math.PI / 2 + 0.3);
  for (const [dx, dy] of [[0, 0], [-9, 6], [9, 6], [0, -11]])
    circle(ctx, 262 + dx, 516 + dy, 2.6, 'rgba(255,255,255,0.75)');
  star(ctx, 168, 536, 15, '#ff8fab', 0.4);

  // anchor (it shifts in the twin)
  const ax = has('anchor') ? 392 : 340;
  ctx.save(); ctx.translate(ax, 500); ctx.rotate(0.16);
  strokeLine(ctx, 0, -34, 0, 26, '#4a5568', 8);
  circle(ctx, 0, -42, 9, null);
  ctx.strokeStyle = '#4a5568'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(0, -42, 9, 0, Math.PI * 2); ctx.stroke();
  strokeLine(ctx, -24, -22, 24, -22, '#4a5568', 7);
  ctx.beginPath(); ctx.arc(0, 2, 30, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
  poly(ctx, [[-32, 16], [-18, 8], [-16, 26]], '#4a5568');
  poly(ctx, [[32, 16], [18, 8], [16, 26]], '#4a5568');
  ctx.restore();
  ellipse(ctx, ax, 534, 36, 7, 'rgba(150,125,80,0.45)');

  // treasure chest
  const cx = 472, cy = 512;
  if (!has('chest')) {
    glow(ctx, cx, cy - 34, 58, 'rgba(255,220,130,0.65)');
    ctx.save(); ctx.translate(cx - 44, cy - 26); ctx.rotate(-0.85);
    rrect(ctx, 0, -26, 88, 28, 12, '#7a4a34');
    ctx.fillStyle = '#ffd97a'; ctx.fillRect(38, -26, 12, 28);
    ctx.restore();
    for (const [dx, dy, c] of [[-28, -30, '#ffd97a'], [-8, -38, '#ff8fab'], [14, -34, '#7ab8e8'], [30, -28, '#a8e8b0'], [2, -28, '#ffd97a']])
      circle(ctx, cx + dx, cy + dy, 9, c);
    star(ctx, cx - 18, cy - 46, 8, '#ffe9a8');
    star(ctx, cx + 24, cy - 50, 6, '#ffe9a8');
  } else {
    ctx.beginPath(); ctx.ellipse(cx, cy - 26, 46, 24, 0, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#7a4a34'; ctx.fill();
    ctx.fillStyle = '#ffd97a'; ctx.fillRect(cx - 6, cy - 50, 12, 26);
  }
  rrect(ctx, cx - 46, cy - 26, 92, 44, 5, '#8a5a3c');
  ctx.fillStyle = 'rgba(60,35,15,0.4)';
  ctx.fillRect(cx - 46, cy - 12, 92, 5); ctx.fillRect(cx - 46, cy + 4, 92, 5);
  rrect(ctx, cx - 11, cy - 30, 22, 26, 4, '#ffd97a');
  circle(ctx, cx, cy - 18, 5, '#7a4a1e');

  // bubbles
  const bubbleColumn = (x, baseY, n) => {
    for (let i = 0; i < n; i++) {
      const bx = x + Math.sin(i * 1.7) * 8, by = baseY - i * 34, r = 4 + (i % 3) * 2.4;
      ctx.beginPath(); ctx.arc(bx, by, r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(230,250,255,0.85)'; ctx.lineWidth = 2; ctx.stroke();
      circle(ctx, bx - r * 0.35, by - r * 0.35, r * 0.28, 'rgba(255,255,255,0.9)');
    }
  };
  bubbleColumn(160, 420, 6);
  bubbleColumn(430, 440, 5);
  if (has('bubbles')) bubbleColumn(520, 400, 7);
  // seahorse + crab
  ctx.beginPath();
  ctx.arc(508, 420, 16, Math.PI * 0.4, Math.PI * 1.7);
  ctx.strokeStyle = '#ffb35c'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.stroke();
  circle(ctx, 522, 402, 10, '#ffb35c');
  poly(ctx, [[528, 398], [544, 402], [528, 408]], '#ffb35c');
  circle(ctx, 524, 400, 2.6, '#1e2e3a');
  ellipse(ctx, 196, 486, 20, 13, '#e85a4a');
  circle(ctx, 186, 472, 6, '#e85a4a'); circle(ctx, 206, 472, 6, '#e85a4a');
  circle(ctx, 186, 470, 2.4, '#1e2e3a'); circle(ctx, 206, 470, 2.4, '#1e2e3a');
}

/* ---------------------------------------------- Plate VI: Balloon Market */
function paintMarket(ctx, has) {
  const rng = makeRng(6606);
  skyGradient(ctx, W, H, [[0, '#7a4a8a'], [0.45, '#d96a7a'], [0.75, '#f2a65e'], [1, '#f7c98a']]);
  glow(ctx, 290, 330, 150, 'rgba(255,190,110,0.5)');
  circle(ctx, 290, 330, 44, '#ffd97a');
  cloud(ctx, 92, 300, 0.8, 'rgba(255,210,190,0.8)');
  cloud(ctx, 500, 286, 0.7, 'rgba(255,210,190,0.75)');
  cloud(ctx, 302, 68, 0.95, 'rgba(255,225,205,0.92)');
  if (has('cloud')) ellipse(ctx, 302, 40, 34, 22, 'rgba(255,225,205,0.92)');
  cloud(ctx, 520, 60, 0.6, 'rgba(255,225,205,0.8)');
  // rooftops silhouette
  ctx.fillStyle = '#6e4468';
  ctx.fillRect(0, 356, 90, 80); ctx.fillRect(492, 340, 88, 96);
  poly(ctx, [[0, 356], [45, 318], [90, 356]], '#5e3a5c');
  poly(ctx, [[492, 340], [536, 300], [580, 340]], '#5e3a5c');
  flagOnPole(ctx, 536, 306, 40, '#ffd97a');
  for (const [x, y] of [[24, 386], [56, 404], [516, 372], [546, 392]]) litWindow(ctx, x, y, 15, 19, true, '#4a2c4a');
  // ground
  const ground = ctx.createLinearGradient(0, 430, 0, H);
  ground.addColorStop(0, '#8a5a52'); ground.addColorStop(1, '#5e3a44');
  ctx.fillStyle = ground; ctx.fillRect(0, 436, W, H - 436);
  for (let i = 0; i < 20; i++) ellipse(ctx, rng() * W, 470 + rng() * 82, 16 + rng() * 22, 5, 'rgba(255,210,170,0.16)');

  // balloons
  const balloon = (x, y, s, main, alt) => {
    ctx.save();
    ctx.beginPath(); ctx.ellipse(x, y, 58 * s, 68 * s, 0, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = alt; ctx.fillRect(x - 60 * s, y - 70 * s, 120 * s, 140 * s);
    ctx.fillStyle = main;
    for (const dx of [-44, -15, 15, 44]) {
      ctx.beginPath(); ctx.ellipse(x + dx * s, y, 15 * s, 70 * s, 0, 0, Math.PI * 2); ctx.fill();
    }
    ellipse(ctx, x - 22 * s, y - 30 * s, 16 * s, 26 * s, 'rgba(255,255,255,0.35)', 0.4);
    ctx.restore();
    ctx.beginPath(); ctx.ellipse(x, y, 58 * s, 68 * s, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(80,40,60,0.5)'; ctx.lineWidth = 2.6; ctx.stroke();
    strokeLine(ctx, x - 30 * s, y + 58 * s, x - 20 * s, y + 92 * s, '#4a3a2c', 2.4);
    strokeLine(ctx, x + 30 * s, y + 58 * s, x + 20 * s, y + 92 * s, '#4a3a2c', 2.4);
    poly(ctx, [[x - 24 * s, y + 92 * s], [x + 24 * s, y + 92 * s], [x + 18 * s, y + 122 * s], [x - 18 * s, y + 122 * s]], '#8a5a34');
    ctx.fillStyle = 'rgba(60,35,15,0.4)'; ctx.fillRect(x - 23 * s, y + 104 * s, 46 * s, 4 * s);
  };
  balloon(150, 140, 1, has('balloon') ? '#2e8a8a' : '#c94f4f', '#f6ecd4');
  if (!has('basketcat')) {
    circle(ctx, 150, 222, 15, '#2e2a3d');
    poly(ctx, [[138, 214], [136, 198], [148, 208]], '#2e2a3d');
    poly(ctx, [[162, 214], [164, 198], [152, 208]], '#2e2a3d');
    circle(ctx, 144, 222, 2.6, '#ffb35c');
    circle(ctx, 156, 222, 2.6, '#ffb35c');
  }
  if (!has('smalloon')) balloon(478, 142, 0.62, '#7a4a8a', '#f2d9f2');
  balloon(368, 196, 0.42, '#e8963c', '#f6ecd4');
  gull(ctx, 338, 82, 0.9, '#4a2c4a');
  gull(ctx, 442, 118, 0.75, '#4a2c4a');
  if (has('bird')) gull(ctx, 392, 96, 0.95, '#4a2c4a');

  // bunting between the stalls
  buntingString(ctx, 84, 238, 496, 238, 48,
    ['#c94f4f', '#ffd97a', '#2e8a8a', '#ff8fab', '#7ab8e8'],
    has('bunting') ? 4 : -1, '#3fae5a');

  // market stalls
  const stall = (x, w, awningA, awningB, goods) => {
    rrect(ctx, x, 436, w, 76, 5, '#7a4a34');
    rrect(ctx, x, 436, w, 16, 5, '#96653a');
    for (const dx of [8, w - 14]) strokeLine(ctx, x + dx, 512, x + dx, 372, '#5a3d2b', 7);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x - 14, 398); ctx.lineTo(x + 16, 348); ctx.lineTo(x + w - 16, 348); ctx.lineTo(x + w + 14, 398);
    ctx.closePath(); ctx.clip();
    const stripes = 8;
    for (let i = 0; i < stripes; i++) {
      ctx.fillStyle = i % 2 ? awningB : awningA;
      ctx.fillRect(x - 14 + (i * (w + 28)) / stripes, 344, (w + 28) / stripes + 1, 58);
    }
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(x - 14, 398); ctx.lineTo(x + 16, 348); ctx.lineTo(x + w - 16, 348); ctx.lineTo(x + w + 14, 398);
    ctx.strokeStyle = 'rgba(80,40,40,0.55)'; ctx.lineWidth = 3; ctx.stroke();
    for (let i = 0; i < 7; i++) {
      const sx = x + 4 + (i * (w - 8)) / 6;
      ctx.beginPath(); ctx.arc(sx, 398, (w - 8) / 12, 0, Math.PI);
      ctx.fillStyle = i % 2 ? awningB : awningA; ctx.fill();
    }
    goods(x, w);
  };
  stall(64, 232, has('awning') ? '#2e8a8a' : '#c94f4f', '#f6ecd4', (x) => {
    // jars of jam and honey
    const jarColours = ['#e85a6e', '#ffb35c', '#9a6ee8', '#7dd87d', '#ff8fab', '#ffd97a'];
    jarColours.forEach((c, i) => {
      const jx = x + 30 + i * 34;
      rrect(ctx, jx - 12, 404, 24, 32, 6, c);
      rrect(ctx, jx - 13, 398, 26, 9, 4, '#8a6a52');
      ellipse(ctx, jx - 5, 416, 4, 8, 'rgba(255,255,255,0.5)');
    });
    for (let i = 0; i < 5; i++) circle(ctx, x + 36 + i * 42, 468, 13, ['#ff8fab', '#ffd97a', '#a8e8b0', '#7ab8e8', '#ffb35c'][i]);
    for (let i = 0; i < 5; i++) star(ctx, x + 36 + i * 42, 468, 6, 'rgba(255,255,255,0.8)');
  });
  stall(352, 200, '#2e7a7a', '#f6ecd4', (x) => {
    // bolts of cloth
    const cloth = ['#c94f4f', '#7a4a8a', '#e8963c', '#2e8a8a', '#ff8fab'];
    cloth.forEach((c, i) => {
      const bx = x + 28 + i * 36;
      rrect(ctx, bx - 13, 402, 26, 34, 8, c);
      ellipse(ctx, bx, 404, 13, 6, 'rgba(255,255,255,0.45)');
    });
    for (let i = 0; i < 4; i++) {
      rrect(ctx, x + 24 + i * 44, 456, 34, 24, 4, cloth[(i + 2) % cloth.length]);
      ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(x + 24 + i * 44, 464, 34, 5);
    }
  });
  // hanging sign on the right stall
  strokeLine(ctx, 452, 398, 452, 416, '#4a3a2c', 3);
  circle(ctx, 452, 434, 19, '#5e3a5c');
  ctx.strokeStyle = '#ffd97a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(452, 434, 19, 0, Math.PI * 2); ctx.stroke();
  if (has('sign')) crescent(ctx, 452, 434, 11, '#ffd97a');
  else star(ctx, 452, 434, 12, '#ffd97a');

  // apple crate, front and centre
  crate(ctx, 330, 516, 1.05, '#96653a');
  const appleSpots = [[306, 484], [330, 478], [354, 484], [318, 496], [342, 496], [330, 488]];
  const shown = has('apples') ? appleSpots.slice(0, 4) : appleSpots;
  for (const [x, y] of shown) {
    circle(ctx, x, y, 12, '#d94a4a');
    ellipse(ctx, x - 4, y - 4, 4, 3, 'rgba(255,255,255,0.6)');
    strokeLine(ctx, x, y - 11, x + 3, y - 17, '#5a3d2b', 2.6);
    ellipse(ctx, x + 8, y - 15, 6, 3.4, '#3fae5a', -0.5);
  }
  barrel(ctx, 52, 544, 0.95);
  crate(ctx, 528, 522, 0.9);
  crate(ctx, 528, 478, 0.72, '#96653a');
  lantern(ctx, 316, 420, 0.95, '#ffb35c');
  strokeLine(ctx, 316, 438, 316, 500, '#4a3a2c', 5);

  // the market owl, in its little hat
  owl(ctx, 500, 352, 1.05);
  if (!has('owlhat')) {
    ellipse(ctx, 500, 318, 26, 7, '#2e7a7a');
    rrect(ctx, 484, 292, 32, 28, 5, '#37a3a3');
    ctx.fillStyle = '#ffd97a'; ctx.fillRect(484, 310, 32, 7);
    star(ctx, 500, 300, 6, '#ffd97a');
  }
  // flower pots + bunting poles
  for (const x of [104, 262, 388]) {
    poly(ctx, [[x - 15, 530], [x + 15, 530], [x + 11, 556], [x - 11, 556]], '#a85a3c');
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i - 2) * 0.55;
      circle(ctx, x + Math.cos(a) * 17, 524 + Math.sin(a) * 15, 7, ['#ff8fab', '#ffd97a', '#c94f4f'][i % 3]);
    }
    ellipse(ctx, x, 528, 17, 8, '#2e7a57');
  }
}

export const PAINTERS = {
  port: paintPort,
  post: paintPost,
  desert: paintDesert,
  tram: paintTram,
  coral: paintCoral,
  market: paintMarket,
};

export function paintPlate(ctx, sceneId, activeDiffIds) {
  const painter = PAINTERS[sceneId];
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
  painter(ctx, (id) => activeDiffIds.has(id));
  ctx.restore();
}
