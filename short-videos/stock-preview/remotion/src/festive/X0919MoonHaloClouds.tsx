// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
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



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#131a44', '#27306b', '#4b4b8c', '#7d6fa6')); for (let i = 0; i < 320; i++) ci(g, hs(i, 1) * W, hs(i, 2) * 900, 0.7 + 1.8 * hs(i, 3) ** 3, `rgba(240,240,255,${0.85 * hs(i, 4)})`); });
const X = 960, Y = 430, b = 0.5 + 0.5 * wave(t, 1); ci(c, X, Y, 520, rg(c, X, Y, 520, `rgba(235,240,255,${0.5 + 0.14 * b})`, [0.3, 'rgba(190,200,245,.2)'], 'rgba(150,160,230,0)')); ['255,170,160', '255,214,150', '236,246,180', '170,236,214', '160,206,255', '204,178,255'].forEach((f, i) => { const r = 372 - i * 11 + 9 * wave(t, 1, i * 0.03); for (const [w, a] of [[30, 0.1], [14, 0.22]]) ci(c, X, Y, r, null, `rgba(${f},${a * (0.75 + 0.5 * b)})`, w); }); for (let i = 0; i < 2; i++) { const q = fr(i / 2 + t); ci(c, X, Y, 150 + q * 220, null, `rgba(235,240,255,${0.28 * Math.sin(q * Math.PI)})`, 5); }
ci(c, X, Y, 128, rg(c, X - 30, Y - 34, 190, '#ffffff', '#f6f1e2', '#cfd0e2')); for (const [dx, dy, r] of [[-40, -20, 30], [30, 34, 24], [44, -40, 16], [-20, 52, 15], [-70, 30, 13], [8, -64, 12]]) ci(c, X + dx, Y + dy, r, 'rgba(160,166,200,.24)');
for (let i = 0; i < 16; i++) { const a = pulse(t, hs(i, 11), 0.05), x = hs(i, 12) * W, y = 60 + 620 * hs(i, 13); if (Math.hypot(x - X, y - Y) < 420 || a < 0.05) continue; op(c, a, () => { ln(c, x - 14, y, x + 14, y, '#fff', 2); ln(c, x, y - 14, x, y + 14, '#fff', 2); }); }
const cloud = (y, n, s, f, l, sp, k) => { for (let i = 0; i < n; i++) { const q = fr(i / n + hs(i, k) * 0.08 + sp * t), x = -330 * s + q * (W + 660 * s), yy = y + 60 * (hs(k, i) - 0.5) + 7 * wave(t, 1, hs(i, 5)), fp = i % 2 ? 1 : -1; for (let e = 3; e > 0; e--) ruyi(c, x, yy + e * 5, s * (1 + e * 0.02), f.replace('A', String(0.16)), null, 0, fp); ruyi(c, x, yy, s, f.replace('A', '.92'), l, 5, fp); } }; cloud(660, 4, 1.15, 'rgba(112,112,178,A)', 'rgba(210,210,246,.7)', 1, 1); cloud(810, 4, 1.55, 'rgba(146,136,190,A)', 'rgba(232,226,250,.8)', -1, 2); cloud(980, 4, 2.1, 'rgba(184,166,206,A)', 'rgba(255,246,250,.85)', 1, 3);
st(c, 'tx', (g) => { const r = mulberry32(2); for (let i = 0; i < 26000; i++) { g.fillStyle = r() > 0.5 ? `rgba(255,255,255,${0.1 * r()})` : `rgba(10,10,50,${0.13 * r()})`; g.fillRect(r() * W, r() * H, 1.5 + 4 * r(), 1.5); } });
};

/** Gelang cahaya pelangi mengelilingi bulan dengan awan lembut hanyut. */
export const X0919MoonHaloClouds: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
