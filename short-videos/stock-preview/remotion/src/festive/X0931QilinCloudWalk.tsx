// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });



const draw = (c, t) => {
const K = '#33202a'; st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, W, H, '#fdfbf2', '#f6f1e2', '#e9e1cb')); pl(g, [[260, 0], [520, 0], [140, 1080], [-120, 1080]], 'rgba(255,255,255,.7)'); for (const y of [34, 1006]) { re(g, 0, y, W, 40, '#2f8a6a'); for (let i = 0; i < 40; i++) { ci(g, 24 + i * 48, y + 20, 13, i % 2 ? '#e9b93c' : '#c9402f', K, 3); } ln(g, 0, y, W, y, K, 4); ln(g, 0, y + 40, W, y + 40, K, 4); } });
for (const [x, y, s, f, d] of [[0, 220, 0.9, '#e9b93c', 1], [0.35, 330, 0.7, '#7a4f8f', -1], [0.66, 180, 1, '#4f9a7c', 1]]) { const q = fr(x - t); ruyi(c, -260 + q * 2440, y, s, f, K, 4, d); } for (let i = 0; i < 9; i++) { const q = fr(i / 9 - t * 2), x = -240 + q * 2400; ruyi(c, x, 900 + 26 * (i % 2), 1.35, ['#4f9a7c', '#f2dfa0', '#c9402f'][i % 3], K, 5, i % 2 ? 1 : -1); }
const g0 = t * 4, leg = (x, y, p, f, back) => { const q = fr(g0 + p), st2 = q < 0.6, u = st2 ? q / 0.6 : (q - 0.6) / 0.4, sx = st2 ? mx(64, -64, u) : mx(-64, 64, sm(0, 1, u)), up = st2 ? 0 : Math.sin(u * Math.PI) * 52, fx = x + sx, fy = 846 - up, kx = x + sx * 0.3 + (back ? -28 : 20), ky = mx(y, fy, 0.5) - up * 0.3; const P = [[x, y], [kx, ky], [fx - 4, fy - 30]]; cu(c, P, null, K, 53); cu(c, P, null, f, 45); for (let e = 0; e < 4; e++) { const k = e / 4; ci(c, mx(x, kx, k), mx(y, ky, k), 12, null, 'rgba(51,32,42,.55)', 2.5); } pa(c, `M${fx - 26} ${fy} L${fx - 18} ${fy - 34} L${fx + 18} ${fy - 34} L${fx + 30} ${fy} Z`, '#5b3a2a', K, 4); for (let e = 0; e < 3; e++) cu(c, [[kx - 14, ky + 4], [kx - 46 - e * 7, ky - 8 - e * 15 + 7 * wave(t, 4, e * 0.1)], [kx - 66 - e * 9, ky - 34 - e * 17]], null, ['#e9b93c', '#e2702e', '#c9402f'][e], 8); };
const bob = 9 * Math.sin(TAU * 8 * t); c.save(); c.translate(-40, bob); leg(770, 640, 0.5, '#3a7c66', 1); leg(1180, 640, 0, '#3a7c66', 0);
for (let i = 0; i < 9; i++) { const a = Math.PI + 0.5 - i * 0.17, L = 210 + 60 * hs(i, 1), q = (k) => [700 + Math.cos(a + 0.5 * k) * L * k + 12 * k * Math.sin(k * 6 - TAU * 3 * t + i), 540 + Math.sin(a + 0.5 * k) * L * k * 0.9 + 16 * k * Math.sin(k * 5 - TAU * 3 * t + i)], P = [0, 0.25, 0.5, 0.75, 1].map(q); cu(c, P, null, K, 25 - i % 3 * 3); cu(c, P, null, ['#e9b93c', '#e2702e', '#c9402f'][i % 3], 18 - i % 3 * 3); }
const bd = () => { c.beginPath(); c.moveTo(690, 560); c.bezierCurveTo(690, 430, 900, 480, 1010, 470); c.bezierCurveTo(1120, 450, 1230, 420, 1260, 520); c.bezierCurveTo(1290, 640, 1200, 700, 1120, 690); c.bezierCurveTo(1000, 670, 900, 700, 790, 710); c.bezierCurveTo(700, 700, 680, 640, 690, 560); c.closePath(); }; bd(); fs(c, '#4f9a7c', K, 7); c.save(); c.clip(); for (let j = 0; j < 9; j++) for (let i = 0; i < 19; i++) { const x = 680 + i * 34 + (j % 2) * 17, y = 440 + j * 29; ci(c, x, y, 20, j % 3 === 0 ? '#5faf8c' : '#43886c', K, 2.6); ci(c, x, y + 3, 5, '#e9d27a'); } pa(c, 'M690 660 Q960 640 1230 640 L1230 740 L690 740 Z', '#f2dfa0', K, 4); for (let i = 0; i < 16; i++) cu(c, [[700 + i * 36, 640], [706 + i * 36, 670], [698 + i * 36, 710]], null, K, 2.5); c.restore(); for (let i = 0; i < 12; i++) { const x = 720 + i * 46, y = 476 - 20 * Math.sin(i * 0.4) + (i < 2 ? 26 : 0), w = 9 * wave(t, 4, i * 0.09); pa(c, `M${x - 20} ${y + 16} Q${x - 26} ${y - 26} ${x - 32 + w} ${y - 54} Q${x + 12} ${y - 30} ${x + 22} ${y + 12} Z`, ['#e2702e', '#e9b93c', '#c9402f'][i % 3], K, 3.5); } leg(840, 650, 0, '#4f9a7c', 1); leg(1120, 650, 0.5, '#4f9a7c', 0);
c.save(); c.translate(1230, 480); c.rotate(0.05 * wave(t, 4, 0.1)); for (let i = 0; i < 11; i++) { const a = 1.9 + i * 0.25, L = 150 + 40 * hs(i, 3), P = [[20, -60], [20 + Math.cos(a) * L * 0.5, -60 + Math.sin(a) * L * 0.5 + 8 * wave(t, 3, i * 0.1)], [20 + Math.cos(a + 0.2) * L, -60 + Math.sin(a + 0.2) * L + 14 * wave(t, 3, i * 0.1 + 0.15)]]; cu(c, P, null, K, 29); cu(c, P, null, ['#7a4f8f', '#e9b93c', '#c9402f'][i % 3], 22); } pa(c, 'M-30 30 C-40 -60 10 -130 80 -140 C130 -146 150 -116 190 -110 C226 -104 232 -74 210 -60 C190 -50 170 -56 150 -44 C160 -30 180 -30 196 -32 C186 -2 140 10 100 0 C80 30 40 70 0 70 Z', '#5faf8c', K, 7); pa(c, 'M70 -140 C60 -200 90 -240 126 -262 C116 -216 120 -180 108 -140 Z', '#e9b93c', K, 5); for (let i = 0; i < 4; i++) ln(c, 76 + i * 5, -166 - i * 22, 112 + i * 2, -164 - i * 22, K, 3); pa(c, 'M36 -120 C10 -150 -20 -150 -36 -130 C-16 -110 10 -96 36 -100 Z', '#f2dfa0', K, 4); ci(c, 112, -96, 17, '#fff', K, 4); ci(c, 117, -95, 8.5 * (1 - 0.9 * pulse(t, 0.6, 0.01)) + 0.5, K); cu(c, [[88, -118], [112, -128], [136, -114]], null, K, 7); ci(c, 204, -88, 6, K); for (const x of [158, 176]) pl(c, [[x, -46], [x + 7, -32], [x + 13, -48]], '#fff', K, 2); for (let i = 0; i < 2; i++) { const p = []; for (let q = 0; q <= 9; q++) p.push([196 + q * 11, -70 + i * 10 + 15 * Math.sin(q * 0.5 - TAU * 2 * t + i) * (q / 9)]); cu(c, p, null, i ? '#c9402f' : K, 5); } for (let i = 0; i < 5; i++) cu(c, [[90 + i * 14, 2], [84 + i * 14, 30], [72 + i * 13 + 6 * wave(t, 3, i * 0.1), 56]], null, '#c9402f', 7); c.restore(); c.restore();
};

/** Qilin bersisik berjalan atas awan dengan surai berapi, gaya porselin lima warna. */
export const X0931QilinCloudWalk: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
