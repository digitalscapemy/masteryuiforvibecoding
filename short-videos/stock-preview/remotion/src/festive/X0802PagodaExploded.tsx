// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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

const ring = (r, y, lift, n = 16) => Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, q = i % 2 ? r * 0.925 : r; return [q * Math.cos(a), y + (i % 2 ? 0 : lift), q * Math.sin(a)]; });
const band = (a, b, f) => a.map((p, i) => ({p: [p, a[(i + 1) % a.length], b[(i + 1) % a.length], b[i]], f: typeof f === 'function' ? f(i) : f}));

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 720, 480, 1300, '#fff3df', '#f8dcb8', '#e6b184')); spk(g, 5000, 2, '#a0643a', 0.1); });
const open = hd(t, 0.06, 0.36, 0.6, 0.9), yaw = TAU / 8 * (t * 2) + 0.2;
el(c, 650, 945, 300 + 30 * open, 52, 0, rg(c, 650, 945, 10, 'rgba(0,0,0,0)', 'rgba(0,0,0,0)')); c.save(); c.translate(650, 940); c.scale(1, 0.2); ci(c, 0, 0, 380, rg(c, 0, 0, 380, 'rgba(110,50,20,.5)', 'rgba(110,50,20,0)')); c.restore();
const k = cam(yaw, 0.26, 30, 2420, 650, 590), F = [];
for (let i = 0; i < 7; i++) {
  const r = 2.35 - i * 0.2, y = -4.2 + i * 0.98 + open * i * 0.3 + 0.06 * open * wave(t, 2, i / 7), b = (f) => f.forEach((x) => F.push({...x, z: -i * 0.001}));
  b(band(ring(r * 0.98, y - 0.08, 0), ring(r * 0.98, y + 0.02, 0), '#e9cfa0')); b([{p: ring(r * 0.98, y + 0.02, 0), f: '#f3dfb7'}]);
  b(band(ring(r * 0.68, y, 0), ring(r * 0.68, y + 0.52, 0), (j) => ((j >> 1) % 2 ? '#c8402b' : '#f6e3bd')));
  b(band(ring(r * 0.72, y + 0.44, 0), ring(r * 0.86, y + 0.54, 0), '#d9a03c'));
  b(band(ring(r * 1.22, y + 0.5, 0.17), ring(r * 0.62, y + 0.86, 0), (j) => (j % 2 ? '#a82a1e' : '#bd3424')));
  b(band(ring(r * 1.22, y + 0.5, 0.17), ring(r * 1.22, y + 0.56, 0.17), '#f0bf52'));
}
const ty = -4.2 + 7 * 0.98 + open * 7 * 0.34; F.push(...lt([[0.42, 0], [0.5, 0.12], [0.16, 0.3], [0.3, 0.5], [0.12, 0.72], [0.19, 0.9], [0.01, 1.5]], 14, '#e8ad3a', 0, ty - 0.18, 0));
d3(c, F, k, [-0.5, 0.7, 0.55], 0.55, 0.15);
for (let i = 0; i < 26; i++) { const q = fr(hs(i, 1) + t), a = hs(i, 2) * TAU; op(c, 0.7 * Math.sin(q * Math.PI) * open, () => ci(c, 650 + Math.cos(a) * (200 + 190 * hs(i, 5)), 900 - q * 760, 2 + 3 * hs(i, 4), '#f2b544')); }
};

/** Pagoda lapan segi tujuh tingkat terpisah naik dan bercantum semula. */
export const X0802PagodaExploded: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
