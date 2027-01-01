// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Kamera 3D: [x,y,z] y ke atas -> [sx, sy, kedalaman]. */
const cam = (yaw, pitch, dist, f = 1500, cx = 960, cy = 540) => { const a = Math.cos(yaw), b = Math.sin(yaw), p = Math.cos(pitch), q = Math.sin(pitch); return (v) => { const x = v[0] * a - v[2] * b, z0 = v[0] * b + v[2] * a, y = v[1] * p - z0 * q, z = v[1] * q + z0 * p, d = Math.max(1, dist - z); return [cx + (x * f) / d, cy - (y * f) / d, d, x, y, z]; }; };
/** Lukis muka 3D ikut kedalaman dengan lorekan arah cahaya (ruang kamera). */
const d3 = (c, faces, k, L = [-0.45, 0.75, 0.5], amb = 0.45, sheen = 0) => { const q = faces.map((F) => { const p = F.p.map(k), a = p[0], b = p[1], e = p[2], u = [b[3] - a[3], b[4] - a[4], b[5] - a[5]], v = [e[3] - a[3], e[4] - a[4], e[5] - a[5]]; let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const m = Math.hypot(n[0], n[1], n[2]) || 1; n = n.map((z) => z / m); if (n[2] < 0) n = n.map((z) => -z); const l = Math.max(0, n[0] * L[0] + n[1] * L[1] + n[2] * L[2]); return {p, z: (F.z ?? 0) + p.reduce((s, r) => s + r[2], 0) / p.length, l, F}; }).sort((a, b) => b.z - a.z); c.lineJoin = 'round'; for (const {p, l, F} of q) { const g = F.e ? 0 : amb + l * (1.25 - amb) - 1, col = F.e ? F.f : g < 0 ? sh(F.f, g * 0.8) : sh(F.f, g * 0.6 + sheen * l ** 12); c.beginPath(); p.forEach((r, i) => (i ? c.lineTo(r[0], r[1]) : c.moveTo(r[0], r[1]))); c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = F.s ?? col; c.lineWidth = F.w ?? 0.8; c.stroke(); } };
const bx = (x, y, z, w, h, d, f, top, o = {}) => { const a = x - w / 2, b = x + w / 2, e = z - d / 2, g = z + d / 2, t = y + h; return [[[a, y, g], [b, y, g], [b, t, g], [a, t, g]], [[a, y, e], [b, y, e], [b, t, e], [a, t, e]], [[a, y, e], [a, y, g], [a, t, g], [a, t, e]], [[b, y, e], [b, y, g], [b, t, g], [b, t, e]], [[a, t, e], [b, t, e], [b, t, g], [a, t, g]]].map((p, i) => ({p, f: i === 4 ? top ?? f : f, ...o})); };

const K = cam(0.68, 0.6, 60, 3000, 1080, 560);
const house = (x, z, w, d, h, ax, lit) => { const F = bx(x, 0, z, w, h, d, '#a9a39b'), rw = w / 2 + 0.35, rd = d / 2 + 0.35, t = h + (ax ? w : d) * 0.36, A = (a, b, e) => [x + a, b, z + e]; if (!ax) { F.push({p: [A(-rw, h - 0.1, rd), A(rw, h - 0.1, rd), A(rw, t, 0), A(-rw, t, 0)], f: '#5d666e', s: '#7c868e', w: 1}, {p: [A(-rw, h - 0.1, -rd), A(rw, h - 0.1, -rd), A(rw, t, 0), A(-rw, t, 0)], f: '#5d666e'}, {p: [A(rw - 0.35, h, rd - 0.3), A(rw - 0.35, h, -rd + 0.3), A(rw - 0.35, t - 0.1, 0)], f: '#98928a'}); for (let i = 1; i < w * 2.4; i++) { const u = -rw + (i / (w * 2.4)) * 2 * rw; F.push({p: [A(u, h - 0.08, rd), A(u + 0.05, h - 0.08, rd), A(u + 0.05, t + 0.02, 0), A(u, t + 0.02, 0)], f: '#465058', z: -0.1}); } F.push(...bx(x, t - 0.05, z, w + 0.9, 0.2, 0.2, '#39424a')); } else { F.push({p: [A(rw, h - 0.1, -rd), A(rw, h - 0.1, rd), A(0, t, rd), A(0, t, -rd)], f: '#5d666e'}, {p: [A(-rw, h - 0.1, -rd), A(-rw, h - 0.1, rd), A(0, t, rd), A(0, t, -rd)], f: '#5d666e'}, {p: [A(rw - 0.3, h, rd - 0.35), A(-rw + 0.3, h, rd - 0.35), A(0, t - 0.1, rd - 0.35)], f: '#98928a'}); for (let i = 1; i < d * 2.4; i++) { const u = -rd + (i / (d * 2.4)) * 2 * rd; for (const s of [1, -1]) F.push({p: [A(s * rw, h - 0.08, u), A(s * rw, h - 0.08, u + 0.05), A(0, t + 0.02, u + 0.05), A(0, t + 0.02, u)], f: '#465058', z: -0.1}); } F.push(...bx(x, t - 0.05, z, 0.2, 0.2, d + 0.9, '#39424a')); } return F; };
const win = (x, z, w, h, n, ax, g) => { const o = []; for (let i = 0; i < n; i++) { const u = (i - (n - 1) / 2) * (w / n), q = (w / n) * 0.36, f = (a, b, off) => (ax ? [x + off, b, z + u + a] : [x + u + a, b, z + off]), door = i === (n - 1) / 2; o.push({p: [f(-q - 0.07, 0.28, 0.02), f(q + 0.07, 0.28, 0.02), f(q + 0.07, h - 0.25, 0.02), f(-q - 0.07, h - 0.25, 0.02)], f: '#a12d20', z: -0.2}, {p: [f(-q, door ? 0.1 : 0.6, 0.04), f(q, door ? 0.1 : 0.6, 0.04), f(q, h - 0.33, 0.04), f(-q, h - 0.33, 0.04)], f: mc('#4b3a3c', '#ffcf6a', g).replace(/rgba\((\d+),(\d+),(\d+).*/, (_, a, b, e) => '#' + [a, b, e].map((v) => (+v).toString(16).padStart(2, '0')).join('')), e: 1, z: -0.25}); } return o; };
const BASE = [...bx(0, -0.7, 0, 17, 0.7, 17, '#6d5a57', '#b7ab9c'), ...house(0, -5.6, 11, 3.4, 2.5, 0), ...house(-5.8, 0.6, 3.2, 6.6, 2, 1), ...house(5.8, 0.6, 3.2, 6.6, 2, 1), ...house(-1.6, 6.4, 9.6, 2.3, 1.6, 0), ...house(5.2, 6.4, 2.4, 2.3, 2, 0), ...bx(0, 0, 0.3, 0.5, 2.1, 0.5, '#6b4a36')];

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#3b4273', '#8a6a92', '#e79a86')); for (let i = 0; i < 70; i++) op(g, 0.5, () => ci(g, hs(i, 1) * W, hs(i, 2) * 420, 1 + 1.6 * hs(i, 3), '#ffeede')); g.save(); g.translate(1080, 740); g.scale(1, 0.5); ci(g, 0, 0, 780, rg(g, 0, 0, 780, 'rgba(40,20,50,.55)', 'rgba(40,20,50,0)')); g.restore(); });
const G = [0, 0.25, 0.5, 0.75].map((p) => 0.12 + 0.88 * sm(0.16, 0.62, 0.5 + 0.5 * wave(t, 1, -p)));
const F = [...BASE, ...win(0, -3.9, 10, 2.5, 5, 0, G[0]), ...win(-4.2, 0.6, 6, 2, 3, 1, G[1]), ...win(7.4, 0.6, 6, 2, 3, 1, G[2]), ...win(-1.6, 7.55, 9, 1.6, 5, 0, G[3]), ...win(5.2, 7.55, 1.9, 2, 1, 0, G[3] * 0.4)];
d3(c, F, K, [-0.5, 0.7, 0.5], 0.5);
const gl = (v, a, r) => { const p = K(v); op(c, a, () => ci(c, p[0], p[1], r, rg(c, p[0], p[1], r, 'rgba(255,190,90,.5)', 'rgba(255,170,80,0)'))); };
gl([0, 0.6, -3], G[0], 260); gl([-3.4, 0.6, 0.6], G[1], 190); gl([7.6, 0.6, 0.6], G[2], 190); gl([-1.6, 0.4, 8], G[3], 230);
const tp = K([0, 2.2, 0.3]); for (let i = 0; i < 120; i++) { const a = hs(i, 1) * TAU, r = 120 * Math.sqrt(hs(i, 2)), s = wave(t, 1, hs(i, 3) * 0.3) * 5; ci(c, tp[0] + Math.cos(a) * r + s, tp[1] - 78 + Math.sin(a) * r * 0.72, 11 + 8 * hs(i, 5), ['#c8464a', '#e0685a', '#9c2f45', '#f08f78'][i % 4]); }
};

/** Rumah empat penjuru isometrik, lampu setiap sayap menyala bergilir. */
export const X0807SiheyuanDusk: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
