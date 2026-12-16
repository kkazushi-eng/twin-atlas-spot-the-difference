// main.js — The Twin Atlas: game state, input, screens and the hunt itself.
// Apprentice cartographer Mira charts six fantastical plates; each plate's
// twin lies about a few details. Find every lie before the ink runs dry.

import { SCENES, DIFFICULTIES, PANEL_W, PANEL_H } from './scenes.js';
import { paintPlate } from './plates.js';
import { AtlasAudio } from './audio.js';
import {
  VIEW_W, VIEW_H, PANEL_Y, PANEL_X, THEME, drawBackground, panelFrame,
  drawButton, drawCounter, drawMarker, drawStars, overlayCard,
  titleText, bodyText, roundRectPath, compassRose,
} from './ui.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const audio = new AtlasAudio();
const params = new URLSearchParams(location.search);
const SHOT = params.get('shot');

// ---------------------------------------------------------------- save data
const SAVE_KEY = 'twin-atlas-save-v1';
function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) return { unlocked: 1, stars: {}, best: {}, muted: false, difficulty: 'standard', ...JSON.parse(raw) };
  } catch { /* private mode: play without saving */ }
  return { unlocked: 1, stars: {}, best: {}, muted: false, difficulty: 'standard' };
}
const save = loadSave();
function persist() {
  if (SHOT) return;
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch { /* ignore */ }
}
audio.setMuted(save.muted);

// ------------------------------------------------------------------- state
const G = {
  screen: 'title',           // title | play
  overlay: null,             // null | howto | pause | complete | fail
  sceneIndex: 0,
  difficulty: DIFFICULTIES.find((d) => d.id === save.difficulty) || DIFFICULTIES[1],
  activeDiffs: [],
  found: new Map(),          // diffId -> time found
  hintsLeft: 0,
  hintsUsed: 0,
  mistakes: 0,
  score: 0,
  combo: 0,
  comboUntil: 0,
  timeLeft: 0,
  timeTotal: 1,
  elapsed: 0,
  message: '',
  messageUntil: 0,
  hintDiff: null,
  hintUntil: 0,
  wrongFlash: null,          // {panel, x, y, until}
  shakeUntil: 0,
  loupe: false,
  shiftHeld: false,
  mouse: { x: -100, y: -100, inside: false },
  reticle: { panel: 1, x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
  particles: [],
  floaters: [],
  buttons: [],
  hoverId: null,
  lastTickSecond: -1,
  completeStars: 0,
  timeBonus: 0,
  t: 0,
};

const scene = () => SCENES[G.sceneIndex];
const remaining = () => G.activeDiffs.length - G.found.size;

function announce(text) { if (statusEl) statusEl.textContent = text; }

function startPlate(index) {
  G.sceneIndex = index;
  G.activeDiffs = scene().diffs.slice(0, G.difficulty.diffs);
  G.found = new Map();
  G.hintsLeft = G.difficulty.hints;
  G.hintsUsed = 0;
  G.mistakes = 0;
  G.score = 0;
  G.combo = 0;
  G.timeTotal = G.difficulty.seconds;
  G.timeLeft = G.difficulty.seconds;
  G.elapsed = 0;
  G.hintDiff = null;
  G.wrongFlash = null;
  G.particles = [];
  G.floaters = [];
  G.screen = 'play';
  G.overlay = null;
  G.lastTickSecond = -1;
  panelCache.key = '';
  say(`${scene().plate} — ${scene().title}. ${scene().line}`, 4.5);
  announce(`${scene().title}. Find ${G.activeDiffs.length} differences.`);
  audio.ensure();
  audio.startPad();
}

function say(text, seconds = 3) {
  G.message = text;
  G.messageUntil = G.t + seconds;
}

// ------------------------------------------------------------- panel cache
const panelCanvases = [document.createElement('canvas'), document.createElement('canvas')];
panelCanvases.forEach((c) => { c.width = PANEL_W; c.height = PANEL_H; });
const panelCache = { key: '' };
function renderPanels() {
  const key = `${scene().id}:${G.activeDiffs.map((d) => d.id).join(',')}`;
  if (panelCache.key === key) return;
  panelCache.key = key;
  const left = panelCanvases[0].getContext('2d');
  const right = panelCanvases[1].getContext('2d');
  paintPlate(left, scene().id, new Set());
  paintPlate(right, scene().id, new Set(G.activeDiffs.map((d) => d.id)));
}

// ------------------------------------------------------------------- input
function toGameCoords(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW_W,
    y: ((event.clientY - rect.top) / rect.height) * VIEW_H,
  };
}

canvas.addEventListener('pointermove', (event) => {
  const p = toGameCoords(event);
  G.mouse = { ...p, inside: true };
  G.hoverId = null;
  for (const b of G.buttons) {
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h && !b.disabled) G.hoverId = b.id;
  }
});
canvas.addEventListener('pointerleave', () => { G.mouse.inside = false; G.hoverId = null; });
canvas.addEventListener('pointerdown', (event) => {
  const p = toGameCoords(event);
  G.mouse = { ...p, inside: true };
  audio.ensure();
  for (const b of G.buttons) {
    if (!b.disabled && p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) {
      audio.click();
      b.action();
      return;
    }
  }
  if (G.screen === 'play' && !G.overlay) {
    for (let panel = 0; panel < 2; panel++) {
      const lx = p.x - PANEL_X[panel], ly = p.y - PANEL_Y;
      if (lx >= 0 && lx <= PANEL_W && ly >= 0 && ly <= PANEL_H) {
        G.reticle = { panel, x: lx, y: ly, visible: false };
        markAt(panel, lx, ly);
        return;
      }
    }
  }
});

window.addEventListener('keydown', (event) => {
  const key = event.key;
  if (key === 'Shift') G.shiftHeld = true;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(key)) event.preventDefault();
  audio.ensure();
  if (key === 'm' || key === 'M') return toggleMute();
  if (G.screen !== 'play') {
    if (key === 'Enter' && G.screen === 'title' && !G.overlay) startPlate(Math.min(save.unlocked - 1, SCENES.length - 1));
    if (key === 'Escape') G.overlay = null;
    return;
  }
  if (key === 'Escape') {
    G.overlay = G.overlay === 'pause' ? null : (G.overlay ? null : 'pause');
    return;
  }
  if (G.overlay) {
    if (key === 'Enter' && G.overlay === 'complete') nextPlate();
    return;
  }
  const step = event.shiftKey ? 6 : 18;
  const r = G.reticle;
  if (key.startsWith('Arrow')) {
    r.visible = true;
    if (key === 'ArrowLeft') r.x = Math.max(8, r.x - step);
    if (key === 'ArrowRight') r.x = Math.min(PANEL_W - 8, r.x + step);
    if (key === 'ArrowUp') r.y = Math.max(8, r.y - step);
    if (key === 'ArrowDown') r.y = Math.min(PANEL_H - 8, r.y + step);
  } else if (key === 'Tab') {
    event.preventDefault();
    r.panel = 1 - r.panel;
    r.visible = true;
  } else if (key === 'Enter' || key === ' ') {
    r.visible = true;
    markAt(r.panel, r.x, r.y);
  } else if (key === 'h' || key === 'H') useHint();
  else if (key === 'l' || key === 'L') G.loupe = !G.loupe;
  else if (key === 'p' || key === 'P') G.overlay = 'pause';
});
window.addEventListener('keyup', (event) => { if (event.key === 'Shift') G.shiftHeld = false; });

function toggleMute() {
  save.muted = !save.muted;
  audio.setMuted(save.muted);
  persist();
  say(save.muted ? 'Sound off.' : 'Sound on.', 1.6);
}

// -------------------------------------------------------------- hunt logic
function markAt(panel, x, y) {
  if (G.overlay || remaining() === 0) return;
  for (const diff of G.activeDiffs) {
    if (G.found.has(diff.id)) continue;
    const spots = diff.alt ? [diff, diff.alt] : [diff];
    if (spots.some((s) => Math.hypot(x - s.x, y - s.y) <= diff.r)) {
      findDiff(diff, panel);
      return;
    }
  }
  // a wrong mark: penalty, shake, red cross
  G.mistakes += 1;
  G.combo = 0;
  G.score = Math.max(0, G.score - 50);
  G.timeLeft = Math.max(0, G.timeLeft - 5);
  G.wrongFlash = { panel, x, y, until: G.t + 0.55 };
  G.shakeUntil = G.t + 0.32;
  G.floaters.push({ x: PANEL_X[panel] + x, y: PANEL_Y + y - 18, text: '-50  ·  -5s', colour: THEME.bad, until: G.t + 1.1, born: G.t });
  audio.wrong();
  say('No lie there — the twin is innocent. (-50, -5 seconds)', 2.2);
  announce('Wrong spot. Penalty applied.');
}

function findDiff(diff, panel) {
  G.found.set(diff.id, G.t);
  G.combo = G.t <= G.comboUntil ? Math.min(5, G.combo + 1) : 1;
  G.comboUntil = G.t + 6;
  const points = 100 * G.combo;
  G.score += points;
  if (G.hintDiff === diff.id) G.hintDiff = null;
  for (let p = 0; p < 2; p++) burst(PANEL_X[p] + diff.x, PANEL_Y + diff.y);
  G.floaters.push({
    x: PANEL_X[panel] + diff.x, y: PANEL_Y + diff.y - diff.r - 8,
    text: G.combo > 1 ? `+${points}  COMBO x${G.combo}` : `+${points}`,
    colour: '#ffd94e', until: G.t + 1.25, born: G.t,
  });
  audio.find(G.combo);
  say(`Found: ${diff.label}.`, 3.2);
  announce(`Found. ${remaining()} to find.`);
  if (remaining() === 0) completePlate();
}

function burst(x, y) {
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + Math.random() * 0.3;
    const speed = 60 + Math.random() * 150;
    G.particles.push({
      x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 40,
      born: G.t, life: 0.7 + Math.random() * 0.5,
      size: 2 + Math.random() * 3.4,
      colour: ['#ffd94e', '#fff3cc', '#7dd87d', '#ffb35c'][i % 4],
    });
  }
}

function useHint() {
  if (G.overlay || G.screen !== 'play') return;
  if (G.hintsLeft <= 0) { say('No hints left — trust your eyes, cartographer.', 2.4); return; }
  const unfound = G.activeDiffs.filter((d) => !G.found.has(d.id));
  if (!unfound.length) return;
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  G.hintsLeft -= 1;
  G.hintsUsed += 1;
  G.hintDiff = pick.id;
  G.hintUntil = G.t + 2.6;
  audio.hint();
  say('Mira glimmers where a lie is hiding…', 2.4);
}

function completePlate() {
  G.timeBonus = Math.round(G.timeLeft) * 5;
  G.score += G.timeBonus;
  let stars = 3;
  if (G.mistakes >= 3 || G.hintsUsed >= 2) stars -= 1;
  if (G.timeLeft < G.timeTotal * 0.22 || G.mistakes >= 6) stars -= 1;
  G.completeStars = Math.max(1, stars);
  const key = `${scene().id}:${G.difficulty.id}`;
  save.stars[key] = Math.max(save.stars[key] || 0, G.completeStars);
  save.best[key] = Math.max(save.best[key] || 0, G.score);
  save.unlocked = Math.max(save.unlocked, Math.min(SCENES.length, G.sceneIndex + 2));
  persist();
  G.message = '';
  G.overlay = 'complete';
  audio.complete();
  announce(`Plate complete. ${G.completeStars} stars.`);
}

function failPlate() {
  G.overlay = 'fail';
  audio.fail();
  announce('Time up.');
}

function nextPlate() {
  if (G.sceneIndex + 1 < SCENES.length) startPlate(G.sceneIndex + 1);
  else { G.screen = 'title'; G.overlay = null; audio.stopPad(); }
}

function toAtlas() {
  G.screen = 'title';
  G.overlay = null;
  audio.stopPad();
}

// ------------------------------------------------------------------ update
function update(dt) {
  if (SHOT) return;
  G.t += dt;
  if (G.screen === 'play' && !G.overlay) {
    G.timeLeft -= dt;
    G.elapsed += dt;
    const whole = Math.ceil(G.timeLeft);
    if (G.timeLeft <= 30 && whole !== G.lastTickSecond && G.timeLeft > 0) {
      G.lastTickSecond = whole;
      audio.tick();
    }
    if (G.timeLeft <= 0) { G.timeLeft = 0; failPlate(); }
  }
  G.particles = G.particles.filter((p) => G.t - p.born < p.life);
  for (const p of G.particles) {
    const age = dt;
    p.x += p.vx * age; p.y += p.vy * age;
    p.vy += 260 * age;
    p.vx *= 0.985;
  }
  G.floaters = G.floaters.filter((f) => G.t < f.until);
}

// ----------------------------------------------------------------- drawing
function addButton(id, rect, label, action, opts = {}) {
  G.buttons.push({ id, ...rect, action, disabled: !!opts.disabled });
  drawButton(ctx, rect, label, { hover: G.hoverId === id, ...opts });
}

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function drawPlay() {
  drawBackground(ctx, G.t);
  renderPanels();

  // time-pressure bar across the very top
  const frac = Math.max(0, G.timeLeft / G.timeTotal);
  ctx.fillStyle = 'rgba(246,236,212,0.14)';
  ctx.fillRect(0, 0, VIEW_W, 8);
  const urgent = G.timeLeft <= 30;
  ctx.fillStyle = urgent ? (Math.sin(G.t * 8) > 0 ? '#ff5a5a' : '#c93a3a') : frac > 0.45 ? '#7dd87d' : '#ffb35c';
  ctx.fillRect(0, 0, VIEW_W * frac, 8);

  // header: plate name left, counter centre, score + clock right
  bodyText(ctx, `${scene().plate}  ·  ${G.difficulty.name}`, 38, 34, 16, THEME.brass, 'left');
  titleText(ctx, scene().title, 38, 68, 31, THEME.parchment, 'left');
  bodyText(ctx, 'The true plate', PANEL_X[0] + PANEL_W / 2, 104, 15, 'rgba(244,232,208,0.75)');
  bodyText(ctx, 'The twin that lies', PANEL_X[1] + PANEL_W / 2, 104, 15, 'rgba(244,232,208,0.75)');
  drawCounter(ctx, 640, 58, remaining(), G.activeDiffs.length);
  bodyText(ctx, 'SCORE', 1244, 32, 15, THEME.brass, 'right');
  titleText(ctx, String(G.score), 1244, 62, 32, THEME.parchment, 'right');
  const clockColour = urgent ? '#ff8a8a' : THEME.parchment;
  bodyText(ctx, 'TIME', 1096, 32, 15, THEME.brass, 'right');
  titleText(ctx, formatTime(G.timeLeft), 1096, 62, 32, clockColour, 'right');
  if (G.combo > 1 && G.t <= G.comboUntil) {
    bodyText(ctx, 'combo', 640, 480, 12, '#ffd94e');
    titleText(ctx, `x${G.combo}`, 640, 502, 25, '#ffd94e');
  }

  // panels (with a shake on a wrong mark)
  const shake = G.t < G.shakeUntil ? Math.sin(G.t * 90) * 5 * (G.shakeUntil - G.t) : 0;
  for (let panel = 0; panel < 2; panel++) {
    const x = PANEL_X[panel] + shake;
    panelFrame(ctx, x, PANEL_Y, PANEL_W, PANEL_H, null);
    ctx.save();
    roundRectPath(ctx, x, PANEL_Y, PANEL_W, PANEL_H, 7);
    ctx.clip();
    ctx.drawImage(panelCanvases[panel], x, PANEL_Y);
    // hint glimmer on both panels
    if (G.hintDiff && G.t < G.hintUntil) {
      const diff = G.activeDiffs.find((d) => d.id === G.hintDiff);
      if (diff && !G.found.has(diff.id)) {
        const pulse = 0.5 + 0.5 * Math.sin(G.t * 7);
        for (let ring = 0; ring < 3; ring++) {
          ctx.beginPath();
          ctx.arc(x + diff.x, PANEL_Y + diff.y, diff.r * (0.55 + ring * 0.34) + pulse * 7, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255,240,170,${0.85 - ring * 0.26})`;
          ctx.lineWidth = 3.4 - ring * 0.8;
          ctx.stroke();
        }
        for (let i = 0; i < 8; i++) {
          const a = G.t * 2.4 + (i * Math.PI) / 4;
          const sx = x + diff.x + Math.cos(a) * diff.r * 0.95;
          const sy = PANEL_Y + diff.y + Math.sin(a) * diff.r * 0.95;
          ctx.fillStyle = '#fff3cc';
          ctx.beginPath(); ctx.arc(sx, sy, 3, 0, Math.PI * 2); ctx.fill();
        }
      }
    }
    // found markers on BOTH panels
    for (const diff of G.activeDiffs) {
      if (!G.found.has(diff.id)) continue;
      const age = G.t - G.found.get(diff.id);
      const pop = age < 0.45 ? 1 + Math.sin((age / 0.45) * Math.PI) * 0.55 : 1;
      drawMarker(ctx, x + diff.x, PANEL_Y + diff.y, Math.max(26, diff.r * 0.92), pop, G.t);
    }
    // wrong-mark cross
    if (G.wrongFlash && G.wrongFlash.panel === panel && G.t < G.wrongFlash.until) {
      const { x: wx, y: wy } = G.wrongFlash;
      ctx.strokeStyle = '#ff5a5a'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x + wx - 15, PANEL_Y + wy - 15); ctx.lineTo(x + wx + 15, PANEL_Y + wy + 15);
      ctx.moveTo(x + wx + 15, PANEL_Y + wy - 15); ctx.lineTo(x + wx - 15, PANEL_Y + wy + 15);
      ctx.stroke();
      ctx.beginPath(); ctx.arc(x + wx, PANEL_Y + wy, 24, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,90,90,0.7)'; ctx.lineWidth = 3; ctx.stroke();
    }
    ctx.restore();
  }

  // centre spine
  compassRose(ctx, 640, 402, 26, 'rgba(217,168,78,0.55)', G.t * 0.15);
  bodyText(ctx, 'vs', 640, 452, 17, 'rgba(244,232,208,0.8)');

  // keyboard reticle
  if (G.reticle.visible && !G.overlay) {
    const rx = PANEL_X[G.reticle.panel] + G.reticle.x;
    const ry = PANEL_Y + G.reticle.y;
    ctx.strokeStyle = '#ffd94e'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(rx, ry, 20, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(rx - 28, ry); ctx.lineTo(rx - 10, ry);
    ctx.moveTo(rx + 10, ry); ctx.lineTo(rx + 28, ry);
    ctx.moveTo(rx, ry - 28); ctx.lineTo(rx, ry - 10);
    ctx.moveTo(rx, ry + 10); ctx.lineTo(rx, ry + 28);
    ctx.stroke();
  }

  drawLoupe();
  drawParticlesAndFloaters();

  // footer: Mira's message, then the controls
  if (G.t < G.messageUntil && G.message) {
    ctx.font = 'italic 600 21px Georgia, serif';
    ctx.fillStyle = '#f4e8d0';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(G.message, 640, 708);
  }
  const bw = 196, gap = 16, totalW = bw * 5 + gap * 4;
  let bx = (VIEW_W - totalW) / 2;
  const by = 728, bh = 44;
  addButton('hint', { x: bx, y: by, w: bw, h: bh }, `Hint  (${G.hintsLeft})`, useHint, { disabled: G.hintsLeft <= 0 });
  bx += bw + gap;
  addButton('loupe', { x: bx, y: by, w: bw, h: bh }, G.loupe ? 'Loupe: on' : 'Loupe  (L)', () => { G.loupe = !G.loupe; });
  bx += bw + gap;
  addButton('pause', { x: bx, y: by, w: bw, h: bh }, 'Pause  (Esc)', () => { G.overlay = 'pause'; });
  bx += bw + gap;
  addButton('sound', { x: bx, y: by, w: bw, h: bh }, save.muted ? 'Sound: off' : 'Sound: on', toggleMute);
  bx += bw + gap;
  addButton('atlas', { x: bx, y: by, w: bw, h: bh }, 'Atlas map', toAtlas);
  bodyText(ctx, 'Click a lie on either plate · arrows + Enter also work · hold Shift for the loupe', 640, 788, 14, 'rgba(201,184,150,0.85)');
}

function drawLoupe() {
  if (!(G.loupe || G.shiftHeld) || !G.mouse.inside || G.overlay) return;
  for (let panel = 0; panel < 2; panel++) {
    const lx = G.mouse.x - PANEL_X[panel], ly = G.mouse.y - PANEL_Y;
    if (lx < 0 || lx > PANEL_W || ly < 0 || ly > PANEL_H) continue;
    const R = 98, zoom = 2.3, srcR = R / zoom;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.6)';
    ctx.shadowBlur = 22; ctx.shadowOffsetY = 8;
    ctx.beginPath(); ctx.arc(G.mouse.x, G.mouse.y, R + 7, 0, Math.PI * 2);
    ctx.fillStyle = '#3a2a18'; ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.beginPath(); ctx.arc(G.mouse.x, G.mouse.y, R, 0, Math.PI * 2); ctx.clip();
    ctx.drawImage(panelCanvases[panel], lx - srcR, ly - srcR, srcR * 2, srcR * 2,
      G.mouse.x - R, G.mouse.y - R, R * 2, R * 2);
    for (const diff of G.activeDiffs) {
      if (!G.found.has(diff.id)) continue;
      const mx = G.mouse.x + (diff.x - lx) * zoom;
      const my = G.mouse.y + (diff.y - ly) * zoom;
      if (Math.hypot(mx - G.mouse.x, my - G.mouse.y) < R + 40)
        drawMarker(ctx, mx, my, Math.max(26, diff.r * 0.92) * zoom, 1, G.t);
    }
    ctx.restore();
    ctx.beginPath(); ctx.arc(G.mouse.x, G.mouse.y, R + 3.5, 0, Math.PI * 2);
    ctx.strokeStyle = THEME.brass; ctx.lineWidth = 5; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,217,78,0.9)'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(G.mouse.x - 14, G.mouse.y); ctx.lineTo(G.mouse.x + 14, G.mouse.y);
    ctx.moveTo(G.mouse.x, G.mouse.y - 14); ctx.lineTo(G.mouse.x, G.mouse.y + 14);
    ctx.stroke();
    // handle
    ctx.strokeStyle = '#5a3d2b'; ctx.lineWidth = 13; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(G.mouse.x + R * 0.72, G.mouse.y + R * 0.72);
    ctx.lineTo(G.mouse.x + R * 1.18, G.mouse.y + R * 1.18);
    ctx.stroke();
    return;
  }
}

function drawParticlesAndFloaters() {
  for (const p of G.particles) {
    const age = (G.t - p.born) / p.life;
    ctx.globalAlpha = Math.max(0, 1 - age);
    ctx.fillStyle = p.colour;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (1 - age * 0.5), 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  for (const f of G.floaters) {
    const age = G.t - f.born;
    ctx.globalAlpha = Math.max(0, Math.min(1, (f.until - G.t) / 0.4));
    ctx.font = '700 25px Georgia, serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(28,18,8,0.85)';
    const y = f.y - age * 44;
    ctx.strokeText(f.text, f.x, y);
    ctx.fillStyle = f.colour;
    ctx.fillText(f.text, f.x, y);
  }
  ctx.globalAlpha = 1;
}

// ------------------------------------------------------------ title screen
const thumbCache = new Map();
function plateThumbnail(sceneId) {
  if (thumbCache.has(sceneId)) return thumbCache.get(sceneId);
  const c = document.createElement('canvas');
  c.width = 376; c.height = 124;
  const tctx = c.getContext('2d');
  const scale = 376 / PANEL_W;
  tctx.scale(scale, scale);
  tctx.translate(0, -150);
  paintPlate(tctx, sceneId, new Set());
  thumbCache.set(sceneId, c);
  return c;
}

function drawTitle() {
  drawBackground(ctx, G.t);
  titleText(ctx, 'THE TWIN ATLAS', 640, 72, 62, THEME.parchment);
  bodyText(ctx, 'Six fantastical plates. Each twin lies. Apprentice cartographer Mira needs your eyes.', 640, 118, 20, '#e4d6b8');
  const totalStars = Object.values(save.stars).reduce((a, b) => a + b, 0);
  bodyText(ctx, totalStars > 0 ? `★ ${totalStars} stars charted so far` : 'Choose a plate to begin the hunt', 640, 148, 17, THEME.brass);

  // difficulty selector
  const dw = 300, dgap = 18, dx0 = (VIEW_W - (dw * 3 + dgap * 2)) / 2;
  DIFFICULTIES.forEach((diff, i) => {
    const rect = { x: dx0 + i * (dw + dgap), y: 168, w: dw, h: 56 };
    const selected = G.difficulty.id === diff.id;
    G.buttons.push({
      id: `diff-${diff.id}`, ...rect,
      action: () => { G.difficulty = diff; save.difficulty = diff.id; persist(); },
    });
    roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 16);
    ctx.fillStyle = selected ? '#f2c063' : 'rgba(58,44,94,0.9)';
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffe9b0' : 'rgba(217,168,78,0.7)';
    ctx.lineWidth = selected ? 3 : 1.8;
    ctx.stroke();
    titleText(ctx, diff.name, rect.x + rect.w / 2, rect.y + 19, 21, selected ? '#3a2a10' : THEME.parchment);
    bodyText(ctx, diff.blurb, rect.x + rect.w / 2, rect.y + 42, 15, selected ? '#6e5218' : '#c9b896');
  });

  // plate cards
  const cw = 376, ch = 196, gap = 24, x0 = (VIEW_W - (cw * 3 + gap * 2)) / 2, y0 = 244;
  SCENES.forEach((s, i) => {
    const x = x0 + (i % 3) * (cw + gap);
    const y = y0 + Math.floor(i / 3) * (ch + 20);
    const locked = i + 1 > save.unlocked;
    const stars = save.stars[`${s.id}:${G.difficulty.id}`] || 0;
    G.buttons.push({ id: `plate-${i}`, x, y, w: cw, h: ch, disabled: locked, action: () => startPlate(i) });
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = G.hoverId === `plate-${i}` ? 24 : 12;
    ctx.shadowOffsetY = 6;
    roundRectPath(ctx, x, y, cw, ch, 16);
    ctx.fillStyle = '#2e2150';
    ctx.fill();
    ctx.restore();
    ctx.save();
    roundRectPath(ctx, x + 6, y + 6, cw - 12, 124, 11);
    ctx.clip();
    ctx.drawImage(plateThumbnail(s.id), x + 6, y + 6);
    if (locked) { ctx.fillStyle = 'rgba(20,14,40,0.72)'; ctx.fillRect(x, y, cw, 136); }
    ctx.restore();
    roundRectPath(ctx, x, y, cw, ch, 16);
    ctx.strokeStyle = G.hoverId === `plate-${i}` ? '#ffd94e' : 'rgba(217,168,78,0.65)';
    ctx.lineWidth = G.hoverId === `plate-${i}` ? 3.2 : 1.8;
    ctx.stroke();
    bodyText(ctx, `${s.plate.toUpperCase()}  ·  ${G.difficulty.diffs} lies`, x + 18, y + 150, 14, THEME.brass, 'left');
    titleText(ctx, s.title, x + 18, y + 176, 21, THEME.parchment, 'left');
    if (locked) {
      titleText(ctx, '🔒', x + cw / 2, y + 58, 34, THEME.parchment);
      bodyText(ctx, 'Finish the previous plate to unlock', x + cw / 2, y + 94, 16, '#e4d6b8');
    } else {
      drawStars(ctx, x + cw - 66, y + 168, stars, 12);
    }
  });

  const by = 724;
  addButton('howto', { x: 640 - 330, y: by, w: 300, h: 48 }, 'How to play', () => { G.overlay = 'howto'; });
  addButton('sound', { x: 640 + 30, y: by, w: 300, h: 48 }, save.muted ? 'Sound: off' : 'Sound: on', toggleMute);
}

// ---------------------------------------------------------------- overlays
function drawHowto() {
  const card = overlayCard(ctx, 760, 560);
  const cx = VIEW_W / 2;
  titleText(ctx, 'How to play', cx, card.y + 58, 38);
  const lines = [
    'Each plate is drawn twice. The right-hand twin lies',
    'about a few details — a missing cat, a repainted stripe,',
    'an extra gull. Click a lie on EITHER picture to mark it.',
    '',
    '•  Quick finds chain into a combo multiplier (up to x5).',
    '•  A wrong mark costs 50 points and 5 seconds.',
    '•  Hints make one hiding lie glimmer on both plates.',
    '•  Hold Shift (or press L) for Mira\'s loupe.',
    '•  Keyboard: arrows move the reticle, Tab swaps plate,',
    '    Enter marks, H hints, Esc pauses, M mutes.',
    '',
    'Finish a plate to unlock the next. Earn up to ★★★',
    'on Relaxed, Standard and Expert for every plate.',
  ];
  lines.forEach((line, i) => bodyText(ctx, line, cx, card.y + 116 + i * 30, 20, '#e4d6b8'));
  addButton('close-howto', { x: cx - 130, y: card.y + card.h - 76, w: 260, h: 50 }, 'Back to the atlas',
    () => { G.overlay = G.screen === 'play' ? 'pause' : null; }, { primary: true });
}

function drawPause() {
  const card = overlayCard(ctx, 520, 440);
  const cx = VIEW_W / 2;
  titleText(ctx, 'Paused', cx, card.y + 62, 40);
  bodyText(ctx, `${scene().title} · ${remaining()} still hiding`, cx, card.y + 104, 19, '#c9b896');
  const bw = 320, bx = cx - bw / 2;
  addButton('resume', { x: bx, y: card.y + 140, w: bw, h: 52 }, 'Resume the hunt', () => { G.overlay = null; }, { primary: true });
  addButton('restart', { x: bx, y: card.y + 208, w: bw, h: 52 }, 'Restart this plate', () => startPlate(G.sceneIndex));
  addButton('howto2', { x: bx, y: card.y + 276, w: bw, h: 52 }, 'How to play', () => { G.overlay = 'howto'; });
  addButton('quit', { x: bx, y: card.y + 344, w: bw, h: 52 }, 'Back to the atlas', toAtlas);
}

function drawComplete() {
  const card = overlayCard(ctx, 680, 540);
  const cx = VIEW_W / 2;
  titleText(ctx, 'Plate complete!', cx, card.y + 58, 42);
  bodyText(ctx, `Every lie in ${scene().title} is charted.`, cx, card.y + 98, 20, '#e4d6b8');
  drawStars(ctx, cx, card.y + 160, G.completeStars, 36);
  const rows = [
    ['Time on the hunt', formatTime(G.elapsed)],
    ['Wrong marks', String(G.mistakes)],
    ['Hints used', String(G.hintsUsed)],
    ['Time bonus', `+${G.timeBonus}`],
    ['Score', String(G.score)],
  ];
  rows.forEach(([label, value], i) => {
    const y = card.y + 226 + i * 36;
    bodyText(ctx, label, cx - 190, y, 20, '#c9b896', 'left');
    titleText(ctx, value, cx + 190, y, 22, THEME.parchment, 'right');
  });
  const bw = 200, gap = 18, x0 = cx - (bw * 3 + gap * 2) / 2, by = card.y + card.h - 82;
  const isLast = G.sceneIndex + 1 >= SCENES.length;
  addButton('next', { x: x0, y: by, w: bw, h: 52 }, isLast ? 'The atlas' : 'Next plate', nextPlate, { primary: true });
  addButton('replay', { x: x0 + bw + gap, y: by, w: bw, h: 52 }, 'Replay', () => startPlate(G.sceneIndex));
  addButton('atlas2', { x: x0 + (bw + gap) * 2, y: by, w: bw, h: 52 }, 'Atlas map', toAtlas);
}

function drawFail() {
  const card = overlayCard(ctx, 600, 430);
  const cx = VIEW_W / 2;
  titleText(ctx, 'The ink ran dry…', cx, card.y + 66, 40);
  bodyText(ctx, `${remaining()} ${remaining() === 1 ? 'lie was' : 'lies were'} still hiding in ${scene().title}.`, cx, card.y + 116, 20, '#e4d6b8');
  bodyText(ctx, 'The twin keeps its secrets — this time.', cx, card.y + 150, 19, '#c9b896');
  drawCounter(ctx, cx, card.y + 226, remaining(), G.activeDiffs.length);
  const bw = 240, gap = 18, x0 = cx - (bw * 2 + gap) / 2, by = card.y + card.h - 84;
  addButton('retry', { x: x0, y: by, w: bw, h: 52 }, 'Try again', () => startPlate(G.sceneIndex), { primary: true });
  addButton('atlas3', { x: x0 + bw + gap, y: by, w: bw, h: 52 }, 'Atlas map', toAtlas);
}

function draw() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  G.buttons = [];
  if (G.screen === 'title') drawTitle();
  else drawPlay();
  if (G.overlay === 'howto') drawHowto();
  else if (G.overlay === 'pause') drawPause();
  else if (G.overlay === 'complete') drawComplete();
  else if (G.overlay === 'fail') drawFail();
}

// ------------------------------------------------------- screenshot staging
function stageShot(name) {
  G.t = 12;
  if (name.startsWith('plate')) {           // ?shot=plate0..5: expert, untouched
    G.difficulty = DIFFICULTIES[2];
    startPlate(Math.min(5, Math.max(0, Number(name.slice(5)) || 0)));
    G.message = '';
    return;
  }
  if (name === 'title') {
    save.unlocked = 4;
    save.stars = { 'port:standard': 3, 'post:standard': 2, 'desert:standard': 3 };
    G.difficulty = DIFFICULTIES[1];
    G.screen = 'title';
    return;
  }
  if (name === 'cover') {
    G.difficulty = DIFFICULTIES[1];
    startPlate(0);
    ['cat', 'lamp', 'airship', 'sail'].forEach((id, i) => G.found.set(id, 8 + i * 1.15));
    G.score = 1450; G.combo = 3; G.comboUntil = 99;
    G.timeLeft = 167; G.elapsed = 103;
    burst(PANEL_X[0] + 318, PANEL_Y + 408);
    burst(PANEL_X[1] + 318, PANEL_Y + 408);
    G.particles.forEach((p) => { p.born = G.t - 0.22; });
    G.floaters.push({ x: PANEL_X[1] + 318, y: PANEL_Y + 356, text: '+300  COMBO x3', colour: '#ffd94e', until: 99, born: G.t - 0.25 });
    say('Found: The sail emblem is a crescent now.', 99);
    return;
  }
  if (name === 'play') {
    G.difficulty = DIFFICULTIES[1];
    startPlate(5);
    ['balloon', 'owlhat', 'bird'].forEach((id, i) => G.found.set(id, 8 + i * 1.2));
    G.score = 900; G.combo = 2; G.comboUntil = 99;
    G.timeLeft = 142; G.elapsed = 128; G.hintsLeft = 2; G.hintsUsed = 1;
    G.hintDiff = 'bunting'; G.hintUntil = 99;
    G.loupe = true;
    G.mouse = { x: PANEL_X[1] + 180, y: PANEL_Y + 398, inside: true };
    say('Mira glimmers where a lie is hiding…', 99);
    return;
  }
  if (name === 'complete') {
    G.difficulty = DIFFICULTIES[1];
    startPlate(2);
    G.activeDiffs.forEach((d, i) => G.found.set(d.id, 6 + i * 0.6));
    G.score = 2650; G.timeBonus = 640; G.completeStars = 3;
    G.elapsed = 142; G.mistakes = 1; G.hintsUsed = 0; G.timeLeft = 128;
    G.overlay = 'complete';
  }
}

// -------------------------------------------------------------------- loop
function resize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const scale = Math.min(window.innerWidth / VIEW_W, window.innerHeight / VIEW_H);
  canvas.style.width = `${Math.floor(VIEW_W * scale)}px`;
  canvas.style.height = `${Math.floor(VIEW_H * scale)}px`;
  canvas.width = VIEW_W * dpr;
  canvas.height = VIEW_H * dpr;
}
window.addEventListener('resize', resize);
resize();

if (SHOT) stageShot(SHOT);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  update(dt);
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
