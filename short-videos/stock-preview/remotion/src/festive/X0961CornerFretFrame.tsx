// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });

const LN = [[[40, 640], [40, 40], [1000, 40]], [[70, 560], [70, 250], [130, 250], [130, 130], [250, 130], [250, 70], [860, 70]], [[70, 220], [70, 70], [220, 70]], [[100, 470], [100, 280], [160, 280], [160, 160], [280, 160], [280, 100], [700, 100]], [[100, 190], [100, 100], [190, 100], [190, 220], [220, 220], [220, 190], [100, 190]], [[130, 400], [130, 310], [190, 310], [190, 250], [250, 250], [250, 190], [310, 190], [310, 130], [560, 130]], [[160, 350], [220, 350], [220, 280], [280, 280], [280, 220], [350, 220], [350, 160]], [[250, 350], [250, 310], [310, 310], [310, 250], [350, 250]]];

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 960, 520, 1200, '#fffaf0', '#f9efdc', '#ecdcbd')); for (let i = 0; i < 1600; i++) ln(g, hs(i, 1) * W, hs(i, 2) * H, hs(i, 1) * W + 30 * (hs(i, 3) - 0.5), hs(i, 2) * H + 14 * (hs(i, 4) - 0.5), `rgba(${hs(i, 5) > 0.85 ? '200,60,50' : '150,110,60'},.14)`, 1.2); });
const u = fr(t + 0.62), k = sm(0.02, 0.5, u) * (1 - sm(0.84, 0.99, u)); for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { c.save(); c.translate(sx < 0 ? W : 0, sy < 0 ? H : 0); c.scale(sx, sy); c.lineCap = 'butt'; LN.forEach((L, i) => { let T = 0; const D = L.map((p, j) => (j ? (T += Math.hypot(p[0] - L[j - 1][0], p[1] - L[j - 1][1])) : 0)), q = cl(k * 1.35 - i * 0.05) * T; if (q <= 0) return; const P = [L[0]]; for (let j = 1; j < L.length; j++) { if (D[j] <= q) P.push(L[j]); else { const v = (q - D[j - 1]) / (D[j] - D[j - 1]); P.push([mx(L[j - 1][0], L[j][0], v), mx(L[j - 1][1], L[j][1], v)]); break; } } c.lineJoin = 'miter'; pl(c, P, null, i % 2 ? '#c9922c' : '#b5202a', i ? 5 : 8, true); const e = P[P.length - 1]; if (q < T) ci(c, e[0], e[1], 16, rg(c, e[0], e[1], 16, 'rgba(255,196,80,.9)', 'rgba(255,196,80,0)')); else { re(c, e[0] - 6, e[1] - 6, 12, 12, i % 2 ? '#c9922c' : '#b5202a'); } }); const b = sm(0.7, 1, k) * (1 + 0.04 * wave(t, 2)); if (b > 0) blos(c, 400, 265, 52 * b, 0.3 * (1 - b) + 0.2, '#c4262e', '#e9b240', 5); if (b > 0) for (const [x, y, s] of [[455, 205, 20], [345, 320, 17]]) ci(c, x, y, s * b * 0.5, '#e9b240'); c.restore(); }
for (let i = 0; i < 24; i++) { const q = fr(hs(i, 7) + t), x = hs(i, 8) * W, y = -30 + q * 1140; tr(c, x + 40 * Math.sin(TAU * (q + hs(i, 9))), y, TAU * (q * 2 + hs(i, 1)), 1, 0.4 + 0.6 * Math.abs(Math.cos(TAU * (q * 2 + hs(i, 4)))), () => { c.beginPath(); c.ellipse(0, 0, 11, 6.5, 0, 0, TAU); c.fillStyle = hs(i, 2) > 0.5 ? 'rgba(205,60,55,.55)' : 'rgba(220,160,60,.6)'; c.fill(); }); }
};

/** Bingkai kekisi halus melukis diri dari empat penjuru pada kertas gading. */
export const X0961CornerFretFrame: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
