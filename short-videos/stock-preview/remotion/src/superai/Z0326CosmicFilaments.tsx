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
const r = mulberry32(326), ND = Array.from({length: 46}, () => { const a = r() * TAU, y = r() * 2 - 1, q = Math.cbrt(r() * 0.9 + 0.1) * 720, k = Math.sqrt(1 - y * y); return [Math.cos(a) * k * q * 1.5, y * q * 0.85, Math.sin(a) * k * q]; }); const ES: any[] = []; ND.forEach((p, i) => ND.map((q, j) => [Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]), j]).sort((a, b) => a[0] - b[0]).slice(1, 4).forEach(([d, j]) => { if (!ES.some((e) => (e[0] === i && e[1] === j) || (e[0] === j && e[1] === i))) ES.push([i, j, d]); }));
const PT: any[] = []; ES.forEach(([i, j, d], e) => { const n = Math.floor(d * 0.55), A = ND[i], B = ND[j], s1 = r() * TAU, s2 = r() * TAU; for (let k = 0; k < n; k++) { const u = r(), th = (10 + 34 * Math.pow(Math.abs(u - 0.5) * 2, 2.4)) * (r() + r() + r() - 1.5), ph = r() * TAU, b = Math.sin(Math.PI * u) * 34; PT.push([A[0] + (B[0] - A[0]) * u + Math.cos(ph) * th + Math.cos(s1) * b, A[1] + (B[1] - A[1]) * u + Math.sin(ph) * th + Math.sin(s1) * b, A[2] + (B[2] - A[2]) * u + Math.cos(ph + 2) * th + Math.sin(s2) * b, u, e, r()]); } });
const draw = (g, t) => {
  g.fillStyle = '#05020f'; g.fillRect(0, 0, W, H); let b = g.createRadialGradient(960, 540, 60, 960, 540, 1100); b.addColorStop(0, 'rgba(90,40,170,.34)'); b.addColorStop(1, 'rgba(10,4,30,0)'); g.fillStyle = b; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'lighter';
  const T = (p) => { const q = rX(rY(p, 0.34 * Math.sin(TAU * t)), 0.12 * Math.cos(TAU * t)); return pj([q[0], q[1], q[2]], 1500, 960, 540); }; const NP = ND.map(T);
  for (const [i, j, d] of ES) { const A = NP[i], B = NP[j]; g.strokeStyle = 'rgba(130,80,230,.10)'; g.lineWidth = 20; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); g.stroke(); }
  for (const [x, y, z, u, e, q] of PT) { const p = T([x, y, z]), w = Math.pow(0.5 + 0.5 * Math.cos(TAU * (u - t * 3 + e * 0.17)), 14), s = (1.1 + q * 1.9 + w * 2.4) * 1500 / (1500 + z), c = q > 0.75 ? '255,214,246' : q > 0.35 ? '178,130,255' : '110,120,255'; g.fillStyle = w > 0.3 ? `rgba(255,244,255,${0.35 + 0.6 * w})` : `rgba(${c},${0.3 + 0.45 * q})`; g.fillRect(p[0] - s / 2, p[1] - s / 2, s, s); }
  NP.forEach((p, i) => { const k = 1 + 0.18 * Math.sin(TAU * (t * 2 + i * 0.37)), R = (26 + (i % 5) * 13) * k * 1500 / (1500 + ND[i][2]), q = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], R); q.addColorStop(0, 'rgba(255,250,255,1)'); q.addColorStop(0.16, 'rgba(238,200,255,.75)'); q.addColorStop(0.5, 'rgba(150,90,255,.22)'); q.addColorStop(1, 'rgba(90,40,220,0)'); g.fillStyle = q; g.fillRect(p[0] - R, p[1] - R, R * 2, R * 2); }); g.globalCompositeOperation = 'source-over';
};
/** Jaring kosmik filamen dan kelompok galaksi; cahaya mengalir antara nod. */
export const Z0326CosmicFilaments: React.FC = () => {
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
