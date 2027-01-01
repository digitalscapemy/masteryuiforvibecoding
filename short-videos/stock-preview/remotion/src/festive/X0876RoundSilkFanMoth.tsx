// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Kanvas luar sekali lukis, saiz w x h (2x). */
const oc = (key, w, h, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = w * 2; o.height = h * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineCap = 'round'; g.lineJoin = 'round'; fn(g); memo[key] = o; } return memo[key]; };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 760, 460, 1300, '#4b6b62', '#24423f', '#0f2224')); for (let i = 0; i < 60; i++) { const x = hs(i, 1) * W, y = 1100 - 40 * hs(i, 2), l = 160 + 300 * hs(i, 3), b = (hs(i, 4) - 0.5) * 220; cu(g, [[x, y], [x + b * 0.3, y - l * 0.6], [x + b, y - l]], null, `rgba(70,120,100,${0.14 + 0.2 * hs(i, 5)})`, 7 + 8 * hs(i, 6)); } });
for (let i = 0; i < 26; i++) { const x = hs(i, 11) * W + 30 * wave(t, 1, hs(i, 12)), y = hs(i, 13) * H + 24 * wave(t, 1, hs(i, 14)), a = 0.5 + 0.5 * wave(t, 2 + (i % 2), hs(i, 15)); op(c, a, () => { ci(c, x, y, 24, rg(c, x, y, 24, 'rgba(230,240,150,.5)', 'rgba(230,240,150,0)')); ci(c, x, y, 3, '#f5f7b8'); }); }
const A = -0.12 + 0.15 * wave(t, 1), sq = 1 - 0.1 * (0.5 + 0.5 * wave(t, 1, 0.25)), FX = 800, FY = 1120; ci(c, FX + Math.sin(A) * 690, FY - Math.cos(A) * 690, 620, rg(c, FX + Math.sin(A) * 690, FY - Math.cos(A) * 690, 620, 'rgba(255,240,200,.3)', 'rgba(255,240,200,0)'));
const fan = oc('fan', 720, 1180, (g) => { g.translate(360, 340); rr(g, -13, 290, 26, 540, 12, lg(g, -13, 0, 13, 0, '#c08a5a', '#7d4a2c', '#3f2012')); ci(g, 0, 0, 312, rg(g, -40, -60, 420, 'rgba(255,252,238,.97)', 'rgba(248,238,212,.94)', 'rgba(225,205,165,.95)')); g.save(); g.beginPath(); g.arc(0, 0, 308, 0, TAU); g.clip(); for (let i = -104; i < 105; i++) { ln(g, i * 3, -310, i * 3, 310, 'rgba(160,130,80,.1)', 1); ln(g, -310, i * 3, 310, i * 3, 'rgba(160,130,80,.1)', 1); } const br = [[-310, 210], [-170, 120], [-40, 90], [110, -20], [210, -60]]; cu(g, br, null, '#6b5340', 10); cu(g, [[-40, 90], [20, 150], [130, 160]], null, '#6b5340', 7); for (let i = 0; i < 22; i++) { const u = hs(i, 1), x = -250 + u * 480, y = 170 - u * 240 + (hs(i, 2) - 0.5) * 150, a = hs(i, 3) * 3 - 1.5; g.save(); g.translate(x, y); g.rotate(a); pa(g, 'M0 0 Q28 -19 64 0 Q28 19 0 0', lg(g, 0, 0, 64, 0, '#4f8a68', '#a9cf9a')); ln(g, 2, 0, 58, 0, '#e6f2d8', 1.5); g.restore(); } for (const [x, y, r] of [[-80, 60, 74], [110, -30, 88], [60, 158, 56]]) { for (let q = 2; q > 0; q--) for (let i = 0; i < 6; i++) { const e = (i / 6) * TAU + q * 0.5 + x; g.save(); g.translate(x + Math.cos(e) * r * 0.4 * q * 0.7, y + Math.sin(e) * r * 0.4 * q * 0.7); g.rotate(e); el(g, 0, 0, r * 0.42, r * 0.33, 0, lg(g, -r * 0.4, 0, r * 0.4, 0, '#fff4f0', q > 1 ? '#f0a3b0' : '#f7c9cf'), 'rgba(180,90,105,.55)', 1.6); for (let w = -2; w < 3; w++) ln(g, -r * 0.3, w * r * 0.05, r * 0.33, w * r * 0.11, 'rgba(200,110,125,.25)', 1.2); g.restore(); } for (let i = 0; i < 12; i++) ci(g, x + Math.cos(i * 2.4) * r * 0.16, y + Math.sin(i * 2.4) * r * 0.16, 4, '#e9b848'); } g.restore(); g.beginPath(); g.arc(0, 0, 312, 0, TAU); g.lineWidth = 20; g.strokeStyle = '#5b2f1c'; g.stroke(); g.lineWidth = 9; g.strokeStyle = '#b9784a'; g.stroke(); rr(g, -20, 268, 40, 66, 10, '#d9b25a', '#7a5414', 3); });
c.save(); c.translate(FX, FY + 60); c.rotate(A); c.scale(sq, 1); c.drawImage(fan, -360, -1130, 720, 1180); c.restore(); { const bx2 = FX - Math.sin(A) * -330, by = FY + 60 - Math.cos(A) * 330; }
const moth = (x, y, s, r, p, f) => { const w = 0.35 + 0.65 * Math.abs(wave(t, 9, p)); tr(c, x, y, r, s, s, () => { for (const m of [-1, 1]) { c.save(); c.scale(m * w, 1); pa(c, 'M4 -8 C40 -70 120 -86 150 -58 C140 -20 90 6 6 8 Z', lg(c, 0, 0, 150, -50, '#fffbe8', f[0], f[1]), 'rgba(90,80,50,.5)', 2); pa(c, 'M4 6 C60 10 96 40 84 78 C88 100 74 134 60 150 C58 110 40 60 4 26 Z', lg(c, 0, 0, 80, 120, '#fffbe8', f[0], f[1]), 'rgba(90,80,50,.5)', 2); ci(c, 94, -46, 10, f[1], '#fffbe8', 3); ci(c, 60, 62, 8, f[1], '#fffbe8', 3); c.restore(); cu(c, [[m * 3, -24], [m * 18, -52], [m * 38, -58]], null, '#e9d9a8', 3); } el(c, 0, 2, 9, 32, 0, '#efe2bb'); for (let i = -1; i < 3; i++) ln(c, -7, i * 9, 7, i * 9, '#b59a5a', 2); }); };
for (let i = 0; i < 4; i++) { const a = TAU * (t + i / 4), rx = 470 + 130 * (i % 2), x = 900 + rx * Math.cos(a) + 60 * Math.sin(a * 3 + i), y = 440 + 260 * Math.sin(a) + 50 * Math.cos(a * 2 + i), dx = -rx * Math.sin(a) + 180 * Math.cos(a * 3 + i), dy = 260 * Math.cos(a) - 100 * Math.sin(a * 2 + i); moth(x, y, 0.62 + 0.2 * (i % 3), Math.atan2(dy, dx) * 0.35 + (dx > 0 ? 0.4 : -0.4), i * 0.21, [['#cfe8b8', '#7fb58a'], ['#f6d9a8', '#d99a5a'], ['#d9e6ee', '#8fb0c0'], ['#f0c6c0', '#c98a8a']][i]); }
};

/** Rama-rama malam terbang keluar dari lukisan pada kipas sutera bulat. */
export const X0876RoundSilkFanMoth: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
