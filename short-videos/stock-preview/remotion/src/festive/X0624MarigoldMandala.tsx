import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {ball, GL, Item, lin, M, merge, mixV, RX, RY, RZ, S, surf, T, V} from './k13gl';
import {Grain, leaf as L2, ring, Vig} from './k13';
void L2; void ball;
/** kepala marigold: cakera kelopak bergelombang bertindih */
const layer = (R: number, n: number, h: number, ph: number) => surf(n * 4, 2, (u, v) => { const a = u * TAU + ph, k = R * (0.25 + 0.75 * v) * (1 + 0.1 * v * Math.sin(a * n)); return [Math.cos(a) * k, h + 0.16 * v * v * R + 0.045 * v * Math.sin(a * n + 1.3) + 0.03 * v * Math.sin(a * n * 2), Math.sin(a) * k]; }, (_u, v) => mixV([0.5, 0.28, 0.2], [1, 1, 1], v));
const MG = merge([[layer(0.5, 9, 0, 0), S(1)], [layer(0.47, 8, 0.07, 0.4), S(1)], [layer(0.41, 8, 0.14, 0.9), S(1)], [layer(0.34, 7, 0.2, 0.2), S(1)], [layer(0.25, 6, 0.26, 0.7), S(1)], [layer(0.16, 5, 0.31, 0.1), S(1)]] as never);
const LF = surf(4, 8, (u, v) => { const a = u * 2 - 1, w = Math.sin(v * Math.PI) ** 0.8 * 0.2; return [a * w, 0.06 + Math.abs(a) * 0.06 - 0.05 * v, v * 0.95]; }, (u) => mixV(lin('#1f5d2c'), lin('#67b04a'), Math.abs(u - 0.5) * 1.5));
const RG = [{n: 1, R: 0, s: 1.9, c: '#c41220', k: 0}, {n: 8, R: 1.15, s: 1.12, c: '#ff9a0a', k: 1}, {n: 14, R: 2.06, s: 1.02, c: '#ffd01c', k: -1}, {n: 20, R: 2.95, s: 1.02, c: '#f2640c', k: 1}, {n: 28, R: 4.35, s: 1.05, c: '#ffb60e', k: -1}, {n: 34, R: 5.28, s: 1.05, c: '#d8281c', k: 1}, {n: 40, R: 6.25, s: 1.1, c: '#ff8a0c', k: -1}, {n: 46, R: 7.25, s: 1.1, c: '#ffd01c', k: 1}, {n: 52, R: 8.3, s: 1.2, c: '#f2640c', k: -1}];
const LEAVES = merge(ring(40).map((i) => [LF, M(RY(i * TAU / 40), T(0, 0, 3.3), RY(0))] as never)), LEAVES2 = merge(ring(24).map((i) => [LF, M(RY((i + 0.5) * TAU / 24), T(0, 0, 0.35), S(0.8, 1, 0.8))] as never));
const draw = (t: number) => { const it: Item[] = [{m: LEAVES, x: RY(t * TAU / 40 * 2), rough: 0.5}, {m: LEAVES2, x: M(T(0, 0.05, 0), RY(-t * TAU / 24 * 2)), rough: 0.5}];
  for (const g of RG) for (let i = 0; i < g.n; i++) { const a = (i / g.n) * TAU + g.k * t * TAU / g.n * 2, b = 1 + 0.07 * wave(t, 1, -g.R * 0.14); if (Math.abs(Math.cos(a) * g.R) > 8 || Math.abs(Math.sin(a) * g.R) > 5) continue; it.push({m: MG, x: M(T(Math.cos(a) * g.R, 0.08 * wave(t, 1, -g.R * 0.14), Math.sin(a) * g.R), RY(a * 3 * 0 + ((i * 0) % 7) - a), S(g.s * b * (g.R > 5 ? 0.95 : 0.9))), c: g.c, rough: 0.75, sss: 0.5}); }
  return {eye: [0, 16, 0.02] as V, at: [0, 0, 0] as V, fov: 30.5, light: [-0.65, 0.9, 0.5] as V, li: 1.55, sky: '#fff2dc', gnd: '#6a2a14', amb: 0.45, sr: 9, soft: 2, items: it}; };
void RX; void RZ;
export const X0624MarigoldMandala: React.FC = () => (
  <AbsoluteFill style={{background: '#3c0c12'}}><GL draw={draw} /><Grain o={0.05} /><Vig o={0.5} c="40,4,8" /></AbsoluteFill>
);
