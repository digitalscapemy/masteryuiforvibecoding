// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Titik contoh pada lengkung Bezier. */
const bz = (a, b, d, e, n = 24) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((q) => v * v * v * a[q] + 3 * v * v * u * b[q] + 3 * v * u * u * d[q] + u * u * u * e[q]); });



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, 620, '#4f8fb5', '#a9cbd0', '#fbe3bb')); ci(g, 420, 250, 64, '#fff8e0'); ci(g, 420, 250, 340, rg(g, 420, 250, 340, 'rgba(255,246,214,.6)', 'rgba(255,240,200,0)'));
  const D = (p, rg0, l, d) => { pl(g, [...p, [W + 20, 1100], [-20, 1100]], lg(g, 0, Math.min(...p.map((q) => q[1])), 0, 1000, ...l)); pl(g, d, rg0); }; const B = (...a) => bz(...a, 30); const r1 = [...B([-20, 560], [300, 420], [520, 330], [760, 470]), ...B([760, 470], [1000, 610], [1300, 430], [1500, 400]), ...B([1500, 400], [1700, 400], [1840, 500], [1940, 520])]; D(r1, lg(g, 700, 400, 1000, 700, '#c98a52', 'rgba(214,160,100,.0)'), ['#f6cf8f', '#e9b06a'], [...B([520, 372], [640, 470], [700, 560], [900, 690]), ...B([900, 690], [860, 560], [800, 500], [660, 410])]);
  const r2 = [...B([-20, 700], [200, 560], [420, 520], [620, 640]), ...B([620, 640], [760, 720], [1060, 690], [1240, 600]), ...B([1240, 600], [1500, 470], [1760, 560], [1940, 640])]; D(r2, lg(g, 1300, 560, 1560, 900, '#b9743f', 'rgba(201,138,82,0)'), ['#f9dca3', '#e3a862', '#c98a4c'], [...B([1420, 545], [1480, 700], [1400, 820], [1560, 1000]), ...B([1560, 1000], [1800, 1000], [1900, 800], [1940, 640]), ...B([1940, 640], [1760, 560], [1600, 490], [1420, 545])]);
  const q = mulberry32(4); for (let i = 0; i < 46; i++) { const y = 760 + i * 7.4, p = []; for (let x = -20; x <= W + 20; x += 24) p.push([x, y + 12 * Math.sin(x * 0.006 + i * 0.16) + 4 * Math.sin(x * 0.021 + i)]); cu(g, p, null, i % 2 ? 'rgba(160,94,44,.12)' : 'rgba(255,240,200,.16)', 3); } });
const LK = () => { c.beginPath(); c.moveTo(470, 850); c.bezierCurveTo(640, 1010, 1180, 1030, 1400, 820); c.bezierCurveTo(1250, 890, 1120, 905, 940, 900); c.bezierCurveTo(760, 896, 600, 890, 470, 850); c.closePath(); }; LK(); c.strokeStyle = 'rgba(150,90,40,.35)'; c.lineWidth = 32; c.stroke(); c.strokeStyle = '#7f9a5a'; c.lineWidth = 14; c.stroke(); LK(); c.fillStyle = lg(c, 0, 840, 0, 1000, '#5fb5b0', '#1f7f8a', '#0f5866'); c.fill(); c.save(); c.clip(); for (let i = 0; i < 34; i++) { const y = 866 + 120 * hs(i, 1), x = 460 + 940 * hs(i, 2) + 20 * wave(t, 1, hs(i, 3)); op(c, 0.45 + 0.4 * wave(t, 2, hs(i, 4)), () => rr(c, x, y, 40 + 90 * hs(i, 5), 3, 2, '#e9fbf4')); } for (let i = 0; i < 3; i++) { const u = fr(i / 3 + t); op(c, 1 - u, () => el(c, 930, 940, 40 + 320 * u, 5 + 38 * u, 0, null, 'rgba(230,250,244,.6)', 3)); } c.restore(); for (let i = 0; i < 84; i++) { const k = i / 83, x = mx(500, 1380, k), y = 868 + 30 * Math.sin(k * Math.PI) - 20 * k * k - 4, h = 16 + 24 * hs(i, 7), s = 7 * wave(t, 2, k * 2); cu(c, [[x, y], [x + s * 0.4, y - h * 0.6], [x + s + 7 * (hs(i, 8) - 0.5), y - h]], null, ['#5f7f42', '#86a05a', '#a9b56a'][i % 3], 3.4); }
for (const [x, y, s] of [[1230, 850, 1], [1290, 838, 0.8], [620, 858, 0.9]]) { ln(c, x, y, x + 3, y - 62 * s, '#6b4a30', 8 * s); for (let i = 0; i < 13; i++) { const a = hs(i, x) * TAU, r = 30 * s * Math.sqrt(hs(x, i)); ci(c, x + 3 + Math.cos(a) * r + 3 * wave(t, 2, hs(i, 9)), y - 78 * s + Math.sin(a) * r * 0.8, 15 * s, ['#5f8a4a', '#7fa55c', '#4a7040'][i % 3]); } }
const RD = [[...bz([-20, 560], [300, 420], [520, 330], [760, 470], 30)], [...bz([1240, 600], [1500, 470], [1760, 560], [1940, 640], 30)], [...bz([-20, 700], [200, 560], [420, 520], [620, 640], 30)]]; for (let i = 0; i < 420; i++) { const R = RD[i % 3], q = fr(hs(i, 11) + t * (2 + (i % 2))), u = cl(hs(i, 12) + 0.1 * q) * 29.9, a = Math.floor(u), p = R[a], n = R[Math.min(30, a + 1)], f = u - a, x = mx(p[0], n[0], f) + 190 * q, y = mx(p[1], n[1], f) - 42 * Math.sin(q * Math.PI * 0.8) * hs(i, 13) + 46 * q * q; op(c, Math.sin(q * Math.PI) * 0.75, () => rr(c, x, y, 9 + 26 * hs(i, 14), 1.8 + 1.6 * hs(i, 15), 1, '#fff0cc')); }
};

/** Tasik sabit di tengah gurun, pasir beralir di puncak bukit pasir. */
export const X0943CrescentSpringDunes: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
