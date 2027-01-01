// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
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
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);
/** Bumbung melengkung dengan hujung cucur naik. */
const roof = (c, x, y, w, h, lift, top, f, s, lw) => { const a = w / 2, b = (w * top) / 2; c.beginPath(); c.moveTo(x - a, y - lift); c.quadraticCurveTo(x - a * 0.62, y - h * 0.12, x - b, y - h); c.lineTo(x + b, y - h); c.quadraticCurveTo(x + a * 0.62, y - h * 0.12, x + a, y - lift); c.quadraticCurveTo(x + a * 0.7, y + h * 0.06, x, y + h * 0.06); c.quadraticCurveTo(x - a * 0.7, y + h * 0.06, x - a, y - lift); c.closePath(); fs(c, f, s, lw); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, W, H, '#efe7d6', '#f6f0e2', '#dcd6c6')); for (let j = 0; j < 3; j++) { const p = [[1050 - j * 30, 1080]]; for (let x = 1050; x <= W; x += 18) p.push([x, 620 + j * 110 - 260 * Math.exp(-(((x - 1620 + j * 190) / (190 + j * 40)) ** 2)) - 30 * fb(x * 0.02, j)]); pl(g, [...p, [W, 1080]], lg(g, 0, 330, 0, 1000, `rgba(90,105,112,${0.24 + j * 0.1})`, 'rgba(90,105,112,0)')); } spk(g, 7000, 4, '#7b6a4c', 0.12, 2); });
st(c, 'cliff', (g) => {
  const e = (y) => 800 + 90 * Math.sin(y * 0.006) + 60 * fb(y * 0.018, 3) + 26 * fb(y * 0.07, 8), p = [[-10, -10]]; for (let y = -10; y <= 1090; y += 9) p.push([e(y), y]); pl(g, [...p, [-10, 1090]], lg(g, 0, 0, 900, 0, '#6d6960', '#948d7e', '#b9b09c')); g.save(); g.clip();
  for (let i = 0; i < 520; i++) { const y = hs(i, 1) * 1100, x = hs(i, 2) * 960, l = 60 + 190 * hs(i, 3); g.globalAlpha = 0.07 + 0.25 * hs(i, 5); cu(g, [[x, y], [x + 16 * (hs(i, 6) - 0.5), y + l * 0.4], [x + 40 * (hs(i, 7) - 0.3), y + l]], null, hs(i, 8) > 0.3 ? '#2c2b2a' : '#efe6d2', 2 + 12 * hs(i, 4) ** 3); } g.globalAlpha = 1; for (let i = 0; i < 260; i++) ci(g, hs(i, 11) * 900, hs(i, 12) * H, 3 + 13 * hs(i, 13), `rgba(60,80,58,${0.3 * hs(i, 14)})`); g.restore();
});
st(c, 'temple', (g) => {
  const ink = '#33241f', hall = (x, y, w, h, n) => { pl(g, [[x - 20, y + 8], [x + w + 20, y + 8], [x + w + 30, y + h + 60], [x - 30, y + h + 60]], 'rgba(20,15,15,.25)'); re(g, x, y, w, h, '#b5573e'); for (let i = 0; i <= n; i++) re(g, x + (w * i) / n - 5, y, 10, h, '#7f2f22'); for (let i = 0; i < n; i++) { const a = x + (w * i) / n + 12, b = w / n - 24; re(g, a, y + h * 0.24, b, h * 0.5, '#3a2a28'); for (let q = 1; q < 4; q++) { ln(g, a + (b * q) / 4, y + h * 0.24, a + (b * q) / 4, y + h * 0.74, '#d8a66a', 2); } ln(g, a, y + h * 0.5, a + b, y + h * 0.5, '#d8a66a', 2); } re(g, x - 24, y + h, w + 48, 13, '#5f3526'); for (let i = 0; i <= n * 3; i++) re(g, x - 20 + ((w + 40) * i) / (n * 3) - 2, y + h - 28, 4, 30, '#8c3b2a'); re(g, x - 22, y + h - 30, w + 44, 5, '#8c3b2a'); roof(g, x + w / 2, y + 12, w + 110, 78, 36, 0.58, '#4b5350', ink, 4); for (let q = -8; q <= 8; q++) ln(g, x + w / 2 + q * w * 0.04, y - 62, x + w / 2 + q * (w + 60) * 0.056, y + 4, 'rgba(20,20,20,.5)', 3); rr(g, x + w * 0.16, y - 78, w * 0.68, 13, 5, '#39403e'); };
  const post = (x, y, L, dx) => { ln(g, x, y, x + dx, y + L, '#4a2c20', 9); ln(g, x - 2, y, x + dx - 2, y + L, '#a5684a', 3); };
  for (const [x, l] of [[420, 210], [500, 236], [580, 220], [660, 250], [740, 226], [820, 120]]) post(x, 480, l, -36); for (const [x, l] of [[170, 190], [250, 220], [330, 200]]) post(x, 630, l, -22); for (const [x, l] of [[560, 150], [640, 170], [720, 150]]) post(x, 270, 130, -4);
  hall(540, 170, 250, 100, 4); hall(400, 372, 450, 112, 6); hall(150, 530, 230, 102, 3); pl(g, [[370, 612], [412, 612], [412, 498], [404, 486], [370, 600]], '#6c4030'); for (let i = 0; i < 7; i++) ln(g, 372 + i * 5, 604 - i * 16, 412, 604 - i * 16, '#c99a67', 4);
});
for (const [x, y] of [[496, 156], [833, 156], [351, 358], [899, 358], [102, 516], [428, 516]]) tr(c, x, y, 0.3 * wave(t, 2, x * 0.01), 1, 1, () => { ln(c, 0, 0, 0, 12, '#33241f', 2); pl(c, [[-6, 12], [6, 12], [9, 28], [-9, 28]], '#b8893a'); ln(c, 0, 28, 0, 38, '#b8893a', 3); });
for (let i = 0; i < 46; i++) { const q = fr(hs(i, 1) + t * (1 + (i % 2)) * 0.5 * 2), L = i % 3, x = [1150, 950, 300][L] + (hs(i, 2) - 0.5) * 900 + 60 * Math.sin(q * 4 + i), y = 1180 - q * [620, 520, 330][L], r = 120 + 170 * hs(i, 3); op(c, 0.5 * Math.sin(q * Math.PI) ** 1.5, () => tr(c, x, y, 0, 1.5, 0.55, () => ci(c, 0, 0, r, rg(c, 0, 0, r, 'rgba(250,246,236,.85)', 'rgba(250,246,236,0)')))); }
for (let i = 0; i < 6; i++) { const a = TAU * (t + i * 0.035), x = 1370 + 260 * Math.cos(a) + i * 24, y = 290 + 74 * Math.sin(a) + i * 9, f = 7 * wave(t, 8, i * 0.17); cu(c, [[x - 17, y - 5 - f], [x - 6, y - 7], [x, y], [x + 6, y - 7], [x + 17, y - 5 - f]], null, '#3c3835', 3.4); }
};

/** Kuil kayu bertiang tergantung di tebing, kabus menaiki ngarai. */
export const X0816CliffHangingTemple: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
