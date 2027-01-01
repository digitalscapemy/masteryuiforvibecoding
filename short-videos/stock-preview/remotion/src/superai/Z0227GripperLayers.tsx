// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const sh = (c, k) => { const n = parseInt(c.slice(1), 16), f = (v) => Math.round(Math.min(255, Math.max(0, k < 0 ? v * (1 + k) : v + (255 - v) * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
/** Matematik 3D ringkas: putaran, unjuran perspektif, muka disusun ikut kedalaman. */
const rX = ([x, y, z], a) => [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
const rY = ([x, y, z], a) => [x * Math.cos(a) + z * Math.sin(a), y, -x * Math.sin(a) + z * Math.cos(a)];
const rZ = ([x, y, z], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), z];
const pj = ([x, y, z], f = 1800, cx = W / 2, cy = H / 2) => { const s = f / (f + z); return [cx + x * s, cy + y * s, s]; };
const nrm = (a, b, c) => { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1; return n.map((q) => q / l); };
const box3 = (x, y, z, w, h, d) => { const v = [[x, y, z], [x + w, y, z], [x + w, y + h, z], [x, y + h, z], [x, y, z + d], [x + w, y, z + d], [x + w, y + h, z + d], [x, y + h, z + d]]; return [[0, 1, 2, 3], [5, 4, 7, 6], [4, 0, 3, 7], [1, 5, 6, 2], [4, 5, 1, 0], [3, 2, 6, 7]].map((f) => f.map((i) => v[i])); };
const lathe = (pr, n = 24) => { const o = []; for (let i = 0; i < pr.length - 1; i++) for (let j = 0; j < n; j++) { const a = (j / n) * TAU, b = ((j + 1) / n) * TAU, [r, y] = pr[i], [q, v] = pr[i + 1]; o.push([[r * Math.cos(a), y, r * Math.sin(a)], [r * Math.cos(b), y, r * Math.sin(b)], [q * Math.cos(b), v, q * Math.sin(b)], [q * Math.cos(a), v, q * Math.sin(a)]]); } return o; };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const Cv = ({draw, k = 2}) => { const r = useRef(null), t = useT(); useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; draw(g, t); }); return <canvas ref={r} width={W * k} height={H * k} style={{position: 'absolute', width: W, height: H}} />; };
/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
const cyl = (r, h, n = 36, ri = 0) => lathe(ri ? [[ri, 0], [r, 0], [r, h], [ri, h], [ri, 0]] : [[0.01, 0], [r, 0], [r, h], [0.01, h]], n);
const mv = (fs, x, y, z) => fs.map((f) => f.map((p) => [p[0] + x, p[1] + y, p[2] + z]));
const PARTS = [
  {y: -250, e: -230, c: '#3c4450', f: [...cyl(92, 46), ...mv(cyl(54, 40), 0, -40, 0)]}, {y: -200, e: -128, c: '#ff7a1a', f: cyl(104, 16, 36, 66)}, {y: -180, e: -62, c: '#e8ebef', f: cyl(96, 92)},
  {y: -84, e: 6, c: '#b9c0ca', f: [...cyl(40, 30, 28), ...Array.from({length: 14}, (_, i) => box3(Math.cos((i / 14) * TAU) * 44 - 7, 2, Math.sin((i / 14) * TAU) * 44 - 7, 14, 26, 14)).flat()]}, {y: -50, e: 70, c: '#ff7a1a', f: cyl(100, 12, 36, 52)},
  {y: -34, e: 126, c: '#e8ebef', f: box3(-190, 0, -76, 380, 74, 152)}, {y: 40, e: 190, c: '#59626f', f: [...box3(-180, 0, -46, 360, 16, 22), ...box3(-180, 0, 24, 360, 16, 22)]}];
const draw = (g, t) => {
  const k = kf(t, [0, 1], [0.12, 1], [0.38, 0], [0.56, 0], [0.84, 1]), grip = kf(t, [0, 0.3], [0.36, 0.3], [0.44, 1], [0.52, 0.2], [0.6, 0.3]);
  let b = g.createRadialGradient(1230, 480, 60, 1100, 560, 1250); b.addColorStop(0, '#fdfdfd'); b.addColorStop(1, '#cdd3db'); g.fillStyle = b; g.fillRect(0, 0, W, H);
  g.save(); g.translate(1230, 985); g.scale(1, 0.16); b = g.createRadialGradient(0, 0, 10, 0, 0, 420); b.addColorStop(0, 'rgba(40,50,65,' + (0.45 - k * 0.25) + ')'); b.addColorStop(1, 'rgba(40,50,65,0)'); g.fillStyle = b; g.fillRect(-500, -500, 1000, 1000); g.restore();
  const ya = t * TAU, V = (p) => rX(rY(p.map((q) => q * (1.24 - k * 0.2)), 0.62 + 0.5 * Math.sin(ya)), -0.42), L = [-0.45, -0.75, -0.48], F = [];
  const ps = PARTS.map((p) => [p.f, p.y + p.e * k * 0.86, p.c]); for (const s of [-1, 1]) { const x = s * (60 + (1 - grip) * 86); ps.push([mv([...box3(-34, 0, -60, 68, 54, 120)], x + s * 90 * k * 0.4, 0, 0), 56 + 225 * k, '#3c4450']); ps.push([mv([...box3(-20, 0, -40, 40, 150, 80)], x + s * 90 * k * 0.4, 0, 0), 110 + 245 * k, '#e8ebef']); ps.push([mv([...box3(s > 0 ? -32 : 20, 40, -36, 12, 106, 72)], x + s * (90 * 0.4 - 60) * k, 0, 0), 110 + 245 * k, '#ff7a1a']); }
  ps.forEach(([fs, y, c], i) => fs.forEach((f) => { const q = f.map((p) => V([p[0], p[1] + y, p[2]])), n = nrm(q[0], q[1], q[2]), z = q.reduce((a, p) => a + p[2], 0) / q.length; const m = n[2] > 0 ? -1 : 1; const nn = n.map((v) => v * m); F.push([z, q, c, Math.max(0, dot(nn, L)) + 0.35 * Math.max(0, nn[0]) * 0.4]); }));
  // garis pusat
  g.setLineDash([16, 10]); g.strokeStyle = `rgba(255,122,26,${0.75 * k})`; g.lineWidth = 3; g.beginPath(); g.moveTo(...pj(V([0, -560, 0]), 2200, 1230, 470).slice(0, 2)); g.lineTo(...pj(V([0, 560, 0]), 2200, 1230, 470).slice(0, 2)); g.stroke(); g.setLineDash([]);
  F.sort((a, c) => c[0] - a[0]); g.lineJoin = 'round'; for (const [, q, c, l] of F) { const col = sh(c, -0.42 + l * 0.62); g.fillStyle = col; g.strokeStyle = col; g.lineWidth = 1; g.beginPath(); q.forEach((p, i) => { const s = pj(p, 2200, 1230, 470); i ? g.lineTo(s[0], s[1]) : g.moveTo(s[0], s[1]); }); g.closePath(); g.fill(); g.stroke(); }
};
/** Penggenggam selari terurai: setiap komponen berpisah dan bercantum semula. */
export const Z0227GripperLayers: React.FC = () => {
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
