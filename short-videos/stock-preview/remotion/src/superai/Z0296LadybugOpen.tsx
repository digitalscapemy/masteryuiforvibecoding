// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const Cv = ({draw, k = 2}) => { const r = useRef(null), t = useT(); useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; draw(g, t); }); return <canvas ref={r} width={W * k} height={H * k} style={{position: 'absolute', width: W, height: H}} />; };
/** Matematik 3D ringkas: putaran, unjuran perspektif, muka disusun ikut kedalaman. */
const rX = ([x, y, z], a) => [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
const rY = ([x, y, z], a) => [x * Math.cos(a) + z * Math.sin(a), y, -x * Math.sin(a) + z * Math.cos(a)];
const rZ = ([x, y, z], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), z];
const pj = ([x, y, z], f = 1800, cx = W / 2, cy = H / 2) => { const s = f / (f + z); return [cx + x * s, cy + y * s, s]; };
const nrm = (a, b, c) => { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1; return n.map((q) => q / l); };
const box3 = (x, y, z, w, h, d) => { const v = [[x, y, z], [x + w, y, z], [x + w, y + h, z], [x, y + h, z], [x, y, z + d], [x + w, y, z + d], [x + w, y + h, z + d], [x, y + h, z + d]]; return [[0, 1, 2, 3], [5, 4, 7, 6], [4, 0, 3, 7], [1, 5, 6, 2], [4, 5, 1, 0], [3, 2, 6, 7]].map((f) => f.map((i) => v[i])); };
const lathe = (pr, n = 24) => { const o = []; for (let i = 0; i < pr.length - 1; i++) for (let j = 0; j < n; j++) { const a = (j / n) * TAU, b = ((j + 1) / n) * TAU, [r, y] = pr[i], [q, v] = pr[i + 1]; o.push([[r * Math.cos(a), y, r * Math.sin(a)], [r * Math.cos(b), y, r * Math.sin(b)], [q * Math.cos(b), v, q * Math.sin(b)], [q * Math.cos(a), v, q * Math.sin(a)]]); } return o; };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const sh = (c, k) => { const n = parseInt(c.slice(1), 16), f = (v) => Math.round(Math.min(255, Math.max(0, k < 0 ? v * (1 + k) : v + (255 - v) * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
const dome = (RX, RY, RZ, a0, a1, n = 20, m = 12, inn = 0) => { const o = [], f = (i, j, k) => { const a = a0 + ((a1 - a0) * i) / n, b = (j / m) * (Math.PI / 2); return [RX * k * Math.cos(b) * Math.cos(a), -RY * k * Math.sin(b), RZ * k * Math.cos(b) * Math.sin(a)]; }; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) o.push([f(i, j, 1), f(i + 1, j, 1), f(i + 1, j + 1, 1), f(i, j + 1, 1)]); return o; };
const cyl = (r, h, n = 24) => lathe([[0.01, 0], [r, 0], [r, h], [0.01, h]], n), mv = (fs, x, y, z) => fs.map((f) => f.map((p) => [p[0] + x, p[1] + y, p[2] + z]));
const SPOT = [[0.5, 0.62], [1.35, 0.5], [2.2, 0.62], [0.95, 1.05], [1.9, 1.08]];
const draw = (g, t) => {
  let b = g.createRadialGradient(1240, 470, 60, 1100, 560, 1250); b.addColorStop(0, '#ffffff'); b.addColorStop(1, '#cfd6dc'); g.fillStyle = b; g.fillRect(0, 0, W, H); const CX = 1220, CY = 560;
  const k = kf(t, [0, 1], [0.14, 1], [0.38, 0], [0.56, 0], [0.84, 1]), fl = kf(t, [0, 1], [0.3, 1], [0.38, 0], [0.56, 0], [0.64, 1]);
  g.save(); g.translate(CX, 930); g.scale(1, 0.24); b = g.createRadialGradient(0, 0, 20, 0, 0, 520); b.addColorStop(0, 'rgba(40,46,56,.42)'); b.addColorStop(1, 'rgba(40,46,56,0)'); g.fillStyle = b; g.fillRect(-560, -560, 1120, 1120); g.restore();
  const V = (p) => rX(rY(p, 0.62 + 0.4 * Math.sin(TAU * t)), 0.5), L = [-0.42, -0.78, -0.46], HH = [-0.26, -0.5, -0.82], F = [], add = (fs, c, sp = 0.3, al = 1, M = (p) => p) => fs.forEach((f) => { const q = f.map((p) => V(M(p))), n = nrm(q[0], q[1], q[2]), m = n[2] > 0 ? -1 : 1, nn = n.map((v) => v * m); F.push([q.reduce((a, p) => a + p[2], 0) / q.length, q, c, Math.max(0, dot(nn, L)), Math.pow(Math.max(0, dot(nn, HH)), 30) * sp, al]); });
  const up = (h) => (p) => [p[0], p[1] - h * k, p[2]];
  add(lathe([[0.01, 30], [170, 30], [196, 10], [196, -10], [0.01, -10]], 36).map((f) => f.map((p) => [p[0] * 1.12, p[1] + 60 * k * 1.5, p[2] * 0.94])), '#2a2f38', 0.3);
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const x = -110 + i * 110, w = 10 * Math.sin(TAU * (t * 6 + i * 0.33)); add([...box3(-9, -6, 0, 18, 12, 84)], '#3f4753', 0.4, 1, (p) => [p[0] + x, p[1] + 34 + 90 * k, s * (p[2] + 168 + 50 * k)]); add([...box3(-7, 0, 0, 14, 74, 12)], '#1d2129', 0.4, 1, (p) => [p[0] + x + w * 0.3, p[1] + 30 + 90 * k, s * (p[2] + 244 + 50 * k)]); }
  add(mv(box3(-130, -20, -90, 260, 22, 180), 0, -14, 0), '#3fae8f', 0.2, 1, up(40)); for (const [x, z, w, c] of [[-90, -60, 54, '#1d2129'], [-10, 10, 70, '#1d2129'], [70, -50, 40, '#e9c34a'], [-80, 40, 36, '#e9c34a']]) add(mv(box3(0, -16, 0, w, 16, w * 0.8), x, -34, z), c, 0.5, 1, up(40));
  for (const s of [-1, 1]) { add(mv(cyl(34, 46), -30, -84, s * 62), '#9aa5b1', 0.8, 1, up(130)); add(mv(cyl(14, 24, 14), -30, -106, s * 62), '#e9c34a', 0.8, 1, up(130)); }
  // sayap lutsinar
  const wa = fl * 0.3 * Math.sin(TAU * t * 50 * 0.5) ; for (const s of [-1, 1]) { const op = 0.25 + 0.95 * Math.max(k, 0.0); const q = Array.from({length: 15}, (_, i) => { const u = i / 14, a = u * TAU; return [-130 - 130 * Math.cos(a) * 1, 0, s * (70 + 52 * Math.sin(a) * (1 - 0.3 * Math.cos(a)))]; }); const M = (p) => { const x = p[0] + 20, z = p[2] - s * 60, a = s * op * 0.9 * k, X = x * Math.cos(a) - z * Math.sin(a), Z = x * Math.sin(a) + z * Math.cos(a); return [X - 20, p[1] - 116 - 190 * k + Math.hypot(X, Z) * wa * k * -0.6, Z + s * 60]; }; add([q], '#bfe6ff', 0.6, 0.55, M); }
  // kelopak merah
  for (const s of [-1, 1]) { const dm = dome(215, 176, 186, s > 0 ? 0.02 : Math.PI + 0.02, s > 0 ? Math.PI - 0.02 : TAU - 0.02, 26, 14), M = (p) => { const a = s * k * 0.62, hx = 130, x = p[0] - hx, z = p[2], X = x * Math.cos(a) - z * Math.sin(a), Z = x * Math.sin(a) + z * Math.cos(a); return [X + hx, p[1] - 26 - 255 * k - k * 40, Z + s * 74 * k]; }; dm.forEach((f, ix) => { const i = Math.floor(ix / 14), j = ix % 14, aa = ((i + 0.5) / 26) * Math.PI, bb = ((j + 0.5) / 14) * Math.PI / 2, sp = SPOT.some(([u, v]) => Math.hypot((aa - u) * Math.cos(bb), bb - v * 0.9) < 0.2); add([f], sp ? '#1a1214' : '#e02a2a', 1.1, 1, M); }); }
  // kepala
  const hb = (p) => [p[0] + 218 + 120 * k, p[1] - 4, p[2]]; add(dome(86, 96, 104, 0, TAU, 28, 9), '#22262e', 0.9, 1, hb); add(lathe([[0.01, 22], [70, 22], [86, 0]], 28).map((f) => f.map((p) => [p[0], p[1], p[2] * 1.2])), '#22262e', 0.4, 1, hb); for (const s of [-1, 1]) { add(dome(24, 26, 24, 0, TAU, 14, 6).map((f) => f.map((p) => [p[0] + 56, p[1] - 34, p[2] + s * 52])), '#e8fbff', 1, 1, hb); add(dome(11, 13, 11, 0, TAU, 10, 5).map((f) => f.map((p) => [p[0] + 70, p[1] - 48, p[2] + s * 53])), '#16323a', 1, 1, hb); const an = 8 * Math.sin(TAU * (t * 3 + s * 0.2)); add(box3(-3, -76, -3, 6, 76, 6).map((f) => f.map((p) => [p[0] + 30 - p[1] * 0.4, p[1] - 84, p[2] + s * (40 - p[1] * 0.3) + an * -p[1] / 76])), '#22262e', 0.3, 1, hb); add(dome(10, 10, 10, 0, TAU, 10, 5).map((f) => f.map((p) => [p[0] + 60, p[1] - 158, p[2] + s * 63 + an])), '#e9c34a', 0.8, 1, hb); }
  g.setLineDash([13, 10]); g.strokeStyle = `rgba(224,42,42,${0.6 * k})`; g.lineWidth = 3; for (const [A, B] of [[[0, 130, 0], [0, -420, 0]], [[120, -4, 0], [420, -4, 0]]]) { const p = pj(V(A), 2200, CX, CY), q = pj(V(B), 2200, CX, CY); g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); } g.setLineDash([]);
  F.sort((p, q) => q[0] - p[0]); g.lineJoin = 'round'; for (const [, q, c, d, s, al] of F) { const col = sh(c, Math.max(-0.8, Math.min(0.95, -0.46 + d * 0.66 + s))); g.globalAlpha = al; g.fillStyle = col; g.strokeStyle = al < 1 ? '#7fb8dd' : col; g.lineWidth = al < 1 ? 3 : 1; g.beginPath(); q.forEach((p, i) => { const z = pj(p, 2200, CX, CY); i ? g.lineTo(z[0], z[1]) : g.moveTo(z[0], z[1]); }); g.closePath(); g.fill(); g.stroke(); } g.globalAlpha = 1;
};
/** Kumbang robot membuka kepak dan terurai: kelopak, sayap, motor dan badan terpisah. */
export const Z0296LadybugOpen: React.FC = () => {
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
