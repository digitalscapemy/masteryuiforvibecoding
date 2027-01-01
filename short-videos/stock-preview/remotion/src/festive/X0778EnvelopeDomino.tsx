import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {ball, GL, Item, M, RX, RY, S, T, V} from './k13gl';
import {ENV, ENVT} from './k16';
import {fr, Grain, ring, ss, Vig} from './k13';
/** sampul berdiri sepanjang gelung bujur; gelombang tumbang lalu bangkit semula */
const N = 54, A = 4.5, Bz = 2.75, CUM = (() => { const p = ring(721).map((i) => { const a = (i / 720) * TAU; return [Math.cos(a) * A, Math.sin(a) * Bz]; }), d = [0]; for (let i = 1; i <= 720; i++) d.push(d[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return ring(N).map((k) => { const g = (k / N) * d[720], j = Math.max(1, d.findIndex((x) => x >= g)), a = (j / 720) * TAU; return {x: Math.cos(a) * A, z: Math.sin(a) * Bz, h: Math.atan2(-Math.sin(a) * A, Math.cos(a) * Bz), k}; }); })(), DOT = ball(8, 6);
const draw = (t: number) => { const it: Item[] = []; CUM.forEach((c) => { const q = fr(t * 2 - c.k / N), f = q < 0.05 ? (q / 0.05) ** 2 : q < 0.3 ? 1 : 1 - ss(0.3, 0.42, q), hop = q > 0.3 && q < 0.46 ? 0.35 * Math.sin(((q - 0.3) / 0.16) * Math.PI) : 0, a = 1.18 * f; it.push({m: ENV, x: M(T(c.x, hop, c.z), RY(c.h), RX(a), T(0, 0.7, 0), S(0.82, 0.8, 1.5)), c: c.k % 3 === 0 ? '#c4141e' : c.k % 3 === 1 ? '#e02a2c' : '#d41d25', rough: 0.45, coat: 0.3, tex: 9}); });
  ring(40).forEach((i) => { const a = (i / 40) * TAU, k = 0.5 + 0.5 * wave(t, 2, i / 40 - 0.1); it.push({m: DOT, x: M(T(Math.cos(a) * (A + 1.1), 0.02, Math.sin(a) * (Bz + 1.05)), S(0.07 + 0.05 * k)), c: '#c4141e', rough: 0.3, coat: 0.5}); });
  return {eye: [0, 8.6, 8.4] as V, at: [0, 0.1, 0.35] as V, fov: 36, light: [-0.5, 1, 0.35] as V, li: 1.5, sky: '#fff6d8', gnd: '#d89a2a', amb: 0.68, floor: 0, fs: 0.42, sr: 7.4, sc: '#8a4a00', items: it}; };
export const X0778EnvelopeDomino: React.FC = () => (<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 46%,#ffe59a 0%,#f8c95a 55%,#e0a030 100%)'}}><svg viewBox="0 0 1920 1080" style={{position: 'absolute'}}>{ring(7).map((i) => <ellipse key={i} cx={960} cy={560} rx={110 + i * 62} ry={56 + i * 36} fill="none" stroke="#fff3c4" strokeWidth={4} opacity={i < 5 ? 0.35 : 0} />)}</svg><GL draw={draw} tex={ENVT} /><Grain o={0.05} /><Vig o={0.2} c="140,70,0" /></AbsoluteFill>);
