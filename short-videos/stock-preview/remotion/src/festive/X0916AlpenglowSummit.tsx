// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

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
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);
/** Kamera 3D: [x,y,z] y ke atas -> [sx, sy, kedalaman]. */
const cam = (yaw, pitch, dist, f = 1500, cx = 960, cy = 540) => { const a = Math.cos(yaw), b = Math.sin(yaw), p = Math.cos(pitch), q = Math.sin(pitch); return (v) => { const x = v[0] * a - v[2] * b, z0 = v[0] * b + v[2] * a, y = v[1] * p - z0 * q, z = v[1] * q + z0 * p, d = Math.max(1, dist - z); return [cx + (x * f) / d, cy - (y * f) / d, d, x, y, z]; }; };

const NX = 46, NZ = 24, HT = (i, j) => { const x = (i / NX - 0.5) * 30, z = (j / NZ - 0.5) * 16, r = Math.hypot(x - 1.2, z * 1.3 + 1), r2 = Math.hypot(x + 8, z + 2), r3 = Math.hypot(x - 10, z + 3); return Math.max(0, 9.4 - r * 1.35) ** 1.06 * (1 + 0.16 * (hs(i, j) - 0.5)) * 0.92 + Math.max(0, 5 - r2 * 0.95) + Math.max(0, 5.6 - r3 * 1.05) + 1.1 * hs(i + 5, j) + 0.9 * fb(i * 0.3, j * 0.3); };
const V = []; for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) V.push([(i / NX - 0.5) * 30 + 0.5 * (hs(i, j + 40) - 0.5), HT(i, j) - 3.4, (j / NZ - 0.5) * 16 + 0.4 * (hs(j, i) - 0.5)]);
const TR = []; for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + 1, d = a + NX + 1, e = d + 1; for (const q of (i + j) % 2 ? [[a, b, d], [b, e, d]] : [[a, e, d], [a, b, e]]) { const p = q.map((v) => V[v]), u = p[1].map((v, m) => v - p[0][m]), w = p[2].map((v, m) => v - p[0][m]); let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; const m = Math.hypot(...n); n = n.map((v) => v / m); if (n[1] < 0) n = n.map((v) => -v); TR.push({p, n, y: (p[0][1] + p[1][1] + p[2][1]) / 3, r: hs(i, j)}); } }

const draw = (c, t) => {
const s = 0.5 - 0.5 * Math.cos(TAU * (t + 0.34)); re(c, 0, 0, W, H, lg(c, 0, 0, 0, 900, mc('#1b2654', '#6fa6dc', s), mc('#4a4480', '#f6c3b0', s), mc('#a86a92', '#ffe9c9', s))); for (let i = 0; i < 90; i++) op(c, (1 - s) * 0.9, () => ci(c, hs(i, 1) * W, hs(i, 2) * 520, 1 + 1.8 * hs(i, 3), '#fff'));
ci(c, 420, 900, 900, rg(c, 420, 900, 900, `rgba(255,190,140,${0.55 * s})`, 'rgba(255,180,140,0)')); const K = cam(0.1 * wave(t, 1), 0.2, 27, 1750, 960, 640), line = mx(6.6, -3.6, s), Lx = [-0.82, 0.34, 0.46];
const F = TR.map((f) => { const p = f.p.map(K); return {p, z: (p[0][2] + p[1][2] + p[2][2]) / 3, f}; }).sort((a, b) => b.z - a.z); for (const {p, z, f} of F) { const l = Math.max(0, f.n[0] * Lx[0] + f.n[1] * Lx[1] + f.n[2] * Lx[2]), lit = sm(line - 0.7, line + 1.1, f.y) * l, snow = sm(-1.6, 0.3, f.y + f.n[1] * 1.4 - 0.6 + 0.6 * f.r), base = snow > 0.5 ? mc(mc('#3f4f8c', '#8fa6d6', s), '#dbe6fa', f.n[1] * 0.55) : mc(mc('#232c56', '#4a5a86', s), '#6f7fa8', f.n[1] * 0.5), hot = snow > 0.5 ? mc('#ff8f7c', '#ffe6cf', lit * 0.95) : mc('#a8536a', '#e9a284', lit), col = mc(mc(base, hot, cl(lit * 1.5)), mc('#8a78ac', '#f6d3c2', s), sm(25, 40, z) * 0.7); pl(c, p, col, col, 1); }
for (let i = 0; i < 6; i++) { const q = fr(i / 6 + t); tr(c, -500 + q * 2920, 930 + 70 * (hs(i, 7) - 0.5), 0, 1, 0.24, () => ci(c, 0, 0, 480, rg(c, 0, 0, 480, mc('#a99ac8', '#fff1e4', s, 0.85), mc('#a99ac8', '#fff1e4', s, 0)))); } re(c, 0, 900, W, 180, lg(c, 0, 900, 0, 1080, mc('#a99ac8', '#fff1e4', s, 0), mc('#8f80b4', '#ffeede', s, 0.95)));
};

/** Cahaya matahari terbit menuruni puncak salji low-poly. */
export const X0916AlpenglowSummit: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
