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
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const rn = (s, n, fn) => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => fn(r, i)); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);
/** Ambil warna piksel daripada lukisan kecil: (u,v 0..1) -> [r,g,b,a]. */
const samp = (key, w, h, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = w; o.height = h; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(w / W, h / H); g.lineCap = 'round'; fn(g); memo[key] = g.getImageData(0, 0, w, h).data; } const d = memo[key]; return (x, y) => { const i = (Math.min(h - 1, Math.max(0, Math.floor((y / H) * h))) * w + Math.min(w - 1, Math.max(0, Math.floor((x / W) * w)))) * 4; return [d[i], d[i + 1], d[i + 2], d[i + 3]]; }; };

const ST = rn(3, 5600, (r) => { const v = r() ** 0.72; return [r() * 1.16 - 0.08, v, r(), r(), r()]; }).sort((a, b) => a[1] - b[1]);

const draw = (c, t) => {
st(c, 'bg', (g) => { const S = samp('hs', 384, 216, (q) => { re(q, 0, 0, W, 600, lg(q, 0, 0, 0, 560, '#2f78bd', '#7fb6dd', '#dcebf0')); for (let i = 0; i < 9; i++) { const x = 100 + i * 220, y = 130 + 120 * hs(i, 2); for (let e = 0; e < 5; e++) ci(q, x + e * 44, y - 18 * hs(i, e), 30 + 32 * hs(e, i), '#fbf7ee'); } const M = (b, a, k, p, f, sn) => { for (let x = 0; x < W; x += 5) { const y = b - a * Math.abs(Math.sin(x * k + p)) - 60 * fb(x * 0.01, p); re(q, x, y, 5, 500, f); if (sn) re(q, x, y, 5, 74 + 30 * Math.sin(x * 0.06), '#f6f8fb'); } }; M(520, 210, 0.0038, 1, '#6a86a8', 1); M(560, 100, 0.0052, 2, '#4f7a6a', 0); }); re(g, 0, 0, W, H, '#8fb0a0'); const r = mulberry32(6); for (let p = 0; p < 2; p++) for (let i = 0; i < 9000; i++) { const x = r() * W, y = r() * 610, q = S(x, y), h = (r() - 0.5) * 40, a = y < 330 ? (r() - 0.5) * 0.6 : 0.6 * (r() - 0.5) + (r() > 0.5 ? 0.7 : -0.7), l = p ? 11 : 20; g.strokeStyle = `rgb(${cl(q[0] + h, 0, 255) | 0},${cl(q[1] + h, 0, 255) | 0},${cl(q[2] + h, 0, 255) | 0})`; g.lineWidth = p ? 8 : 13; g.beginPath(); g.moveTo(x - Math.cos(a) * l, y - Math.sin(a) * l); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); } });
re(c, 0, 575, W, 505, '#6f8a3a'); for (const [u, v, a, b, d] of ST) { const y = 575 + v * 520, z = 0.28 + v * 1.1, x = 960 + (u - 0.5) * W * (0.95 + v * 0.3), px = (u - 0.5) * 7 + v * 1.1, row = Math.floor(v ** 0.7 * 5.2 + 0.25 * Math.sin(u * 5)), pz = Math.floor(px + row * 0.37), edge = Math.abs(fr(px + row * 0.37) - 0.5) > 0.472 || Math.abs(fr(v ** 0.7 * 5.2 + 0.25 * Math.sin(u * 5)) - 0.5) > 0.465; if (edge && a < 0.5) { el(c, x, y, 9 * z, 6 * z, 0, b > 0.5 ? '#f6f2e6' : '#cfcabb'); continue; } const w = Math.sin(TAU * (u * 2.3 + v * 1.2 - 2 * t) + 1.5 * Math.sin(v * 7)) * 0.6 + 0.4 * Math.sin(TAU * (u * 4.1 - v * 2 - 3 * t)), P0 = [['#8a9a34', '#d9cf5a'], ['#5f8a3c', '#b5c95a'], ['#c9a232', '#f6de7c'], ['#4f7a3f', '#98b85a'], ['#a8a03a', '#ecd86c']][(((pz * 2 + row * 3) % 5) + 5) % 5], l = (22 + 16 * b) * z, lean = 0.3 + 0.6 * w; c.strokeStyle = mc(P0[0], P0[1], cl(0.35 + 0.5 * w + 0.4 * (d - 0.5))); c.lineWidth = 5.5 * z; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + lean * l * 0.3, y - l * 0.7, x + lean * l, y - l * (1 - 0.25 * Math.abs(lean))); c.stroke(); }
for (let i = 0; i < 4; i++) { const q = fr(i / 4 + t); tr(c, -500 + q * 2920, 700 + 200 * hs(i, 4), 0, 1, 0.2, () => ci(c, 0, 0, 360, rg(c, 0, 0, 360, 'rgba(20,40,40,.24)', 'rgba(20,40,40,0)'))); }
};

/** Angin menyapu ladang barli tanah tinggi bersempadan batu putih. */
export const X0917BarleyHighlandWind: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
