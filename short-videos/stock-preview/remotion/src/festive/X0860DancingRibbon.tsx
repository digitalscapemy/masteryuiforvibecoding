// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Kamera 3D: [x,y,z] y ke atas -> [sx, sy, kedalaman]. */
const cam = (yaw, pitch, dist, f = 1500, cx = 960, cy = 540) => { const a = Math.cos(yaw), b = Math.sin(yaw), p = Math.cos(pitch), q = Math.sin(pitch); return (v) => { const x = v[0] * a - v[2] * b, z0 = v[0] * b + v[2] * a, y = v[1] * p - z0 * q, z = v[1] * q + z0 * p, d = Math.max(1, dist - z); return [cx + (x * f) / d, cy - (y * f) / d, d, x, y, z]; }; };
/** Lukis muka 3D ikut kedalaman dengan lorekan arah cahaya (ruang kamera). */
const d3 = (c, faces, k, L = [-0.45, 0.75, 0.5], amb = 0.45, sheen = 0) => { const q = faces.map((F) => { const p = F.p.map(k), a = p[0], b = p[1], e = p[2], u = [b[3] - a[3], b[4] - a[4], b[5] - a[5]], v = [e[3] - a[3], e[4] - a[4], e[5] - a[5]]; let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const m = Math.hypot(n[0], n[1], n[2]) || 1; n = n.map((z) => z / m); if (n[2] < 0) n = n.map((z) => -z); const l = Math.max(0, n[0] * L[0] + n[1] * L[1] + n[2] * L[2]); return {p, z: (F.z ?? 0) + p.reduce((s, r) => s + r[2], 0) / p.length, l, F}; }).sort((a, b) => b.z - a.z); c.lineJoin = 'round'; for (const {p, l, F} of q) { const g = F.e ? 0 : amb + l * (1.25 - amb) - 1, col = F.e ? F.f : g < 0 ? sh(F.f, g * 0.8) : sh(F.f, g * 0.6 + sheen * l ** 12); c.beginPath(); p.forEach((r, i) => (i ? c.lineTo(r[0], r[1]) : c.moveTo(r[0], r[1]))); c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = F.s ?? col; c.lineWidth = F.w ?? 0.8; c.stroke(); } };
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 960, 460, 1300, '#fffaf0', '#f8ead4', '#e7cfae')); spk(g, 5000, 3, '#a07a4a', 0.08, 2); }); shad(c, 960, 985, 720, 46, '120,70,40', 0.28);
const A0 = (a) => [5 * Math.sin(a), 1.5 * Math.sin(2 * a + 0.4), 2 * Math.cos(a)], P = (s) => { const a = TAU * (s + t), q = TAU * (7 * s + 2 * t), p = A0(a), r = 1.25 + 0.35 * Math.sin(a * 2); return [p[0] + 0.75 * r * Math.cos(q), p[1] + r * Math.sin(q), p[2] + 0.8 * r * Math.cos(q + 0.7)]; }, K = cam(0.12 * wave(t, 1), 0.06, 17, 1700, 960, 510), N = 520, L = 0.74, F = [];
const edge = (i) => { const k = i / N, s = -L * k, a = TAU * (s + t), p = P(s), u = A0(a), v = A0(a + 0.02), d = v.map((e, j) => e - u[j]), m = Math.hypot(...d), w = 0.36 * sm(0, 0.025, k) * (1 - 0.5 * k); return [p.map((e, j) => e + (d[j] / m) * w), p.map((e, j) => e - (d[j] / m) * w)]; };
const E = Array.from({length: N + 1}, (_, i) => edge(i)); for (let i = 0; i < N; i++) { const [a, b] = E[i], [d, e] = E[i + 1], A = K(a), B = K(b), D = K(d), front = (B[0] - A[0]) * (D[1] - A[1]) - (B[1] - A[1]) * (D[0] - A[0]) > 0; F.push({p: [a, b, e, d], f: front ? '#e02b30' : '#f5b94a', w: 1.2}); }
d3(c, F, K, [-0.45, 0.6, 0.65], 0.55, 0.35);
const h = P(0), h2 = P(0.03), d = h2.map((v, i) => v - h[i]), m = Math.hypot(...d), a = K(h), b = K(h.map((v, i) => v + (d[i] / m) * 1.9 + (i === 1 ? -0.5 : 0))); ln(c, a[0], a[1], b[0], b[1], '#8a5a18', 17); ln(c, a[0], a[1], b[0], b[1], '#f2c65a', 10); ci(c, a[0], a[1], 13, '#f9dd8a', '#8a5a18', 3); ci(c, b[0], b[1], 14, '#e02b30');
for (let i = 0; i < 34; i++) { const s = -hs(i, 1) * L, p = K(P(s)), q = fr(hs(i, 2) + t * 2); op(c, Math.sin(q * Math.PI) * 0.8, () => ci(c, p[0] + 90 * (hs(i, 3) - 0.5), p[1] + 90 * (hs(i, 4) - 0.5) + q * 60, 2 + 3.5 * hs(i, 5), '#e8a93a')); }
};

/** Reben tarian merah menulis gelung 3D di udara. */
export const X0860DancingRibbon: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
