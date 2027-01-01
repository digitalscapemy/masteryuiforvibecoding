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
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);
/** Titik contoh pada lengkung Bezier. */
const bz = (a, b, d, e, n = 24) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((q) => v * v * v * a[q] + 3 * v * v * u * b[q] + 3 * v * u * u * d[q] + u * u * u * e[q]); });



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#e9e4d4', '#f4efe0', '#e3ddcb')); ci(g, 1300, 330, 90, 'rgba(214,96,62,.85)'); for (let j = 0; j < 3; j++) { const p = []; for (let x = 0; x <= W; x += 9) { const e = Math.max(0, Math.sin(x * 0.0052 + j * 2.1)) ** 2 * (250 - j * 46) + Math.max(0, Math.sin(x * 0.0117 + j)) ** 3 * 120 + 26 * fb(x * 0.03, j); p.push([x, 720 + j * 46 - e]); } pl(g, [...p, [W, 1000], [0, 1000]], lg(g, 0, 400, 0, 860, `rgba(74,90,100,${0.3 + j * 0.13})`, 'rgba(180,186,180,.05)')); cu(g, p, null, `rgba(50,60,70,${0.2 + j * 0.12})`, 2.5); } spk(g, 9000, 3, '#7a6a48', 0.13, 2); });
const sea = (y, n, r, a, d, k) => { for (let i = 0; i < n; i++) { const q = fr(i / n + d * t), x = -r * 1.6 + q * (W + r * 3.2), yy = y + 15 * wave(t, 1, i * 0.37); for (let e = 0; e < 5; e++) { const ex = x + (e - 2) * r * 0.55, er = r * (0.44 + 0.4 * hs(i * 5 + e, n)); tr(c, ex, yy - er * 0.1, 0, 2.1, 0.8, () => ci(c, 0, 0, er, rg(c, 0, -er * 0.25, er * 1.05, `rgba(255,254,248,${a})`, [0.45, `rgba(240,240,232,${a * 0.95})`], [0.8, `rgba(206,210,206,${a * 0.5})`], 'rgba(200,206,204,0)'))); } } };
re(c, 0, 800, W, 280, lg(c, 0, 780, 0, 1000, 'rgba(226,226,216,0)', 'rgba(226,226,216,1)')); sea(770, 7, 120, 0.9, 1); sea(850, 6, 150, 0.95, -1);
st(c, 'cliff', (g) => { const p = [[-20, 420], [120, 400], [240, 440], [350, 430], [470, 500], [560, 520], [610, 600], [580, 690], [650, 780], [600, 880], [700, 1100], [-20, 1100]]; pl(g, p, lg(g, 0, 400, 640, 900, '#8b867a', '#a39c8c', '#6b675f')); g.save(); g.clip(); for (let i = 0; i < 170; i++) { const x = hs(i, 1) * 720, y = 400 + hs(i, 2) * 700, l = 40 + 150 * hs(i, 3); cu(g, [[x, y], [x + 16 * hs(i, 4), y + l * 0.5], [x + 42 * (hs(i, 5) - 0.3), y + l]], null, hs(i, 6) > 0.35 ? `rgba(40,38,36,${0.34 * hs(i, 7)})` : 'rgba(232,224,204,.3)', 2 + 12 * hs(i, 8) ** 2); } for (let i = 0; i < 90; i++) ci(g, hs(i, 9) * 620, 420 + hs(i, 10) * 600, 4 + 10 * hs(i, 11), `rgba(70,92,62,${0.35 * hs(i, 12)})`); g.restore(); pl(g, p, null, 'rgba(36,34,32,.8)', 5); });
const B = (p, w, f = '#3b2c22') => { for (let i = 1; i < p.length; i++) { const k = i / p.length; ln(c, ...p[i - 1], ...p[i], f, w * (1 - 0.62 * k)); } for (let i = 2; i < p.length; i += 2) ln(c, p[i - 1][0] - 2, p[i - 1][1] - w * 0.2, p[i][0] - 2, p[i][1] - w * 0.16, 'rgba(190,150,112,.5)', w * 0.2 * (1 - i / p.length)); }; const s0 = (x) => 7 * ((x - 440) / 700) * wave(t, 1, 0.1) ; const V = (pts) => pts.map(([x, y]) => [x, y + s0(x) * 1.2]); B(V(bz([430, 520], [460, 430], [560, 430], [590, 330], 18)), 58); B(V(bz([590, 330], [620, 250], [560, 190], [640, 140], 14)), 30); B(V(bz([560, 400], [720, 350], [900, 400], [1120, 340], 24)), 36); B(V(bz([760, 372], [840, 330], [900, 290], [1000, 280], 12)), 18); B(V(bz([590, 340], [500, 290], [420, 280], [340, 250], 12)), 24); B(V(bz([610, 260], [700, 220], [780, 230], [860, 190], 12)), 20); B(V(bz([870, 385], [960, 420], [1000, 440], [1080, 440], 10)), 16);
const pad = (x, y, w, ph) => { const Y = y + s0(x) * 1.2 + 4 * wave(t, 2, ph); for (let r = 0; r < 3; r++) { const n = Math.round(w / 13); for (let i = 0; i <= n; i++) { const u = i / n * 2 - 1, bx2 = x + u * w * (1 - r * 0.16), by = Y - r * 15 + 10 * u * u; for (let e = -3; e <= 3; e++) { const a = -Math.PI / 2 + e * 0.4 + u * 0.3 + 0.07 * wave(t, 2, ph + u * 0.2); ln(c, bx2, by, bx2 + Math.cos(a) * 24, by + Math.sin(a) * 21, ['#24443a', '#38624c', '#587f58'][(r + (e + 3)) % 3], 3); } } } }; for (const [x, y, w, p] of [[640, 130, 92, 0], [1120, 330, 120, 0.2], [990, 272, 96, 0.35], [850, 184, 92, 0.5], [340, 244, 96, 0.65], [1076, 434, 86, 0.8], [760, 344, 84, 0.1], [460, 262, 74, 0.3], [910, 388, 78, 0.55], [700, 214, 66, 0.9]]) pad(x, y, w, p);
sea(960, 5, 190, 1, 1); sea(1060, 5, 200, 1, -1);
};

/** Pokok pain menyambut di tebing granit atas lautan awan berombak. */
export const X0914GuestPineCliff: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
