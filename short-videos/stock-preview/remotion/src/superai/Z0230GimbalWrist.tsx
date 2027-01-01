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
const ringF = (R, w, d, n = 72) => { const o = [], pr = [[R - w, -d], [R, -d], [R, d], [R - w, d], [R - w, -d]]; for (let i = 0; i < 4; i++) for (let j = 0; j < n; j++) { const a = (j / n) * TAU, b = ((j + 1) / n) * TAU, [r, z] = pr[i], [q, v] = pr[i + 1]; o.push([[r * Math.cos(a), r * Math.sin(a), z], [r * Math.cos(b), r * Math.sin(b), z], [q * Math.cos(b), q * Math.sin(b), v], [q * Math.cos(a), q * Math.sin(a), v]]); } return o; };
const sph = (R, n = 22, m = 36) => { const o = []; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const f = (i2, j2) => { const a = (i2 / n) * Math.PI, b = (j2 / m) * TAU; return [R * Math.sin(a) * Math.cos(b), R * Math.cos(a), R * Math.sin(a) * Math.sin(b)]; }; o.push([f(i, j), f(i + 1, j), f(i + 1, j + 1), f(i, j + 1)]); } return o; };
const pin = (R0, R1, r, ax) => { const o = []; for (const s of [-1, 1]) for (let j = 0; j < 16; j++) { const a = (j / 16) * TAU, b = ((j + 1) / 16) * TAU, c = (R, q) => ax ? [Math.cos(q) * r, s * R, Math.sin(q) * r] : [s * R, Math.cos(q) * r, Math.sin(q) * r]; o.push([c(R0, a), c(R0, b), c(R1, b), c(R1, a)]); o.push([c(R1, a), c(R1, b), c(R1, 0), c(R1, 0)]); } return o; };
const A = ringF(400, 44, 34), AP = pin(330, 380, 24, 0), B = ringF(322, 40, 30), BP = pin(256, 300, 22, 1), C = ringF(246, 36, 26), CP = pin(150, 226, 18, 0), S = sph(158), ST = pin(396, 470, 30, 1);
const draw = (g, t) => {
  let b = g.createRadialGradient(1180, 480, 40, 1100, 540, 1200); b.addColorStop(0, '#1d4054'); b.addColorStop(0.5, '#0b1f2c'); b.addColorStop(1, '#03080d'); g.fillStyle = b; g.fillRect(0, 0, W, H); const CX = 1210, CY = 520;
  g.save(); g.translate(CX, 1000); g.scale(1, 0.12); b = g.createRadialGradient(0, 0, 10, 0, 0, 560); b.addColorStop(0, 'rgba(90,190,220,.35)'); b.addColorStop(1, 'rgba(90,190,220,0)'); g.fillStyle = b; g.fillRect(-600, -600, 1200, 1200); g.restore();
  const a0 = 0.35 * Math.sin(TAU * t), a1 = TAU * t, a2 = TAU * t, a3 = TAU * t * 2, v0 = (p) => rX(rY(p, 0.55 + a0), -0.25), v1 = (p) => v0(rX(p, a1)), v2 = (p) => v1(rY(p, a2)), v3 = (p) => v2(rX(p, a3)), L = (() => { const l = [-0.5, -0.7, -0.55], m = Math.hypot(...l); return l.map((q) => q / m); })(), Hh = (() => { const l = [L[0], L[1], L[2] - 1], m = Math.hypot(...l); return l.map((q) => q / m); })(), F = [];
  const add = (fs, v, c, spec) => { for (const f of fs) { const q = f.map(v), n = nrm(q[0], q[1], q[2]), m = n[2] > 0 ? -1 : 1, nn = [n[0] * m, n[1] * m, n[2] * m]; const z = (q[0][2] + q[1][2] + q[2][2] + q[3][2]) / 4; F.push([z, q, c, Math.max(0, dot(nn, L)), Math.pow(Math.max(0, dot(nn, Hh)), 26) * spec, Math.pow(1 - Math.abs(nn[2]), 3)]); } };
  add(A, v0, '#c8743c', 1); add(ST, v0, '#5b6f7c', 0.8); add(AP, v1, '#8fa5b2', 0.8); add(B, v1, '#3f7f96', 1); add(BP, v2, '#8fa5b2', 0.8); add(C, v2, '#d98a4c', 1); add(CP, v3, '#8fa5b2', 0.8); add(S, v3, '#1c3440', 0.9);
  F.sort((p, q) => q[0] - p[0]); g.lineJoin = 'round';
  const sph3 = v3([0, 0, -158]);
  for (const [, q, c, d, s, rim] of F) { const col = sh(c, Math.min(0.9, -0.72 + d * 0.95 + s * 0.9 + rim * 0.22)); g.fillStyle = col; g.strokeStyle = col; g.lineWidth = 0.9; g.beginPath(); for (let i = 0; i < 4; i++) { const p = pj(q[i], 2000, CX, CY); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.closePath(); g.fill(); g.stroke(); }
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const p = v3([0, 0, s * 160]), q = v3([0, 0, s * 161]); if (p[2] < -20) { const [x, y] = pj(p, 2000, CX, CY), k = -p[2] / 160, rr = 46 - i * 14; const u = v3([1, 0, 0]), w = v3([0, 1, 0]); g.fillStyle = ['#071219', '#37d3ef', '#dffaff'][i]; g.beginPath(); for (let j = 0; j < 40; j++) { const a = (j / 40) * TAU, X = x + (u[0] * Math.cos(a) + w[0] * Math.sin(a)) * rr, Y = y + (u[1] * Math.cos(a) + w[1] * Math.sin(a)) * rr; j ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.fill(); } }
  const e = pj(v0([0, 470, 0]), 2000, CX, CY); b = g.createLinearGradient(CX - 60, 0, CX + 60, 0); b.addColorStop(0, '#1b2b35'); b.addColorStop(0.35, '#9db4c0'); b.addColorStop(1, '#0d171d'); g.fillStyle = b; g.beginPath(); g.moveTo(e[0] - 40, e[1] - 6); g.lineTo(e[0] + 40, e[1] - 6); g.lineTo(CX + 90, 1090); g.lineTo(CX - 90, 1090); g.fill();
};
/** Sendi pergelangan bercincin bersarang berputar dalam ruang gelap. */
export const Z0230GimbalWrist: React.FC = () => {
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
