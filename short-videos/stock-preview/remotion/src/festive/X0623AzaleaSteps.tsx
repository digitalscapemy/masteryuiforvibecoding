import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {ball, GL, Item, lathe, lin, M, merge, mixV, rbox, RX, RY, RZ, S, surf, T, V} from './k13gl';
import {Grain, ring, rnd} from './k13';
const r = rnd(18), pet = surf(4, 3, (u, v) => { const a = u * 2 - 1, w = Math.sin(Math.min(1, v * 0.92 + 0.06) * Math.PI) ** 0.7 * 0.5; return [a * w, 0.18 * v + 0.3 * v * v, v * 0.95]; }, (_u, v) => mixV([0.35, 0.18, 0.3], [1, 1, 1], Math.min(1, v * 2)));
const flo = merge(ring(5).map((i) => [pet, RY(i * TAU / 5)] as never)), lf = surf(2, 4, (u, v) => { const a = u * 2 - 1; return [a * Math.sin(v * 3.14) * 0.05, v * 0.02, v * 0.24]; });
const dir = (): V => { const a = r(TAU), y = r(0.02, 1), q = Math.sqrt(1 - y * y); return [Math.cos(a) * q, y, Math.sin(a) * q]; };
const on = (d: V, R: number) => M(T(d[0] * R, 0.34 + d[1] * R * 0.82, d[2] * R), RY(Math.atan2(d[0], d[2])), RX(Math.acos(d[1])));
const LEAF = merge(ring(240).map(() => { const d = dir(); return [lf, M(on(d, r(0.5, 0.58)), RY(r(TAU)), RX(-0.5)), mixV(lin('#1d5230'), lin('#5c9a46'), r())] as never; })), CORE = merge([[ball(20, 12), M(T(0, 0.34, 0), S(0.5, 0.42, 0.5)), lin('#173f26')]] as never);
const FP = ring(52).map(() => ({d: dir(), a: r(TAU), s: r(0.1, 0.135)}));
const bloom = (k: number) => merge(FP.map((f) => [flo, M(on(f.d, 0.57 + 0.02 * k), RY(f.a), S(f.s))] as never)), BL = bloom(1);
const POT = lathe([[0, -0.5], [0.3, -0.5], [0.3, -0.5], [0.42, 0.2], [0.42, 0.2], [0.48, 0.2], [0.48, 0.2], [0.48, 0.3], [0.48, 0.3], [0.38, 0.3], [0.38, 0.22], [0, 0.22]], 40);
const N = 6, ST = merge(ring(N).map((i) => [rbox(2.9, 0.25 * (i + 1), 0.55, 0.03), M(T(0, 0.25 * (i + 1), -i * 1.1)), mixV(lin('#9b958f'), lin('#b9b2a8'), (i % 2) * 0.7 + 0.15)] as never));
const WALL = merge([[rbox(0.28, 1.9, 3.6, 0.04), T(-3.2, 1.9, -2.75), lin('#efe6d8')], [rbox(0.42, 0.1, 3.75, 0.05), T(-3.2, 3.85, -2.75), lin('#3a4046')], ...ring(15).map((i) => [rbox(0.48, 0.07, 0.09, 0.04), T(-3.2, 3.97, 0.72 - i * 0.5), lin('#4c545b')]), [rbox(3.3, 0.16, 1.4, 0.04), T(0, 3.05, -7.0), lin('#a8a198')]] as never);
const COL = ['#f0387e', '#ffffff', '#e01e4b', '#ff8fb8', '#c92a8f'], PP = ring(N).flatMap((i) => [-2.05, 2.05].map((x, k) => ({x: x + r(-0.1, 0.1), y: 0.5 * (i + 1) + 0.5, z: -i * 1.1, c: COL[(i * 2 + k * 3) % 5], i, k, a: r(6), s: r(0.92, 1.1)})));
const draw = (t: number) => { const it: Item[] = [{m: ST, rough: 0.9, tex: 1}, {m: WALL, rough: 0.8}];
  for (const p of PP) { const o = 0.25 + 0.75 * Math.max(0, 0.5 + 0.5 * wave(t, 1, -0.02 - p.i * 0.12 - p.k * 0.05)) ** 0.7, x = M(T(p.x, p.y, p.z), RY(p.a), S(p.s)); it.push({m: POT, x, c: p.k ^ (p.i % 2) ? '#c4623c' : '#2f6f8f', rough: 0.4, coat: 0.3}, {m: CORE, x, rough: 1}, {m: LEAF, x: M(x, RZ(0.02 * wave(t, 2, p.a))), rough: 0.5, sss: 0.3}, {m: BL, x: M(x, T(0, 0.34 * (1 - o), 0), RZ(0.02 * wave(t, 2, p.a)), S(0.86 + 0.18 * o)), c: p.c, rough: 0.6, sss: 0.6, noShadow: true}); if (o < 0.99) void 0; }
  return {ortho: 3.7, eye: [7, 6.6, 7.4] as V, at: [1.55, 1.1, -1.4] as V, light: [0.55, 1, 0.35] as V, li: 1.5, sky: '#eaf2ff', gnd: '#a08878', amb: 0.6, floor: 0, fs: 0.45, sc: '#3c2a3a', sr: 7.5, items: it}; };
export const X0623AzaleaSteps: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(140deg,#cfe3e2,#a9cbc9 55%,#8db6b6)'}}><GL draw={draw} tex="if(id==1){float k=fbm(p*5.);c*=.78+.5*k;c*=.94+.12*step(.5,ns(p*70.));}" /><Grain o={0.05} /></AbsoluteFill>
);
