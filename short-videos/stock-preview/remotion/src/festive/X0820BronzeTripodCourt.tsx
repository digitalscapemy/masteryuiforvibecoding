// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
const INK = '#3d2a1c';
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 960, 480, 1250, '#f6ead0', '#ead8b4', '#cbb083')); for (let j = 0; j < 62; j++) { const y = 700 + j * 6.3; if (y > 870 || j % 2) ln(g, 0, y, W, y, `rgba(61,42,28,${0.12 + 0.28 * hs(j, 1)})`, 1.6); } for (let i = 0; i < 9; i++) { ln(g, 960 + (i - 4) * 120, 700, 960 + (i - 4) * 420, 1080, 'rgba(61,42,28,.35)', 2); } spk(g, 8000, 3, '#5a3a1c', 0.2, 2); });
for (let j = 0; j < 26; j++) { const p = []; for (let i = 0; i <= 44; i++) { const k = i / 44, sp = 24 + 300 * k ** 1.25, u = j / 25 - 0.5; p.push([960 + u * sp * 1.5 + (62 * Math.sin(k * 6.2 - TAU * t) + 30 * Math.sin(k * 13 - TAU * 2 * t + u * 2.6)) * k, 400 - k * 430]); } for (let i = 1; i < p.length; i++) { const k = i / p.length; c.strokeStyle = `rgba(61,42,28,${0.75 * (1 - k) ** 0.7 * sm(0, 0.06, k)})`; c.lineWidth = 1.2 + 2.4 * Math.abs(Math.sin(k * 9 + j * 0.24 - TAU * t)); c.beginPath(); c.moveTo(...p[i - 1]); c.lineTo(...p[i]); c.stroke(); } }
st(c, 'ding', (g) => {
  const hat = (shape, x0, x1, y0, y1, dark) => { g.save(); g.beginPath(); shape(); g.fillStyle = '#ecd9b2'; g.fill(); g.clip(); for (let y = y0; y < y1; y += 5.2) { const p0 = []; for (let x = x0; x <= x1; x += 9) { const u = (x - x0) / (x1 - x0), tone = dark(u, (y - y0) / (y1 - y0)); g.beginPath(); g.moveTo(x, y + 20 * (1 - (2 * u - 1) ** 2)); g.lineTo(x + 9.4, y + 20 * (1 - (2 * (u + 9 / (x1 - x0)) - 1) ** 2)); g.lineWidth = Math.max(0.3, tone * 5); g.strokeStyle = INK; g.stroke(); } } g.restore(); g.beginPath(); shape(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); };
  const T = (u) => 0.16 + 0.95 * Math.abs(u - 0.34) ** 1.15;
  for (const x of [700, 1150]) hat(() => { g.moveTo(x, 700); g.lineTo(x + 12, 950); g.quadraticCurveTo(x - 6, 975, x + 4, 985); g.lineTo(x + 92, 985); g.quadraticCurveTo(x + 86, 970, x + 72, 950); g.lineTo(x + 86, 690); g.closePath(); }, x - 10, x + 100, 660, 990, (u) => T(u)); hat(() => { g.moveTo(912, 740); g.lineTo(924, 1000); g.quadraticCurveTo(904, 1024, 914, 1036); g.lineTo(1008, 1036); g.quadraticCurveTo(1002, 1020, 992, 1000); g.lineTo(1006, 740); g.closePath(); }, 900, 1014, 700, 1040, T);
  for (const s of [-1, 1]) { g.save(); g.translate(960, 0); g.scale(s, 1); hat(() => { g.moveTo(250, 450); g.lineTo(262, 318); g.quadraticCurveTo(310, 290, 352, 320); g.lineTo(336, 450); g.closePath(); g.moveTo(286, 440); g.lineTo(308, 440); g.lineTo(316, 346); g.lineTo(292, 346); g.closePath(); }, 245, 356, 280, 452, () => 0.55); rr(g, 288, 345, 28, 96, 4, '#eedcb8', INK, 4); g.restore(); }
  hat(() => { g.moveTo(640, 468); g.bezierCurveTo(630, 640, 690, 772, 960, 778); g.bezierCurveTo(1230, 772, 1290, 640, 1280, 468); g.closePath(); }, 636, 1284, 440, 780, (u, v) => T(u) * (0.75 + 0.5 * v));
  g.save(); g.beginPath(); g.ellipse(960, 452, 352, 50, 0, 0, TAU); g.fillStyle = '#ecd9b2'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.ellipse(960, 448, 306, 36, 0, 0, TAU); g.fillStyle = '#4a3423'; g.fill(); g.stroke(); g.restore();
  for (let i = -5; i <= 5; i++) { const x = 960 + i * 54 * (1 - Math.abs(i) * 0.012), y = 560 + 20 * (1 - (i / 6) ** 2), w = 24 * Math.cos(i * 0.2); g.lineCap = 'butt'; pl(g, [[x - w, y - 26], [x + w, y - 26], [x + w, y + 26], [x - w * 0.5, y + 26], [x - w * 0.5, y - 6], [x + w * 0.42, y - 6], [x + w * 0.42, y + 8]], null, '#f4e7c9', 9, true); pl(g, [[x - w, y - 26], [x + w, y - 26], [x + w, y + 26], [x - w * 0.5, y + 26], [x - w * 0.5, y - 6], [x + w * 0.42, y - 6], [x + w * 0.42, y + 8]], null, INK, 4, true); }
  for (const q of [514, 612]) { g.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 20 - 1; g.lineTo(960 + u * (318 - (q - 500) * 0.14), q + 20 * (1 - u * u)); } g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); }
});
for (let i = 0; i < 3; i++) { const x = 900 + i * 60; ln(c, x, 452, x + (i - 1) * 8, 330 + 16 * Math.abs(i - 1), INK, 7); ci(c, x + (i - 1) * 8, 330 + 16 * Math.abs(i - 1), 6 + 2 * wave(t, 4, i / 3), '#c2542a'); }
};

/** Kawah gangsa berkaki tiga gaya ukiran, asap setanggi berombak. */
export const X0820BronzeTripodCourt: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
