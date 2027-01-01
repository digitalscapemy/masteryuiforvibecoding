// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
/** Garis yang melukis dirinya: potong polyline pada pecahan k. */
const dr = (c, p, k, s, w) => { if (k <= 0.002) return; let L = 0; const d = p.map((q, i) => (i ? (L += Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1])) : 0)), m = L * Math.min(1, k); c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) { if (d[i] <= m) c.lineTo(p[i][0], p[i][1]); else { const u = (m - d[i - 1]) / (d[i] - d[i - 1] || 1); c.lineTo(mx(p[i - 1][0], p[i][0], u), mx(p[i - 1][1], p[i][1], u)); break; } } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Titik contoh pada lengkung Bezier. */
const bz = (a, b, d, e, n = 24) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((q) => v * v * v * a[q] + 3 * v * v * u * b[q] + 3 * v * u * u * d[q] + u * u * u * e[q]); });
const arcP = (x, y, a, b, t0, t1, n = 30) => Array.from({length: n + 1}, (_, i) => { const q = mx(t0, t1, i / n); return [x + Math.cos(q) * a, y + Math.sin(q) * b]; });

const LN = (() => { const P = [], a = (w, ...p) => P.push([w, p]), X = 620, oc = (x, y, r, o = Math.PI / 8) => Array.from({length: 9}, (_, i) => [x + Math.cos((i / 8) * TAU + o) * r, y + Math.sin((i / 8) * TAU + o) * r]);
  a(1, [180, 860], [1060, 860]); a(1, [X, 120], [X, 930]); a(3, [X - 300, 860], [X - 300, 830], [X + 300, 830], [X + 300, 860]); a(3, [X - 270, 830], [X - 270, 800], [X + 270, 800], [X + 270, 830]);
  for (const d of [-230, -84, 84, 230]) { a(3, [X + d - 11, 800], [X + d - 11, 500], [X + d + 11, 500], [X + d + 11, 800]); a(2, [X + d - 20, 800], [X + d - 16, 784], [X + d + 16, 784], [X + d + 20, 800]); }
  a(3, [X - 262, 500], [X + 262, 500]); a(3, [X - 262, 474], [X + 262, 474]); a(2, [X - 262, 500], [X - 262, 474]); a(2, [X + 262, 500], [X + 262, 474]);
  for (const s of [-1, 1]) { a(3.5, ...bz([X, 232], [X + s * 60, 360], [X + s * 210, 420], [X + s * 372, 400]), ...bz([X + s * 372, 400], [X + s * 300, 468], [X + s * 130, 474], [X, 474])); for (let i = 1; i < 6; i++) a(1.6, ...bz([X + s * i * 9, 250 + i * 20], [X + s * (30 + i * 26), 360 + i * 9], [X + s * (60 + i * 40), 420], [X + s * (70 + i * 50), 462 - i * 5], 14)); for (let i = 0; i < 2; i++) a(2, [X + s * 95, 730 + i * 24], [X + s * 219, 730 + i * 24]); for (let i = 0; i < 5; i++) a(1.6, [X + s * (118 + i * 21), 754], [X + s * (118 + i * 21), 800]); a(2, ...bz([X + s * 95, 500], [X + s * 110, 545], [X + s * 204, 545], [X + s * 219, 500], 14)); }
  a(2, ...bz([X - 73, 500], [X - 50, 552], [X + 50, 552], [X + 73, 500])); a(3, ...arcP(X, 208, 20, 20, 0, TAU, 24)); a(3, [X - 10, 190], [X, 150], [X + 10, 190]);
  for (const [x0, x1, y] of [[X - 300, X + 300, 905], [X - 372, X + 372, 950]]) { a(1.4, [x0, y], [x1, y]); for (const x of [x0, x1]) { a(1.4, [x, y - 12], [x, y + 12]); a(2, [x - 8, y + 8], [x + 8, y - 8]); } } for (const y of [232, 474, 800, 860]) { a(1.2, [150, y], [210, y]); a(2, [172, y + 8], [188, y - 8]); } a(1.4, [180, 232], [180, 860]);
  const Y = 380, Z = 1450; a(3, ...oc(Z, Y, 262)); a(2, ...oc(Z, Y, 236)); a(3, ...oc(Z, Y, 180)); for (let i = 0; i < 8; i++) { const q = (i / 8) * TAU + Math.PI / 8; a(1.4, [Z + Math.cos(q) * 20, Y + Math.sin(q) * 20], [Z + Math.cos(q) * 262, Y + Math.sin(q) * 262]); a(3, ...arcP(Z + Math.cos(q) * 200, Y + Math.sin(q) * 200, 15, 15, 0, TAU, 16)); } a(2, ...arcP(Z, Y, 20, 20, 0, TAU, 20)); a(1.4, ...arcP(Z, Y, 300, 300, 0, TAU, 60)); a(1, [Z - 330, Y], [Z + 330, Y]); a(1, [Z, Y - 330], [Z, Y + 330]);
  return P; })();

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 960, 540, 1250, '#2b6cb0', '#1d4f8f', '#123765')); for (let i = 0; i < 97; i++) ln(g, i * 20, 0, i * 20, H, `rgba(200,225,255,${i % 5 ? 0.07 : 0.17})`, 1.2); for (let i = 0; i < 55; i++) ln(g, 0, i * 20, W, i * 20, `rgba(200,225,255,${i % 5 ? 0.07 : 0.17})`, 1.2); g.lineWidth = 3; g.strokeStyle = 'rgba(225,240,255,.7)'; g.strokeRect(40, 40, 1840, 1000); g.lineWidth = 1.4; g.strokeRect(54, 54, 1812, 972); spk(g, 9000, 4, '#fff', 0.08, 2); });
t = fr(t + 0.47); const n = LN.length; let pen = null; LN.forEach(([w, p], i) => { const a = 0.02 + (i / n) * 0.42, k = sm(a, a + 0.02, t) * 1, off = sm(0.66 + (i / n) * 0.26, 0.69 + (i / n) * 0.26, t); if (k > 0 && off < 1) { op(c, 1 - off, () => dr(c, p, k, '#eaf4ff', w)); if (k < 1) pen = p[Math.min(p.length - 1, Math.floor(k * p.length))]; } });
if (pen) { ci(c, pen[0], pen[1], 30, rg(c, pen[0], pen[1], 30, 'rgba(255,255,255,.9)', 'rgba(255,255,255,0)')); }
};

/** Pelan dan pandangan sisi wakaf terlukis garis demi garis atas kertas draf. */
export const X0840PavilionDraft: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
