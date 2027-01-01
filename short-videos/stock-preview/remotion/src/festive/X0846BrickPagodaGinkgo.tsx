// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Ambil warna piksel daripada lukisan kecil: (u,v 0..1) -> [r,g,b,a]. */
const samp = (key, w, h, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = w; o.height = h; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(w / W, h / H); g.lineCap = 'round'; fn(g); memo[key] = g.getImageData(0, 0, w, h).data; } const d = memo[key]; return (x, y) => { const i = (Math.min(h - 1, Math.max(0, Math.floor((y / H) * h))) * w + Math.min(w - 1, Math.max(0, Math.floor((x / W) * w)))) * 4; return [d[i], d[i + 1], d[i + 2], d[i + 3]]; }; };

const leaf = (c, x, y, r, a, f) => tr(c, x, y, a, r, r, () => { c.beginPath(); c.moveTo(0, 0.55); c.quadraticCurveTo(-0.35, 0.1, -1, -0.2); c.quadraticCurveTo(-0.72, -0.86, -0.08, -0.8); c.lineTo(0, -0.42); c.lineTo(0.08, -0.8); c.quadraticCurveTo(0.72, -0.86, 1, -0.2); c.quadraticCurveTo(0.35, 0.1, 0, 0.55); fs(c, f); ln(c, 0, 0.5, 0.06, 1.2, f, 0.12); });

const draw = (c, t) => {
st(c, 'bg', (g) => { const S = samp('pg', 384, 216, (q) => { re(q, 0, 0, W, H, lg(q, 0, 0, 0, 800, '#9cc4dd', '#dbe8e2', '#fbe9bd')); re(q, 0, 800, W, 280, lg(q, 0, 800, 0, 1080, '#e6bb48', '#c48a2a')); for (let i = 0; i < 80; i++) ci(q, 1250 + 420 * (hs(i, 1) - 0.1) + 90, 230 + 430 * hs(i, 2), 80, ['#f2c02e', '#e8a51f', '#f9d85a', '#d8901c'][i % 4]); pl(q, [[1560, 900], [1580, 500], [1620, 500], [1650, 900]], '#6b4a35'); ln(q, 1600, 600, 1470, 400, '#6b4a35', 22); ln(q, 1600, 560, 1740, 380, '#6b4a35', 20);
    for (let i = 0; i < 9; i++) { const y = 850 - i * 80, w = 176 - i * 13.5; pl(q, [[1050 - w, y], [1050 - w + 6, y - 58], [1050 + w - 6, y - 58], [1050 + w, y]], lg(q, 1050 - w, 0, 1050 + w, 0, '#d99a72', '#b8735a', '#77505a')); re(q, 1036, y - 48, 28, 40, '#4a3340'); if (i < 7) for (const s of [-1, 1]) re(q, 1050 + s * w * 0.56 - 10, y - 46, 20, 32, '#5f4048'); for (let e = 0; e < 3; e++) re(q, 1050 - w - 10 - e * 7, y - 60 - e * 7, (w + 10 + e * 7) * 2, 8, e % 2 ? '#8a5a58' : '#e0b08a'); } pl(q, [[1016, 130], [1084, 130], [1050, 56]], '#77505a'); pl(q, [[820, 850], [1280, 850], [1310, 900], [790, 900]], '#b6a79c'); for (let i = 0; i < 20; i++) ci(q, 60 + i * 40, 810 - 30 * hs(i, 3), 46, ['#7fa08c', '#94b09a', '#6b907f'][i % 3]); });
  re(g, 0, 0, W, H, '#f2e6c6'); const r = mulberry32(5); for (let p = 0; p < 3; p++) { const s = [13, 9.5, 7][p]; for (let y = 0; y < H + s; y += s) for (let x = 0; x < W + s; x += s) { const X = x + (r() - 0.5) * s * 1.2, Y = y + (r() - 0.5) * s * 1.2, q = S(X, Y); if (p && r() < 0.45) continue; const h = (r() - 0.5) * 66, w = (r() - 0.5) * 50; g.fillStyle = `rgb(${cl(q[0] + h + w * 0.6, 0, 255) | 0},${cl(q[1] + h, 0, 255) | 0},${cl(q[2] + h - w, 0, 255) | 0})`; g.beginPath(); g.arc(X, Y, s * (0.44 + 0.2 * r()), 0, TAU); g.fill(); } } });
const L = Array.from({length: 120}, (_, i) => { const a = TAU * (hs(i, 1) + t), k = hs(i, 2), R = 230 + 330 * hs(i, 3) - 120 * (1 - k), x = 1050 + Math.cos(a) * R, y = 960 - k * 860 + Math.sin(a) * R * 0.22 + 22 * wave(t, 2, hs(i, 4)); return {x, y, z: Math.sin(a), i}; });
for (const {x, y, z, i} of L.filter((q) => q.z > -0.25 || Math.abs(q.x - 1050) > 190)) { const r = (13 + 13 * hs(i, 6)) * (1 + 0.45 * z), a = TAU * (2 * t * (i % 2 ? 1 : -1) + hs(i, 7)), sq = Math.cos(TAU * (3 * t + hs(i, 8))); leaf(c, x + 3, y + 5, r, a, 'rgba(110,70,10,.25)'); tr(c, x, y, a, 1, 0.45 + 0.55 * Math.abs(sq), () => { leaf(c, 0, 0, r, 0, ['#f6c52e', '#e9a21c', '#fbe06a', '#d98a16'][i % 4]); for (let q = 0; q < 5; q++) ci(c, (q - 2) * r * 0.28, -r * 0.35 + Math.abs(q - 2) * r * 0.12, r * 0.13, q % 2 ? '#fff3b0' : '#c8780f'); }); }
};

/** Pagoda bata purba gaya pointilisme, daun ginkgo berpusar mengelilinginya. */
export const X0846BrickPagodaGinkgo: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
