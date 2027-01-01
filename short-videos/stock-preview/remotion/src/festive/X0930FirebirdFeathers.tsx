// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Titik contoh pada lengkung Bezier. */
const bz = (a, b, d, e, n = 24) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((q) => v * v * v * a[q] + 3 * v * v * u * b[q] + 3 * v * u * u * d[q] + u * u * u * e[q]); });



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 1180, 440, 1400, '#3f1016', '#1c070e', '#090307')); });
const A = wave(t, 4), A2 = Math.sin(TAU * 4 * t - 0.8), HX = 1290 + 40 * wave(t, 1), HY = 410 - 22 * A + 22 * wave(t, 1, 0.3); ci(c, HX - 60, HY, 640, rg(c, HX - 60, HY, 640, 'rgba(255,140,40,.4)', 'rgba(255,70,20,.12)', 'rgba(255,60,20,0)'));
const gl = (p, w, f, k = 1) => { for (const [m, a] of [[5, 0.05], [2.6, 0.12]]) op(c, a * k, () => cu(c, p, null, f, w * m)); cu(c, p, null, f, w); cu(c, p, null, 'rgba(255,248,214,.85)', w * 0.34); };
for (let f = 0; f < 9; f++) { const p = [], n = 44, L = 960 + 110 * hs(f, 1), o = (f - 4) * 0.075; for (let i = 0; i <= n; i++) { const k = i / n, q = TAU * (k * 1.15 - t + f * 0.035), am = 150 * k ** 0.9; p.push([HX - 110 - L * k * 0.96 + 46 * k * Math.cos(q * 1 + 0.6) , HY + 40 + 260 * k * k * 0.9 + am * Math.sin(q) + o * 620 * k * (1 - 0.3 * k)]); } const col = ['#ff5a1f', '#ffb02e', '#e8281f'][f % 3]; for (let i = 1; i <= n; i++) { const k = i / n; c.strokeStyle = mc(col, '#8f1420', k * 0.5, 0.92); c.lineWidth = 11 * (1 - k * 0.72); c.beginPath(); c.moveTo(...p[i - 1]); c.lineTo(...p[i]); c.stroke(); if (i % 2 === 0 && k > 0.12) { const a = Math.atan2(p[i][1] - p[i - 1][1], p[i][0] - p[i - 1][0]); for (const s of [-1, 1]) { const l = (16 + 24 * Math.sin(k * Math.PI)) * (0.8 + 0.3 * wave(t, 5, k + f * 0.1)); cu(c, [p[i], [p[i][0] + Math.cos(a + s * 0.5) * l * 0.6, p[i][1] + Math.sin(a + s * 0.5) * l * 0.6], [p[i][0] + Math.cos(a + s * 0.25) * l * 1.3, p[i][1] + Math.sin(a + s * 0.25) * l * 1.3]], null, mc(col, '#ffdf8a', 0.4, 0.75), 3.4); } } } gl(p.filter((_, i) => i % 3 === 0), 2.6, '#ffd27a', 0.9); const e = p[n]; if (f % 2 === 0) { const r = 27; ci(c, e[0], e[1], r * 2.6, rg(c, e[0], e[1], r * 2.6, 'rgba(255,150,50,.5)', 'rgba(255,120,40,0)')); el(c, e[0], e[1], r * 1.3, r, 0.2, '#e8281f', '#ffcf6a', 5); ci(c, e[0], e[1], r * 0.55, '#ffcf6a'); ci(c, e[0], e[1], r * 0.26, '#8f1420'); } }
const wing = (b) => { const s = b ? 0.86 : 1; for (let i = 13; i >= 0; i--) { const k = i / 13, a = -Math.PI / 2 - 0.9 + k * 1.15 * -1 + (b ? 0.34 : 0) + (0.72 * A * (1 - k * 0.45) + 0.4 * A2 * (1 - k)) * 1, L = (430 - 250 * k ** 1.3) * s, x = HX - 10 - 40 * k + (b ? 20 : 0), y = HY - 14, p = []; for (let q = 0; q <= 12; q++) { const u = q / 12, an = a - 0.4 * u * u * (1 + 0.4 * A2); p.push([x + Math.cos(an) * L * u, y + Math.sin(an) * L * u]); } const col = b ? ['#a81e1c', '#c9441c'][i % 2] : ['#ff7a24', '#e8281f', '#ffb02e'][i % 3]; for (let q = 1; q <= 12; q++) { const u = q / 12; ln(c, ...p[q - 1], ...p[q], mc(col, b ? '#5b0f14' : '#ffcf6a', u * 0.55), 33 * s * Math.sin(Math.PI * (0.22 + u * 0.7)) + 3); } cu(c, p, null, b ? 'rgba(255,190,110,.4)' : 'rgba(255,240,190,.75)', 3); } }; wing(1);
tr(c, HX, HY, -0.16 + 0.05 * wave(t, 1), 1, 1, () => { pa(c, 'M-130 40 C-80 -40 20 -60 80 -50 C120 -46 120 10 60 34 C0 62 -80 66 -130 40', lg(c, -120, -40, 80, 50, '#e8281f', '#ff8a2c', '#ffd27a')); for (let r = 0; r < 4; r++) for (let i = 0; i < 7 - r; i++) { c.beginPath(); c.arc(54 - i * 24 - r * 7, -24 + r * 17, 13, 0.3, 2.9); c.strokeStyle = 'rgba(255,240,190,.55)'; c.lineWidth = 3; c.stroke(); } const nk = bz([60, -22], [150, -40], [150, -130], [206, -150], 14); cu(c, nk, null, '#e8281f', 47); cu(c, nk, null, '#ff9a3c', 30); cu(c, nk, null, '#ffd27a', 9); ci(c, 214, -154, 31, rg(c, 206, -162, 44, '#ffd27a', '#ff8a2c', '#e8281f')); pa(c, 'M240 -164 Q284 -158 290 -138 Q262 -142 238 -142 Z', '#ffdf8a', '#8f1420', 2); ci(c, 224, -160, 6.5, '#2a060a'); ci(c, 226, -162, 2.4, '#fff'); for (let i = 0; i < 5; i++) { const a = -1.5 - i * 0.3 + 0.1 * wave(t, 3, i * 0.13), p = [[206, -176], [206 + Math.cos(a) * 46, -176 + Math.sin(a) * 46], [206 + Math.cos(a - 0.34) * 92, -176 + Math.sin(a - 0.34) * 92]]; cu(c, p, null, '#ff8a2c', 7); cu(c, p, null, '#ffe9ae', 2.6); ci(c, ...p[2], 7, '#ffd27a'); } }); wing(0);
for (let i = 0; i < 110; i++) { const q = fr(hs(i, 31) + t * (1 + (i % 2))), x = HX - 60 - 1200 * q * (0.4 + 0.7 * hs(i, 32)), y = HY + 60 + 330 * q * q + 260 * (hs(i, 33) - 0.5) * (0.3 + q) - 70 * q * hs(i, 34); op(c, (1 - q) * sm(0, 0.08, q), () => ci(c, x, y, 1.5 + 4 * hs(i, 35) * (1 - q), ['#ffe9ae', '#ffb02e', '#ff6a24'][i % 3])); }
};

/** Burung api mitos dengan ekor berapi panjang beralun bergelung. */
export const X0930FirebirdFeathers: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
