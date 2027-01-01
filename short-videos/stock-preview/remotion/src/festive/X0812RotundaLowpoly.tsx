// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Kamera 3D: [x,y,z] y ke atas -> [sx, sy, kedalaman]. */
const cam = (yaw, pitch, dist, f = 1500, cx = 960, cy = 540) => { const a = Math.cos(yaw), b = Math.sin(yaw), p = Math.cos(pitch), q = Math.sin(pitch); return (v) => { const x = v[0] * a - v[2] * b, z0 = v[0] * b + v[2] * a, y = v[1] * p - z0 * q, z = v[1] * q + z0 * p, d = Math.max(1, dist - z); return [cx + (x * f) / d, cy - (y * f) / d, d, x, y, z]; }; };
/** Lukis muka 3D ikut kedalaman dengan lorekan arah cahaya (ruang kamera). */
const d3 = (c, faces, k, L = [-0.45, 0.75, 0.5], amb = 0.45, sheen = 0) => { const q = faces.map((F) => { const p = F.p.map(k), a = p[0], b = p[1], e = p[2], u = [b[3] - a[3], b[4] - a[4], b[5] - a[5]], v = [e[3] - a[3], e[4] - a[4], e[5] - a[5]]; let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const m = Math.hypot(n[0], n[1], n[2]) || 1; n = n.map((z) => z / m); if (n[2] < 0) n = n.map((z) => -z); const l = Math.max(0, n[0] * L[0] + n[1] * L[1] + n[2] * L[2]); return {p, z: (F.z ?? 0) + p.reduce((s, r) => s + r[2], 0) / p.length, l, F}; }).sort((a, b) => b.z - a.z); c.lineJoin = 'round'; for (const {p, l, F} of q) { const g = F.e ? 0 : amb + l * (1.25 - amb) - 1, col = F.e ? F.f : g < 0 ? sh(F.f, g * 0.8) : sh(F.f, g * 0.6 + sheen * l ** 12); c.beginPath(); p.forEach((r, i) => (i ? c.lineTo(r[0], r[1]) : c.moveTo(r[0], r[1]))); c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = F.s ?? col; c.lineWidth = F.w ?? 0.8; c.stroke(); } };
const bx = (x, y, z, w, h, d, f, top, o = {}) => { const a = x - w / 2, b = x + w / 2, e = z - d / 2, g = z + d / 2, t = y + h; return [[[a, y, g], [b, y, g], [b, t, g], [a, t, g]], [[a, y, e], [b, y, e], [b, t, e], [a, t, e]], [[a, y, e], [a, y, g], [a, t, g], [a, t, e]], [[b, y, e], [b, y, g], [b, t, g], [b, t, e]], [[a, t, e], [b, t, e], [b, t, g], [a, t, g]]].map((p, i) => ({p, f: i === 4 ? top ?? f : f, ...o})); };
/** Pepejal putaran daripada profil [[jejari, tinggi]...]. */
const lt = (pr, n, f, ox = 0, oy = 0, oz = 0, rot = 0) => { const o = [], at = (r, y, i) => [ox + r * Math.cos(rot + (i / n) * TAU), oy + y, oz + r * Math.sin(rot + (i / n) * TAU)]; for (let j = 0; j < pr.length - 1; j++) for (let i = 0; i < n; i++) o.push({p: [at(pr[j][0], pr[j][1], i), at(pr[j][0], pr[j][1], i + 1), at(pr[j + 1][0], pr[j + 1][1], i + 1), at(pr[j + 1][0], pr[j + 1][1], i)], f: typeof f === 'function' ? f(i, j) : f}); return o; };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#ffe3c9', '#fbc6ae', '#e99a92')); ci(g, 960, 470, 400, rg(g, 960, 470, 400, '#fff4df', '#ffe9cf', 'rgba(255,233,207,0)')); });
const k = cam(0, 0.3, 34, 2200, 960, 560), r = (TAU / 8) * t * 2, F = [], M = (a, b) => (i, j) => (i % 2 ? a : b);
[[7.2, -4.4], [6.0, -3.75], [4.8, -3.1]].forEach(([R, y], q) => { F.push(...lt([[R, 0], [R, 0.5]], 16, M('#e9dfd6', '#f8f2ea'), 0, y, 0, r), {p: Array.from({length: 16}, (_, i) => [R * Math.cos(r + (i / 16) * TAU), y + 0.5, R * Math.sin(r + (i / 16) * TAU)]), f: '#fbf6ee', z: 0.5}); for (let i = 0; i < 32; i++) { const a = r + (i / 32) * TAU; F.push(...bx(R * 0.975 * Math.cos(a), y + 0.5, R * 0.975 * Math.sin(a), 0.14, 0.4, 0.14, '#fffaf2')); } F.push(...lt([[R * 0.975, 0.82], [R * 0.975, 0.92]], 16, '#fffaf2', 0, y, 0, r)); });
F.push(...lt([[2.9, 0], [2.9, 1.5]], 16, M('#b8352b', '#e0a13c'), 0, -2.6, 0, r), ...lt([[2.95, 1.3], [3.05, 1.6]], 16, M('#2e7f86', '#f0c65c'), 0, -2.6, 0, r), ...lt([[3.75, 1.42], [3.1, 1.85], [2.5, 2.35]], 16, M('#2449a5', '#3567cf'), 0, -2.6, 0, r), ...lt([[2.35, 2.2], [2.35, 2.95]], 16, M('#2e7f86', '#b8352b'), 0, -2.6, 0, r), ...lt([[3.1, 2.8], [2.5, 3.2], [1.95, 3.7]], 16, M('#2449a5', '#3567cf'), 0, -2.6, 0, r), ...lt([[1.8, 3.5], [1.8, 4.25]], 16, M('#b8352b', '#2e7f86'), 0, -2.6, 0, r), ...lt([[2.5, 4.1], [1.85, 4.55], [1.15, 5.15], [0.4, 5.95]], 16, M('#2449a5', '#3f76e0'), 0, -2.6, 0, r), ...lt([[0.42, 5.85], [0.3, 6.1], [0.42, 6.35], [0.01, 6.85]], 8, M('#f2b93a', '#ffda72'), 0, -2.6, 0, r));
c.save(); c.translate(960, 850); c.scale(1, 0.24); ci(c, 0, 0, 720, rg(c, 0, 0, 720, 'rgba(120,40,60,.5)', 'rgba(120,40,60,0)')); c.restore();
d3(c, F, k, [-0.55, 0.65, 0.52], 0.5, 0.1);
for (let i = 0; i < 9; i++) { const q = fr(i / 9 + t), x = -200 + q * 2320, y = 170 + 190 * hs(i, 1) + 20 * wave(t, 1, hs(i, 2)), f = 9 * wave(t, 6, hs(i, 3)); pl(c, [[x, y], [x - 20, y - 9 - f], [x - 7, y + 3], [x + 7, y + 3], [x + 20, y - 9 - f]], '#9c4b58'); }
};

/** Dewan bulat tiga lapis bumbung biru low-poly berpusing di teres marmar. */
export const X0812RotundaLowpoly: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
