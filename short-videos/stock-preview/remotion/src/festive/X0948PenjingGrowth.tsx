// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hd = (t, a, b, d, e) => sm(a, b, t) * (1 - sm(d, e, t));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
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
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };

const TR0 = (() => { const r = mulberry32(44), S = [], L = []; const go = (x, y, a, n, w, t0, d) => { const P = [[x, y]]; let A = a; for (let i = 0; i < n; i++) { A += d === 0 ? [0.5, 0.42, 0.1, -0.5, -0.62, -0.3, 0.3, 0.5, 0.4, -0.1, -0.4][i % 11] * 0.62 : (r() - 0.5) * 0.5 + (d > 0 ? -0.02 : 0); const l = d === 0 ? 52 : 34; x += Math.cos(A) * l; y += Math.sin(A) * l; P.push([x, y]); } S.push({P, w, t0, t1: t0 + n * (d === 0 ? 0.03 : 0.026), d}); return P; }; const T = go(900, 850, -1.25, 11, 74, 0, 0); for (const [i, a, n] of [[4, 2.95, 9], [5, -0.25, 9], [7, 3.3, 7], [8, -0.1, 8], [10, -2.2, 4], [11, -0.9, 4]]) { const B = go(T[i][0], T[i][1], a, n, 24 - i, 0.03 * i, 1); for (let q = 2; q <= n; q++) { const m = 7; for (let e = 0; e < m; e++) L.push({x: B[q][0] + 84 * (r() - 0.5), y: B[q][1] - 26 * r() + 6, a: -1.57 + 2.4 * (r() - 0.5), s: 20 + 17 * r(), t0: 0.03 * i + 0.026 * q + 0.03 + 0.05 * r(), k: Math.floor(r() * 4), p: r()}); } } return {S, L}; })();

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, W, H, '#f6ead8', '#f9f3e6', '#ecdcc2')); ci(g, 960, 470, 380, '#f3d9b8'); re(g, 0, 930, W, 150, lg(g, 0, 930, 0, 1080, '#c98f6a', '#a66e4c')); }); shad(c, 970, 965, 480, 26, '80,40,20', 0.5);
const G = 0.66 * (1 - hd(fr(t + 0.5), 0.0, 0.36, 0.6, 1)) ; const gw = mx(0.17, 0.66, sm(0, 1, 1 - Math.abs(2 * fr(t + 0.0) - 1))) ; const g0 = mx(0.13, 0.62, 0.5 + 0.5 * Math.cos(TAU * t)), sw = (y) => 0.006 * (850 - y) * wave(t, 2) * 1.6;
for (const s of TR0.S.slice().sort((a, b) => b.d - a.d)) { const k = cl((g0 - s.t0) / (s.t1 - s.t0)), n = s.P.length - 1, m = k * n; if (k <= 0) continue; const Q = []; for (let i = 0; i <= Math.floor(m); i++) Q.push(s.P[i]); const f = m - Math.floor(m), a = s.P[Math.floor(m)], b = s.P[Math.min(n, Math.floor(m) + 1)]; Q.push([mx(a[0], b[0], f), mx(a[1], b[1], f)]); const Z = Q.length, P = Q.map(([x, y]) => [x + sw(y), y]); for (let i = 1; i < Z; i++) { const u = i / Math.max(1, n), w = s.w * (1 - 0.74 * u) * (0.35 + 0.65 * sm(0, 0.5, k)) * Math.min(1, (Z - i) * 0.5 + 0.2); ln(c, ...P[i - 1], ...P[i], '#6b4632', w); } for (let i = 1; i < Z; i++) { const u = i / Math.max(1, n), w = s.w * (1 - 0.74 * u) * (0.35 + 0.65 * sm(0, 0.5, k)) * Math.min(1, (Z - i) * 0.5 + 0.2); ln(c, P[i - 1][0] - w * 0.2, P[i - 1][1] - w * 0.06, P[i][0] - w * 0.2, P[i][1] - w * 0.06, '#9c6e4e', w * 0.34); } }
for (const l of TR0.L) { const k = sm(l.t0, l.t0 + 0.13, g0); if (k < 0.02) continue; tr(c, l.x + sw(l.y), l.y, l.a + 0.09 * wave(t, 2, l.p) + (1 - k) * 0.9, k, k, () => { const f = ['#3f8a4a', '#5aa655', '#7cc065', '#2f7444'][l.k]; pa(c, `M0 0 Q${l.s * 0.45} ${-l.s * 0.5} ${l.s} 0 Q${l.s * 0.45} ${l.s * 0.5} 0 0`, f); pa(c, `M0 0 Q${l.s * 0.45} ${-l.s * 0.5} ${l.s} 0 Z`, 'rgba(255,255,255,.17)'); }); }
st(c, 'pot', (g) => { for (let i = 0; i < 260; i++) { const a = hs(i, 1) * 2 - 1, x = 960 + a * 300, y = 866 - 30 * (1 - a * a) * hs(i, 2) + 6; ci(g, x, y, 7 + 9 * hs(i, 3), ['#6fa04e', '#8cb863', '#557f3e'][i % 3]); } pl(g, [[620, 868], [1300, 868], [1250, 950], [670, 950]], lg(g, 620, 0, 1300, 0, '#3f8a9a', '#2a6878', '#184452')); rr(g, 604, 856, 712, 24, 10, lg(g, 604, 0, 1316, 0, '#63b0bd', '#3f8a9a', '#225868')); for (const x of [716, 1146]) rr(g, x, 946, 62, 19, 6, '#184452'); for (let i = 0; i < 6; i++) ruyi(g, 720 + i * 96, 922, 0.25, 'rgba(255,255,255,.28)', '#225868', 2); rr(g, 640, 884, 200, 8, 4, 'rgba(255,255,255,.35)'); });
for (let i = 0; i < 12; i++) { const q = fr(hs(i, 31) + t); op(c, 0.8 * Math.sin(q * Math.PI), () => ci(c, 560 + 820 * hs(i, 32) + 30 * wave(t, 1, hs(i, 33)), 860 - 680 * q, 3 + 4 * hs(i, 34), '#f0b86a')); }
};

/** Batang bonsai berliku tumbuh dalam dulang, daun berkembang dan menguncup. */
export const X0948PenjingGrowth: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
