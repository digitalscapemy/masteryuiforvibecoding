// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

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
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);

const PL = ['#b8402c', '#e2763c', '#f0b45a', '#f6dca6', '#c9542f', '#8f2f2a', '#e59a5e', '#a9b3b4', '#d9663a', '#f3c877'];
const HY = (j, x) => 420 + j * 105 - (150 - j * 10) * Math.abs(Math.sin(x * (0.0031 + j * 0.0005) + j * 1.9)) ** 1.25 - 40 * fb(x * 0.006, j * 3);

const draw = (c, t) => {
st(c, 'hill', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, 520, '#5f9fd0', '#a9d0e6', '#f3e6cf')); for (let j = 0; j < 6; j++) { const top = []; for (let x = -10; x <= W + 10; x += 6) top.push([x, HY(j, x)]); g.save(); g.beginPath(); top.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.lineTo(W + 10, H + 20); g.lineTo(-10, H + 20); g.closePath(); g.fillStyle = '#b8402c'; g.fill(); g.clip(); const q = mulberry32(j + 20); let d = 0, n = j * 3; while (d < 520) { const th = 9 + 26 * q(), a = [], b = []; for (let x = -10; x <= W + 10; x += 12) { const y = HY(j, x), sl = (HY(j, x + 20) - HY(j, x - 20)) / 40, w = (v) => y + v * (1 + 0.5 * Math.abs(sl)) + 9 * Math.sin(x * 0.013 + v * 0.05 + j) + 5 * Math.sin(x * 0.037 + v * 0.1); a.push([x, w(d)]); b.push([x, w(d + th + 1)]); } pl(g, [...a, ...b.reverse()], mc(PL[n % 10], '#f0dcc0', 0.34 - j * 0.055)); d += th; n++; } for (let x = -10; x <= W + 10; x += 12) { const sl = (HY(j, x + 16) - HY(j, x - 16)) / 32; re(g, x - 6, HY(j, x) - 4, 12.5, H, sl > 0 ? `rgba(60,14,20,${Math.min(0.42, sl * 0.5)})` : `rgba(255,240,205,${Math.min(0.28, -sl * 0.36)})`); } for (let i = 0; i < 26; i++) { const x = q() * W, y = HY(j, x); cu(g, [[x, y + 8], [x + 20 * (q() - 0.5), y + 90], [x + 70 * (q() - 0.5), y + 220]], null, 'rgba(80,20,20,.16)', 5 + 12 * q()); } g.restore(); cu(g, top, null, 'rgba(255,240,210,.5)', 2.5); } spk(g, 12000, 5, '#3a1010', 0.13, 2); });
for (let i = 0; i < 6; i++) { const q = fr(i / 6 + 0.06 * hs(i, 1) + t), x = -500 + q * 2920, y = 560 + 420 * hs(i, 2); for (let e = 0; e < 4; e++) tr(c, x + (e - 1.5) * 150, y + 26 * Math.sin(e * 2 + i), 0, 1, 0.34, () => ci(c, 0, 0, 200, rg(c, 0, 0, 200, 'rgba(50,16,40,.34)', [0.6, 'rgba(50,16,40,.22)'], 'rgba(50,16,40,0)'))); }
for (let i = 0; i < 6; i++) { const q = fr(i / 6 + 0.06 * hs(i, 1) + t), x = -500 + q * 2920, y = 110 + 190 * hs(i, 2), s = 0.7 + 0.5 * hs(i, 3); for (let e = 0; e < 7; e++) { const r = (36 + 44 * hs(i, e)) * s, ex = x + (e - 3) * 52 * s, ey = y - r * 0.3; ci(c, ex, ey, r, rg(c, ex - r * 0.2, ey - r * 0.5, r * 1.4, '#ffffff', 'rgba(250,244,236,.96)', 'rgba(214,210,214,.5)')); } tr(c, x, y + 12 * s, 0, 1, 0.2, () => ci(c, 0, 0, 220 * s, 'rgba(232,226,226,.7)')); }
};

/** Bayang awan meluncur atas bukit berjalur merah kuning. */
export const X0915StripedRedHills: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
