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
const r = mulberry32(344), PB = Array.from({length: 9500}, () => { const s = r() < 0.5 ? -1 : 1, v = Math.pow(r(), 0.72), u = r(); return [s, v, u, r(), r(), r()]; }), TR = Array.from({length: 1300}, () => [(r() - 0.5), r(), (r() - 0.5), r(), r()]), SB = Array.from({length: 220}, () => [r() * W, r() * H, r() * 1.7 + 0.4, r()]);
const draw = (g, t) => {
  let b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#04101f'); b.addColorStop(1, '#0d0724'); g.fillStyle = b; g.fillRect(0, 0, W, H); b = g.createRadialGradient(1000, 600, 60, 1000, 600, 950); b.addColorStop(0, 'rgba(40,150,170,.3)'); b.addColorStop(0.5, 'rgba(90,50,170,.16)'); b.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = b; g.fillRect(0, 0, W, H); for (const [x, y, q, p] of SB) { g.fillStyle = `rgba(220,240,255,${0.2 + 0.5 * (0.5 + 0.5 * Math.sin(TAU * (t * 2 + p)))})`; g.fillRect(x, y, q * 1.5, q * 1.5); }
  g.globalCompositeOperation = 'lighter'; const T = (p) => pj(rX(rY(rZ(p, 0.1 * Math.sin(TAU * t)), 0.62), 0.72), 2300, 990, 620 + 24 * Math.sin(TAU * (t * 2 + 0.3))); const wy = (v) => -235 * v ** 1.5 * Math.sin(TAU * (t * 2 - v * 0.2)) - 40 * v;
  for (const [s, v, u, h, c, m] of PB) { const x = s * v * 640, fr = 210 * (1 - v ** 1.6) - 60 * v, bk = -230 * (1 - v) ** 0.9 - 40 * v, z = bk + (fr - bk) * u, th = 46 * (1 - v) ** 1.4 * Math.sin(Math.PI * Math.min(1, u * 1.02)), edge = Math.max(Math.abs(u - 0.5) * 2, v), p = T([x + (h - 0.5) * 7, wy(v) + (h - 0.5) * 2 * th, -z + (m - 0.5) * 8]), w = Math.pow(0.5 + 0.5 * Math.cos(TAU * (v * 1.4 - t * 2 + u * 0.3)), 8), k = (2 + c * 2.6 + w * 1.9) * (2300 / 2300), col = w > 0.45 ? '240,255,255' : v > 0.62 ? '170,120,255' : c > 0.55 ? '90,235,225' : '60,160,235'; g.fillStyle = `rgba(${col},${Math.min(1, 0.55 + 0.45 * edge ** 3 + 0.3 * w)})`; g.fillRect(p[0] - k / 2, p[1] - k / 2, k, k); }
  for (const s of [-1, 1]) for (let i = 0; i < 130; i++) { const u = i / 130, p = T([s * (58 + 26 * Math.sin(u * 3) + 9 * Math.sin(i * 7.7)), 10 + 20 * u + 6 * Math.cos(i * 5.1), -(190 + u * 120)]); g.fillStyle = `rgba(170,245,255,${0.6 * (1 - u * 0.5)})`; g.fillRect(p[0], p[1], 2.8, 2.8); }
  for (let i = 0; i < 420; i++) { const u = i / 420, p = T([46 * u * Math.sin(TAU * (t * 2 - u * 1.3)) + 3 * Math.sin(i * 9.1), 22 * u * Math.cos(TAU * (t * 2 - u)) + 3 * Math.cos(i * 4.3), 220 + u * 720]); g.fillStyle = `rgba(150,210,255,${0.75 * (1 - u)})`; const k = 3.4 * (1 - u * 0.6); g.fillRect(p[0], p[1], k, k); }
  for (const [x, q, y, c, k] of TR) { const u = (q + t * (k > 0.5 ? 2 : 1)) % 1, v = Math.abs(x) * 2, p = T([x * 1260 * (1 + u * 0.1), wy(v) * (1 - u) + y * 130 * (0.3 + u), 40 + u * 900 + v * 20]), s = 1.2 + c * 2.4; g.fillStyle = `rgba(${c > 0.6 ? '190,150,255' : '110,230,230'},${Math.sin(Math.PI * Math.min(1, u * 1.02)) * (1 - u) * 1.3})`; g.fillRect(p[0], p[1], s, s); } g.globalCompositeOperation = 'source-over';
};
/** Pari gergasi daripada debu bintang; sayap mengepak dan zarah mengalir. */
export const Z0344StardustManta: React.FC = () => {
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
