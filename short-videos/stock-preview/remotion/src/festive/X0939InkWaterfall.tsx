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
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#ece8dd', '#f6f3ea', '#e6e2d6')); for (let j = 0; j < 2; j++) { const p = []; for (let x = 900; x <= W; x += 10) p.push([x, 560 + j * 130 - 300 * Math.exp(-(((x - 1560 + j * 260) / (170 + j * 40)) ** 2)) - 130 * Math.exp(-(((x - 1830 + j * 90) / 110) ** 2)) - 30 * fb(x * 0.02, j)]); pl(g, [...p, [W, 1000], [900, 1000]], lg(g, 0, 260 + j * 120, 0, 860, `rgba(70,76,80,${0.3 + j * 0.13})`, 'rgba(120,124,124,0)')); } spk(g, 9000, 3, '#6b6454', 0.12, 2); });
st(c, 'rk', (g) => { const S = (p, sd) => { pl(g, p, lg(g, 0, 0, 0, 1080, '#3a3b3c', '#5f605e', '#a9a79e')); g.save(); pl(g, p, null); g.clip(); const r = mulberry32(sd), X0 = Math.min(...p.map((q) => q[0])), X1 = Math.max(...p.map((q) => q[0])); for (let i = 0; i < 420; i++) { const x = mx(X0, X1, r()), y = r() * 1080, l = 40 + 190 * r(), d = 30 * (r() - 0.4); g.globalAlpha = 0.1 + 0.34 * r(); cu(g, [[x, y], [x + d * 0.3, y + l * 0.5], [x + d, y + l]], null, r() > 0.38 ? '#141516' : '#e9e5d8', 2 + 17 * r() ** 3); } g.globalAlpha = 1; for (let i = 0; i < 90; i++) ci(g, mx(X0, X1, r()), r() * 1080, 3 + 15 * r() ** 2, `rgba(20,22,22,${0.4 * r()})`); g.restore(); }; S([[-20, -20], [440, -20], [490, 90], [470, 230], [530, 360], [500, 520], [560, 690], [520, 850], [590, 1100], [-20, 1100]], 3); S([[790, -20], [1010, -20], [1060, 120], [1020, 290], [1110, 450], [1070, 640], [1170, 800], [1150, 960], [1260, 1100], [820, 1100], [850, 900], [800, 700], [830, 480], [770, 300], [800, 130]], 8); for (const [x, y, s] of [[980, -6, 1], [1070, 440, 0.8], [470, 210, 0.9], [420, -4, 1]]) for (let q = 0; q < 3; q++) { const px = x + (q - 1) * 46 * s, h = (70 + 40 * hs(q, x)) * s; ln(g, px, y + 10, px + 6, y - h, '#1a1b1c', 7 * s); for (let e = 0; e < 4; e++) el(g, px + 6 + (e % 2 ? 1 : -1) * 15 * s, y - h * (0.5 + e * 0.17), 36 * s * (1 - e * 0.13), 8 * s, 0, 'rgba(24,27,27,.82)'); } });
c.save(); c.beginPath(); c.moveTo(470, -10); c.lineTo(805, -10); c.lineTo(800, 130); c.lineTo(775, 300); c.lineTo(832, 480); c.lineTo(805, 700); c.lineTo(852, 900); c.lineTo(820, 1100); c.lineTo(590, 1100); c.lineTo(525, 850); c.lineTo(556, 690); c.lineTo(504, 520); c.lineTo(526, 360); c.lineTo(474, 230); c.lineTo(486, 90); c.closePath(); c.clip(); re(c, 440, 0, 480, H, lg(c, 470, 0, 850, 0, '#c9c9c2', '#f9f8f2', '#fbfaf5', '#cfcfc8')); for (let i = 0; i < 210; i++) { const k = 3 + (i % 4), q = fr(hs(i, 1) + t * k), x0 = 490 + 320 * hs(i, 2), y = -260 + q * 1420, l = 90 + 260 * hs(i, 3), x = (v) => x0 + 20 * Math.sin(v * 0.006 + x0) + (v > 400 ? (v - 400) * 0.05 : 0); cu(c, [[x(y), y], [x(y + l * 0.33), y + l * 0.33], [x(y + l * 0.66), y + l * 0.66], [x(y + l), y + l]], null, hs(i, 4) > 0.42 ? `rgba(40,44,46,${0.1 + 0.3 * hs(i, 5)})` : 'rgba(255,255,255,.9)', 2 + 9 * hs(i, 6) ** 2); } c.restore();
for (let i = 0; i < 70; i++) { const q = fr(hs(i, 11) + t * (1 + (i % 2))), a = (hs(i, 12) - 0.5) * 2, x = 690 + a * (150 + 420 * q), y = 1060 - 300 * q * (0.4 + 0.6 * hs(i, 13)), r = 60 + 190 * q; op(c, 0.75 * Math.sin(q * Math.PI), () => tr(c, x, y, 0, 1.3, 0.75, () => ci(c, 0, 0, r, rg(c, 0, 0, r, 'rgba(250,248,240,.8)', 'rgba(250,248,240,0)')))); } for (let i = 0; i < 4; i++) { const q = fr(i / 4 + t); tr(c, -500 + q * 2920, 830 + 120 * hs(i, 7), 0, 1, 0.2, () => ci(c, 0, 0, 480, rg(c, 0, 0, 480, 'rgba(250,248,240,.8)', 'rgba(250,248,240,0)'))); } re(c, 0, 960, W, 120, lg(c, 0, 960, 0, 1080, 'rgba(246,243,234,0)', 'rgba(246,243,234,.95)'));
for (let i = 0; i < 3; i++) { const a = TAU * (t + i * 0.04), x = 1480 + 230 * Math.cos(a) + i * 20, y = 250 + 60 * Math.sin(a), f = 9 * wave(t, 7, i * 0.2); cu(c, [[x - 20, y - 5 - f], [x - 7, y - 7], [x, y + 1], [x + 7, y - 7], [x + 20, y - 5 - f]], null, '#2a2b2c', 4); } rr(c, 1740, 900, 64, 64, 6, '#b5382c'); blos(c, 1772, 932, 25, 0.3, '#f6f3ea', '#b5382c');
};

/** Air terjun dakwat jatuh di ngarai sunyi dengan kabus di kakinya. */
export const X0939InkWaterfall: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
