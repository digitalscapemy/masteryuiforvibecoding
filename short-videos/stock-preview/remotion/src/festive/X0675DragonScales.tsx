import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {GL, Item, lin, M, mixV, RX, RZ, S, surf, T, V} from './k13gl';
import {Grain, ring, Vig} from './k13';
/** sisik: kipas bulat melengkung dengan tepi emas */
const SC = surf(12, 7, (u, v) => { const a = (u - 0.5) * 2, w = Math.sqrt(Math.max(0, 1 - (v * 1.0) ** 3)) * 0.62; return [a * (v < 0.05 ? 0.5 : w + 0.0), -v * 1.05 + 0.0, 0.16 * (1 - a * a) * Math.sin(v * 2.4) + 0.14 * v]; }, (u, v) => { const e = Math.max(Math.abs(u - 0.5) * 2, v); return mixV(mixV(lin('#5a0612'), lin('#d81a2a'), Math.min(1, v * 1.3)), lin('#ff7a3a'), Math.max(0, e - 0.7) * 1.4); });
const EDGE = surf(28, 3, (u, v) => { const a = (u - 0.5) * Math.PI, R = 1 + (v - 0.5) * 0.09; return [Math.sin(a) * 0.62 * R, -0.28 - Math.cos(a) * 0.78 * R, 0.13 + 0.05 * Math.sin(v * Math.PI) + 0.05 * Math.cos(a)]; });
const RIB = surf(2, 6, (u, v) => [(u - 0.5) * 0.05 * (1 - v * 0.6), -0.12 - v * 0.74, 0.2 * Math.sin(v * 2.4 + 0.1) + 0.14 * v + 0.02 * (1 - Math.abs(u - 0.5) * 2)]);
const COLS = ['#ffffff', '#fff0d0', '#ffd8d0'];
const draw = (t: number) => { const it: Item[] = []; for (let j = 0; j < 13; j++) for (let i = 0; i < 17; i++) { const x = (i - 8) * 1.06 + (j % 2) * 0.53, y = 4.2 - j * 0.66; const w = wave(t, 1, -(x * 0.055 + y * 0.085)), w2 = wave(t, 2, x * 0.07 - y * 0.05), lift = Math.max(0, w) ** 2 * 0.95 + 0.05 * w2; const em = (i * 7 + j * 5) % 11 === 0; const X = M(T(x, y, -j * 0.0 + 0.16 * w), RZ(0.03 * w2), RX(-lift - 0.1), S(1.04)); it.push({m: SC, x: X, c: em ? [0.04, 7, 5] : COLS[(i + j) % 3], rough: 0.2, coat: 0.9, sss: 0.15, metal: 0.25}, {m: EDGE, x: X, c: '#f2bd50', metal: 1, rough: 0.2}, {m: RIB, x: X, c: '#f2bd50', metal: 1, rough: 0.28}); }
  return {eye: [0, -1.4, 9.6] as V, at: [0, 0.05, 0] as V, fov: 36, light: [-0.55, 0.75, 0.75] as V, li: 1.7, lc: '#fff0d8', sky: '#ffd8b0', gnd: '#4a0610', amb: 0.45, rim: 0.3, sr: 9, soft: 2.2, items: it}; };
void TAU; void ring;
export const X0675DragonScales: React.FC = () => (<AbsoluteFill style={{background: '#3a040c'}}><GL draw={draw} /><AbsoluteFill style={{background: 'linear-gradient(120deg,rgba(255,200,120,.16),rgba(255,200,120,0) 45%)'}} /><Grain o={0.04} /><Vig o={0.5} c="24,0,6" /></AbsoluteFill>);
