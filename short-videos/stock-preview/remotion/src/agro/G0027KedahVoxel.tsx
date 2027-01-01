import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Voxel isometrik: lembu Kedah-Kelantan meragut antara pokok sawit, lori kecil membawa tandan. */
type B = [number, number, number, number, number, number, string]; // x,y(atas),z, saiz, warna
const TW = 23, pX = (x: number, z: number) => 960 + (x - z) * TW * 0.866, pY = (x: number, y: number, z: number) => 560 + (x + z) * TW * 0.5 - y * TW;
const box = (c: CanvasRenderingContext2D, [x, y, z, a, h, b, col]: B) => {
  const P = (X: number, Y: number, Z: number) => [pX(X, Z) * 2, pY(X, Y, Z) * 2], f = (p: number[][], k: string) => { c.fillStyle = k; c.strokeStyle = k; c.lineWidth = 1.5; c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); c.fill(); c.stroke(); };
  f([P(x, y + h, z), P(x + a, y + h, z), P(x + a, y + h, z + b), P(x, y + h, z + b)], mix(col, '#ffffff', 0.2)); f([P(x, y, z + b), P(x + a, y, z + b), P(x + a, y + h, z + b), P(x, y + h, z + b)], mix(col, '#10243a', 0.12)); f([P(x + a, y, z), P(x + a, y, z + b), P(x + a, y + h, z + b), P(x + a, y + h, z)], mix(col, '#10243a', 0.32));
};
const palm = (x: number, z: number, t: number, q: number): B[] => { const s = wave(t, 2, q) * 0.25, L: B[] = []; for (let i = 0; i < 7; i++) L.push([x - 0.6, i, z - 0.6, 1.2, 1, 1.2, i % 2 ? '#7a5636' : '#8f6844']); for (let i = 0; i < 4; i++) L.push([x - 1.1 + (i % 2) * 1.3, 6.1, z - 1.1 + (i >> 1) * 1.3, 0.9, 0.9, 0.9, i % 2 ? '#d9541e' : '#a52f1a']); for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]]) for (let i = 1; i < 5; i++) L.push([x + dx * i - 0.5 + s * i * 0.3, 7.4 + (i < 3 ? i * 0.35 : 1.5 - (i - 2) * 0.75), z + dz * i - 0.5, 1, 0.45, 1, i % 2 ? '#3f8a3a' : '#57a548']); L.push([x - 0.7, 7.3, z - 0.7, 1.4, 1, 1.4, '#3a7a34']); return L; };
const cow = (x: number, z: number, t: number, q: number, c: string, d: number): B[] => { const g = gate(t * 2 + q, 0.05, 0.2, 0.7, 0.85), tl = wave(t, 4, q) * 0.5, j = wave(t, 16, q) * 0.1 * g, D = '#5f3318', f = (X: number, Y: number, Z: number, a: number, h: number, b: number, k: string): B => d ? [x - X - a, Y, z + Z, a, h, b, k] : [x + X, Y, z + Z, a, h, b, k]; return [f(0, 0, 0, 0.6, 1.6, 0.6, D), f(0, 0, 1.4, 0.6, 1.6, 0.6, D), f(3, 0, 0, 0.6, 1.6, 0.6, D), f(3, 0, 1.4, 0.6, 1.6, 0.6, D), f(-0.2, 1.5, -0.1, 4, 1.9, 2.2, c), f(-0.55, 1.2 + tl * 0.2, 0.9 + tl, 0.35, 2, 0.35, D), f(3.7, 2.6 - g * 1, 0.5, 1, 1.2, 1, c), f(4.4, 2.5 - g * 1.9 + j, 0.35, 1.5, 1.2, 1.3, c), f(5.6, 2.5 - g * 1.9 + j, 0.5, 0.5, 0.75, 1, '#e8c9a0'), f(4.5, 3.7 - g * 1.9 + j, 0.2, 0.3, 0.7, 0.3, '#f6ead0'), f(4.5, 3.7 - g * 1.9 + j, 1.5, 0.3, 0.7, 0.3, '#f6ead0'), f(5.3, 3.1 - g * 1.9 + j, 0.28, 0.3, 0.3, 1.45, '#1d120a')]; };
const TUFT = R(4, 90, (r) => [-19 + r() * 38, -19 + r() * 38, 0.4 + r() * 0.8, r()]);
export const G0027KedahVoxel: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#f7e3b4,#f2b673)'}}><Cv draw={(c) => {
      for (let i = 0; i < 1; i++) { box(c, [-20, -3.4, -20, 40, 2, 40, '#8a5a36']); box(c, [-20, -1.4, -20, 40, 1, 40, '#6e4628']); box(c, [-20, -0.5, -20, 40, 0.5, 40, '#8cc152']); }
      for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) if ((i + j) % 2) box(c, [-20 + i * 4, -0.02, -20 + j * 4, 4, 0.02, 4, '#7fb548']);
      box(c, [-20, 0, 9, 40, 0.06, 6, '#d9a566']); for (let i = 0; i < 10; i++) box(c, [-20 + ((i * 4 + 0.5)), 0.05, 11.8, 2, 0.03, 0.4, '#f0cf97']);
      const L: B[] = []; for (const [x, z, h, q] of TUFT) if (z < 8.4 || z > 15.6) L.push([x, 0, z, 0.35, h * (1 + 0.1 * wave(t, 2, q)), 0.35, q > 0.86 ? '#f7d13f' : q > 0.5 ? '#5f9a3c' : '#76ad45']);
      [[-14, -14], [-2, -15], [10, -14], [-15, -2], [13, -1], [-13, 18], [6, 18.4]].forEach(([x, z], i) => L.push(...palm(x, z, t, i * 0.17)));
      L.push(...cow(-6, -6, t, 0, '#b8743a', 0), ...cow(6, -7, t, 0.4, '#8f5228', 1), ...cow(-1, 1.5, t, 0.7, '#c98a4a', 0), ...cow(9, 5, t, 0.2, '#a5632f', 1));
      const tx = -26 + t * 52, k = Math.min(1, Math.max(0, (20 - Math.abs(tx + 2)) / 2.4)), by = Math.abs(wave(t, 20)) * 0.12; const tr = (X: number, Y: number, Z: number, a: number, h: number, b: number, col: string) => { if (k > 0.02) L.push([tx + X * k, Y * k + (Y > 0.3 ? by : 0), 10.4 + Z, a * k, h * k, b, col]); };
      tr(0, 0, -0.1, 1, 1, 3.4, '#23262b'); tr(4.3, 0, -0.1, 1, 1, 3.4, '#23262b'); tr(-0.6, 0.8, 0, 7, 0.5, 3.2, '#3b4048'); tr(-0.6, 1.3, 0, 4.5, 1, 0.3, '#2f78b8'); tr(-0.6, 1.3, 2.9, 4.5, 1, 0.3, '#2f78b8'); tr(-0.6, 1.3, 0.3, 0.3, 1, 2.6, '#2f78b8'); for (let i = 0; i < 9; i++) tr(-0.1 + (i % 3) * 1.25, 1.4 + (i % 2) * 0.35, 0.4 + Math.floor(i / 3) * 0.85, 1, 1, 0.8, i % 2 ? '#d9541e' : '#8f2a1a'); tr(4.1, 1.3, 0.1, 2.2, 1.9, 3, '#f2a52b'); tr(5, 2, 0.3, 1.32, 0.9, 2.6, '#bfe6f2'); tr(4.1, 3.2, 0.1, 1.9, 0.25, 3, '#f7c25a');
      L.sort((a, b) => (a[0] + a[3] / 2 + a[2] + a[5] / 2 + a[1] * 0.6) - (b[0] + b[3] / 2 + b[2] + b[5] / 2 + b[1] * 0.6));
      c.fillStyle = 'rgba(40,70,20,.22)'; for (const [x, z, w0] of [[-4, -5, 90], [4, -6, 90], [1, 2.6, 90], [7, 6, 90], [-14, -14, 120], [-2, -15, 120], [10, -14, 120], [-15, -2, 120], [13, -1, 120]]) { c.beginPath(); c.ellipse(pX(x, z) * 2, pY(x, 0, z) * 2, w0 * 2, w0, 0, 0, 7); c.fill(); }
      for (const b of L) box(c, b);
    }} /></AbsoluteFill>
  );
};
