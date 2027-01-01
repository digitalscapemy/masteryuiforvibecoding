// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Kamera 3D: [x,y,z] y ke atas -> [sx, sy, kedalaman]. */
const cam = (yaw, pitch, dist, f = 1500, cx = 960, cy = 540) => { const a = Math.cos(yaw), b = Math.sin(yaw), p = Math.cos(pitch), q = Math.sin(pitch); return (v) => { const x = v[0] * a - v[2] * b, z0 = v[0] * b + v[2] * a, y = v[1] * p - z0 * q, z = v[1] * q + z0 * p, d = Math.max(1, dist - z); return [cx + (x * f) / d, cy - (y * f) / d, d, x, y, z]; }; };
/** Lukis muka 3D ikut kedalaman dengan lorekan arah cahaya (ruang kamera). */
const d3 = (c, faces, k, L = [-0.45, 0.75, 0.5], amb = 0.45, sheen = 0) => { const q = faces.map((F) => { const p = F.p.map(k), a = p[0], b = p[1], e = p[2], u = [b[3] - a[3], b[4] - a[4], b[5] - a[5]], v = [e[3] - a[3], e[4] - a[4], e[5] - a[5]]; let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const m = Math.hypot(n[0], n[1], n[2]) || 1; n = n.map((z) => z / m); if (n[2] < 0) n = n.map((z) => -z); const l = Math.max(0, n[0] * L[0] + n[1] * L[1] + n[2] * L[2]); return {p, z: (F.z ?? 0) + p.reduce((s, r) => s + r[2], 0) / p.length, l, F}; }).sort((a, b) => b.z - a.z); c.lineJoin = 'round'; for (const {p, l, F} of q) { const g = F.e ? 0 : amb + l * (1.25 - amb) - 1, col = F.e ? F.f : g < 0 ? sh(F.f, g * 0.8) : sh(F.f, g * 0.6 + sheen * l ** 12); c.beginPath(); p.forEach((r, i) => (i ? c.lineTo(r[0], r[1]) : c.moveTo(r[0], r[1]))); c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = F.s ?? col; c.lineWidth = F.w ?? 0.8; c.stroke(); } };
/** Pepejal putaran daripada profil [[jejari, tinggi]...]. */
const lt = (pr, n, f, ox = 0, oy = 0, oz = 0, rot = 0) => { const o = [], at = (r, y, i) => [ox + r * Math.cos(rot + (i / n) * TAU), oy + y, oz + r * Math.sin(rot + (i / n) * TAU)]; for (let j = 0; j < pr.length - 1; j++) for (let i = 0; i < n; i++) o.push({p: [at(pr[j][0], pr[j][1], i), at(pr[j][0], pr[j][1], i + 1), at(pr[j + 1][0], pr[j + 1][1], i + 1), at(pr[j + 1][0], pr[j + 1][1], i)], f: typeof f === 'function' ? f(i, j) : f}); return o; };
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };

const SHP = [[[0.9, 0.62], [1.02, 0.72], [1.03, 0.82], [0.98, 0.9], [0.9, 0.96], [0.72, 1], [0.4, 1.02]], [[0.66, 0.5], [1.02, 0.85], [1.34, 1.25], [1.6, 1.7], [1.78, 2.1], [1.72, 2.12], [1.3, 1.5]], [[0.62, 0.6], [1.0, 1.2], [1.2, 1.95], [0.92, 2.75], [0.58, 3.3], [0.82, 3.75], [0.68, 3.72]]];

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, W, 700, '#d9b48f', '#b98660', '#7d5138')); pl(g, [[150, 0], [560, 0], [980, 800], [420, 800]], 'rgba(255,236,200,.17)'); pl(g, [[640, 0], [760, 0], [1190, 800], [1040, 800]], 'rgba(255,236,200,.12)'); re(g, 0, 800, W, 280, lg(g, 0, 800, 0, 1080, '#6b4530', '#3e261b')); for (let j = 0; j < 2; j++) { const y = 250 + j * 210; re(g, 1330, y, 590, 20, '#5b3826'); re(g, 1330, y + 20, 590, 9, 'rgba(40,20,10,.4)'); for (let i = 0; i < 5; i++) { const x = 1400 + i * 112, h = 60 + 70 * hs(i, j), w = 32 + 16 * hs(j, i); g.beginPath(); g.moveTo(x - w * 0.5, y); g.bezierCurveTo(x - w * 1.5, y - h * 0.4, x - w * 0.9, y - h * 0.8, x - w * 0.5, y - h); g.lineTo(x + w * 0.5, y - h); g.bezierCurveTo(x + w * 0.9, y - h * 0.8, x + w * 1.5, y - h * 0.4, x + w * 0.5, y); g.closePath(); g.fillStyle = lg(g, x - w, 0, x + w, 0, '#c99a72', '#a5714c', '#6f4630'); g.fill(); } } spk(g, 8000, 4, '#3a1c0c', 0.1, 2); });
const ph = t * 3, i0 = Math.floor(ph) % 3, kk = sm(0.25, 0.95, ph - Math.floor(ph)), A = SHP[i0], B = SHP[(i0 + 1) % 3], key = A.map((p, i) => [mx(p[0], B[i][0], kk), mx(p[1], B[i][1], kk) - 0.55]);
const pr = []; for (let i = 0; i < key.length - 1; i++) for (let q = 0; q < 5; q++) { const u = q / 5, a = key[Math.max(0, i - 1)], b = key[i], d = key[i + 1], e = key[Math.min(key.length - 1, i + 2)], f = (n) => 0.5 * (2 * b[n] + (d[n] - a[n]) * u + (2 * a[n] - 5 * b[n] + 4 * d[n] - e[n]) * u * u + (3 * b[n] - a[n] - 3 * d[n] + e[n]) * u ** 3); pr.push([f(0) + 0.014 * Math.sin(i * 5 + q * 2.1 + TAU * 4 * t), f(1)]); } pr.push(key[key.length - 1]);
const K = cam(0, 0.33, 16, 2250, 800, 700), F = [], rot = TAU * 6 * t;
shad(c, 800, 1040, 620, 70, '20,8,4', 0.7); d3(c, lt([[0.9, -3], [0.75, -0.3]], 32, '#6d6f74'), K); d3(c, [...lt([[2.7, -0.3], [2.7, 0]], 48, '#8a8f95', 0, 0, 0, 0), ...lt([[2.7, 0], [0.01, 0]], 48, (i) => (i % 2 ? '#a3a9ae' : '#989ea4'), 0, 0, 0, 0)], K, [-0.5, 0.7, 0.5], 0.5);
for (let i = 0; i < 7; i++) { const r = 1.15 + i * 0.22; const p = []; for (let q = 0; q <= 60; q++) p.push(K([r * Math.cos((q / 60) * TAU), 0.01, r * Math.sin((q / 60) * TAU)]).slice(0, 2)); pl(c, p, null, 'rgba(60,66,72,.35)', 2); } for (let i = 0; i < 26; i++) { const r = 1.2 + 1.35 * hs(i, 1), a = rot + hs(i, 2) * TAU, p = []; for (let q = 0; q < 7; q++) p.push(K([r * Math.cos(a + q * 0.09), 0.02, r * Math.sin(a + q * 0.09)]).slice(0, 2)); cu(c, p, null, 'rgba(150,92,58,.75)', 4 + 7 * hs(i, 3)); }
d3(c, lt(pr, 56, (i, j) => (j % 2 ? '#b9764a' : '#b47146'), 0, 0.02, 0, 0), K, [-0.55, 0.55, 0.62], 0.4, 0.4);
for (let i = 0; i < 20; i++) { const q = fr(hs(i, 5) + t * 2), a = rot * 1 + hs(i, 6) * TAU; }
};

/** Tanah liat di roda tembikar naik menjadi mangkuk, pasu dan kembali rata. */
export const X0854WheelThrownBowl: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
