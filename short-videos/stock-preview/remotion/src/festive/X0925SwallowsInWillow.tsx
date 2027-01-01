// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, W, H, '#f8f0dc', '#f2e6ca', '#e9d9b6')); for (let i = 0; i < 640; i++) ln(g, i * 3, 0, i * 3, H, `rgba(255,255,255,${0.1 + 0.22 * hs(i, 1)})`, 1.2); for (let i = 0; i < 360; i++) ln(g, 0, i * 3, W, i * 3, `rgba(150,120,70,${0.05 + 0.09 * hs(i, 2)})`, 1.2); });
const TH = (x0, y0, x1, y1, f, w = 3.4) => { ln(c, x0 + 1, y0 + 2, x1 + 1, y1 + 2, 'rgba(70,50,20,.22)', w); ln(c, x0, y0, x1, y1, f, w); ln(c, mx(x0, x1, 0.2), mx(y0, y1, 0.2) - 0.8, mx(x0, x1, 0.65), mx(y0, y1, 0.65) - 0.8, 'rgba(255,255,255,.4)', w * 0.34); };
const br = (x0, L, p, d, n) => { const P = []; for (let i = 0; i <= n; i++) { const k = i / n; P.push([x0 + d * 90 * k + (42 * wave(t, 1, p - k * 0.3) + 16 * wave(t, 2, p + k * 0.5)) * k * k, -20 + L * k]); } for (let i = 1; i <= n; i++) TH(...P[i - 1], ...P[i], '#8a7a3c', 4.5); for (let i = 2; i <= n; i++) { const [x, y] = P[i], a = Math.atan2(P[i][1] - P[i - 1][1], P[i][0] - P[i - 1][0]); for (const s of [-1, 1]) { const b = a + s * 0.55, l = 44 * (1 - 0.3 * (i / n)), f = [['#7fae3c', '#a9cf5a'], ['#5f9a3a', '#8fc04e'], ['#b5d46a', '#8fb848']][(i + Math.round(x0)) % 3]; for (let q = -2; q <= 2; q++) { const o = q * 2.1, e = 1 - Math.abs(q) * 0.16; TH(x + Math.cos(b) * l * 0.08 - Math.sin(b) * o, y + Math.sin(b) * l * 0.08 + Math.cos(b) * o, x + Math.cos(b) * l * e - Math.sin(b) * o * 0.5, y + Math.sin(b) * l * e + Math.cos(b) * o * 0.5, q > 0 ? f[0] : f[1], 2.5); } } } }; for (let i = 0; i < 9; i++) br(1010 + i * 108, 430 + 420 * hs(i, 3), i * 0.13, hs(i, 5) - 0.6, 15 + Math.floor(6 * hs(i, 3)));
const swl = (X, Y, a, s, f, fl) => tr(c, X, Y, a, s, s * fl, () => { const sw = (p, n, w, F) => { for (let i = 0; i < n; i++) { const u = i / (n - 1), A = p[0], B = p[1], C2 = p[2], D = p[3]; TH(mx(A[0], D[0], u), mx(A[1], D[1], u), mx(B[0], C2[0], u), mx(B[1], C2[1], u), F(u), w); } }, N = (u) => mc('#1f2d5c', '#3f5aa8', 0.5 + 0.5 * Math.sin(u * 9)); for (const m of [-1, 1]) { sw([[-60, m * 2], [-196, m * 50], [-176, m * 42], [-52, m * 9]], 5, 5, N); } for (const m of [1, -1]) { const q = f * (m > 0 ? 1 : 0.7), tip = [-46 - 30 * Math.abs(q), -m * 150 * q]; for (let i = 0; i < 17; i++) { const u = i / 16; TH(mx(46, -34, u), -m * 8 * q, mx(tip[0] + 30 * 0, -60, u), tip[1] * (1 - u * 0.78), N(u), 6); } } for (let i = -7; i < 8; i++) { const w = i / 7; TH(-64 + 20 * Math.abs(w), w * 15, 70 - 14 * w * w, w * 20, w > 0.1 ? mc('#fff8ea', '#e6d6ba', w) : N(w * 2), 4.6); } for (let i = -4; i < 5; i++) TH(60, i * 3.6, 96 - Math.abs(i) * 3, i * 3.2, i > 0 ? '#c9482c' : N(i), 5); TH(94, -1, 112, 2, '#3a2c20', 5); ci(c, 82, -5, 3, '#fff'); });
for (let i = 0; i < 4; i++) { const q = TAU * (t + i * 0.25), F = (e) => [770 + (520 + 60 * (i % 2)) * Math.cos(e) + 90 * Math.sin(2 * e + i), 500 + 270 * Math.sin(e) * Math.cos(e * 0.0 + 0.2) + 110 * Math.sin(2 * e + 0.7 + i)], p = F(q), n = F(q + 0.01), a = Math.atan2(n[1] - p[1], n[0] - p[0]), flip = Math.cos(a) < 0 ? -1 : 1; swl(p[0], p[1], a, 0.72 + 0.2 * hs(i, 7), 0.55 + 0.5 * wave(t, 9, i * 0.21), flip); }
for (let i = 0; i < 12; i++) { const y = 950 + i * 11, x = 120 + 700 * hs(i, 8) + 26 * wave(t, 1, hs(i, 9)); TH(x, y, x + 120 + 200 * hs(i, 10), y + 2, ['#8fb5c4', '#b5d0d6', '#6f9cb0'][i % 3], 4); }
};

/** Burung layang-layang menjunam antara ranting dedalu, gaya sulaman sutera. */
export const X0925SwallowsInWillow: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
