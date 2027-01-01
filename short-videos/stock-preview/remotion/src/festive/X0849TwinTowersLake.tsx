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
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const cp = (c, shape, fn) => { c.save(); c.beginPath(); shape(); c.clip(); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Bumbung melengkung dengan hujung cucur naik. */
const roof = (c, x, y, w, h, lift, top, f, s, lw) => { const a = w / 2, b = (w * top) / 2; c.beginPath(); c.moveTo(x - a, y - lift); c.quadraticCurveTo(x - a * 0.62, y - h * 0.12, x - b, y - h); c.lineTo(x + b, y - h); c.quadraticCurveTo(x + a * 0.62, y - h * 0.12, x + a, y - lift); c.quadraticCurveTo(x + a * 0.7, y + h * 0.06, x, y + h * 0.06); c.quadraticCurveTo(x - a * 0.7, y + h * 0.06, x - a, y - lift); c.closePath(); fs(c, f, s, lw); };



const draw = (c, t) => {
st(c, 'sky', (g) => { re(g, 0, 0, W, 720, lg(g, 0, 0, 0, 720, '#130b3b', '#3d1a6e', '#a13a8f', '#ff7a8a')); for (let i = 0; i < 200; i++) ci(g, hs(i, 1) * W, 480 * hs(i, 2), 0.7 + 1.6 * hs(i, 3) ** 3, 'rgba(255,240,255,.8)'); for (let j = 0; j < 2; j++) { const p = []; for (let x = 0; x <= W; x += 14) p.push([x, 712 - (150 - j * 60) * Math.abs(Math.sin(x * 0.0052 + j * 2) * Math.sin(x * 0.0021 + 1 + j)) - 10]); pl(g, [...p, [W, 722], [0, 722]], ['#6b2f88', '#3a1a62'][j]); } });
for (let i = 0; i < 12; i++) { const y = 220 + i * 17, r = 190, d = y - 330, w = Math.abs(d) < r ? Math.sqrt(r * r - d * d) : 0; }
ci(c, 960, 420, 190, lg(c, 0, 230, 0, 610, '#ffe27a', '#ff8f6b', '#ff4f9a')); cp(c, () => c.arc(960, 420, 191, 0, TAU), () => { for (let i = 0; i < 8; i++) { const q = fr(i / 8 + t), y = 400 + q * 230; re(c, 760, y, 400, 17 * q * sm(0, 0.15, q), mc('#7b2f86', '#d2547f', q)); } });
re(c, 0, 720, W, 360, lg(c, 0, 720, 0, 1080, '#d9588f', '#5b2380', '#170c40'));
const tower = (X, a, b, on) => { const Y = 720, N = 7; for (let i = 0; i < N; i++) { const y = Y - 26 - i * 64, w = 92 - i * 8.5; re(c, X - w * 0.66, y - 44, w * 1.32, 46, mc('#2a1650', b, 0.3 + 0.7 * on)); for (let q = -1; q < 2; q++) rr(c, X + q * w * 0.4 - w * 0.12, y - 36, w * 0.24, 36, [w * 0.12, w * 0.12, 0, 0], mc('#5b3a86', '#fff6d8', on)); roof(c, X, y - 42, w * 2.35, 27, 16, 0.5, mc('#3a1f6b', a, 0.35 + 0.65 * on)); ln(c, X - w * 1.0, y - 46, X + w * 1.0, y - 46, mc('#7a4fb0', '#ffffff', on), 2.5); } const t0 = Y - 26 - N * 64 + 18; pl(c, [[X - 9, t0], [X + 9, t0], [X, t0 - 78]], mc('#3a1f6b', a, 0.35 + 0.65 * on)); for (let q = 0; q < 3; q++) el(c, X, t0 - 14 - q * 17, 15 - q * 4, 5, 0, mc('#7a4fb0', a, on)); re(c, X - 120, Y - 26, 240, 26, '#2a1650'); re(c, X - 120, Y - 28, 240, 4, mc('#7a4fb0', '#ffffff', on * 0.6)); };
const A = 0.12 + 0.88 * (0.5 + 0.5 * wave(t, 2, 0.25)), B = 0.12 + 0.88 * (0.5 - 0.5 * wave(t, 2, 0.25)), T = [[520, '#ffc23d', '#c9781c', A], [1400, '#dfe9ff', '#7f93cf', B]];
for (const [x, a, b, o] of T) { ci(c, x, 480, 520, rg(c, x, 480, 520, mc(a, a, 0, 0.42 * o), mc(a, a, 0, 0))); }
c.save(); c.translate(0, 1440); c.scale(1, -1); c.globalAlpha = 0.6; for (const [x, a, b, o] of T) tower(x, a, b, o); c.restore();
for (let i = 0; i < 52; i++) { const k = i / 52, y = 722 + 358 * k ** 1.25; re(c, 0, y, W, 1 + 7 * k * (0.5 + 0.5 * Math.sin(i * 1.7 + TAU * 2 * t)), `rgba(70,28,105,${0.75})`); }
for (const [x, a, b, o] of T) for (let i = 0; i < 26; i++) { const y = 728 + 340 * hs(i, x), s = wave(t, 2 + (i % 2), hs(x, i)); op(c, o * 0.8 * Math.max(0, s), () => rr(c, x - 90 + 130 * (hs(i, 4) - 0.2) + s * 14, y, 30 + 80 * hs(i, 5), 3.4, 2, a)); }
for (const [x, a, b, o] of T) tower(x, a, b, o); re(c, 640, 708, 640, 8, '#3a1f6b'); for (let i = 0; i < 17; i++) { re(c, 644 + i * 39, 688, 5, 32, '#3a1f6b'); ci(c, 646 + i * 39, 686, 5, mc(mx(0, 1, 0) ? '#fff' : '#ffc23d', '#dfe9ff', i / 16)); } re(c, 640, 694, 640, 4, '#7a4fb0');
};

/** Dua pagoda kembar emas dan perak di tasik, cahaya bertukar ganti. */
export const X0849TwinTowersLake: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
