// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hd = (t, a, b, d, e) => sm(a, b, t) * (1 - sm(d, e, t));
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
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
/** Pepejal putaran daripada profil [[jejari, tinggi]...]. */
const lt = (pr, n, f, ox = 0, oy = 0, oz = 0, rot = 0) => { const o = [], at = (r, y, i) => [ox + r * Math.cos(rot + (i / n) * TAU), oy + y, oz + r * Math.sin(rot + (i / n) * TAU)]; for (let j = 0; j < pr.length - 1; j++) for (let i = 0; i < n; i++) o.push({p: [at(pr[j][0], pr[j][1], i), at(pr[j][0], pr[j][1], i + 1), at(pr[j + 1][0], pr[j + 1][1], i + 1), at(pr[j + 1][0], pr[j + 1][1], i)], f: typeof f === 'function' ? f(i, j) : f}); return o; };
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 760, 460, 1250, '#5a2a22', '#2a1210', '#0e0607')); spk(g, 4000, 3, '#ffcf9a', 0.06, 2); });
const o = hd(fr(t + 0.5), 0.05, 0.34, 0.64, 0.94), K = cam(0, 0.42, 20, 1800, 760, 600), F = [], R = 2.5, rot = (i) => TAU * t * (i % 2 ? -1 : 1) + o * i * 0.6;
shad(c, 770, 935, 560, 86, '0,0,0', 0.8);
const Y = (i) => -2.1 + i * 0.92 + o * i * 1.02, CC = ['#f2b33c', '#ffe9c2', '#6fae6a', '#e0583c', '#a8683c', '#f7c9cf'];
const disc = (r, y, f, rt, z = 0) => F.push({p: Array.from({length: 48}, (_, i) => [r * Math.cos((i / 48) * TAU + rt), y, r * Math.sin((i / 48) * TAU + rt)]), f, z});
const ballF = (x, y, z, r, f, q = 0) => lt([[0.02, r], [r * 0.7, r * 0.72], [r, 0], [r * 0.75, -r * 0.6]], 8, f, x, y, z, 0).map((e) => ({...e, z: -0.4 - q}));
const LAY = []; for (let i = 0; i < 4; i++) { F.length = 0; const y = Y(i), rt = rot(i); if (i < 3) { F.push(...lt([[R * 0.96, 0], [R, 0.06], [R, 0.8], [R * 0.97, 0.88]], 48, (a, b) => (b === 1 ? (a % 4 < 2 ? '#b52322' : '#a81e20') : '#e0a23a'), 0, y, 0, rt), ...lt([[R * 0.9, 0.88], [R * 0.9, 0.4]], 48, '#5a1414', 0, y, 0, rt).map((e) => ({...e, z: 0.3}))); disc(R * 0.9, y + 0.4, '#7a1a1a', rt, 1.2); disc(R * 0.97, y + 0.01, '#3a0c0c', rt, 1.6); const n = [7, 6, 8][i]; if (o > 0.05) { for (let a = 0; a < n; a++) { const th = (a / n) * TAU + rt; for (let b = 0; b < 3; b++) { const rr2 = 1.25 + 0.55 * (b % 2), ta = th + (b - 1) * 0.16; F.push(...ballF(rr2 * Math.cos(ta), y + 0.58, rr2 * Math.sin(ta), 0.27, CC[(a + i * 2) % 6], b * 0.01)); } } F.push(...ballF(0, y + 0.6, 0, 0.5, CC[i + 1])); } }
  else { F.push(...lt([[R * 1.0, 0], [R * 1.02, 0.1], [R * 0.98, 0.26], [R * 0.72, 0.5], [R * 0.4, 0.62], [0.02, 0.66]], 48, (a, b) => (b === 0 ? '#e0a23a' : b === 2 ? (a % 4 < 2 ? '#cc2e2a' : '#b52322') : '#c42a27'), 0, y, 0, rt), ...lt([[0.3, 0.64], [0.2, 0.78], [0.34, 0.95], [0.02, 1.15]], 20, '#f0b84a', 0, y, 0, rt).map((e) => ({...e, z: -0.6}))); disc(R * 0.96, y, '#3a0c0c', rt, 1.5); } LAY.push([...F]); }
LAY.forEach((L, i) => { d3(c, L, K, [-0.5, 0.7, 0.5], 0.42, 0.3); const y = Y(i); if (i < 3) { for (let a = 0; a < 24; a++) { const th = (a / 24) * TAU + rot(i); if (Math.sin(th) < 0.12) continue; const p = K([R * 1.005 * Math.cos(th), y + 0.44, R * 1.005 * Math.sin(th)]), s = Math.sin(th); c.save(); c.translate(p[0], p[1]); c.scale(Math.max(0.15, s), 1); if (a % 2) blos(c, 0, 0, 23, 0.3, '#f0b84a', '#8d1a1a'); else ci(c, 0, 0, 10, null, '#f0b84a', 4); c.restore(); } } else for (let a = 0; a < 12; a++) { const th = (a / 12) * TAU + rot(i), p = K([1.8 * Math.cos(th), y + 0.5, 1.8 * Math.sin(th)]); tr(c, p[0], p[1], 0, 1, 0.5, () => blos(c, 0, 0, 30, th, '#f0b84a', '#8d1a1a', 6)); } });
for (let i = 0; i < 40; i++) { const q = fr(hs(i, 1) + t), a = hs(i, 2) * TAU, p = K([3.2 * Math.cos(a), -2 + q * 6, 2 * Math.sin(a)]); op(c, o * Math.sin(q * Math.PI), () => ci(c, p[0], p[1], 1.5 + 3 * hs(i, 3), '#ffd98a')); }
};

/** Kotak lacquer bertingkat naik berpusing mendedahkan manisan. */
export const X0867CinnabarBoxLayers: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
