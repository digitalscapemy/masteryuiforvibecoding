// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hd = (t, a, b, d, e) => sm(a, b, t) * (1 - sm(d, e, t));
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, '#2f8f95'); for (let j = 0; j < 12; j++) { const y = 260 + j * 76, p = []; for (let x = -20; x <= W + 20; x += 20) p.push([x, y + 11 * Math.sin(x * 0.011 + j * 1.3)]); pl(g, [...p.map(([x, y2]) => [x, y2 - 7]), [W, H], [0, H]], 'rgba(8,50,60,.25)'); pl(g, [...p, [W + 20, H], [-20, H]], mc('#a9d9cf', '#1f6f80', j / 11)); } re(g, 0, 0, W, 215, '#f6e6c4'); for (let i = 0; i < 24; i++) for (let j = 0; j < 4; j++) blos(g, i * 84 + (j % 2) * 42, 20 + j * 58, 11, 0, 'rgba(226,150,110,.4)', '#f6e6c4', 4); const h = []; for (let x = 0; x <= W; x += 20) h.push([x, 220 - 110 * Math.abs(Math.sin(x * 0.004 + 1))]); pl(g, [...h, [W, 270], [0, 270]], '#e59a6a'); pl(g, [[0, 226], [W, 216], [W, 262], [0, 262]], '#1f6f5c'); spk(g, 9000, 3, '#0c3038', 0.12, 2.2); });
for (let j = 0; j < 9; j++) { const y = 330 + j * 82, s = 0.6 + j * 0.07; for (let i = 0; i < 4; i++) { const q = fr(i / 4 + hs(i, j) + t * (j % 2 ? 1 : 1)), x = W + 260 - q * (W + 520); cu(c, [[x - 90 * s, y], [x - 30 * s, y - 12 * s], [x + 30 * s, y - 12 * s], [x + 90 * s, y]], null, 'rgba(240,250,244,.45)', 5); } }
const wake = (X, Y, s) => { for (let i = 0; i < 9; i++) { const q = fr(i / 9 + t * 3), x = X - 120 * s - q * 760 * s, w = 20 + 150 * q; op(c, (1 - q) * sm(0, 0.1, q) * 0.9, () => { for (const m of [-1, 1]) cu(c, [[x + 50 * s, Y + 10 + m * w * 0.55 * s], [x, Y + 10 + m * w * 0.85 * s], [x - 70 * s, Y + 10 + m * w * s * 1.05]], null, '#f4fbf4', 8 * (1 - q) + 2); }); } };
const sp = (shape, f, dx = 7, dy = 9) => { c.save(); c.translate(dx, dy); c.beginPath(); shape(); c.fillStyle = 'rgba(8,40,50,.3)'; c.fill(); c.restore(); c.beginPath(); shape(); c.fillStyle = f; c.fill(); }, pat = (shape, fn) => { c.save(); c.beginPath(); shape(); c.clip(); fn(); c.restore(); };
const duck = (X, Y, s, male, ph) => { const by = 7 * wave(t, 3, ph), nod = 0.07 * wave(t, 3, ph + 0.2); wake(X, Y, s); el(c, X, Y + 30, 190 * s, 20 * s, 0, 'rgba(8,50,60,.35)'); tr(c, X, Y + by, 0.016 * wave(t, 3, ph + 0.1), s, s, () => { const A = male ? '#e2702e' : '#b59a84', B = male ? '#6a3a80' : '#8f7868'; sp(() => { c.moveTo(-150, -8); c.quadraticCurveTo(-230, -50, -226, -84); c.quadraticCurveTo(-180, -66, -110, -50); c.closePath(); }, male ? '#1f5a78' : '#6b5a50'); const bd = () => { c.moveTo(-176, -34); c.bezierCurveTo(-120, 54, 110, 58, 156, -14); c.bezierCurveTo(168, -62, 120, -100, 66, -92); c.bezierCurveTo(0, -96, -90, -80, -176, -34); c.closePath(); }; sp(bd, '#f6ead2'); pat(bd, () => { for (let j = 0; j < 7; j++) for (let i = 0; i < 20; i++) ci(c, -170 + i * 18 + (j % 2) * 9, -20 + j * 12, 3, mc(A, '#ffffff', 0.35)); }); const ch = () => { c.moveTo(156, -14); c.bezierCurveTo(168, -66, 120, -100, 74, -94); c.quadraticCurveTo(64, -30, 96, 34); c.quadraticCurveTo(140, 20, 156, -14); c.closePath(); }; sp(ch, B, 3, 4); pat(ch, () => { for (let i = 0; i < 9; i++) ln(c, 60 + i * 13, -100, 84 + i * 13, 50, 'rgba(255,255,255,.28)', 4); }); const wg = () => { c.moveTo(60, -78); c.bezierCurveTo(30, 12, -80, 20, -160, -30); c.bezierCurveTo(-100, -84, -20, -104, 60, -78); c.closePath(); }; sp(wg, male ? '#2f6fa0' : '#a58a74', 5, 7); pat(wg, () => { for (let r = 0; r < 5; r++) for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(46 - i * 24 - r * 5, -74 + r * 20 + i * 5, 14, 0.1, 2.9); c.strokeStyle = 'rgba(255,248,226,.6)'; c.lineWidth = 3.5; c.stroke(); } }); if (male) { const sl = () => { c.moveTo(-60, -70); c.quadraticCurveTo(-130, -150, -86, -196); c.quadraticCurveTo(-34, -160, -6, -84); c.closePath(); }; sp(sl, '#f2963c'); pat(sl, () => { for (let i = 0; i < 6; i++) cu(c, [[-40 + i * 7, -76], [-84 + i * 8, -130], [-86 + i * 6, -196]], null, i % 2 ? '#fff0cf' : '#c9501f', 4); }); } c.save(); c.translate(112, -80); c.rotate(nod); sp(() => { c.moveTo(-34, 14); c.quadraticCurveTo(-30, -50, -6, -84); c.lineTo(58, -84); c.quadraticCurveTo(50, -30, 42, 10); c.closePath(); }, male ? '#d8581f' : '#a58a74', 4, 5); if (male) { for (let i = 0; i < 9; i++) pl(c, [[-8 + i * 5, -62], [-36 + i * 7, 12 + 5 * Math.sin(i)], [-26 + i * 7, 10]], i % 2 ? '#f2963c' : '#b8431a'); } const hd = () => { c.moveTo(70, -98); c.bezierCurveTo(72, -140, 30, -156, -4, -142); c.bezierCurveTo(-50, -132, -76, -104, -84, -66); c.bezierCurveTo(-48, -84, -28, -70, 4, -62); c.bezierCurveTo(40, -58, 66, -68, 70, -98); c.closePath(); }; sp(hd, male ? '#1f7a62' : '#9a8272', 4, 5); if (male) { pa(c, 'M62 -118 C20 -126 -30 -116 -76 -72 C-40 -84 0 -84 40 -84 C60 -84 68 -98 62 -118', '#fff6e2'); pa(c, 'M70 -112 C60 -146 20 -158 -14 -144 C10 -136 40 -128 66 -118', '#6a3a80'); } ci(c, 38, -104, 8.5, '#1a1418'); ci(c, 41, -107, 3, '#fff'); if (!male) ci(c, 38, -104, 13, null, '#fff6e2', 4); pa(c, 'M68 -110 Q100 -104 104 -92 Q90 -84 66 -88 Z', male ? '#d8352c' : '#7d6a60'); c.restore(); }); }; duck(840 + 16 * wave(t, 1), 560, 0.92, 0, 0.3); duck(1120 + 16 * wave(t, 1, 0.1), 740, 1.25, 1, 0);
for (let i = 0; i < 6; i++) { const q = fr(i / 6 + t), x = W + 200 - q * (W + 400), y = 400 + 600 * hs(i, 7); tr(c, x, y, 0.3 * wave(t, 2, i * 0.2), 1, 0.7, () => { el(c, 6, 9, 26, 15, 0, 'rgba(8,40,50,.3)'); el(c, 0, 0, 26, 15, 0, ['#f4a5b4', '#f6d06a', '#f6ead2'][i % 3]); ln(c, -20, 0, 20, 0, 'rgba(120,60,40,.4)', 3); }); }
};

/** Sepasang itik mandarin berenang seiring meninggalkan jejak air. */
export const X0927MandarinDuckWake: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
