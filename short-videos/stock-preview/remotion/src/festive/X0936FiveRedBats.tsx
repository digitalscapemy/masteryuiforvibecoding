// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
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
const R0 = '#b5301f', R1 = '#d9583a', R2 = '#f0a083'; st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, W, H, '#fdf8ea', '#f7eed8', '#ecdfc2')); ci(g, 960, 540, 486, null, R1, 5); ci(g, 960, 540, 472, null, R1, 2); for (const s of [-1, 1]) for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) ruyi(g, 960 + s * (700 + i * 180 + (j % 2) * 60), 190 + j * 240, 0.5, 'rgba(240,160,131,.16)', 'rgba(217,88,58,.38)', 3, s); spk(g, 8000, 3, '#a8703a', 0.1, 2); });
tr(c, 960, 540, -TAU * t / 1 * 1, 1, 1, () => { for (let i = 0; i < 8; i++) { c.rotate(TAU / 8); ruyi(c, 0, -102, 0.52, '#fdf1dc', R0, 4); } ci(c, 0, 0, 82, '#fdf8ea', R0, 5); for (let i = 0; i < 12; i++) { c.rotate(TAU / 12); el(c, 0, -56, 11, 21, 0, i % 2 ? R1 : R2, R0, 2.5); } ci(c, 0, 0, 27, R0); ci(c, 0, 0, 14, '#f6c86a'); });
for (let i = 0; i < 5; i++) { const a = TAU * (t + i / 5), r = 330 + 22 * wave(t, 3, i / 5), x = 960 + Math.cos(a) * r, y = 540 + Math.sin(a) * r, f = wave(t, 8, i * 0.23), f2 = Math.sin(TAU * (8 * t + i * 0.23) - 0.8), bat = (dx, dy, mono) => tr(c, x + dx, y + dy, a + Math.PI + 0.16 * wave(t, 3, i / 5), 1.16, 1.16, () => { c.rotate(Math.PI / 2 * 0 + Math.PI); c.rotate(-Math.PI / 2); const w = 0.78 + 0.22 * f, w2 = 0.8 + 0.2 * f2; for (const s of [-1, 1]) { c.save(); c.scale(s * w, 1); const d = `M8 -18 C40 -64 74 -70 ${104 * w2} -58 C${134 * w2} -62 ${156 * w2} -34 ${150 * w2} 6 C${136 * w2} -12 ${118 * w2} -12 ${108 * w2} 6 C${96 * w2} -6 78 -4 68 14 C56 0 34 4 10 24 Z`; pa(c, d, mono ?? R0); if (!mono) { pa(c, `M14 -14 C44 -50 76 -54 ${104 * w2} -44 C${124 * w2} -46 ${138 * w2} -30 ${138 * w2} -10 C${124 * w2} -22 ${112 * w2} -18 ${104 * w2} -6 C90 -16 76 -12 64 0 C50 -8 34 -4 14 8 Z`, R1); spi(c, 102 * w2, -34, 15, 1.5, 1, '#fdf1dc', 4); for (let q = 0; q < 3; q++) cu(c, [[22, -12 + q * 5], [48 + q * 6, -34 + q * 11], [66 + q * 14, -32 + q * 9]], null, '#fdf1dc', 2.4); } c.restore(); } if (mono) { el(c, 0, 0, 21, 34, 0, mono); return; } el(c, 0, 4, 20, 34, 0, R0); el(c, 0, 8, 12, 22, 0, R2); ci(c, 0, -32, 19, R0); for (const s of [-1, 1]) { pa(c, `M${s * 5} -44 L${s * 18} -70 L${s * 20} -36 Z`, R0); ci(c, s * 7.5, -34, 4.6, '#fdf8ea'); ci(c, s * 7.5, -34, 2.2, '#2a0c08'); cu(c, [[s * 4, 34], [s * 12, 52], [s * 4, 62]], null, R0, 5); } }); bat(10, 14, 'rgba(120,60,20,.16)'); bat(0, 0); }
for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU + TAU * t / 1, r = 450; ci(c, 960 + Math.cos(a) * r, 540 + Math.sin(a) * r, i % 2 ? 6 : 10, i % 2 ? R2 : R0); }
};

/** Lima kelawar merah bertuah berterbangan mengelilingi bunga awan. */
export const X0936FiveRedBats: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
