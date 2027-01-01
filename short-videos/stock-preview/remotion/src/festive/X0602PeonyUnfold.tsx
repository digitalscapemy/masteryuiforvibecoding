import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {ball, GL, Item, lin, M, mix, mixV, RX, RY, RZ, S, surf, T, tube, V} from './k13gl';
import {Grain, ring, rnd, Vig} from './k13';
const DK = lin('#7a0830'), MD = lin('#e0306a'), LT = lin('#ffa9bf');
const petalM = (sd: number, cup: number) => surf(16, 13, (u, v) => { const a = u * 2 - 1, w = Math.sin(Math.min(1, v * 1.02 + 0.1) * 1.9) * 0.66, n = Math.sin(a * 5 + sd) * 0.03 + Math.sin(a * 11 + sd * 2) * 0.012, y = v * 1.15 * (1 - 0.16 * a * a * v) + n * v * v * 1.8; return [a * w, y * Math.cos(cup * v * 0.7), cup * v * v * 0.55 + a * a * 0.22 * v + n * 1.5 * v ** 3]; }, (u, v) => mixV(v < 0.5 ? mixV(DK, MD, v * 2) : mixV(MD, LT, (v - 0.5) * 2), LT, 0.25 * Math.abs(u - 0.5) * v));
const PM = [petalM(0, 0.9), petalM(2.2, 1.05), petalM(4.1, 0.8)];
const LEAF = surf(14, 20, (u, v) => { const a = u * 2 - 1, w = Math.sin(v * Math.PI) ** 0.8 * 0.34; return [a * w, v * 1.9, Math.abs(a) * 0.1 - v * v * 0.35]; }, (u) => mixV(lin('#14381f'), lin('#3f7d3a'), Math.abs(u - 0.5) * 1.6));
const r = rnd(4), ST = ring(46).map(() => ({a: r(TAU), b: r(0.1, 0.62), l: r(0.28, 0.42)}));
const fil = tube((s) => [0, s, 0], () => 0.012, 2, 5), knob = ball(8, 6);
const LV = ring(7).map((i) => ({a: i * 0.9 + 0.2, k: r(0.9, 1.25), t: r(1.55, 1.85)}));
const draw = (t: number) => {
  const op = 0.5 - 0.5 * Math.cos(TAU * t), tilt = M(T(-1.15, -0.05, 0), RZ(0.12 + wave(t, 1) * 0.03), RX(0.62 + wave(t, 1, 0.25) * 0.04), RY(t * 0 + wave(t, 1, 0.1) * 0.12), S(1.34)), it: Item[] = [];
  const N = 66; for (let i = 0; i < N; i++) { const k = i / (N - 1), a = i * 2.39996, o = mix(0.04 + 0.5 * k, 0.16 + 1.42 * k ** 0.85, op) + 0.03 * wave(t, 2, i * 0.13), s = 0.46 + 0.72 * k; it.push({m: PM[i % 3], x: M(tilt, T(0, 0.12 - 0.22 * k, 0), RY(a), T(0, 0, 0.05 + 0.1 * k), RX(o), S(s * 1.08, s, s)), rough: 0.62, sss: 0.55}); }
  for (const q of ST) { const x = M(tilt, RY(q.a), RX(q.b * (0.35 + 0.8 * op)), T(0, 0.1, 0)); it.push({m: fil, x: M(x, S(1, q.l, 1)), c: '#f7d9a0'}, {m: knob, x: M(x, T(0, q.l, 0), S(0.032, 0.05, 0.032)), c: '#ffb52e', em: 0.15}); }
  for (const l of LV) it.push({m: LEAF, x: M(tilt, T(0, -0.25, 0), RY(l.a), RX(l.t + 0.04 * wave(t, 1, l.a)), S(l.k)), rough: 0.4, sss: 0.3});
  return {eye: [0, 1.2, 8.6] as V, at: [0, 0, 0] as V, fov: 27, light: [-0.55, 0.9, 0.55] as V, li: 1.5, sky: '#ffd9dd', gnd: '#5a1024', amb: 0.5, sr: 3.2, rim: 0.3, items: it};
};
export const X0602PeonyUnfold: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 36% 46%, #a3183c 0%, #6d0b28 38%, #2d0413 92%)'}}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 84% 22%, rgba(255,150,120,.22), rgba(255,150,120,0) 46%)'}} />
    <GL draw={draw} /><Grain o={0.05} /><Vig o={0.45} c="20,0,8" />
  </AbsoluteFill>
);
