import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {along, ball, GL, Item, lin, M, merge, mix, mixV, norm, rbox, RX, RY, RZ, S, surf, T, tube, V} from './k13gl';
import {Grain, ring, Vig} from './k13';
const PH = (1 + Math.sqrt(5)) / 2, DIR: V[] = ([[0, 1, PH], [0, -1, PH], [0, 1, -PH], [0, -1, -PH], [1, PH, 0], [-1, PH, 0], [1, -PH, 0], [-1, -PH, 0], [PH, 0, 1], [-PH, 0, 1], [PH, 0, -1], [-PH, 0, -1]] as V[]).map(norm);
/** kelopak lipat: kon kertas dengan kedut tengah */
const pet = surf(4, 5, (u, v) => { const a = u * 2 - 1, w = Math.sin(Math.min(1, v * 0.9 + 0.08) * Math.PI) ** 0.8 * 0.36; return [a * w, v * 0.98, (Math.abs(a) * 0.36 - 0.06) * Math.sin(v * 2.6)]; }, (u, v) => { const e = Math.abs(u - 0.5) * 2; return mixV([1, 1, 1], [0.72, 0.68, 0.7], (1 - e) * 0.55 * (1 - v) + (u === 0.25 || u === 0.75 ? 0.14 : 0)); });
const core = merge([[ball(8, 5), S(0.13), lin('#f2b93c')], ...ring(5).map((i) => [tube((s) => [0.16 * s * Math.cos(i * 1.257), 0.05 + 0.24 * s, 0.16 * s * Math.sin(i * 1.257)], () => 0.014, 3, 4), S(1), lin('#f7d98a')])] as never);
const COL = ['#d6182a', '#ffffff', '#f4a9b4', '#d6182a', '#f6c65a', '#ffffff'];
const TAS = merge([[rbox(0.14, 0.14, 0.14, 0.06, 2), T(0, 0, 0), lin('#f2b93c')], ...ring(40).map((i) => { const a = i * 2.4, q = 0.11 * Math.sqrt((i % 10) / 10 + 0.1); return [tube((s) => [Math.cos(a) * q * (1 + s * 0.7), -0.1 - s * 1.15, Math.sin(a) * q * (1 + s * 0.7)], () => 0.014, 4, 4), S(1), lin(i % 7 ? '#c41224' : '#f2b93c')]; })] as never);
const draw = (t: number) => { const it: Item[] = [], C: V = [-1.75, 0.45, 0], sw = 0.05 * wave(t, 1), G = M(T(C[0], 3.6, 0), RZ(sw), T(0, C[1] - 3.6, 0)), R = M(G, RY(TAU * t), RX(0.35)); const o = 0.5 - 0.5 * wave(t, 1, 0.25);
  DIR.forEach((d, i) => { const X = M(R, along([d[0] * 0.56, d[1] * 0.56, d[2] * 0.56], d)); const q = Math.min(1, Math.max(0, o * 1.3 - 0.025 * i)); for (let k = 0; k < 5; k++) it.push({m: pet, x: M(X, RY(k * TAU / 5), RX(mix(0.5, 1.0, q)), S(1.0)), c: COL[i % 6], rough: 0.8, sss: 0.45}); it.push({m: core, x: X, rough: 0.6}); });
  it.push({m: tube((s) => [0, -1.95 + s * 5.4, 0], () => 0.025, 2, 6), x: G, c: '#c41224'}, {m: TAS, x: M(G, T(0, -1.75, 0), RZ(0.12 * wave(t, 1, -0.12)), S(0.95)), rough: 0.6});
  return {eye: [0, 0.4, 10.4] as V, at: [0, 0.15, 0] as V, fov: 27, light: [-0.5, 0.9, 0.7] as V, li: 1.5, sky: '#f2f8ff', gnd: '#6fa0c8', amb: 0.65, sr: 4.2, items: it}; };
const CR = ring(9).map((i) => ({x: 980 + (i % 3) * 330, y: 190 + Math.floor(i / 3) * 330, s: 0.7 + (i % 4) * 0.12, a: i * 40}));
export const X0646KusudamaBall: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(150deg,#b8daf2,#8fc0e6)'}}><svg viewBox="0 0 1920 1080" style={{position: 'absolute'}}>{CR.map((c, i) => <g key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.a}) scale(${c.s * 1.7})`} fill="none" stroke="#fff" strokeWidth={1.6} opacity={0.3}><path d="M-60 -60H60V60H-60ZM-60 -60L60 60M60 -60L-60 60M0 -60V60M-60 0H60M-60 0L0 -60L60 0L0 60Z" /></g>)}</svg><GL draw={draw} /><Grain o={0.05} /><Vig o={0.2} c="20,60,110" /></AbsoluteFill>
);
