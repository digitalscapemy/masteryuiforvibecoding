// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Bumbung melengkung dengan hujung cucur naik. */
const roof = (c, x, y, w, h, lift, top, f, s, lw) => { const a = w / 2, b = (w * top) / 2; c.beginPath(); c.moveTo(x - a, y - lift); c.quadraticCurveTo(x - a * 0.62, y - h * 0.12, x - b, y - h); c.lineTo(x + b, y - h); c.quadraticCurveTo(x + a * 0.62, y - h * 0.12, x + a, y - lift); c.quadraticCurveTo(x + a * 0.7, y + h * 0.06, x, y + h * 0.06); c.quadraticCurveTo(x - a * 0.7, y + h * 0.06, x - a, y - lift); c.closePath(); fs(c, f, s, lw); };

const SHD = (() => { const o = [], fl = (x, y, R, cs, rows) => { for (let r = rows; r >= 1; r--) { const n = 6 + r * 4; for (let i = 0; i < n; i++) o.push({x: x + Math.cos(((i + (r % 2) / 2) / n) * TAU) * R * (r / rows) * 0.82, y: y + Math.sin(((i + (r % 2) / 2) / n) * TAU) * R * (r / rows) * 0.82, a: ((i + (r % 2) / 2) / n) * TAU, w: R / rows * 1.35, h: (R * (r / rows) * 5) / n * 1.05, f: cs[r % cs.length], k: 0}); } for (let i = 0; i < 7; i++) o.push({x: x + (i ? Math.cos(i) * 13 : 0), y: y + (i ? Math.sin(i) * 13 : 0), a: i, w: 15, h: 15, f: '#f6c344', k: 1}); }; const lf = (x, y, a, L, f) => { for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const k = i / 8, w = L * 0.2 * Math.sin(Math.PI * (k * 0.85 + 0.1)); o.push({x: x + Math.cos(a) * L * k - Math.sin(a) * s * w * 0.5, y: y + Math.sin(a) * L * k + Math.cos(a) * s * w * 0.5, a: a + s * 0.5, w: L * 0.15, h: w * 0.95, f: f[(i + (s > 0 ? 1 : 0)) % f.length], k: 0}); } }; const GR = ['#2f8f5a', '#57b56e', '#1f6f55'], BL2 = ['#2450a8', '#4f86d6', '#1b3a82'];
  lf(620, 690, -2.6, 210, GR); lf(640, 700, -1.9, 190, BL2); lf(830, 640, -1.25, 200, GR); lf(1090, 640, -1.9, 200, BL2); lf(1290, 690, -0.55, 220, GR); lf(1270, 700, -1.2, 190, BL2); lf(960, 560, -1.57, 230, GR); fl(960, 620, 150, ['#e2382f', '#f27a5e', '#fff3e6'], 5); fl(690, 670, 108, ['#f4a9b8', '#fff3e6', '#e0607c'], 4); fl(1230, 670, 108, ['#f6c344', '#fff3e6', '#e98a2c'], 4); fl(470, 730, 76, ['#4f86d6', '#fff', '#2450a8'], 3); fl(1450, 730, 76, ['#4f86d6', '#fff', '#2450a8'], 3); return o; })();

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, 900, '#3f94d6', '#8fcaf0', '#d9f0fb')); });
for (let i = 0; i < 5; i++) { const q = fr(i / 5 + t), x = -400 + q * 2720, y = 110 + 90 * hs(i, 2) + 50 * i; for (const [a, b, r] of [[0, 0, 70], [70, -26, 88], [150, 0, 66], [-70, 14, 46], [215, 16, 42]]) ci(c, x + a, y + b, r, 'rgba(255,255,255,.72)'); rr(c, x - 116, y + 14, 374, 48, 24, 'rgba(255,255,255,.72)'); }
st(c, 'rid', (g) => { roof(g, 960, 960, 2300, 190, 0, 0.86, '#b3432c'); re(g, 0, 850, W, 230, '#b3432c'); for (let i = 0; i < 33; i++) { const x = i * 60; rr(g, x + 8, 862, 40, 240, 18, lg(g, x + 8, 0, x + 48, 0, '#8f2c1f', '#e0694a', '#9a3323')); for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(x + 28, 880 + j * 58, 21, 0, Math.PI); g.strokeStyle = 'rgba(70,15,10,.5)'; g.lineWidth = 5; g.stroke(); } } g.beginPath(); g.moveTo(-20, 760); g.quadraticCurveTo(300, 838, 960, 838); g.quadraticCurveTo(1620, 838, 1940, 760); g.lineTo(1940, 860); g.quadraticCurveTo(1620, 900, 960, 900); g.quadraticCurveTo(300, 900, -20, 860); g.closePath(); g.fillStyle = '#f3ead8'; g.fill(); for (let i = 0; i < 64; i++) { const x = i * 30.5, u = Math.abs(x - 960) / 960, y = 838 - 68 * sm(0.3, 1.05, u) ; for (const [d, f] of [[14, ['#2450a8', '#e2382f', '#f6c344', '#2f8f5a'][i % 4]], [44, ['#fff', '#4f86d6'][i % 2]]]) pl(g, [[x, y + d - 10], [x + 24, y + d - 8], [x + 26, y + d + 12], [x + 3, y + d + 14]], f, 'rgba(60,40,30,.4)', 2); } });
t = fr(t + 0.5); const n = SHD.length; SHD.forEach((s, i) => { const a = 0.02 + (i / n) * 0.34, e = 0.7 + hs(i, 4) * 0.2, k = sm(a, a + 0.07, t), d = sm(e, e + 0.09, t); if (k <= 0 || d >= 1) return; const z = 1 - k, x = s.x + z * (hs(i, 1) - 0.5) * 900, y = s.y - z * 620 + d * d * 700, rot = s.a + z * 5 + d * 4 * (hs(i, 2) - 0.5), fl = Math.max(0, wave(t, 2, s.x * 0.0012 + s.y * 0.0006)) ** 24; if (k > 0.98 && !d) tr(c, x + 4, y + 7, rot, 1, 1, () => rr(c, -s.w / 2, -s.h / 2, s.w, s.h, 4, 'rgba(50,30,30,.3)')); op(c, sm(0, 0.2, k) * (1 - sm(0.7, 1, d)), () => tr(c, x, y, rot, 1, 1, () => { c.beginPath(); c.moveTo(-s.w / 2, -s.h * 0.34); c.quadraticCurveTo(s.w * 0.3, -s.h * 0.62, s.w / 2, 0); c.quadraticCurveTo(s.w * 0.3, s.h * 0.62, -s.w / 2, s.h * 0.34); c.closePath(); fs(c, sh(s.f, 0.1 * hs(i, 9) + fl * 0.8), sh(s.f, -0.45), 2); el(c, -s.w * 0.05, -s.h * 0.2, s.w * 0.26, s.h * 0.1, 0, 'rgba(255,255,255,.65)'); })); });
};

/** Serpihan porselin terpasang satu demi satu membentuk bunga rabung bumbung. */
export const X0848PorcelainRidge: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
