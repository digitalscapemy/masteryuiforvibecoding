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
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const rn = (s, n, fn) => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => fn(r, i)); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Kamera 3D: [x,y,z] y ke atas -> [sx, sy, kedalaman]. */
const cam = (yaw, pitch, dist, f = 1500, cx = 960, cy = 540) => { const a = Math.cos(yaw), b = Math.sin(yaw), p = Math.cos(pitch), q = Math.sin(pitch); return (v) => { const x = v[0] * a - v[2] * b, z0 = v[0] * b + v[2] * a, y = v[1] * p - z0 * q, z = v[1] * q + z0 * p, d = Math.max(1, dist - z); return [cx + (x * f) / d, cy - (y * f) / d, d, x, y, z]; }; };
/** Lukis muka 3D ikut kedalaman dengan lorekan arah cahaya (ruang kamera). */
const d3 = (c, faces, k, L = [-0.45, 0.75, 0.5], amb = 0.45, sheen = 0) => { const q = faces.map((F) => { const p = F.p.map(k), a = p[0], b = p[1], e = p[2], u = [b[3] - a[3], b[4] - a[4], b[5] - a[5]], v = [e[3] - a[3], e[4] - a[4], e[5] - a[5]]; let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const m = Math.hypot(n[0], n[1], n[2]) || 1; n = n.map((z) => z / m); if (n[2] < 0) n = n.map((z) => -z); const l = Math.max(0, n[0] * L[0] + n[1] * L[1] + n[2] * L[2]); return {p, z: (F.z ?? 0) + p.reduce((s, r) => s + r[2], 0) / p.length, l, F}; }).sort((a, b) => b.z - a.z); c.lineJoin = 'round'; for (const {p, l, F} of q) { const g = F.e ? 0 : amb + l * (1.25 - amb) - 1, col = F.e ? F.f : g < 0 ? sh(F.f, g * 0.8) : sh(F.f, g * 0.6 + sheen * l ** 12); c.beginPath(); p.forEach((r, i) => (i ? c.lineTo(r[0], r[1]) : c.moveTo(r[0], r[1]))); c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = F.s ?? col; c.lineWidth = F.w ?? 0.8; c.stroke(); } };
const bx = (x, y, z, w, h, d, f, top, o = {}) => { const a = x - w / 2, b = x + w / 2, e = z - d / 2, g = z + d / 2, t = y + h; return [[[a, y, g], [b, y, g], [b, t, g], [a, t, g]], [[a, y, e], [b, y, e], [b, t, e], [a, t, e]], [[a, y, e], [a, y, g], [a, t, g], [a, t, e]], [[b, y, e], [b, y, g], [b, t, g], [b, t, e]], [[a, t, e], [b, t, e], [b, t, g], [a, t, g]]].map((p, i) => ({p, f: i === 4 ? top ?? f : f, ...o})); };

const K = cam(-0.12, 0.66, 60, 3900, 1010, 560), PT = [[-9, -6], [-5, -6], [-5, -3], [-1.2, -3], [-1.2, 0], [2.6, 0], [2.6, 3], [6.2, 3], [6.2, 6.2], [10, 6.2]];
const LV = rn(4, 34, (r) => [r() * 26 - 13, r() * 20 - 10, r(), 0.25 + r() * 0.3, 1 + Math.floor(r() * 2)]), RI = rn(8, 15, (r) => [r() * 24 - 14, r() * 20 - 10, r(), 1 + Math.floor(r() * 2)]);

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, W, H, '#8fd0bd', '#4fa596', '#226c6c')); for (let i = 0; i < 130; i++) el(g, hs(i, 1) * W, hs(i, 2) * H, 60 + 120 * hs(i, 3), 7, -0.18, `rgba(215,250,235,${0.05 + 0.07 * hs(i, 4)})`); });
for (const [x, z, p, k] of RI) { const q = fr(p + k * t), a = K([x, 0, z]); op(c, 0.6 * Math.sin(q * Math.PI), () => { for (const m of [1, 0.6]) el(c, a[0], a[1], 130 * q * m, 74 * q * m, 0, null, '#e6fff4', 3 * (1 - q) + 0.5); }); }
for (const [x, z, p, s, k] of LV) { const d = fr((x + 13) / 26 + t), X = d * 26 - 13, a = K([X, 0, z + 0.5 * wave(t, 1, p)]), m = 62 * s * Math.sin(d * Math.PI) ** 0.3; tr(c, a[0], a[1], p * 6 + 0.4 * wave(t, k, p), m, m * 0.6, () => { el(c, 0.1, 0.25, 1, 0.45, 0, 'rgba(10,60,60,.3)'); el(c, 0, 0, 1, 0.45, 0, ['#e8a33a', '#d4582e', '#f3cf62'][Math.floor(p * 3)]); ln(c, -0.9, 0, 1, 0, 'rgba(110,50,20,.5)', 0.07); }); }
st(c, 'br', (g) => {
  for (let i = 0; i < PT.length - 1; i++) { const [x0, z0] = PT[i], [x1, z1] = PT[i + 1], w = 0.85, a = [Math.min(x0, x1) - w, Math.min(z0, z1) - w], b = [Math.max(x0, x1) + w, Math.max(z0, z1) + w]; pl(g, [[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]].map(([x, z]) => K([x + 0.9, 0, z + 1.1])), 'rgba(8,58,62,.35)'); }
  const F = [], post = new Set();
  for (let i = 0; i < PT.length - 1; i++) { const [x0, z0] = PT[i], [x1, z1] = PT[i + 1], L = Math.hypot(x1 - x0, z1 - z0), h = x0 !== x1, n = Math.round(L / 0.5); for (let j = 0; j <= n; j++) { const q = j / n, x = mx(x0, x1, q), z = mx(z0, z1, q); F.push(...bx(x, 0.55, z, h ? 0.46 : 1.7, 0.16, h ? 1.7 : 0.46, j % 2 ? '#c9a06a' : '#d8b27b')); if (j % 2 === 0) for (const s of [-1, 1]) { const px = h ? x : x + s * 0.82, pz = h ? z + s * 0.82 : z, key = `${px.toFixed(1)},${pz.toFixed(1)}`, inside = PT.some(([a, b], m) => m && m < PT.length - 1 && Math.abs(a - px) < 0.75 && Math.abs(b - pz) < 0.75); if (!post.has(key) && !inside) { post.add(key); F.push(...bx(px, 0.7, pz, 0.13, 0.8, 0.13, '#c5321f', '#f0b94a')); if (j < n - 1) { const e = h ? 0.5 * 2 : 0; F.push(...bx(px + (h ? Math.sign(x1 - x0) * 0.5 : 0), 1.22, pz + (h ? 0 : Math.sign(z1 - z0) * 0.5), h ? 1 : 0.07, 0.09, h ? 0.07 : 1, '#d8412a')); F.push(...bx(px + (h ? Math.sign(x1 - x0) * 0.5 : 0), 0.9, pz + (h ? 0 : Math.sign(z1 - z0) * 0.5), h ? 1 : 0.06, 0.07, h ? 0.06 : 1, '#d8412a')); } } } if (j % 4 === 0) F.push(...bx(x, -0.1, z, 0.34, 0.66, 0.34, '#8d8373')); } }
  d3(g, F, K, [-0.5, 0.75, 0.45], 0.55);
});
};

/** Jambatan zigzag sembilan liku atas kolam, daun hanyut di bawahnya. */
export const X0804NineBendBridge: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
