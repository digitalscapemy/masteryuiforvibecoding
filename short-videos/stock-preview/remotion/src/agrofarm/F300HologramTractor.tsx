import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Awan titik 3D: traktor daripada ribuan zarah hijau berputar 360° di atas grid data, dengan imbasan cahaya mendatar yang naik turun. */
type P3 = [number, number, number, number]; // x (depan), y (atas), z (sisi), jenis
const rnd = mulberry32(300);
const PTS: P3[] = [];
const quad = (f: (u: number, v: number) => [number, number, number], n: number, k: number) => { for (let i = 0; i < n * 2.1; i++) PTS.push([...f(rnd(), rnd()), k]); };
const edge = (a: number[], b: number[], n: number, k: number) => { for (let i = 0; i < n; i++) { const q = i / (n - 1); PTS.push([a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, a[2] + (b[2] - a[2]) * q, k]); } };
const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, n: number, k: number, top = [x0, x1]) => {
  const X = (u: number, v: number) => { const a = x0 + (top[0] - x0) * v, b = x1 + (top[1] - x1) * v; return a + (b - a) * u; }, Y = (v: number) => y0 + (y1 - y0) * v;
  quad((u, v) => [X(u, v), Y(v), z0], n, k); quad((u, v) => [X(u, v), Y(v), z1], n, k); quad((u, v) => [X(u, 1), y1, z0 + (z1 - z0) * v], n, k); quad((u, v) => [X(0, v), Y(v), z0 + (z1 - z0) * u], n * 0.6, k); quad((u, v) => [X(1, v), Y(v), z0 + (z1 - z0) * u], n * 0.6, k);
  const c = [z0, z1]; c.forEach((z) => { edge([x0, y0, z], [x1, y0, z], 54, 3); edge([top[0], y1, z], [top[1], y1, z], 54, 3); edge([x0, y0, z], [top[0], y1, z], Math.round(30 * (y1 - y0)) + 2, 3); edge([x1, y0, z], [top[1], y1, z], Math.round(30 * (y1 - y0)) + 2, 3); }); [[x0, y0], [x1, y0], [top[0], y1], [top[1], y1]].forEach(([x, y]) => edge([x, y, z0], [x, y, z1], Math.round(30 * Math.abs(z1 - z0)), 3)); };
const wheel = (cx: number, r: number, z: number, w: number, lugs: number) => { for (let s = 0; s < 2; s++) { const zz = z + (s ? w : 0); [1, 0.94, 0.58, 0.2].forEach((q) => { const n = Math.round(170 * r * q) + 20; for (let i = 0; i < n; i++) { const a = (i / n) * TAU; PTS.push([cx + Math.cos(a) * r * q, r + Math.sin(a) * r * q, zz, q === 1 ? 3 : 1]); } }); for (let i = 0; i < 520 * r; i++) { const a = rnd() * TAU, q = r * (0.6 + rnd() * 0.36); PTS.push([cx + Math.cos(a) * q, r + Math.sin(a) * q, zz, 0]); } for (let k = 0; k < 6; k++) for (let i = 0; i < 12; i++) { const a = (k / 6) * TAU, q = r * (0.2 + (i / 12) * 0.38); PTS.push([cx + Math.cos(a) * q, r + Math.sin(a) * q, zz, 2]); } } for (let k = 0; k < lugs; k++) for (let i = 0; i < 9; i++) { const a = (k / lugs) * TAU + (i / 9) * 0.12; PTS.push([cx + Math.cos(a) * r * 1.05, r + Math.sin(a) * r * 1.05, z + (w * i) / 8, 3]); } };
box(0.05, 1.75, 0.62, 1.32, -0.36, 0.36, 330, 1, [0.05, 1.62]); // bonet
box(-1.12, 0.05, 1.05, 2.42, -0.55, 0.55, 210, 2, [-0.98, -0.12]); // kabin
quad((u, v) => [-1.16 + u * 1.22, 2.5, -0.66 + v * 1.32], 420, 1); [-0.66, 0.66].forEach((z) => edge([-1.16, 2.5, z], [0.06, 2.5, z], 50, 3)); [-1.16, 0.06].forEach((x) => edge([x, 2.5, -0.66], [x, 2.5, 0.66], 50, 3));
box(-1.2, 1.7, 0.5, 0.64, -0.24, 0.24, 90, 0);
for (let i = 0; i < 90; i++) { const a = rnd() * TAU; PTS.push([0.62 + Math.cos(a) * 0.05, 1.32 + rnd() * 0.86, 0.2 + Math.sin(a) * 0.05, 3]); }
for (let k = 0; k < 7; k++) [-0.37, 0.37].forEach((z) => edge([0.5 + k * 0.13, 0.86, z], [0.5 + k * 0.13, 1.16, z], 12, 3));
[-1, 1].forEach((s) => { wheel(-0.72, 0.82, s > 0 ? 0.58 : -1, 0.42, 22); wheel(1.32, 0.48, s > 0 ? 0.46 : -0.74, 0.28, 16); for (let i = 0; i < 260; i++) { const a = 0.35 + rnd() * 2.5; PTS.push([-0.72 + Math.cos(a) * 0.96, 0.82 + Math.sin(a) * 0.96, s * (0.56 + rnd() * 0.46), 1]); } });
const JIT = PTS.map(() => [rnd() * TAU, rnd(), 1 + Math.floor(rnd() * 3)]);
const AMB = Array.from({length: 260}, () => [rnd() * 9 - 4.5, rnd() * 3.6, rnd() * 9 - 4.5, rnd()]);

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.clearRect(0, 0, W, H); c.globalCompositeOperation = 'lighter';
  const th = TAU * t + 0.6, ct = Math.cos(th), st = Math.sin(th), pt = 0.27, cp = Math.cos(pt), sp = Math.sin(pt), F = 1500, D = 6.4, CX = 960, CY = 640;
  const pj = (x: number, y: number, z: number) => { const X = x * ct - z * st, Z = x * st + z * ct, yy = y - 1.05, Y = yy * cp + Z * sp * -1, d = D + Z * cp + yy * sp * -1 * -1; const s = F / d; return [CX + X * s, CY - (yy * cp - Z * sp * -1 * -1) * s, s, d, Y]; };
  // grid lantai bulat
  for (let i = -18; i <= 18; i++) for (let j = -18; j <= 18; j++) { const x = i * 0.25, z = j * 0.25, r = Math.hypot(x, z); if (r > 4.5) continue; const [X, Y, s] = pj(x, 0, z), pl = Math.max(0, Math.sin(TAU * (t * 3 - r / 2.2))) ** 6; c.fillStyle = `rgba(80,255,170,${(0.1 + 0.5 * pl) * (1 - r / 4.6)})`; const q = s * (0.007 + pl * 0.007); c.fillRect(X - q, Y - q * 0.6, q * 2, q * 1.2); }
  [2.3, 2.42, 3.4].forEach((r, k) => { c.strokeStyle = `rgba(90,255,180,${[0.6, 0.25, 0.3][k]})`; c.lineWidth = k === 0 ? 3 : 1.6; c.setLineDash(k === 2 ? [16, 14] : k === 1 ? [3, 9] : []); c.beginPath(); for (let i = 0; i <= 120; i++) { const a = (i / 120) * TAU, [X, Y] = pj(Math.cos(a) * r, 0, Math.sin(a) * r); i ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke(); }); c.setLineDash([]);
  const scan = 1.3 + 1.42 * Math.sin(TAU * t * 2);
  // satah imbasan
  c.fillStyle = 'rgba(120,255,200,.045)'; c.strokeStyle = 'rgba(150,255,215,.5)'; c.lineWidth = 2; c.beginPath(); for (let i = 0; i <= 80; i++) { const a = (i / 80) * TAU, [X, Y] = pj(Math.cos(a) * 2.3, scan, Math.sin(a) * 2.3); i ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.fill(); c.stroke();
  const COL = [[40, 190, 130], [70, 240, 150], [80, 220, 255], [205, 255, 190]];
  for (let i = 0; i < PTS.length; i++) { const p = PTS[i], j = JIT[i], near = Math.exp(-(((p[1] - scan) / 0.1) ** 2)), am = 0.006 + near * 0.05, [X, Y, s, d] = pj(p[0] - 0.2 + Math.sin(TAU * t * j[2] + j[0]) * am, p[1] + Math.cos(TAU * t * j[2] + j[0]) * am, p[2]); const fog = Math.min(1, Math.max(0.16, 1.25 - (d - 4.7) / 3)), o = Math.min(1, ([0.5, 0.72, 0.72, 1][p[3]] + near * 0.8) * fog), k = COL[p[3]], q = s * ([0.0072, 0.0078, 0.0078, 0.0102][p[3]] + near * 0.004); c.fillStyle = `rgba(${Math.min(255, k[0] + near * 150) | 0},${k[1]},${Math.min(255, k[2] + near * 60) | 0},${o})`; c.beginPath(); c.arc(X, Y, q, 0, TAU); c.fill(); }
  AMB.forEach(([x, y, z, p]) => { const yy = (y + t * 3.6) % 3.6, [X, Y, s] = pj(x, yy, z); c.fillStyle = `rgba(130,255,200,${0.4 * Math.sin((yy / 3.6) * Math.PI) * (0.4 + 0.6 * p)})`; c.beginPath(); c.arc(X, Y, s * 0.008 * (0.5 + p), 0, TAU); c.fill(); });
  c.globalCompositeOperation = 'source-over';
};

export const F300HologramTractor: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), S = 2;
  useLayoutEffect(() => { const c = ref.current?.getContext('2d'); if (c) { c.setTransform(S, 0, 0, S, 0, 0); draw(c, t); } }, [t]);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 66%, #0d3b31 0%, #06201d 42%, #020a0b 100%)'}}>
      <div style={{position: 'absolute', left: 360, top: 760, width: 1200, height: 260, background: `radial-gradient(ellipse, rgba(70,255,170,${0.24 + 0.05 * wave(t, 2)}), rgba(70,255,170,0) 68%)`}} />
      <canvas ref={ref} width={W * S} height={H * S} style={{width: W, height: H, position: 'absolute'}} />
    </AbsoluteFill>
  );
};
