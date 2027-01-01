import React from 'react';
import {AbsoluteFill} from 'remotion';
import {wave} from '../lib';
import {cross, GL, Item, lin, M, Mesh, mix, RY, S, surf, sm, sub, T, V, norm} from './k13gl';
import {Grain, hold, ring, Vig} from './k13';
/** anjing origami: segi tiga; setiap bucu bergerak dari kertas rata ke bentuk berdiri */
type Tr = [V, V, V, string];
const R1 = '#e0222e', R2 = '#b8121f', R3 = '#f04a4a', Wt = '#fff6ec';
const half = (s: number): Tr[] => { const z = 0.34 * s, zz = 0.5 * s; return [
  [[-1.3, 1.55, 0], [0.75, 1.5, 0], [-1.15, 0.95, zz], R1], [[0.75, 1.5, 0], [0.7, 0.9, zz], [-1.15, 0.95, zz], R2],
  [[-1.15, 0.95, zz], [-0.72, 0.95, zz], [-1.02, 0, zz * 0.9], R1], [[-1.3, 1.55, 0], [-1.15, 0.95, zz], [-1.34, 0.9, 0.05 * s], R3], [[-0.72, 0.95, zz], [-0.84, 0, zz * 0.95], [-1.02, 0, zz * 0.9], R2],
  [[0.3, 0.92, zz], [0.72, 0.9, zz], [0.5, 0, zz * 0.9], R1], [[0.72, 0.9, zz], [0.68, 0, zz * 0.95], [0.5, 0, zz * 0.9], R3], [[0.75, 1.5, 0], [1.0, 1.15, 0], [0.7, 0.9, zz], R3],
  [[0.5, 1.5, 0], [1.05, 2.3, 0], [0.95, 1.5, z], R1], [[1.05, 2.3, 0], [1.3, 1.75, z], [0.95, 1.5, z], R3], [[0.5, 1.5, 0], [0.95, 1.5, z], [1.0, 1.15, 0], R2],
  [[1.05, 2.3, 0], [1.85, 1.92, 0], [1.3, 1.75, z], R1], [[1.85, 1.92, 0], [1.78, 1.68, 0], [1.3, 1.75, z], Wt], [[1.78, 1.68, 0], [0.95, 1.5, 0], [1.3, 1.75, z], R2],
  [[0.98, 2.28, 0.03 * s], [0.62, 1.72, z * 1.5], [1.14, 2.02, z * 1.1], R2], [[0.62, 1.72, z * 1.5], [0.86, 1.62, z * 1.55], [1.14, 2.02, z * 1.1], Wt],
  [[-1.3, 1.55, 0], [-1.72, 2.28, 0], [-1.5, 1.52, 0.1 * s], R1], [[-1.72, 2.28, 0], [-1.34, 1.9, 0.05 * s], [-1.3, 1.55, 0.02], R3]]; };
const TRI = [...half(1), ...half(-1)], FLAT = TRI.map((q, i) => { const s = i < 18 ? 1 : -1; return q.slice(0, 3).map((p) => { const v = p as V; return [v[0] * 0.95, 0.02 + i * 0.0006, s * (0.06 + v[1] * 0.62)] as V; }) as [V, V, V]; });
const SHEET = surf(8, 8, (u, v) => [u * 2 - 1, 0.03 * Math.sin(u * 3.1) * Math.sin(v * 3.1), 1 - v * 2]);
const mesh = (k: number, tail: number, ear: number): Mesh => { const v = new Float32Array(TRI.length * 3 * 11), idx: number[] = []; TRI.forEach((q, i) => { const d = (i % 18) / 18, e = sm(d * 0.45, 0.55 + d * 0.45, k), lf = Math.sin(e * Math.PI) * 0.35, P = [0, 1, 2].map((j) => { let a = q[j] as V; const b = FLAT[i][j]; if (i % 18 >= 16 && a[1] > 1.7) a = [a[0] + tail * 0.12, a[1], a[2] + tail * 0.4]; if ((i % 18 === 14 || i % 18 === 15) && a[1] < 1.9) a = [a[0], a[1] + ear * 0.1, a[2] * (1 + ear * 0.12)]; return [mix(b[0], a[0], e), mix(b[1], a[1], e) + lf, mix(b[2], a[2], e)] as V; }), n = norm(cross(sub(P[1], P[0]), sub(P[2], P[0]))), c = lin(q[3]); P.forEach((p, j) => { v.set([...p, ...n, ...c, j === 1 ? 1 : 0, j === 2 ? 1 : 0], (i * 3 + j) * 11); idx.push(i * 3 + j); }); }); return {v, i: new Uint32Array(idx), dyn: true}; };
const draw = (t: number) => { const k = hold(t, 0.06, 0.38, 0.72, 0.96), hop = k > 0.98 ? 0.22 * Math.max(0, wave(t, 6)) * hold(t, 0.4, 0.44, 0.62, 0.68) : 0, it: Item[] = []; const X = M(T(-1.55, -1.25 + hop, 0), RY(-0.42 + 0.25 * (1 - k) + 0.12 * wave(t, 1, 0.1))); it.push({m: mesh(k, wave(t, 8) * k, wave(t, 3) * k), x: X, rough: 0.85, sss: 0.3, tex: 1});
  const q = 1 - sm(0.03, 0.3, k); if (q > 0.01) it.push({m: SHEET, x: M(X, T(0, 0.05, 0), S(1.75 * q, 1, 1.75 * q)), c: R1, rough: 0.9, tex: 2});
  return {eye: [0, 2.7, 10.2] as V, at: [0.1, -0.05, 0] as V, fov: 27, light: [-0.55, 1, 0.55] as V, li: 1.5, sky: '#ffffff', gnd: '#c8b8b0', amb: 0.65, floor: -1.25, fs: 0.34, sc: '#4a2020', sr: 4, soft: 2.4, items: it}; };
export const X0690DogBalloonOrigami: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg,#f3ede6 0%,#fbf8f3 55%,#e9e0d6 100%)'}}><svg viewBox="0 0 1920 1080" style={{position: 'absolute'}}>{ring(7).map((i) => <g key={i} transform={`translate(${1120 + (i % 4) * 210} ${190 + Math.floor(i / 4) * 210 + (i % 2) * 30}) rotate(${i * 21})`} fill="none" stroke="#d8c4b8" strokeWidth={2} opacity={0.6}><path d={['M-50 -50H50V50H-50ZM-50 -50L50 50M50 -50L-50 50', 'M0 -60L60 50H-60ZM0 -60V50', 'M-60 0L0 -60L60 0L0 60ZM-60 0H60'][i % 3]} /></g>)}</svg>
    <GL draw={draw} tex="if(id==1){float e=min(min(uv.x,uv.y),1.-uv.x-uv.y);c=mix(c*1.12+.03,c,smoothstep(0.,.02,e));c*=.93+.12*ns(p*30.);}if(id==2){vec2 q=abs(uv-.5);float e=min(min(q.x,q.y),abs(q.x-q.y));e=min(e,abs(q.x+q.y-.5));c*=1.-.16*smoothstep(.008,.0,e);}" /><Grain o={0.05} /><Vig o={0.12} c="90,40,30" /></AbsoluteFill>
);
