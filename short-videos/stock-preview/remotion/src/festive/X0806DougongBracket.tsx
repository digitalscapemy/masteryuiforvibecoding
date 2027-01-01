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
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
/** Kamera 3D: [x,y,z] y ke atas -> [sx, sy, kedalaman]. */
const cam = (yaw, pitch, dist, f = 1500, cx = 960, cy = 540) => { const a = Math.cos(yaw), b = Math.sin(yaw), p = Math.cos(pitch), q = Math.sin(pitch); return (v) => { const x = v[0] * a - v[2] * b, z0 = v[0] * b + v[2] * a, y = v[1] * p - z0 * q, z = v[1] * q + z0 * p, d = Math.max(1, dist - z); return [cx + (x * f) / d, cy - (y * f) / d, d, x, y, z]; }; };
/** Lukis muka 3D ikut kedalaman dengan lorekan arah cahaya (ruang kamera). */
const d3 = (c, faces, k, L = [-0.45, 0.75, 0.5], amb = 0.45, sheen = 0) => { const q = faces.map((F) => { const p = F.p.map(k), a = p[0], b = p[1], e = p[2], u = [b[3] - a[3], b[4] - a[4], b[5] - a[5]], v = [e[3] - a[3], e[4] - a[4], e[5] - a[5]]; let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const m = Math.hypot(n[0], n[1], n[2]) || 1; n = n.map((z) => z / m); if (n[2] < 0) n = n.map((z) => -z); const l = Math.max(0, n[0] * L[0] + n[1] * L[1] + n[2] * L[2]); return {p, z: (F.z ?? 0) + p.reduce((s, r) => s + r[2], 0) / p.length, l, F}; }).sort((a, b) => b.z - a.z); c.lineJoin = 'round'; for (const {p, l, F} of q) { const g = F.e ? 0 : amb + l * (1.25 - amb) - 1, col = F.e ? F.f : g < 0 ? sh(F.f, g * 0.8) : sh(F.f, g * 0.6 + sheen * l ** 12); c.beginPath(); p.forEach((r, i) => (i ? c.lineTo(r[0], r[1]) : c.moveTo(r[0], r[1]))); c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = F.s ?? col; c.lineWidth = F.w ?? 0.8; c.stroke(); } };
const bx = (x, y, z, w, h, d, f, top, o = {}) => { const a = x - w / 2, b = x + w / 2, e = z - d / 2, g = z + d / 2, t = y + h; return [[[a, y, g], [b, y, g], [b, t, g], [a, t, g]], [[a, y, e], [b, y, e], [b, t, e], [a, t, e]], [[a, y, e], [a, y, g], [a, t, g], [a, t, e]], [[b, y, e], [b, y, g], [b, t, g], [b, t, e]], [[a, t, e], [b, t, e], [b, t, g], [a, t, g]]].map((p, i) => ({p, f: i === 4 ? top ?? f : f, ...o})); };

const ext = (poly, axis, off, th, f, top) => { const P = (u, v, w) => (axis ? [w, v, u] : [u, v, w]), a = poly.map(([u, v]) => P(u, v, off - th / 2)), b = poly.map(([u, v]) => P(u, v, off + th / 2)); return [{p: a, f}, {p: b, f}, ...poly.map((_, i) => { const j = (i + 1) % poly.length; return {p: [a[i], a[j], b[j], b[i]], f: i === 2 ? top ?? f : f}; })]; };
const arm = (L, y) => [[-L, y + 0.16], [-L, y + 0.5], [L, y + 0.5], [L, y + 0.16], [L * 0.78, y], [-L * 0.78, y]];
const PART = [];
const add = (f) => PART.push(f);
add(bx(0, -2.6, 0, 1.5, 0.35, 1.5, '#8a5a34')); add([...bx(0, -2.25, 0, 1.15, 0.3, 1.15, '#c98d52'), ...bx(0, -1.95, 0, 1.5, 0.3, 1.5, '#d9a064')]);
add(ext(arm(1.5, -1.65), 0, 0, 0.42, '#2f7d74', '#57b3a5')); add(ext(arm(1.5, -1.62), 1, 0, 0.42, '#2b5f9c', '#5b93cc'));
add([[-1.3, 0], [1.3, 0], [0, -1.3], [0, 1.3]].flatMap(([x, z]) => bx(x, -1.13, z, 0.58, 0.34, 0.58, '#d9a064')));
add([-1.3, 1.3].flatMap((z) => ext(arm(1.35, -0.78), 0, z, 0.36, '#2f7d74', '#57b3a5'))); add(ext(arm(2.5, -0.76), 1, 0, 0.42, '#2b5f9c', '#5b93cc')); add(ext(arm(2.4, -0.77), 0, 0, 0.42, '#2f7d74', '#57b3a5'));
add([[-2.2, 0], [2.2, 0], [0, -2.25], [0, 2.25], [-1.15, 1.3], [1.15, 1.3], [-1.15, -1.3], [1.15, -1.3]].flatMap(([x, z]) => bx(x, -0.27, z, 0.52, 0.32, 0.52, '#d9a064')));
add([-2.25, 0, 2.25].flatMap((z) => bx(0, 0.05, z, 5.4, 0.5, 0.42, '#b6432c', '#d8633f'))); add([-1.7, 1.7].flatMap((x) => bx(x, 0.55, 0, 0.42, 0.4, 5.6, '#8a5a34', '#b07a4b')));

const draw = (c, t) => {
t = fr(t + 0.5);
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 1180, 480, 1250, '#4b3a30', '#271d1a', '#120d0d')); spk(g, 5000, 4, '#ffd9a0', 0.07); });
c.save(); c.translate(1220, 850); c.scale(1, 0.3); ci(c, 0, 0, 520, rg(c, 0, 0, 520, 'rgba(0,0,0,.65)', 'rgba(0,0,0,0)')); c.restore();
const k = cam(0.62 + 0.14 * wave(t, 1), 0.42, 26, 3000, 1220, 500), F = [];
PART.forEach((p, i) => { const a = 0.02 + i * 0.036, d = 0.62 + (PART.length - 1 - i) * 0.03, q = i === 0 ? 1 : sm(a, a + 0.11, t) * (1 - sm(d, d + 0.1, t)); if (q > 0.01) p.forEach((f) => F.push({...f, p: f.p.map((v) => [v[0], v[1] + (1 - q) * 4.6, v[2]]), z: -i * 0.06 - (1 - q) * 3})); });
d3(c, F, k, [-0.55, 0.7, 0.45], 0.42);
};

/** Blok dan lengan kayu dougong masuk ke sendi satu demi satu. */
export const X0806DougongBracket: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
