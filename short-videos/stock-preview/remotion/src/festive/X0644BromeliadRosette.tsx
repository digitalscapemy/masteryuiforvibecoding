import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {GL, Item, lin, M, mix, mixV, RX, RY, S, surf, T, V} from './k13gl';
import {Grain, ring, Vig} from './k13';
const lf = (a: string, b: string, e: string) => surf(2, 6, (u, v) => { const k = u * 2 - 1, w = (0.2 + 0.06 * v) * (1 - v ** 3.2); return [k * w, v * 1.6, Math.abs(k) * 0.14 * (1 - v) + 0.34 * v * v]; }, (u, v) => mixV(mixV(lin(a), lin(b), v), lin(e), u === 0.5 ? 0 : 0.35));
const L = [lf('#ffd23a', '#ff4a2a', '#ffb24a'), lf('#e8202c', '#b80c34', '#ff5a5a'), lf('#8f1230', '#2f8a4a', '#c43a4a'), lf('#14603c', '#3fae5a', '#8fd05a')];
const N = 84;
const draw = (t: number) => { const it: Item[] = [], tilt = M(T(-1.3, 0, 0), RX(0.28 + 0.06 * wave(t, 1)), RY(0)); const ph = t * 1;
  for (let i = 0; i < N; i++) { const k = (i + 0.5) / N, a = i * 2.39996 + ph * TAU / 1 * 1, b = 0.5 + 0.5 * wave(t, 1, -k * 0.55), o = mix(0.1, 1.5, k ** 0.75) + 0.3 * (b - 0.5) * (0.4 + k), s = 0.42 + 1.35 * k ** 0.9; it.push({m: L[k < 0.18 ? 0 : k < 0.48 ? 1 : k < 0.66 ? 2 : 3], x: M(tilt, RY(a), T(0, 0.1 - 0.35 * k, 0.05 + 0.14 * k), RX(o), S(s)), flat: true, rough: 0.35, sss: 0.45, coat: 0.25}); }
  return {eye: [0, 9.4, 3.4] as V, at: [0, 0, 0.15] as V, fov: 29, light: [-0.6, 0.9, 0.2] as V, li: 1.65, sky: '#ffe9d0', gnd: '#123a3a', amb: 0.45, rim: 0.3, sr: 4, items: it}; };
const TR = ring(260).map((i) => { const a = i * 2.39996, R = 26 * Math.sqrt(i) * 2.5; return [620 + Math.cos(a) * R, 540 + Math.sin(a) * R, i]; });
export const X0644BromeliadRosette: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 32% 50%,#1f5f5a,#0c2f38 60%,#071c26)'}}><svg viewBox="0 0 1920 1080" style={{position: 'absolute'}}>{TR.map(([x, y, i]) => <path key={i} d={`M0 -46L40 24L-36 30Z`} transform={`translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${(i * 137.5).toFixed(0)}) scale(${(0.5 + i / 130).toFixed(2)})`} fill={i % 3 ? '#1a5652' : '#276c62'} opacity={0.32} />)}</svg>
    <GL draw={draw} /><Grain o={0.04} /><Vig o={0.4} c="2,14,20" /></AbsoluteFill>
);
