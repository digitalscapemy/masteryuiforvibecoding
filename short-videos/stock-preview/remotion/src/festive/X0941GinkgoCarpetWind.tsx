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
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const rn = (s, n, fn) => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => fn(r, i)); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Kamera 3D: [x,y,z] y ke atas -> [sx, sy, kedalaman]. */
const cam = (yaw, pitch, dist, f = 1500, cx = 960, cy = 540) => { const a = Math.cos(yaw), b = Math.sin(yaw), p = Math.cos(pitch), q = Math.sin(pitch); return (v) => { const x = v[0] * a - v[2] * b, z0 = v[0] * b + v[2] * a, y = v[1] * p - z0 * q, z = v[1] * q + z0 * p, d = Math.max(1, dist - z); return [cx + (x * f) / d, cy - (y * f) / d, d, x, y, z]; }; };

const LF = rn(6, 620, (r) => [r() * 26 - 13, r() * 17 - 9.5, r() * TAU, 0.2 + 0.16 * r(), r(), r()]);

const draw = (c, t) => {
const K = cam(0.1, 0.72, 20, 1500, 960, 560); st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#9a9c9c', '#b9b9b2', '#a5a49c')); for (let j = -9; j < 8; j++) for (let i = -9; i < 9; i++) { const x = i * 1.9 + (j % 2) * 0.95, z = j * 1.5, P = [[x + 0.04, 0, z + 0.04], [x + 1.86, 0, z + 0.04], [x + 1.86, 0, z + 1.46], [x + 0.04, 0, z + 1.46]].map(K); pl(g, P, mc('#8d908f', '#c2c1b8', hs(i, j)), 'rgba(70,72,72,.55)', 3); } for (let i = 0; i < 2600; i++) { g.fillStyle = hs(i, 1) > 0.5 ? 'rgba(50,52,52,.14)' : 'rgba(240,240,230,.14)'; g.fillRect(hs(i, 2) * W, hs(i, 3) * H, 3, 2); } pl(g, [[0, 0], [900, 0], [1500, 1080], [300, 1080]], 'rgba(255,246,214,.17)'); });
const SH = [[0, 0.62], [-0.3, 0.2], [-0.98, -0.16], [-0.86, -0.52], [-0.5, -0.78], [-0.1, -0.8], [0, -0.42], [0.1, -0.8], [0.5, -0.78], [0.86, -0.52], [0.98, -0.16], [0.3, 0.2]]; const it = LF.map(([x0, z0, a, s, h, k]) => { const ph = fr(x0 / 26 + 0.5 + z0 * 0.022 - 2 * t), w = Math.exp(-(((ph - 0.5) / 0.15) ** 2)) * (0.3 + 0.7 * sm(0.15, 0.7, h)), x = x0 + 2.1 * w * (0.5 + k), y = 0.03 + 0.05 * k + w * (0.7 + 2.9 * h * h), z = z0 + 0.9 * w * (k - 0.5), rx = w * (5 * (h - 0.3) + 2.4), rz = w * 4 * (k - 0.5), ya = a + w * 3 * (k - 0.5); return {x, y, z, s, rx, rz, ya, w, h, k}; });
for (const q of it) { const p = K([q.x + q.y * 0.5, 0.005, q.z + q.y * 0.3]), e = (q.s * 1500) / p[2]; el(c, p[0], p[1], e * (1 - 0.3 * q.w), e * 0.62 * (1 - 0.3 * q.w), 0, `rgba(40,38,30,${0.3 * (1 - 0.65 * q.w)})`); } it.sort((a, b) => a.y * 3 + a.z - b.y * 3 - b.z); for (const q of it) { const cy = Math.cos(q.ya), sy = Math.sin(q.ya), cx = Math.cos(q.rx), sx = Math.sin(q.rx), cz = Math.cos(q.rz), sz = Math.sin(q.rz), T = (u, v) => { let x = u * q.s, y = 0.07 * q.s * Math.sin(u * 3), z = v * q.s, a; a = y * cx - z * sx; z = y * sx + z * cx; y = a; a = x * cz - y * sz; y = x * sz + y * cz; x = a; a = x * cy + z * sy; z = -x * sy + z * cy; x = a; return K([q.x + x, q.y + y, q.z + z]); }, P = SH.map(([u, v]) => T(u, v)), fl = Math.abs(cx * cz), col = mc(['#d99a14', '#eab02a', '#f6c93a', '#e0a51e'][Math.floor(q.h * 4)], '#fff0a0', 0.1 + 0.42 * Math.max(0, cx * cz) * q.w + 0.12 * q.k); cu(c, P, fl < 0.3 ? mc('#b57a10', '#eab02a', fl * 3) : col, null, 0, true); const o = T(0, 0.6), m = T(0.04, 1.35); ln(c, o[0], o[1], m[0], m[1], '#b57f14', 2.6); for (const u of [-0.6, -0.25, 0.25, 0.6]) { const e = T(u, -0.6 + 0.2 * Math.abs(u)); ln(c, o[0], o[1], e[0], e[1], 'rgba(150,96,10,.28)', 1.2); } }
};

/** Angin mengangkat jalur daun ginkgo emas dari lantai laman. */
export const X0941GinkgoCarpetWind: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
