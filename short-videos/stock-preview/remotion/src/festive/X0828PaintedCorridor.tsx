// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#cfe9ec', '#fdf3d6', '#9fcfc4', '#5fa39a')); const p = []; for (let x = 0; x <= W; x += 20) p.push([x, 520 - 70 * fb(x * 0.006, 3) + 12]); pl(g, [...p, [W, 560], [0, 560]], '#8fbfae'); ci(g, 960, 510, 420, rg(g, 960, 510, 420, 'rgba(255,252,230,1)', 'rgba(255,250,220,0)')); });
const SP = 4, N = 12, off = fr(t * 2) * SP, K = (x, y, z) => { const d = Math.max(0.35, z), b = 0.0022 * z * z; return [960 + ((x + b * 0) * 760) / d, 515 - ((y - 1.6) * 760) / d]; };
const Q = (p, f, s, w) => pl(c, p.map((v) => K(...v)), f, s, w);
const fog = (f, z) => mc(f, '#fdf4da', sm(6, 46, z) * 0.95);
for (let i = N; i >= -1; i--) { const z = i * SP - off + SP, z2 = z + SP, a = Math.max(0.35, z), A = (f) => fog(f, z + 2);
  if (z2 < 0.4) continue;
  Q([[-1.9, 0, a], [1.9, 0, a], [1.9, 0, z2], [-1.9, 0, z2]], A((i + 40 + Math.floor(t * 2)) % 2 ? '#b9a58a' : '#c6b397')); for (let q = -3; q < 4; q++) Q([[q * 0.54 - 0.012, 0.001, a], [q * 0.54 + 0.012, 0.001, a], [q * 0.54 + 0.012, 0.001, z2], [q * 0.54 - 0.012, 0.001, z2]], A('#8d7a62')); Q([[-1.9, 0.002, z2 - 0.03], [1.9, 0.002, z2 - 0.03], [1.9, 0.002, z2 + 0.03], [-1.9, 0.002, z2 + 0.03]], A('#8d7a62'));
  const sx = -0.5; Q([[-1.9, 0.003, a], [-0.3, 0.003, a], [-0.3, 0.003, mx(a, z2, 0.55)], [-1.9, 0.003, mx(a, z2, 0.55)]], `rgba(255,246,205,${0.45 * (1 - sm(4, 40, z))})`);
  for (const s of [-1, 1]) { Q([[s * 1.9, 3.05, a], [0, 3.95, a], [0, 3.95, z2], [s * 1.9, 3.05, z2]], A(s > 0 ? '#7e4630' : '#96573a')); for (let q = 1; q < 6; q++) { const u = q / 6; Q([[s * 1.9 * u, 3.95 - 0.9 * u - 0.01, a], [s * 1.9 * u + 0.05, 3.95 - 0.9 * u - 0.01, a], [s * 1.9 * u + 0.05, 3.95 - 0.9 * u - 0.01, z2], [s * 1.9 * u, 3.95 - 0.9 * u - 0.01, z2]], A('#2f7f78')); }
    Q([[s * 1.9, 2.62, a], [s * 1.9, 3.05, a], [s * 1.9, 3.05, z2], [s * 1.9, 2.62, z2]], A('#24589c')); for (let q = 0; q < 4; q++) { const g0 = mx(z, z2, (q + 0.16) / 4), g1 = mx(z, z2, (q + 0.84) / 4); if (g0 > 0.35) { Q([[s * 1.89, 2.68, g0], [s * 1.89, 2.99, g0], [s * 1.89, 2.99, g1], [s * 1.89, 2.68, g1]], A(q % 2 ? '#c9432f' : '#2f9a86'), A('#f0c75e'), 9 / g0); } }
    Q([[s * 1.9, 0.42, a], [s * 1.9, 0.52, a], [s * 1.9, 0.52, z2], [s * 1.9, 0.42, z2]], A('#a5382a')); Q([[s * 1.9, 0.52, a], [s * 1.55, 0.52, a], [s * 1.55, 0.52, z2], [s * 1.9, 0.52, z2]], A('#c9543c')); Q([[s * 1.55, 0.44, a], [s * 1.55, 0.52, a], [s * 1.55, 0.52, z2], [s * 1.55, 0.44, z2]], A('#8d2c22')); Q([[s * 1.9, 0.9, a], [s * 1.9, 0.97, a], [s * 1.9, 0.97, z2], [s * 1.9, 0.9, z2]], A('#a5382a')); }
  if (z > 0.45) { const B = (f) => fog(f, z); Q([[-1.9, 2.6, z], [1.9, 2.6, z], [1.9, 3.06, z], [-1.9, 3.06, z]], B('#1d4d92')); Q([[-1.9, 2.6, z], [1.9, 2.6, z], [1.9, 2.66, z], [-1.9, 2.66, z]], B('#f0c75e')); Q([[-1.9, 3.0, z], [1.9, 3.0, z], [1.9, 3.06, z], [-1.9, 3.06, z]], B('#f0c75e')); Q([[-0.62, 2.68, z], [0.62, 2.68, z], [0.72, 2.83, z], [0.62, 2.98, z], [-0.62, 2.98, z], [-0.72, 2.83, z]], B('#f6e6bd'), B('#c9432f'), 12 / z); for (const s of [-1, 1]) { Q([[s * 0.85, 2.69, z], [s * 1.35, 2.69, z], [s * 1.35, 2.97, z], [s * 0.85, 2.97, z]], B('#2f9a86')); const m = K(s * 1.1, 2.83, z); blos(c, m[0], m[1], 90 / z, 0.3, B('#f7b8a8'), B('#f0c75e')); } const m0 = K(0, 2.83, z); blos(c, m0[0] - 130 / z, m0[1], 84 / z, 0, B('#dd5b56'), B('#f0c75e')); blos(c, m0[0] + 130 / z, m0[1], 84 / z, 1, B('#3c8f7a'), B('#f0c75e')); Q([[-0.06, 3.06, z], [0.06, 3.06, z], [0.06, 3.9, z], [-0.06, 3.9, z]], B('#a5382a'));
    for (const s of [-1, 1]) { const p = K(s * 1.9, 0, z), q = K(s * 1.9, 2.62, z), w = 88 / z; re(c, p[0] - w, q[1], w * 2, p[1] - q[1], lg(c, p[0] - w, 0, p[0] + w, 0, B('#4da57e'), B('#2b7a5b'), B('#14493a'))); re(c, p[0] - w * 1.35, p[1] - 60 / z, w * 2.7, 76 / z, B('#9a9080')); re(c, p[0] - w * 1.1, q[1], w * 2.2, 50 / z, B('#c9432f')); pl(c, [[p[0] - s * w, q[1] + 50 / z], [p[0] - s * 420 / z, q[1] + 2], [p[0] - s * w, q[1] + 260 / z]], B('#2f9a86')); } }
}
};

/** Kamera berjalan dalam koridor panjang bertiang dan berasuk cat. */
export const X0828PaintedCorridor: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
