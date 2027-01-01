// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });



const draw = (c, t) => {
re(c, 0, 0, W, H, '#ffcf5a'); const a0 = (TAU / 20) * t, CX = 960, CY = 560; for (let i = 0; i < 20; i++) { const a = (i / 20) * TAU + a0, b = a + TAU / 40; pl(c, [[CX, CY], [CX + 1400 * Math.cos(a), CY + 1400 * Math.sin(a)], [CX + 1400 * Math.cos(b), CY + 1400 * Math.sin(b)]], '#f78a2e'); pl(c, [[CX + 8, CY + 5], [CX + 8 + 1400 * Math.cos(b), CY + 5 + 1400 * Math.sin(b)], [CX + 8 + 1400 * Math.cos(b + 0.05), CY + 5 + 1400 * Math.sin(b + 0.05)]], '#ffe9b0'); }
const g = 26; c.fillStyle = '#d42a3a'; c.beginPath(); for (let j = -2; j < 62; j++) for (let i = -2; i < 78; i++) { const x = i * g + (j % 2 ? g / 2 : 0), y = j * g * 0.86 * 0.82 * 1.1, d = Math.hypot(x - CX, (y - CY) * 1.05), v = cl((d - 430) / 640), r = 15 * v ** 0.9 * (0.8 + 0.3 * Math.sin(TAU * (d / 420 - 2 * t))); if (r > 0.7) { c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); } } c.fill(); ci(c, CX + 12, CY + 9, 365, '#f5a53a'); ci(c, CX, CY, 360, '#f9ecd2'); c.fillStyle = '#f5a53a'; c.beginPath(); for (let j = -20; j < 21; j++) for (let i = -20; i < 21; i++) { const x = CX + i * 20 + (j % 2 ? 10 : 0), y = CY + j * 18, d = Math.hypot(x - CX, y - CY), v = cl((d - 210) / 150), r = 9 * v * (0.85 + 0.25 * Math.sin(TAU * (d / 200 + t * 2))); if (d < 350 && r > 0.6) { c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); } } c.fill(); ci(c, CX, CY, 360, null, '#e8402f', 12); ci(c, CX, CY, 332, null, '#e8402f', 4);
for (const [x, y, s, p] of [[250, 250, 1.15, 0], [1690, 300, 1, 0.3], [210, 900, 0.95, 0.6], [1720, 900, 1.2, 0.8]]) { const X = x + 22 * wave(t, 1, p), Y = y + 12 * wave(t, 1, p + 0.25); tr(c, X + 9, Y + 7, 0, s, s, () => ruyi(c, 0, 0, 1, '#f5a53a', '#f5a53a', 5)); tr(c, X, Y, 0, s, s, () => ruyi(c, 0, 0, 1, '#f9ecd2', '#e8402f', 7)); } st(c, 'gr', (q) => spk(q, 16000, 6, '#f9ecd2', 0.4, 2.2));
};

/** Sinar mentari berputar dan titik halftone membesar mengecil gaya risograph. */
export const X0967HalftoneSunburst: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
