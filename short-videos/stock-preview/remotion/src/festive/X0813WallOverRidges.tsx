// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });

const R = (j, x) => 470 + j * 105 - (170 - j * 14) * Math.sin(x * (0.0027 + j * 0.0004) + j * 2.3) * 0.62 - 52 * Math.sin(x * 0.0078 + j * 1.4) - 15 * Math.sin(x * 0.021 + j * 5);
const COL = ['#a9c9dd', '#7fadcb', '#4f86b0', '#2f628f', '#1c426b'];
const wall = (g, j, s, f, top) => { const p = [], q = []; for (let x = -20; x <= W + 20; x += 6) { const y = R(j, x); p.push([x, y - 30 * s + (Math.floor((x + 20) / (12 * s)) % 2 ? 7 * s : 0)]); q.push([x, y + 16 * s]); } pl(g, [...p, ...q.reverse()], f); const m = []; for (let x = -20; x <= W + 20; x += 12) m.push([x, R(j, x) - 16 * s]); cu(g, m, null, top, 3 * s); };

const draw = (c, t) => {
st(c, 'sky', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, 760, '#ffb37a', '#ffd9a6', '#fdf0d4')); for (let i = 4; i >= 0; i--) ci(g, 1330, 330, 110 + i * 62, `rgba(255,246,220,${i ? 0.16 : 1})`); });
const cloud = (j, n, y, s, f) => { for (let i = 0; i < n; i++) { const q = fr(i / n + hs(i, j) * 0.1 + t * (j % 2 ? 1 : -1)), x = -350 + q * (W + 700), yy = y + 60 * hs(j, i); ruyi(c, x + 8, yy + 12, s, 'rgba(15,45,80,.2)'); ruyi(c, x, yy, s, f, 'rgba(90,140,180,.55)', 4, i % 2 ? 1 : -1); } };
for (let j = 0; j < 5; j++) {
  st(c, 'r' + j, (g) => { const p = []; for (let x = -20; x <= W + 20; x += 10) p.push([x, R(j, x)]); const sh0 = (dy, f) => pl(g, [...p.map(([x, y]) => [x, y + dy]), [W + 20, 1100], [-20, 1100]], f); for (let i = 5; i > 0; i--) sh0(-i * 4, 'rgba(10,40,75,.055)');
    if (j === 2 || j === 3) { const s = j === 2 ? 1 : 1.7; wall(g, j, s, j === 2 ? '#e8d3b0' : '#f6e3c0', j === 2 ? '#b98e62' : '#c9996a'); for (const x of j === 2 ? [330, 800, 1130, 1600] : [180, 720, 1390]) { const y = R(j, x), w = 42 * s; pl(g, [[x - w, y + 30 * s], [x - w * 0.9, y - 74 * s], [x + w * 0.9, y - 74 * s], [x + w, y + 30 * s]], j === 2 ? '#dcc096' : '#edd3a6'); for (let i = -3; i <= 3; i += 2) re(g, x + i * 11.5 * s - 7 * s, y - 88 * s, 14 * s, 16 * s, j === 2 ? '#dcc096' : '#edd3a6'); for (const i of [-1, 0, 1]) rr(g, x + i * 22 * s - 6 * s, y - 50 * s, 12 * s, 22 * s, [6 * s, 6 * s, 0, 0], '#8d6340'); } }
    sh0(0, lg(g, 0, 380 + j * 80, 0, 1080, COL[j], sh(COL[j], 0.22))); const q = mulberry32(j + 3); g.save(); g.clip(); for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(255,255,255,${0.06 * q()})`; g.fillRect(q() * W, 300 + q() * 780, 3, 1.5); } g.restore(); if (j > 2) for (let i = 0; i < 46; i++) { const x = hs(i, j) * W, y = R(j, x) + 30 + 130 * hs(j, i), h = 26 + 26 * hs(i, 7); pl(g, [[x, y - h], [x - h * 0.36, y], [x + h * 0.36, y]], sh(COL[j], j === 3 ? -0.22 : 0.16)); } });
  if (j < 4) cloud(j, 3, 500 + j * 110, 0.8 + j * 0.28, ['#fffaf0', '#fdf7ee', '#f4f8fb', '#e7f1f8'][j]);
}
};

/** Tembok panjang dan menara kawal papercut, awan mengalir antara rabung. */
export const X0813WallOverRidges: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
