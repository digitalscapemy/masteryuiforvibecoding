// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const mx = (a, b, k) => a + (b - a) * k;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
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
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 960, 460, 1200, '#8c2438', '#4d1020', '#1f060e')); for (let i = -14; i < 15; i++) { const p = [[960 + i * 130, 0], [960 + i * 138 + 20 * Math.sin(i), 540], [960 + i * 150, 1080]]; cu(g, p, null, i % 2 ? 'rgba(255,170,170,.06)' : 'rgba(0,0,0,.2)', 60); } });
const G1 = '#f3c654', G2 = '#8d5c14', B1 = '#2f8fd0', B2 = '#8fd6f2', pearl = (x, y, r) => { ci(c, x, y, r, rg(c, x - r * 0.3, y - r * 0.35, r * 1.5, '#ffffff', '#f3e9e4', '#b99f9c')); }, CY = 690;
const tassel = (x, y, n, r, p, k = 1) => { let px = x, py = y, a = 0.05 * wave(t, 2, p) + 0.018 * wave(t, 7, p * 3); for (let i = 0; i < n; i++) { a += 0.007 * wave(t, 5, p + i * 0.05); const nx = px + Math.sin(a) * r * 2.15, ny = py + Math.cos(a) * r * 2.15; pearl(nx, ny, i % 5 === 4 ? r * 1.25 : r); if (i % 5 === 4) ci(c, nx, ny, r * 0.5, '#d8344a'); px = nx; py = ny; } pa(c, `M${px} ${py + r} q${-r * 1.4} ${r * 2} 0 ${r * 3.6} q${r * 1.4} ${-r * 1.6} 0 ${-r * 3.6}`, '#d8344a', G1, 2); };
for (const s of [-1, 1]) for (let i = 0; i < 5; i++) tassel(960 + s * (322 + i * 22), 660 - i * 12, 15 - i, 8.5, i * 0.13 + (s > 0 ? 0.4 : 0));
const fl = (x, y, r, n, ph) => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU + ph; c.save(); c.translate(x + Math.cos(a) * r * 0.58, y + Math.sin(a) * r * 0.58); c.rotate(a); el(c, 0, 0, r * 0.46, r * 0.32, 0, lg(c, -r * 0.4, 0, r * 0.4, 0, B2, B1, '#15509a'), G1, 3); ln(c, -r * 0.3, 0, r * 0.28, 0, G1, 2); c.restore(); } ci(c, x, y, r * 0.25, G1, G2, 2); pearl(x, y, r * 0.17); };
const wing = (s) => tr(c, 960 + s * 60, 350, 0, s, 1, () => { const fp = 0.1 * wave(t, 2); for (let i = 8; i >= 0; i--) { const a = -1.28 + i * 0.17 + fp * (1 - i / 10), L = 350 - i * 20; c.save(); c.rotate(a); c.beginPath(); c.moveTo(20, 0); c.quadraticCurveTo(L * 0.6, -25, L, 0); c.quadraticCurveTo(L * 0.6, 25, 20, 0); fs(c, lg(c, 0, 0, L, 0, G2, G1, '#fff0b8'), G2, 2.5); el(c, L - 36, 0, 23, 10, 0, B1, G1, 2.5); ln(c, 30, 0, L - 60, 0, '#a8741c', 2.5); c.restore(); } });
wing(-1); wing(1); for (let j = 0; j < 2; j++) for (let i = 0; i < 15 - j * 3; i++) { const n = 14 - j * 3, u = (i / n) * 2 - 1, a = -Math.PI / 2 + u * 1.28, R = 372 + j * 62, tb = 0.02 * wave(t, 6, i * 0.17 + j * 0.3) + 0.012 * wave(t, 9, i * 0.31), x = 960 + Math.cos(a + tb) * R, y = CY - 30 + Math.sin(a + tb) * R * 0.95; ln(c, 960 + Math.cos(a) * 300, CY - 30 + Math.sin(a) * 285, x, y, G1, 2.5); for (let q = 0; q < 9; q++) ci(c, x + Math.cos(q * 0.7) * 11, y + Math.sin(q * 0.7) * 11, 10, j ? '#f27a92' : '#e8425e'); ci(c, x - 4, y - 5, 9, '#ffb3c0'); }
c.beginPath(); c.moveTo(632, CY); c.bezierCurveTo(620, 480, 760, 380, 960, 372); c.bezierCurveTo(1160, 380, 1300, 480, 1288, CY); c.quadraticCurveTo(960, CY - 84, 632, CY); c.closePath(); fs(c, lg(c, 632, 400, 1288, 700, '#fbe39a', '#d9a038', '#8d5c14'), G2, 5); c.save(); c.clip(); for (let j = 0; j < 9; j++) for (let i = 0; i < 24; i++) { const x = 620 + i * 30 + (j % 2) * 15, y = 380 + j * 38; ci(c, x, y, 13, null, 'rgba(110,66,10,.5)', 2.5); } c.restore();
for (const [x, y, r, n, k] of [[960, 530, 84, 8, 0], [800, 560, 60, 7, 1], [1120, 560, 60, 7, 2], [700, 625, 44, 6, 3], [1220, 625, 44, 6, 4], [868, 448, 44, 6, 5], [1052, 448, 44, 6, 6]]) fl(x + 2 * wave(t, 5, k * 0.2), y, r, n, k + 0.04 * wave(t, 2, k * 0.2));
const ph = 0.03 * wave(t, 2, 0.1); tr(c, 960, 372, ph, 1, 1, () => { cu(c, [[-26, 10], [-36, -50], [0, -84], [22, -120]], null, G2, 42); cu(c, [[-26, 10], [-36, -50], [0, -84], [22, -120]], null, G1, 34); for (let i = 0; i < 4; i++) { ci(c, -32 + i * 9, -14 - i * 24, 9, B1, '#fff0b8', 2.5); } ci(c, 26, -134, 25, G1, G2, 3); pl(c, [[44, -144], [88, -128], [46, -120]], '#d8344a', G2, 2.5); ci(c, 32, -139, 5, '#20101a'); for (let i = 0; i < 3; i++) { const a = -1.9 - i * 0.35 + 0.1 * wave(t, 5, i * 0.2); ln(c, 18, -154, 18 + Math.cos(a) * 52, -154 + Math.sin(a) * 52, G1, 4); pearl(18 + Math.cos(a) * 56, -154 + Math.sin(a) * 56, 9); } });
for (let i = 0; i < 27; i++) { const u = i / 26, x = mx(636, 1284, u), y = CY - 84 * (1 - (2 * u - 1) ** 2) * 0.5 - 2; pearl(x, y, 11.5); } for (let i = 0; i < 11; i++) { const u = (i + 0.5) / 11, x = mx(690, 1230, u), y = CY - 84 * (1 - (2 * u - 1) ** 2) * 0.5 + 12; tassel(x, y, 5 + 2 * (i % 2), 6.5, i * 0.09); }
for (let i = 0; i < 16; i++) { const a = pulse(t, hs(i, 1), 0.025), x = 640 + 640 * hs(i, 2), y = 300 + 380 * hs(i, 3); if (a > 0.05) op(c, a, () => { const s = 34 * a; pl(c, [[x, y - s], [x + s * 0.13, y - s * 0.13], [x + s, y], [x + s * 0.13, y + s * 0.13], [x, y + s], [x - s * 0.13, y + s * 0.13], [x - s, y], [x - s * 0.13, y - s * 0.13]], '#fffbe8'); }); }
};

/** Rambu mutiara bergetar pada mahkota opera bertatah dengan burung logam. */
export const X0880PhoenixCrownPearls: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
