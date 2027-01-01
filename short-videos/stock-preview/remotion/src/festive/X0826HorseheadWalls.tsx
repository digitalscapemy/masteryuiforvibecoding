// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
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
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);
/** Bumbung melengkung dengan hujung cucur naik. */
const roof = (c, x, y, w, h, lift, top, f, s, lw) => { const a = w / 2, b = (w * top) / 2; c.beginPath(); c.moveTo(x - a, y - lift); c.quadraticCurveTo(x - a * 0.62, y - h * 0.12, x - b, y - h); c.lineTo(x + b, y - h); c.quadraticCurveTo(x + a * 0.62, y - h * 0.12, x + a, y - lift); c.quadraticCurveTo(x + a * 0.7, y + h * 0.06, x, y + h * 0.06); c.quadraticCurveTo(x - a * 0.7, y + h * 0.06, x - a, y - lift); c.closePath(); fs(c, f, s, lw); };

const B = [[1700, 400, 1.25, 1], [1150, 520, 1.05, 0], [560, 640, 0.9, 1], [80, 720, 0.75, 0]];

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#e3e6e5', '#f4f4f0', '#dfe3e2')); for (let j = 0; j < 3; j++) { const p = []; for (let x = 0; x <= W; x += 16) p.push([x, 470 + j * 90 - 210 * fb(x * 0.0026 + j * 4, j + 1)]); pl(g, [...p, [W, 1080], [0, 1080]], lg(g, 0, 300 + j * 80, 0, 800 + j * 60, `rgba(96,110,114,${0.34 + j * 0.05})`, 'rgba(150,160,162,0)')); } spk(g, 9000, 5, '#5a5f5f', 0.1, 2.2); });
const gable = (g, x, y, s, rev) => { const st3 = [[-230, 150, 0], [-130, 75, 0], [-42, 0, 0], [42, 0, 1], [130, 75, 1], [230, 150, 1]]; g.beginPath(); g.moveTo(x - 280 * s, 1100); g.lineTo(x - 280 * s, y + 150 * s); g.lineTo(x - 165 * s, y + 150 * s); g.lineTo(x - 165 * s, y + 75 * s); g.lineTo(x - 78 * s, y + 75 * s); g.lineTo(x - 78 * s, y); g.lineTo(x + 78 * s, y); g.lineTo(x + 78 * s, y + 75 * s); g.lineTo(x + 165 * s, y + 75 * s); g.lineTo(x + 165 * s, y + 150 * s); g.lineTo(x + 280 * s, y + 150 * s); g.lineTo(x + 280 * s, 1100); g.closePath(); g.fillStyle = lg(g, 0, y, 0, y + 620 * s, '#fdfdfa', '#f2f3ef', '#d3d8d6'); g.fill(); g.save(); g.clip(); for (let i = 0; i < 46; i++) { const a = x + (hs(i, x) - 0.5) * 560 * s, b = y + hs(x, i) * 500 * s, l = 60 + 210 * hs(i, 3); g.fillStyle = lg(g, 0, b, 0, b + l, `rgba(80,90,92,${0.17 * hs(i, 4)})`, 'rgba(80,90,92,0)'); g.fillRect(a, b, 6 + 30 * hs(i, 5), l); } g.restore();
  const cap = (a, b, yy) => { const L = x + a * s, R0 = x + b * s, Y = y + yy * s; g.beginPath(); g.moveTo(L - 26 * s, Y - 24 * s); g.quadraticCurveTo(L + 4 * s, Y - 18 * s, L + 30 * s, Y - 20 * s); g.lineTo(R0 - 30 * s, Y - 20 * s); g.quadraticCurveTo(R0 - 4 * s, Y - 18 * s, R0 + 26 * s, Y - 24 * s); g.lineTo(R0 + 12 * s, Y + 7 * s); g.lineTo(L - 12 * s, Y + 7 * s); g.closePath(); g.fillStyle = '#23282b'; g.fill(); for (let q = L; q < R0; q += 13 * s) { ln(g, q, Y - 14 * s, q, Y + 6 * s, '#5d676b', 2.4 * s); ci(g, q + 5 * s, Y + 9 * s, 4.6 * s, '#1a1e20'); } rr(g, (L + R0) / 2 - 14 * s, Y - 32 * s, 28 * s, 14 * s, 3, '#23282b'); };
  cap(-292, -158, 150); cap(158, 292, 150); cap(-172, -70, 75); cap(70, 172, 75); cap(-92, 92, 0);
  rr(g, x - 22 * s, y + 130 * s, 44 * s, 58 * s, 3, '#2b3133'); ln(g, x, y + 130 * s, x, y + 188 * s, '#aeb7b8', 3 * s); ln(g, x - 22 * s, y + 158 * s, x + 22 * s, y + 158 * s, '#aeb7b8', 3 * s); pl(g, [[x - 34 * s, y + 128 * s], [x + 34 * s, y + 128 * s], [x + 26 * s, y + 116 * s], [x - 26 * s, y + 116 * s]], '#23282b');
  if (rev) { const Y = y + 330 * s; rr(g, x - 52 * s, Y, 104 * s, 900, 2, '#3a3f41'); rr(g, x - 42 * s, Y + 10 * s, 84 * s, 900, 2, '#a8352a'); ln(g, x, Y + 10 * s, x, 1100, '#5f1d18', 4); roof(g, x, Y, 190 * s, 46 * s, 22 * s, 0.7, '#23282b'); } };
st(c, 'w', (g) => { for (const [x, y, s, r] of B) { const hz = (x / W) * 0; gable(g, x, y, s, r); } re(g, 0, 860, W, 220, lg(g, 0, 860, 0, 1080, 'rgba(232,236,235,0)', 'rgba(226,231,230,.96)')); });
for (let i = 0; i < 330; i++) { const k = 2 + (i % 3), q = fr(hs(i, 1) + t * k * 3), l = 26 + 40 * hs(i, 3), x = hs(i, 2) * (W + 120) - q * 70, y = -80 + q * 1240; ln(c, x, y, x - l * 0.06, y + l, `rgba(70,84,92,${0.12 + 0.24 * hs(i, 4)})`, 1.2 + 1.4 * hs(i, 5)); }
for (const [x, y, s] of B) for (let i = 0; i < 12; i++) { const d = [-280, -250, -215, -180, -150, -95, 95, 150, 180, 215, 250, 280][i], yy = y + (Math.abs(d) > 170 ? 160 : Math.abs(d) > 90 ? 85 : 10) * s, q = fr(hs(i, x) + t * (2 + (i % 2))), f = Math.max(0, (q - 0.3) / 0.7); tr(c, x + d * s, yy + f * f * 520 * s, 0, 1, 1, () => el(c, 0, 0, 3.4 * s * sm(0, 0.3, q), (5 + 9 * f) * s * sm(0, 0.3, q), 0, `rgba(70,88,96,${0.75 * (1 - f)})`)); }
for (let i = 0; i < 26; i++) { const q = fr(hs(i, 9) + t * 2), x = hs(i, 8) * W, y = 1000 + 70 * hs(i, 7); op(c, 1 - q, () => el(c, x, y, 50 * q, 11 * q, 0, null, 'rgba(70,88,96,.5)', 2)); }
for (let i = 0; i < 4; i++) { const q = fr(i / 4 + t); tr(c, -500 + q * 2900, 800 + 60 * hs(i, 2), 0, 2.4, 0.3, () => ci(c, 0, 0, 260, rg(c, 0, 0, 260, 'rgba(255,255,255,.7)', 'rgba(255,255,255,0)'))); }
};

/** Dinding berundak putih dalam hujan halus, air menitis dari cucuran. */
export const X0826HorseheadWalls: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
