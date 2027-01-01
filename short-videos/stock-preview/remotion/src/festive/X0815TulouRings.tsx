// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, '#a9b97a'); for (let j = 0; j < 26; j++) { const p = []; for (let x = -40; x <= W + 40; x += 40) p.push([x, j * 48 - 60 + 36 * Math.sin(x * 0.0035 + j * 0.25) + 12 * Math.sin(x * 0.011 + j)]); cu(g, p, null, j % 2 ? '#8fa564' : '#c2cc8e', 13); } for (let i = 0; i < 170; i++) { const a = hs(i, 1) * TAU, r = 560 + 620 * hs(i, 2); el(g, 960 + Math.cos(a) * r + 6, 540 + Math.sin(a) * r + 9, 26, 24, 0, 'rgba(50,60,30,.3)'); ci(g, 960 + Math.cos(a) * r, 540 + Math.sin(a) * r, 16 + 12 * hs(i, 3), ['#5f8350', '#4c6f45', '#76985c'][i % 3]); } spk(g, 9000, 3, '#4f4a20', 0.15, 2.4); ci(g, 980, 566, 500, 'rgba(50,45,20,.35)'); ci(g, 960, 540, 486, '#d8b98a'); });
const ring = (R0, R1, n, gates, rot, base) => tr(c, 960, 540, rot, 1, 1, () => {
  const mid = (R0 + R1) / 2; c.save(); c.rotate(-rot); c.beginPath(); c.arc(9, 12, R1, 0, TAU); c.arc(9, 12, R0, 0, TAU, true); c.fillStyle = 'rgba(50,30,15,.35)'; c.fill(); c.restore();
  for (let i = 0; i < n; i++) { const a = (i / n) * TAU, b = ((i + 1) / n) * TAU + 0.003, l = 0.5 + 0.5 * Math.cos(a + rot - 3.9); for (const [p, q, s] of [[R0, mid, -1], [mid, R1, 1]]) { c.beginPath(); c.arc(0, 0, q, a, b); c.arc(0, 0, p, b, a, true); c.closePath(); c.fillStyle = sh(base, (s > 0 ? l : 1 - l) * 0.42 - 0.24 + (i % 2 ? 0.05 : 0)); c.fill(); } }
  for (let i = 0; i < n; i++) { const a = (i / n) * TAU; ln(c, Math.cos(a) * (R0 + 3), Math.sin(a) * (R0 + 3), Math.cos(a) * (R1 - 3), Math.sin(a) * (R1 - 3), 'rgba(45,25,18,.35)', 2); }
  ci(c, 0, 0, mid, null, '#4b352c', 9); ci(c, 0, 0, mid, null, '#a07d63', 3); ci(c, 0, 0, R1, null, '#e7cda0', 6); ci(c, 0, 0, R0, null, '#e7cda0', 5);
  for (let i = 0; i < gates; i++) { c.save(); c.rotate((i / gates) * TAU); rr(c, R0 - 10, -24, R1 - R0 + 20, 48, 6, '#7c3f2c', '#4b2a20', 3); rr(c, R0 - 4, -4, R1 - R0 + 8, 8, 4, '#e0a85c'); c.restore(); }
});
ring(360, 474, 96, 4, (TAU / 4) * t, '#7a5a4a'); ring(236, 318, 72, 6, (-TAU / 6) * t * 2, '#8d6650'); ring(132, 196, 48, 4, (TAU / 4) * t * 2, '#a0735a');
tr(c, 960, 540, 0, 1, 1, () => { ci(c, 5, 7, 88, 'rgba(50,30,15,.35)'); for (let i = 0; i < 16; i++) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 84, (i / 16) * TAU, ((i + 1) / 16) * TAU + 0.01); c.fillStyle = sh('#b5422f', 0.3 * Math.cos((i / 16) * TAU - 3.9) - 0.05); c.fill(); } ci(c, 0, 0, 84, null, '#f0cf8d', 5); ci(c, 0, 0, 16, '#f2c14e', '#8b4b1e', 4); });
for (let i = 0; i < 12; i++) { const q = fr(i / 12 + t), x = -160 + q * 2240, y = 60 + 960 * hs(i, 4), f = wave(t, 7, hs(i, 1)); op(c, 0.3, () => pl(c, [[x + 26, y + 60], [x + 4, y + 52 - 12 * f], [x + 14, y + 64], [x + 4, y + 76 + 12 * f]], '#2c2a14')); pl(c, [[x + 16, y], [x - 8, y - 20 + 9 * f], [x + 2, y], [x - 8, y + 20 - 9 * f]], '#fffaf0'); }
};

/** Rumah tanah bulat Hakka dari atas, gelang bangunan berputar berlawanan. */
export const X0815TulouRings: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
