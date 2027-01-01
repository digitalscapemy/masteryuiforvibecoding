// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Bumbung melengkung dengan hujung cucur naik. */
const roof = (c, x, y, w, h, lift, top, f, s, lw) => { const a = w / 2, b = (w * top) / 2; c.beginPath(); c.moveTo(x - a, y - lift); c.quadraticCurveTo(x - a * 0.62, y - h * 0.12, x - b, y - h); c.lineTo(x + b, y - h); c.quadraticCurveTo(x + a * 0.62, y - h * 0.12, x + a, y - lift); c.quadraticCurveTo(x + a * 0.7, y + h * 0.06, x, y + h * 0.06); c.quadraticCurveTo(x - a * 0.7, y + h * 0.06, x - a, y - lift); c.closePath(); fs(c, f, s, lw); };
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#3f9fa3', '#9bd0c0', '#f4e4ba')); });
for (let i = 0; i < 6; i++) { const q = fr(i / 6 + t * (i % 2 ? 1 : 1)), x = -420 + q * 2760, y = 110 + 62 * i, s = 0.75 + 0.5 * hs(i, 2); tr(c, x, y, 0, s, s, () => { c.fillStyle = '#fdf3da'; c.beginPath(); c.roundRect(-200, 0, 400, 44, 22); c.roundRect(-110, -44, 220, 70, 35); c.roundRect(-20, -78, 120, 90, 45); c.fill(); rr(c, -200, 26, 400, 18, 9, '#f1d9ac'); }); }
st(c, 'h', (g) => {
  const ear = (x, y, s, f) => { const P = () => { g.beginPath(); g.moveTo(x - 300 * s, 1100); g.lineTo(x - 300 * s, y + 210 * s); g.quadraticCurveTo(x - 282 * s, y + 160 * s, x - 224 * s, y + 156 * s); g.bezierCurveTo(x - 176 * s, y + 150 * s, x - 196 * s, y - 130 * s, x, y - 130 * s); g.bezierCurveTo(x + 196 * s, y - 130 * s, x + 176 * s, y + 150 * s, x + 224 * s, y + 156 * s); g.quadraticCurveTo(x + 282 * s, y + 160 * s, x + 300 * s, y + 210 * s); g.lineTo(x + 300 * s, 1100); g.closePath(); }; P(); g.strokeStyle = '#26323c'; g.lineWidth = 62 * s; g.stroke(); g.strokeStyle = '#fdf3da'; g.lineWidth = 34 * s; g.stroke(); g.strokeStyle = '#26323c'; g.lineWidth = 12 * s; g.stroke(); P(); g.fillStyle = f; g.fill(); g.save(); g.clip(); for (let j = 0; j < 46; j++) { const yy = y - 130 * s + j * 22; ln(g, x - 300 * s, yy, x + 300 * s, yy, 'rgba(60,20,15,.2)', 3); for (let i = 0; i < 14; i++) ln(g, x - 300 * s + i * 52 + (j % 2) * 26, yy, x - 300 * s + i * 52 + (j % 2) * 26, yy + 22, 'rgba(60,20,15,.16)', 3); } pl(g, [[x + 40 * s, y - 200 * s], [x + 400 * s, y - 200 * s], [x + 400 * s, 1100], [x + 120 * s, 1100]], 'rgba(60,15,20,.2)'); g.restore(); for (let q = 0; q < 2; q++) { g.beginPath(); g.ellipse(x, y + 40 * s, (46 - q * 14) * s, (46 - q * 14) * s, 0, 0, TAU); g.fillStyle = q ? '#3f9fa3' : '#fdf3da'; g.fill(); } blos(g, x, y + 40 * s, 30 * s, 0.3, '#fdf3da', '#e5a23c', 4); };
  ear(1500, 560, 1.15, '#d9805a'); ear(930, 680, 1, '#c6603f'); ear(330, 760, 0.95, '#d9805a');
  for (const [x, y, s] of [[1500, 980, 1.2], [930, 1000, 1]]) { rr(g, x - 70 * s, y - 120 * s, 140 * s, 300, 4, '#fdf3da'); rr(g, x - 56 * s, y - 106 * s, 112 * s, 300, 4, '#26535c'); ln(g, x, y - 106 * s, x, 1100, '#fdf3da', 4); roof(g, x, y - 116 * s, 220 * s, 44 * s, 18 * s, 0.7, '#26323c'); } spk(g, 7000, 6, '#3a1510', 0.14, 2.4);
});
const leaf = (x, y, a, L, f, ph) => { const s = 0.1 * wave(t, 1, ph) + 0.05 * wave(t, 2, ph); tr(c, x, y, a + s, 1, 1, () => { const P = []; for (let i = 0; i <= 16; i++) { const k = i / 16; P.push([L * k, -L * 0.34 * k * (1 - k) * 2 + L * 0.35 * k * k * (1 + s * 2), L * 0.17 * Math.sin(Math.PI * k ** 0.72)]); } pl(c, [...P.map(([p, q, w]) => [p, q - w]), ...P.map(([p, q, w]) => [p, q + w]).reverse()], f); cu(c, P.map(([p, q]) => [p, q]), null, sh(f, 0.45), 8); for (let i = 1; i < 15; i++) { const [p, q, w] = P[i]; ln(c, p, q, p + 22, q - w * 0.86, sh(f, -0.22), 3); ln(c, p, q, p + 22, q + w * 0.86, sh(f, -0.22), 3); } }); };
for (const [a, L, f, p] of [[-2.35, 420, '#2f7a50', 0.1], [-1.9, 520, '#3f9a5e', 0.3], [-1.35, 560, '#2f7a50', 0.5], [-0.85, 500, '#57b06a', 0.7], [-0.4, 400, '#3f9a5e', 0.9]]) leaf(60, 1100, a, L, f, p);
for (const [a, L, f, p] of [[-2.7, 340, '#3f9a5e', 0.2], [-2.2, 420, '#57b06a', 0.45], [-1.7, 400, '#2f7a50', 0.65]]) leaf(1930, 1110, a, L, f, p);
};

/** Dinding hujung berbentuk telinga kuali, awan bergerak dan daun pisang mengangguk. */
export const X0834WokEarGables: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
