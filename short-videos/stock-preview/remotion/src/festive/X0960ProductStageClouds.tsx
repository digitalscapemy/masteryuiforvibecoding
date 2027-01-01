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
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Kamera 3D: [x,y,z] y ke atas -> [sx, sy, kedalaman]. */
const cam = (yaw, pitch, dist, f = 1500, cx = 960, cy = 540) => { const a = Math.cos(yaw), b = Math.sin(yaw), p = Math.cos(pitch), q = Math.sin(pitch); return (v) => { const x = v[0] * a - v[2] * b, z0 = v[0] * b + v[2] * a, y = v[1] * p - z0 * q, z = v[1] * q + z0 * p, d = Math.max(1, dist - z); return [cx + (x * f) / d, cy - (y * f) / d, d, x, y, z]; }; };
/** Lukis muka 3D ikut kedalaman dengan lorekan arah cahaya (ruang kamera). */
const d3 = (c, faces, k, L = [-0.45, 0.75, 0.5], amb = 0.45, sheen = 0) => { const q = faces.map((F) => { const p = F.p.map(k), a = p[0], b = p[1], e = p[2], u = [b[3] - a[3], b[4] - a[4], b[5] - a[5]], v = [e[3] - a[3], e[4] - a[4], e[5] - a[5]]; let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const m = Math.hypot(n[0], n[1], n[2]) || 1; n = n.map((z) => z / m); if (n[2] < 0) n = n.map((z) => -z); const l = Math.max(0, n[0] * L[0] + n[1] * L[1] + n[2] * L[2]); return {p, z: (F.z ?? 0) + p.reduce((s, r) => s + r[2], 0) / p.length, l, F}; }).sort((a, b) => b.z - a.z); c.lineJoin = 'round'; for (const {p, l, F} of q) { const g = F.e ? 0 : amb + l * (1.25 - amb) - 1, col = F.e ? F.f : g < 0 ? sh(F.f, g * 0.8) : sh(F.f, g * 0.6 + sheen * l ** 12); c.beginPath(); p.forEach((r, i) => (i ? c.lineTo(r[0], r[1]) : c.moveTo(r[0], r[1]))); c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = F.s ?? col; c.lineWidth = F.w ?? 0.8; c.stroke(); } };
/** Pepejal putaran daripada profil [[jejari, tinggi]...]. */
const lt = (pr, n, f, ox = 0, oy = 0, oz = 0, rot = 0) => { const o = [], at = (r, y, i) => [ox + r * Math.cos(rot + (i / n) * TAU), oy + y, oz + r * Math.sin(rot + (i / n) * TAU)]; for (let j = 0; j < pr.length - 1; j++) for (let i = 0; i < n; i++) o.push({p: [at(pr[j][0], pr[j][1], i), at(pr[j][0], pr[j][1], i + 1), at(pr[j + 1][0], pr[j + 1][1], i + 1), at(pr[j + 1][0], pr[j + 1][1], i)], f: typeof f === 'function' ? f(i, j) : f}); return o; };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, 800, '#e5433f', '#f2766a', '#f9a58c')); ci(g, 960, 420, 330, lg(g, 0, 90, 0, 750, '#ffe2b4', '#f9b98c')); ci(g, 960, 420, 330, null, '#f6c65a', 11); ci(g, 960, 420, 312, null, 'rgba(255,255,255,.4)', 3); re(g, 0, 780, W, 300, lg(g, 0, 780, 0, 1080, '#d93a38', '#b0202a')); ci(g, 960, 420, 620, rg(g, 960, 420, 620, 'rgba(255,240,210,.35)', 'rgba(255,230,200,0)')); });
const puff = (x, y, s, tint, n) => { const P = [[-150, 14, 54], [-84, -22, 76], [6, -56, 98], [96, -20, 80], [162, 16, 56], [-30, 20, 74], [60, 24, 72]]; shad(c, x + 10, y + 92 * s, 230 * s, 20 * s, '110,10,20', 0.34); for (const [a, b, r] of P) { const X = x + a * s, Y = y + b * s, R = r * s; ci(c, X, Y, R, rg(c, X - R * 0.3, Y - R * 0.45, R * 1.55, '#fffdf8', mc('#ffe9dc', tint, 0.2), mc('#f4b5a0', tint, 0.55))); } for (const [a, b, r] of P.slice(5)) { const X = x + a * s, Y = y + b * s, R = r * s; ci(c, X, Y, R, rg(c, X - R * 0.25, Y - R * 0.5, R * 1.5, '#fffdf8', mc('#ffeee2', tint, 0.12), mc('#f6c0aa', tint, 0.5))); } };
puff(360, 300 + 24 * wave(t, 1, 0.1), 0.72, '#f27a6a'); puff(1570, 240 + 26 * wave(t, 1, 0.5), 0.84, '#f27a6a'); puff(1330, 560 + 18 * wave(t, 1, 0.8), 0.5, '#f9a58c'); shad(c, 960, 960, 640, 74, '80,0,12', 0.65);
const K = cam(0, 0.3, 22, 2000, 960, 640), F = [], r0 = TAU * t; F.push(...lt([[5.1, -3.1], [5.1, -2.35]], 72, (i) => '#b5141f', 0, 0, 0, r0), ...lt([[5.12, -2.44], [5.12, -2.3]], 72, '#eab23e', 0, 0, 0, r0), ...lt([[5.1, -2.3], [3.9, -2.3]], 72, '#d9302f', 0, 0, 0, r0), ...lt([[3.9, -2.3], [3.9, -1.35]], 72, '#cf2529', 0, 0, 0, r0), ...lt([[3.93, -1.45], [3.93, -1.28]], 72, '#f2c04c', 0, 0, 0, r0), {p: Array.from({length: 72}, (_, i) => [3.9 * Math.cos((i / 72) * TAU), -1.28, 3.9 * Math.sin((i / 72) * TAU)]), f: '#ee5048', z: -3}); d3(c, F, K, [-0.5, 0.7, 0.5], 0.5, 0.2);
for (const [R, y, n, s] of [[5.12, -2.72, 26, 1], [3.92, -1.84, 20, 1]]) for (let i = 0; i < n; i++) { const a = (i / n) * TAU + r0, z = Math.sin(a); if (z < 0.1) continue; const p = K([R * Math.cos(a), y, R * z]); c.save(); c.translate(p[0], p[1]); c.scale(Math.max(0.12, z), 1); if (i % 2) blos(c, 0, 0, 23 * s, 0.3, '#f6cf6a', '#b5141f', 6); else ruyi(c, 0, 6, 0.21, '#f6cf6a', '#b5141f', 2); c.restore(); } for (const q of [3.3, 2.5]) { const P = Array.from({length: 60}, (_, i) => K([q * Math.cos((i / 60) * TAU), -1.275, q * Math.sin((i / 60) * TAU)]).slice(0, 2)); pl(c, P, null, 'rgba(255,214,130,.6)', q > 3 ? 5 : 2.5); } { const sx = 960 + 300 * Math.cos(TAU * t), p = K([0, -1.27, 0]); tr(c, sx, p[1], 0, 1, 0.3, () => ci(c, 0, 0, 260, rg(c, 0, 0, 260, 'rgba(255,240,215,.35)', 'rgba(255,240,215,0)'))); }
puff(300, 870 + 15 * wave(t, 1, 0.3), 1.14, '#f27a6a'); puff(1660, 890 + 17 * wave(t, 1, 0.65), 1.22, '#f27a6a'); puff(1400, 985 + 11 * wave(t, 1, 0.9), 0.7, '#f9a58c'); puff(560, 1000 + 11 * wave(t, 1, 0.15), 0.72, '#f9a58c'); for (let i = 0; i < 26; i++) { const q = fr(hs(i, 1) + t), x = 220 + 1480 * hs(i, 2); op(c, 0.9 * Math.sin(q * Math.PI), () => ci(c, x, 900 - q * 800, 2 + 5 * hs(i, 3), '#ffe2a0')); }
};

/** Pentas bulat berpusing dengan awan 3D naik turun di studio merah. */
export const X0960ProductStageClouds: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
