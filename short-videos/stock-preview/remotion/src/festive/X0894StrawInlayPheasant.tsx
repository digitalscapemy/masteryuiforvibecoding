// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
/** Titik contoh pada lengkung Bezier. */
const bz = (a, b, d, e, n = 24) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((q) => v * v * v * a[q] + 3 * v * v * u * b[q] + 3 * v * u * u * d[q] + u * u * u * e[q]); });



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 800, 500, 1300, '#22201f', '#131112', '#070606')); spk(g, 4000, 3, '#fff', 0.05, 1.6); });
const ST0 = (x0, y0, x1, y1, w, f, k = 0) => { const a = Math.atan2(y1 - y0, x1 - x0), l = Math.cos(2 * (a - TAU * t * 0.5 - k * 0.3)) ** 6; c.lineCap = 'butt'; ln(c, x0, y0, x1, y1, '#3a2608', w + 2); ln(c, x0, y0, x1, y1, mc(f, '#fffbe0', 0.1 + 0.75 * l), w); const nx = -Math.sin(a) * w * 0.22, ny = Math.cos(a) * w * 0.22; ln(c, x0 + nx, y0 + ny, x1 + nx, y1 + ny, `rgba(90,55,10,${0.35})`, 1.2); c.lineCap = 'round'; }, C0 = ['#d9a441', '#c98a2c', '#e9c26a', '#b5752a'];
const leafS = (x, y, a, L, w, f) => { for (let i = 0; i < 9; i++) { const k = i / 8; for (const s of [-1, 1]) { const px = x + Math.cos(a) * L * k, py = y + Math.sin(a) * L * k, q = w * Math.sin(Math.PI * (0.12 + k * 0.82)); ST0(px, py, px + Math.cos(a + s * 0.75) * q, py + Math.sin(a + s * 0.75) * q, L / 9 + 1, s > 0 ? f : sh(f, -0.2), s); } } };
const br = bz([60, 830], [420, 760], [700, 840], [1180, 700], 22); for (let i = 0; i < 22; i++) for (let q = -1; q < 2; q++) ST0(br[i][0], br[i][1] + q * 10, br[i + 1][0] + 3, br[i + 1][1] + q * 10, 9.5, ['#8d5a24', '#a87034', '#6f4419'][q + 1], q); for (const [x, y, a, L] of [[240, 806, -0.9, 110], [330, 800, 0.9, 120], [960, 776, 0.7, 120], [1080, 740, -0.8, 130], [1180, 700, -0.1, 130], [140, 815, 0.6, 100]]) leafS(x, y, a + 0.04 * wave(t, 1, x * 0.001), L, 32, '#a8b04e');
for (let f = 6; f >= 0; f--) { const N = 40; let px = 560, py = 640, a = 2.72 - f * 0.085 + 0.02 * wave(t, 1); const LL = (560 + 42 * (6 - Math.abs(f - 2) * 1.5)) / N; for (let i = 0; i < N; i++) { const k = i / N; a += (-0.02 - 0.008 * f) * (1 - k) * 0.6 + 0.02 * k * wave(t, 1, f * 0.05 - k * 0.45) + 0.008 * k * wave(t, 2, -k * 0.7); const nx = px + Math.cos(a) * LL, ny = py + Math.sin(a) * LL, w = 17 * Math.sin(Math.PI * (0.16 + k * 0.8)) + 3; for (const s of [-1, 1]) ST0(px, py, px + Math.cos(a + s * 0.95) * w, py + Math.sin(a + s * 0.95) * w, LL + 1.5, (i % 6 < 2 ? '#8f4a1c' : C0[(f + i) % 2 * 2]), s + f); ln(c, px, py, nx, ny, '#5b3a10', 3); px = nx; py = ny; } }
const br2 = wave(t, 2) * 3; for (let r = 7; r >= 0; r--) for (let i = 0; i < 9; i++) { const k = i / 8, x = 560 + r * 34 + 26 * Math.sin(k * Math.PI), y = 560 - r * 7 + k * (150 - r * 6) + br2 * (r / 7), a = 2.8 - k * 0.55; ST0(x, y, x + Math.cos(a) * 62, y + Math.sin(a) * 62, 17, r < 3 ? ['#c9481f', '#b53a1a'][i % 2] : r < 6 ? C0[(i + r) % 4] : ['#c9481f', '#d9622a'][i % 2], r * 0.3); } for (let i = 0; i < 9; i++) ST0(620 + i * 12, 574 + i * 9, 500 + i * 5, 618 + i * 11, 13, ['#2f6a5c', '#3f8a74', '#e9c26a'][i % 3], 1);
for (let r = 0; r < 8; r++) for (let i = 0; i < 6; i++) { const k = r / 7, x = 820 + 70 * k, y = 560 - 190 * k + br2, n = (i - 2.5) * (19 - 7 * k); ST0(x + n * 0.9, y + n * 0.5, x + n * 0.9 - 32, y + n * 0.5 + 34, 15, r % 2 ? '#e0892c' : '#2a1c10', r * 0.4); } const hx2 = 900, hy = 345 + br2; for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; ST0(hx2, hy, hx2 + Math.cos(a) * 46, hy + Math.sin(a) * 42, 22, '#c9481f', i); } for (let i = 0; i < 8; i++) ST0(hx2 + 18 - i * 3, hy - 34 + i, hx2 - 84 - i * 6, hy - 26 + i * 12 + 6 * wave(t, 2, i * 0.04), 11, C0[2 - (i % 2) * 2], i * 0.3); pl(c, [[hx2 + 38, hy - 14], [hx2 + 92, hy + 6], [hx2 + 36, hy + 14]], '#f2dc9a', '#3a2608', 2); ci(c, hx2 + 17, hy - 8, 12, '#f9e9b8', '#3a2608', 3); ci(c, hx2 + 19, hy - 8, 6 * (1 - 0.9 * pulse(t, 0.4, 0.01)), '#140c06'); for (const x of [690, 760]) { ST0(x, 690, x + 12, 790, 9, '#d9a441'); for (const s of [-24, 0, 26]) ST0(x + 12, 788, x + 12 + s, 812, 7, '#d9a441'); }
st(c, 'fr', (g) => { g.strokeStyle = '#8d6a2a'; g.lineWidth = 4; g.strokeRect(40, 40, W - 80, H - 80); for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) { const sx = x < 900 ? 1 : -1, sy = y < 500 ? 1 : -1; pl(g, [[x, y + sy * 110], [x + sx * 30, y + sy * 110], [x + sx * 30, y + sy * 30], [x + sx * 110, y + sy * 30], [x + sx * 110, y]], null, '#d9a441', 5, true); } });
};

/** Burung kuang emas daripada jerami gandum, ekor beralun dan berkilau. */
export const X0894StrawInlayPheasant: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
