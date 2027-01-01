// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const rn = (s, n, fn) => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => fn(r, i)); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };

const RA = rn(5, 19, (r, i) => ({a: Math.PI * (1.06 + 0.88 * (i / 18)), l: 110 + r() * 190, p: r(), k: 1 + Math.floor(r() * 2), h: r()}));
const PE = rn(9, 46, (r) => [r(), r(), r(), 1 + Math.floor(r() * 2), r()]);

const draw = (c, t) => {
st(c, 'bg', (g) => {
  re(g, 0, 0, W, H, lg(g, 0, 150, 0, 950, '#cfe9e2', '#eef6e2', '#b9d8a8'));
  ci(g, 1080, 370, 90, 'rgba(255,255,240,.9)');
  for (let j = 0; j < 4; j++) { const p = []; for (let x = 500; x <= 1440; x += 20) p.push([x, 560 + j * 45 - 70 * Math.sin(x * 0.006 + j * 2) - 25 * Math.sin(x * 0.017 + j)]); pl(g, [...p, [1440, 1000], [500, 1000]], mc('#b7d9d2', '#4f9277', j / 3)); }
  pl(g, [[905, 660], [1000, 660], [1210, 980], [700, 980]], '#efe6cf');
  for (let i = 0; i < 9; i++) { const k = (i / 9) ** 1.7; ln(g, 905 - 205 * k, 660 + 320 * k, 1000 + 210 * k, 660 + 320 * k, '#cfc3a4', 2 + 4 * k); }
  for (const [x, y, s] of [[700, 800, 1.1], [790, 830, 0.7], [1215, 810, 0.9]]) { pl(g, [[x - 90 * s, y + 60 * s], [x - 60 * s, y - 60 * s], [x - 10 * s, y - 120 * s], [x + 30 * s, y - 40 * s], [x + 80 * s, y + 60 * s]], '#8ba39b'); pl(g, [[x - 10 * s, y - 120 * s], [x + 30 * s, y - 40 * s], [x + 80 * s, y + 60 * s], [x + 5 * s, y + 60 * s]], '#6b857f'); }
  for (let i = 0; i < 60; i++) { const x = 600 + i * 12.4; ln(g, x, 985, x + 14 * Math.sin(i * 3), 900 - 40 * hs(i, 2), ['#3f8a62', '#5fa873', '#2f7355'][i % 3], 5); }
});
for (const [x, y, s, k, p] of PE) { const q = fr(y + k * t), px = 640 + x * 640 + 50 * wave(t, k, p), py = 180 + q * 800; el(c, px, py, 11 * (0.5 + s * 0.6), 6, TAU * (p + k * t), ['#b58ad8', '#d6b6ee', '#8f63c4'][Math.floor(p * 3)]); }
st(c, 'wall', (g) => {
  g.beginPath(); g.rect(0, 0, W, H); g.arc(960, 560, 380, 0, TAU, true); g.fillStyle = lg(g, 0, 0, W, H, '#fffdf7', '#f4eee2', '#e3dbcc'); g.fill();
  spk(g, 9000, 3, '#9c8f78', 0.14, 2.4);
  g.beginPath(); g.arc(960, 560, 404, 0, TAU); g.strokeStyle = '#8d9a96'; g.lineWidth = 46; g.stroke();
  g.beginPath(); g.arc(960, 560, 426, 0, TAU); g.strokeStyle = '#6a7875'; g.lineWidth = 5; g.stroke();
  for (let i = 0; i < 28; i++) { const a = (i / 28) * TAU; ln(g, 960 + Math.cos(a) * 383, 560 + Math.sin(a) * 383, 960 + Math.cos(a) * 426, 560 + Math.sin(a) * 426, '#6a7875', 3); }
  re(g, 0, 985, W, 95, lg(g, 0, 985, 0, 1080, '#b9b3a3', '#8f8a7c')); re(g, 0, 976, W, 12, '#d6d0c0');
  g.lineWidth = 15; g.strokeStyle = '#5b4433'; g.beginPath(); g.moveTo(480, 985); g.bezierCurveTo(430, 760, 500, 520, 560, 330); g.bezierCurveTo(660, 90, 1180, 40, 1390, 350); g.stroke();
  g.lineWidth = 8; g.beginPath(); g.moveTo(500, 985); g.bezierCurveTo(560, 720, 440, 560, 580, 310); g.bezierCurveTo(700, 150, 1150, 90, 1420, 420); g.stroke();
});
for (let i = 0; i < 90; i++) { const a = Math.PI * (1.02 + 0.95 * hs(i, 1)), R = 420 + 60 * hs(i, 2), s = wave(t, 1, hs(i, 3)) * 0.14; tr(c, 960 + Math.cos(a) * R, 560 + Math.sin(a) * R * 1.08, a + 1 + hs(i, 4) * 2 + s, 1, 1, () => el(c, 22, 0, 26, 9, 0, ['#5c9a5b', '#82b866', '#3f7d4f'][i % 3])); }
for (const q of RA) { const x0 = 960 + Math.cos(q.a) * 432, y0 = 560 + Math.sin(q.a) * 455, n = Math.floor(q.l / 11); for (let i = n; i >= 0; i--) { const k = i / n, sw = (wave(t, q.k, q.p) * 34 + 12 * wave(t, 2, q.p + k * 0.4)) * k * k, w = 27 * (1 - k * 0.8), y = y0 + k * q.l; for (let j = -1; j <= 1; j++) ci(c, x0 + sw + j * w * 0.8 + 5 * hs(i, j), y + 6 * hs(j, i), 11.5 * (1 - 0.55 * k), mc(['#c9a5e6', '#a377d1', '#e4cdf5'][(i + j + 3) % 3], '#6a41a8', k * 0.75)); } }
};

/** Pintu bulat dililit wisteria: tandan bunga berayun, kelopak gugur dalam taman. */
export const X0801WisteriaRoundDoor: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
