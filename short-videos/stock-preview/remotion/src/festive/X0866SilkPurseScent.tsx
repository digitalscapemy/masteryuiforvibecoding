// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 960, 420, 1300, '#fde6cf', '#f5c8a8', '#d98f78')); for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(960, 480, 240 + i * 92, 0, TAU); g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 3; g.stroke(); } spk(g, 6000, 2, '#7a3a24', 0.1, 2); });
const A = 0.24 * wave(t, 2), th = (o) => 0.24 * wave(t, 2, -o);
for (let i = 0; i < 110; i++) { const q = fr(hs(i, 1) + t * (1 + (i % 2))), a0 = 0.24 * Math.sin(TAU * 2 * (t - q * 0.16)), sx = 960 - Math.sin(a0) * 520, x = sx + (hs(i, 2) - 0.5) * (120 + 520 * q) + 60 * Math.sin(q * 7 + i), y = 560 + q * 430 - 250 * q * hs(i, 3) * 2; op(c, Math.sin(q * Math.PI) * 0.9, () => i % 5 ? ci(c, x, y, 2 + 4 * hs(i, 4), ['#f4b83c', '#fbe39a', '#d9822c'][i % 3]) : el(c, x, y, 13, 5, q * 9 + i, ['#6fa86a', '#8d6a3c'][i % 2])); }
const purse = (sdw) => { c.save(); c.translate(960 + (sdw ? 46 : 0), 40 + (sdw ? 34 : 0)); c.rotate(A); if (sdw) { c.fillStyle = 'rgba(120,50,30,.2)'; c.beginPath(); c.arc(0, 330, 118, 0, TAU); c.arc(0, 530, 186, 0, TAU); c.fill(); c.restore(); return; }
  for (const s of [-1, 1]) cu(c, [[0, -60], [s * 10, 80], [s * 26, 170], [s * 6, 218]], null, '#b8242c', 10); for (let i = 0; i < 4; i++) { ci(c, 0, 40 + i * 36, i % 2 ? 15 : 19, rg(c, -5, 34 + i * 36, 22, '#fff', i % 2 ? '#f0b03c' : '#3aa596', i % 2 ? '#8d5a14' : '#14524a')); }
  const body = () => { c.beginPath(); c.moveTo(-34, 214); c.bezierCurveTo(-150, 226, -150, 390, -74, 412); c.bezierCurveTo(-230, 440, -236, 704, 0, 716); c.bezierCurveTo(236, 704, 230, 440, 74, 412); c.bezierCurveTo(150, 390, 150, 226, 34, 214); c.closePath(); }; c.save(); c.shadowColor = 'rgba(90,30,20,.45)'; c.shadowBlur = 30; c.shadowOffsetY = 22; body(); c.fillStyle = '#1b7f78'; c.fill(); c.restore(); body(); c.fillStyle = rg(c, -70, 440, 420, '#5cc7b8', '#1f8f86', '#0f4f52'); c.fill(); c.save(); c.clip(); for (let y = 210; y < 720; y += 5) ln(c, -240, y, 240, y + 12, 'rgba(255,255,255,.055)', 2); el(c, -70, 300, 34, 62, 0.4, 'rgba(255,255,255,.16)'); el(c, -110, 530, 42, 92, 0.3, 'rgba(255,255,255,.13)');
  const pet = (x, y, r, n, f1, f2, ro) => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU + ro; c.save(); c.translate(x, y); c.rotate(a); for (let q = -5; q <= 5; q++) { const u = q / 5; ln(c, r * 0.22, u * r * 0.1, r * (1 - 0.22 * u * u), u * r * 0.33, mc(f1, f2, Math.abs(u)), r * 0.062); } c.restore(); } for (let i = 0; i < 12; i++) ci(c, x + Math.cos(i * 2.4) * Math.sqrt(i) * r * 0.055, y + Math.sin(i * 2.4) * Math.sqrt(i) * r * 0.055, r * 0.055, '#ffe08a'); }; for (const [x, y, a] of [[-96, 640, 2.4], [112, 620, 0.5], [-116, 500, 3.5], [108, 480, -0.5], [-50, 290, 3.6], [56, 300, 0]]) { c.save(); c.translate(x, y); c.rotate(a); for (let q = 0; q < 15; q++) { const k = q / 14; for (const s of [-1, 1]) ln(c, k * 62, 0, k * 62 + 15, s * 20 * Math.sin(Math.PI * (0.1 + k * 0.85)), s > 0 ? '#a6d96a' : '#6cb454', 4.4); } c.restore(); } pet(0, 560, 112, 8, '#ff8a78', '#d8263a', 0.2); pet(0, 322, 66, 6, '#ffd6de', '#f0788c', 0); cu(c, [[-160, 452], [-60, 434], [0, 462], [60, 434], [160, 452]], null, '#f6cf6a', 6); c.restore(); body(); c.strokeStyle = '#8d5a14'; c.lineWidth = 15; c.stroke(); c.strokeStyle = '#f2c04c'; c.lineWidth = 9; c.stroke(); c.save(); c.setLineDash([3, 11]); c.strokeStyle = '#fff3c0'; c.lineWidth = 4; c.stroke(); c.restore(); rr(c, -92, 398, 184, 24, 12, '#d8263a'); for (const s of [-1, 1]) { el(c, s * 64, 436, 46, 19, s * 0.5, '#d8263a', '#9c1626', 3); ln(c, s * 20, 420, s * 50, 490, '#d8263a', 8); } ci(c, 0, 411, 18, '#f2c04c');
  for (const [x, l] of [[-84, 0.9], [0, 1.15], [84, 0.9]]) { const y0 = x ? 690 : 716, dA = th(0.07) - A; c.save(); c.translate(x, y0); c.rotate(dA * 1.5); ln(c, 0, 0, 0, 26, '#b8242c', 6); ci(c, 0, 34, 14, rg(c, -4, 30, 17, '#fff', '#3aa596', '#14524a')); rr(c, -14, 46, 28, 22, 5, '#f2c04c'); for (let i = -7; i <= 7; i++) cu(c, [[i * 1.7, 66], [i * 2.6, 100 * l], [i * 3.4 + 9 * wave(t, 2, -0.16 + i * 0.006), 66 + 105 * l]], null, ['#d8263a', '#f0525a', '#a81a2c'][(i + 9) % 3], 3.6); c.restore(); } c.restore(); };
purse(1); purse(0);
};

/** Uncang wangi sulam berbentuk labu berayun melepaskan serbuk herba. */
export const X0866SilkPurseScent: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
