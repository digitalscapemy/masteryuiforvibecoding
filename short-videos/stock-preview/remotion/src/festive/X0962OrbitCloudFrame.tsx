// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : s.length === 4 ? [1, 2, 3].map((i) => parseInt(s[i] + s[i], 16)) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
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



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 960, 540, 1150, '#16806a', '#0a4f45', '#03221f')); for (let j = 0; j < 13; j++) for (let i = 0; i < 21; i++) { const x = i * 100 + (j % 2) * 50 - 30, y = j * 92; for (const r of [46, 33, 20]) { g.beginPath(); g.arc(x, y + 30, r, Math.PI, TAU); g.strokeStyle = 'rgba(140,230,190,.055)'; g.lineWidth = 3; g.stroke(); } } }); const a0 = TAU * t; ci(c, 960, 540, 620, rg(c, 960, 540, 620, 'rgba(90,220,170,.35)', 'rgba(60,180,140,0)'));
const C = []; for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU + a0 / 1, R = 408 + [0, 62, -44][i % 3] * 0.8, tl = Math.sin(a * 1 + 0.5); C.push([960 + R * 1.12 * Math.cos(a), 540 + R * Math.sin(a) + 8 * wave(t, 2, i / 14), 0.52 + 0.34 * hs(i, 3) + 0.1 * tl, i, Math.sin(a + i) ]); } const cld = (x, y, s, w) => { shad(c, x + 10, y + 26 * s, 120 * s, 40 * s, '0,20,18', 0.5); tr(c, x, y, 0, s, s, () => ruyi(c, 0, 0, 1, w ? lg(c, 0, -80, 0, 50, '#fffdf4', '#d5f0dc') : lg(c, 0, -80, 0, 50, '#f9dc8c', '#c98a24'), w ? '#2f8f76' : '#7d4f10', 4)); }; C.filter((e) => e[3] % 2 === 0).forEach((e) => cld(e[0], e[1], e[2], e[3] % 4 === 0));
const rw = (r, w, o) => { const g = c.createConicGradient(a0 * o, 960, 540); ['#8d5a14', '#f9dc8c', '#c98f2c', '#fffbe0', '#9c6618', '#f2c65a', '#8d5a14'].forEach((f, i) => g.addColorStop(i / 6, f)); ci(c, 960, 540, r, null, g, w); }; ci(c, 966, 552, 372, null, 'rgba(0,20,18,.45)', 34); rw(372, 26, 1); ci(c, 960, 540, 359, null, 'rgba(90,50,6,.7)', 3); ci(c, 960, 540, 385, null, '#fff2c0', 2.5); rw(336, 5, -1); for (let i = 0; i < 48; i++) { const a = (i / 48) * TAU + a0 / 4 * 1; ci(c, 960 + 354 * Math.cos(a), 540 + 354 * Math.sin(a), 0.01, '#fff'); } for (let i = 0; i < 60; i++) { const a = (i / 60) * TAU - a0 / 60 * 6; const l = 0.5 + 0.5 * Math.cos(a * 3 + a0 * 2); ci(c, 960 + 318 * Math.cos(a), 540 + 318 * Math.sin(a), 3 + 2.4 * l, mc('#b57c20', '#fff2c0', l)); } C.filter((e) => e[3] % 2 === 1).forEach((e) => cld(e[0], e[1], e[2], e[3] % 4 === 1));
for (let i = 0; i < 36; i++) { const a = hs(i, 1) * TAU - a0, R = 470 + 560 * hs(i, 2), s = Math.max(0, wave(t, 2, hs(i, 3))); op(c, s, () => tr(c, 960 + R * Math.cos(a), 540 + R * 0.8 * Math.sin(a), 0.785, 1, 1, () => re(c, -3.5, -3.5, 7, 7, '#ffe9ac'))); }
};

/** Gelang emas besar dikelilingi awan kecil yang mengorbit pada langit zamrud. */
export const X0962OrbitCloudFrame: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
