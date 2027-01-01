// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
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
const bx = (x, y, z, w, h, d, f, top, o = {}) => { const a = x - w / 2, b = x + w / 2, e = z - d / 2, g = z + d / 2, t = y + h; return [[[a, y, g], [b, y, g], [b, t, g], [a, t, g]], [[a, y, e], [b, y, e], [b, t, e], [a, t, e]], [[a, y, e], [a, y, g], [a, t, g], [a, t, e]], [[b, y, e], [b, y, g], [b, t, g], [b, t, e]], [[a, t, e], [b, t, e], [b, t, g], [a, t, g]]].map((p, i) => ({p, f: i === 4 ? top ?? f : f, ...o})); };

const TUBE = (p, r) => ({p, r}); const AR = Array.from({length: 25}, (_, i) => { const a = -0.28 + (i / 24) * (Math.PI + 0.56), s = Math.sin(a); return [1.75 * Math.cos(a), 1.5 + 0.95 * Math.max(0, s) ** 1.2 - 0.12 * Math.max(0, -s) * 3, -1.45 * s]; });
const PT = [[0, -4, 0, [TUBE([[-1.5, -2.6, 1.2], [1.5, -2.6, 1.2]], 0.1), TUBE([[-1.5, -2.2, 1.2], [-1.5, -2.2, -1.2]], 0.08), TUBE([[1.5, -2.2, 1.2], [1.5, -2.2, -1.2]], 0.08), TUBE([[-1.5, -2.2, -1.2], [1.5, -2.2, -1.2]], 0.08)]], [-4, 0, 1.5, [TUBE([[-1.55, -3, 1.25], [-1.5, 0.1, 1.2], [-1.62, 1.0, 1.0], [-1.68, 1.5, 0.5]], 0.1)]], [4, 0, 1.5, [TUBE([[1.55, -3, 1.25], [1.5, 0.1, 1.2], [1.62, 1.0, 1.0], [1.68, 1.5, 0.5]], 0.1)]], [-4, 1, -2, [TUBE([[-1.55, -3, -1.25], [-1.5, 0.1, -1.2], [-1.2, 2.15, -1.2]], 0.1)]], [4, 1, -2, [TUBE([[1.55, -3, -1.25], [1.5, 0.1, -1.2], [1.2, 2.15, -1.2]], 0.1)]], [0, 3, 2.5, 'seat'], [0, 4, -3.5, 'splat'], [0, 5, 0, [TUBE(AR, 0.13)]]];

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, '#23272b'); for (let i = 0; i < 5200; i++) { const x = hs(i, 1) * W, y = hs(i, 2) * H; g.fillStyle = `rgba(255,250,235,${0.05 * hs(i, 3)})`; g.fillRect(x, y, 2 + 12 * hs(i, 4), 1.4); } tr(g, 1120, 900, 0, 1, 0.2, () => { for (let i = 0; i < 900; i++) { const a = hs(i, 5) * TAU, r = 520 * Math.sqrt(hs(i, 6)); g.fillStyle = `rgba(190,140,90,${0.16 * (1 - r / 540)})`; g.fillRect(Math.cos(a) * r, Math.sin(a) * r * 1, 42, 9); } }); });
t = fr(t + 0.5); const K = cam(-0.5 + 0.16 * wave(t, 1), 0.2, 17, 1900, 1120, 540), F = []; PT.forEach(([dx, dy, dz, S], i) => { const a = 0.03 + i * 0.042, e = 0.66 + (7 - i) * 0.028, k = sm(a, a + 0.12, t) * (1 - sm(e, e + 0.1, t)), o = (1 - k) ** 1.1, off = [dx * 0.42 * o, dy * 0.4 * o, dz * 0.5 * o], mv = (v) => v.map((q, j) => q + off[j]); if (S === 'seat') { F.push(...bx(off[0], 0 + off[1], off[2], 3.3, 0.2, 2.7, '#a8623a', '#c98752')); F.push({p: [[-1.35, 0.205, 1.05], [1.35, 0.205, 1.05], [1.35, 0.205, -1.05], [-1.35, 0.205, -1.05]].map(mv), f: '#e3c48a', z: -0.3}); for (let q = 1; q < 12; q++) F.push({p: [[-1.35 + q * 0.225, 0.21, 1.05], [-1.33 + q * 0.225, 0.21, 1.05], [-1.33 + q * 0.225, 0.21, -1.05], [-1.35 + q * 0.225, 0.21, -1.05]].map(mv), f: '#b5935a', z: -0.35}); F.push({p: [[-1.4, 0, 1.3], [1.4, 0, 1.3], [1.4, -0.25, 1.3], [1, -0.42, 1.3], [-1, -0.42, 1.3], [-1.4, -0.25, 1.3]].map(mv), f: '#b5703f', z: -0.2}); } else if (S === 'splat') { const C0 = (v) => -1.25 - 0.16 * Math.sin(v * Math.PI), N = 8; for (let q = 0; q < N; q++) { const a0 = q / N, b0 = (q + 1) / N; F.push({p: [[-0.42, 0.2 + a0 * 2.15, C0(a0)], [0.42, 0.2 + a0 * 2.15, C0(a0)], [0.42, 0.2 + b0 * 2.15, C0(b0)], [-0.42, 0.2 + b0 * 2.15, C0(b0)]].map(mv), f: '#c07a47', z: -0.1}); } F.push({p: Array.from({length: 18}, (_, j) => mv([0.24 * Math.cos((j / 18) * TAU), 1.6 + 0.24 * Math.sin((j / 18) * TAU), -1.36])), f: '#f0c67a', z: -0.35}); } else for (const T0 of S) { let P = T0.p; if (P.length < 10) { const c2 = []; for (let j = 0; j < P.length - 1; j++) for (let q = 0; q < 6; q++) { const u = q / 6, a2 = P[Math.max(0, j - 1)], b2 = P[j], d2 = P[j + 1], e2 = P[Math.min(P.length - 1, j + 2)]; c2.push([0, 1, 2].map((m) => 0.5 * (2 * b2[m] + (d2[m] - a2[m]) * u + (2 * a2[m] - 5 * b2[m] + 4 * d2[m] - e2[m]) * u * u + (3 * b2[m] - a2[m] - 3 * d2[m] + e2[m]) * u ** 3))); } c2.push(P[P.length - 1]); P = c2; } for (let j = 0; j < P.length - 1; j++) { const A = P[j], B0 = P[j + 1], d = B0.map((v, m) => v - A[m]), L = Math.hypot(...d) || 1, T = d.map((v) => v / L), U0 = Math.abs(T[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], U = [T[1] * U0[2] - T[2] * U0[1], T[2] * U0[0] - T[0] * U0[2], T[0] * U0[1] - T[1] * U0[0]], um = Math.hypot(...U), u1 = U.map((v) => v / um), v1 = [T[1] * u1[2] - T[2] * u1[1], T[2] * u1[0] - T[0] * u1[2], T[0] * u1[1] - T[1] * u1[0]]; for (let q = 0; q < 6; q++) { const g0 = (q / 6) * TAU, g1 = ((q + 1) / 6) * TAU, pt = (O, g) => mv(O.map((v, m) => v + T0.r * (u1[m] * Math.cos(g) + v1[m] * Math.sin(g)))); F.push({p: [pt(A, g0), pt(A, g1), pt(B0, g1), pt(B0, g0)], f: '#b86c40', z: 0.02}); } } } });
d3(c, F, K, [-0.5, 0.7, 0.5], 0.42, 0.2); c.save(); c.globalAlpha = 0.9; for (let i = 0; i < 2600; i++) { const x = 560 + 1120 * hs(i, 8), y = 40 + 960 * hs(i, 9); c.fillStyle = `rgba(35,39,43,${0.34 * hs(i, 10)})`; c.fillRect(x, y, 3 + 14 * hs(i, 11), 1.8); } c.restore();
for (let i = 0; i < 22; i++) { const q = fr(hs(i, 12) + t), x = 600 + 1040 * hs(i, 13); op(c, 0.6 * Math.sin(q * Math.PI), () => ci(c, x + 30 * wave(t, 1, hs(i, 14)), 940 - q * 700, 2 + 3 * hs(i, 15), '#e3b47a')); }
};

/** Kerusi ladam kayu bersendi bercantum bahagian demi bahagian gaya kapur pastel. */
export const X0897FoldingStoolInlay: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
