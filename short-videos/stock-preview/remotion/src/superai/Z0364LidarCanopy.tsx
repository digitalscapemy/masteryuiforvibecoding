// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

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
const r = mulberry32(364), TRS: any[] = []; for (let i = 0; i < 400 && TRS.length < 64; i++) { const x = (r() - 0.5) * 2500, z = (r() - 0.5) * 1900, s = 0.7 + r() * 0.7; if (TRS.every((q) => Math.hypot(q[0] - x, q[1] - z) > 165)) TRS.push([x, z, s, r() > 0.42]); } const gh = (x, z) => 46 * Math.sin(x / 330) + 40 * Math.cos(z / 280), PT: any[] = []; for (let i = 0; i < 9000; i++) { const x = (r() - 0.5) * 2900, z = (r() - 0.5) * 2200; PT.push([x, 250 - gh(x, z) + r() * 8, z, r(), 0]); } for (const [x, z, s, cn] of TRS) { const y0 = 250 - gh(x, z); for (let i = 0; i < 24; i++) PT.push([x + (r() - 0.5) * 8, y0 - r() * 150 * s, z + (r() - 0.5) * 8, r(), 1]); for (let i = 0; i < 330; i++) { if (cn) { const u = r(), a = r() * TAU, q = (1 - u) * 84 * s * (0.75 + 0.25 * Math.sin(u * 40)) * (0.8 + r() * 0.25); PT.push([x + Math.cos(a) * q, y0 - 70 * s - u * 270 * s, z + Math.sin(a) * q, r(), 2]); } else { const a = r() * TAU, c = r() * 2 - 1, k = Math.sqrt(1 - c * c), R = 88 * s * (0.86 + r() * 0.2); PT.push([x + Math.cos(a) * k * R, y0 - 190 * s + c * R * 0.85, z + Math.sin(a) * k * R, r(), 2]); } } }
const draw = (g, t) => {
  let b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#0a0620'); b.addColorStop(1, '#050a14'); g.fillStyle = b; g.fillRect(0, 0, W, H); const ry = 0.55 + 0.22 * Math.sin(TAU * t), SX = (x) => x, T = (p) => pj(rX(rY(p, ry), 0.5), 1900, 960, 590), sc = ((t * 1) % 1); const pl = -1700 + 3400 * (0.5 - 0.5 * Math.cos(TAU * sc));
  const ramp = (h) => h < 0.33 ? [110 + 30 * h, 70 + 320 * h, 230] : h < 0.66 ? [50, 160 + 240 * (h - 0.33), 190 - 240 * (h - 0.33)] : [60 + 500 * (h - 0.66), 240, 110 - 60 * (h - 0.66)];
  for (const [x, y, z, k, ty] of PT) { const p = T([x, y, z]); if (p[0] < -10 || p[0] > W + 10 || p[1] > H + 10) continue; const h = Math.max(0, Math.min(1, (330 - y) / 560)), dd = Math.abs(x - pl), w = Math.exp(-dd * dd / 3600), tr = Math.exp(-dd / 420), dz = Math.max(0.3, Math.min(1, 1 - p[2] / 2600)), c = ty ? ramp(h) : [120, 84, 220], al = Math.min(1, (0.68 + 0.32 * tr + w) * dz), s = ((ty ? 4.1 : 3.2) + w * 3.2) * (1900 / (1900 + p[2])) ; g.fillStyle = w > 0.35 ? `rgba(255,255,255,${al})` : `rgba(${c.map((v) => v | 0)},${al})`; g.fillRect(p[0] - s / 2, p[1] - s / 2, s, s); }
  const Q = [[pl, 330, -1150], [pl, 330, 1150], [pl, -260, 1150], [pl, -260, -1150]].map(T); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(120,255,190,.07)'; g.strokeStyle = 'rgba(150,255,210,.5)'; g.lineWidth = 2.5; g.beginPath(); Q.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); g.stroke(); g.globalCompositeOperation = 'source-over';
};
/** Imbasan titik kanopi hutan; satah imbasan menyapu dan kamera berayun, zarah 3D. */
export const Z0364LidarCanopy: React.FC = () => {
  return <AbsoluteFill><Cv draw={(g, t) => draw(g, (t + 0.3) % 1)} /></AbsoluteFill>;
};
