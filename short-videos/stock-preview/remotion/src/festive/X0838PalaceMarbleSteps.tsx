// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });
/** Bumbung melengkung dengan hujung cucur naik. */
const roof = (c, x, y, w, h, lift, top, f, s, lw) => { const a = w / 2, b = (w * top) / 2; c.beginPath(); c.moveTo(x - a, y - lift); c.quadraticCurveTo(x - a * 0.62, y - h * 0.12, x - b, y - h); c.lineTo(x + b, y - h); c.quadraticCurveTo(x + a * 0.62, y - h * 0.12, x + a, y - lift); c.quadraticCurveTo(x + a * 0.7, y + h * 0.06, x, y + h * 0.06); c.quadraticCurveTo(x - a * 0.7, y + h * 0.06, x - a, y - lift); c.closePath(); fs(c, f, s, lw); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, '#e8543a'); re(g, 0, 0, W, 640, lg(g, 0, 0, 0, 640, '#d93a2b', '#f0764a', '#f9b36a')); ci(g, 960, 400, 330, '#fbd48a'); });
for (let i = 0; i < 7; i++) { const a = TAU * (t + i * 0.022), x = 960 + 640 * Math.cos(a), y = 250 + 95 * Math.sin(a) + i * 4, f = 13 * wave(t, 8, i * 0.13), s = 1 + 0.35 * Math.sin(a); if (Math.sin(a) < 0) cu(c, [[x - 26 * s, y - 7 - f], [x - 9 * s, y - 8], [x, y + 2], [x + 9 * s, y - 8], [x + 26 * s, y - 7 - f]], null, '#6b1220', 5); }
st(c, 'hall', (g) => {
  const R = (x, y, w, h, f) => re(g, x, y, w, h, f);
  for (let j = 0; j < 3; j++) { const w = 1240 + j * 250, y = 612 + j * 56; R(960 - w / 2, y, w, 58, j % 2 ? '#f6ead8' : '#fff7e8'); R(960 - w / 2, y + 46, w, 12, '#e0c6a8'); for (let i = 0; i < w / 34; i++) { rr(g, 960 - w / 2 + 6 + i * 34, y - 26, 12, 30, 5, '#fff7e8'); } R(960 - w / 2, y - 14, w, 7, '#fff7e8'); }
  pl(g, [[800, 612], [1120, 612], [1260, 780], [660, 780]], '#f2dcc0'); for (let j = 0; j < 14; j++) { const k = j / 14, y = 612 + k * 168; ln(g, 800 - 140 * k, y, 1120 + 140 * k, y, '#d4b393', 3); } pl(g, [[915, 612], [1005, 612], [1045, 780], [875, 780]], '#fff7e8'); for (let j = 0; j < 4; j++) ruyi(g, 960, 650 + j * 38, 0.34 + j * 0.05, '#f2dcc0', '#c79a74', 3); for (const s of [-1, 1]) pl(g, [[960 + s * 160, 590], [960 + s * 172, 590], [960 + s * 314, 780], [960 + s * 292, 780]], '#fff7e8');
  R(480, 430, 960, 168, '#a51c24'); for (let i = 0; i <= 12; i++) { R(480 + i * 78.6, 430, 18, 168, '#d9382f'); R(476 + i * 78.6, 588, 26, 12, '#f6ead8'); } for (let i = 0; i < 12; i++) { const x = 504 + i * 78.6; R(x, 468, 48, 128, '#7a1420'); for (let q = 0; q < 3; q++) for (let r = 0; r < 4; r++) ci(g, x + 9 + q * 15, 480 + r * 17, 4.5, '#f2b440'); R(x, 552, 48, 36, '#8f1b26'); } R(470, 418, 980, 28, '#1f6f6a'); for (let i = 0; i < 40; i++) R(478 + i * 24.4, 424, 12, 15, '#f2b440');
  roof(g, 960, 426, 1260, 104, 50, 0.72, '#f2a72e'); R(590, 300, 740, 34, '#a51c24'); R(580, 292, 760, 18, '#1f6f6a'); for (let i = 0; i < 31; i++) R(586 + i * 24.4, 296, 12, 10, '#f2b440'); roof(g, 960, 298, 1060, 160, 58, 0.56, '#f6b83c'); g.save(); g.beginPath(); g.rect(960, 0, 960, 430); g.clip(); roof(g, 960, 298, 1060, 160, 58, 0.56, '#e2952a'); g.restore(); for (let i = -24; i <= 24; i++) ln(g, 960 + i * 12, 146, 960 + i * 19.5, 282, 'rgba(140,60,10,.25)', 4); R(650, 128, 620, 18, '#d98a22'); for (const s of [-1, 1]) { cu(g, [[960 + s * 300, 140], [960 + s * 338, 124], [960 + s * 322, 88], [960 + s * 292, 100]], null, '#d98a22', 15); for (let q = 0; q < 5; q++) ci(g, 960 + s * (400 + q * 24), 262 - q * 5 + q * 2, 7, '#d98a22'); }
  R(0, 780, W, 300, '#f4c98e'); for (let i = -14; i <= 14; i++) ln(g, 960 + i * 58, 780, 960 + i * 190, 1080, 'rgba(180,100,50,.28)', 3); for (let j = 0; j < 7; j++) ln(g, 0, 784 + j * j * 7.5, W, 784 + j * j * 7.5, 'rgba(180,100,50,.28)', 3); spk(g, 9000, 5, '#5a1510', 0.13, 2.4);
});
for (let i = 0; i < 4; i++) { const q = fr(i / 4 + t), x = -600 + q * 3120, y = 850 + i * 52; c.fillStyle = 'rgba(160,60,50,.24)'; c.beginPath(); c.ellipse(x, y, 330, 22, 0, 0, TAU); c.ellipse(x + 130, y - 14, 190, 19, 0, 0, TAU); c.ellipse(x - 150, y + 12, 200, 15, 0, 0, TAU); c.fill(); }
for (let i = 0; i < 7; i++) { const a = TAU * (t + i * 0.022), x = 960 + 640 * Math.cos(a), y = 250 + 95 * Math.sin(a) + i * 4, f = 13 * wave(t, 8, i * 0.13), s = 1 + 0.35 * Math.sin(a); if (Math.sin(a) >= 0) cu(c, [[x - 26 * s, y - 7 - f], [x - 9 * s, y - 8], [x, y + 2], [x + 9 * s, y - 8], [x + 26 * s, y - 7 - f]], null, '#6b1220', 6); }
};

/** Dewan istana atas tiga teres marmar, bayang awan dan burung berkitar. */
export const X0838PalaceMarbleSteps: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
