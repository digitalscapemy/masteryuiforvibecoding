import React from 'react';
import {AbsoluteFill} from 'remotion';
import {wave} from '../lib';
import {GL, Item, lin, M, merge, mix, mixV, rbox, RX, RY, RZ, S, slab, surf, T, V} from './k13gl';
import {Grain, hold, ring, rnd, TAU, Vig} from './k13';
type P2 = [number, number][];
const star = (n: number, a: number, b: number, k: number, pw = 1): P2 => ring(n).map((i) => { const q = (i / n) * TAU, R = a + b * Math.abs(Math.cos(q * k / 2)) ** pw; return [Math.cos(q) * R, Math.sin(q) * R]; });
const FL5 = slab(star(60, 0.42, 0.58, 5, 0.6), 0.04, 0), FL8 = slab(star(64, 0.5, 0.5, 8, 0.7), 0.04, 0), DOT = slab(star(24, 1, 0, 1), 0.05, 0), LEAF = slab(ring(28).map((i) => { const q = (i / 28) * TAU; return [Math.sin(q) * 0.3 * (0.6 + 0.4 * Math.sin(q / 2)), Math.cos(q)] as [number, number]; }).reverse(), 0.03, 0), HILL = slab(ring(60).map((i) => { const k = i / 59; if (i === 0) return [2.5, -0.5]; const a = k * Math.PI; return [Math.cos(a) * 2.5, Math.max(-0.5, Math.sin(a) * 0.62 + 0.1 * Math.sin(a * 7) - 0.02)] as [number, number]; }), 0.04, 0);
const STEM = rbox(0.035, 0.5, 0.02, 0.01, 1), PAGE = rbox(1.6, 0.035, 1.55, 0.03, 2), COVER = rbox(1.68, 0.05, 1.64, 0.03, 2);
/** bunga kertas tunggal berlapis pada tangkai */
const flower = (h: number, s: number, c1: string, c2: string, k: number) => merge([[STEM, M(T(0, h / 2, 0), S(1, h, 1)), lin('#3f8a4a')], [LEAF, M(T(0.16, h * 0.42, 0.01), RZ(-0.9), S(0.26)), lin('#57a552')], [LEAF, M(T(-0.16, h * 0.3, 0.01), RZ(0.9), S(0.24)), lin('#3f8a4a')], [k ? FL8 : FL5, M(T(0, h, 0.03), S(s)), lin(c1)], [k ? FL8 : FL5, M(T(0, h, 0.09), RZ(0.5), S(s * 0.66)), lin(c2)], [DOT, M(T(0, h, 0.14), S(s * 0.2)), lin('#ffc83a')]] as never);
const hill = (c: string) => merge([[HILL, T(0, 0.5, 0), lin(c)]] as never);
const r = rnd(12), ROW = [{z: -1.12, o: [[-2.3, 1.5, 0.36], [-1.45, 2.0, 0.44], [-0.5, 1.7, 0.38], [0.45, 2.15, 0.46], [1.4, 1.75, 0.4], [2.25, 1.45, 0.34]]}, {z: -0.5, o: [[-1.95, 1.2, 0.36], [-1.0, 1.45, 0.42], [0, 1.2, 0.4], [0.95, 1.5, 0.43], [1.95, 1.15, 0.35]]}, {z: 0.12, o: [[-2.3, 0.75, 0.28], [-1.5, 0.9, 0.34], [-0.55, 0.8, 0.3], [0.5, 0.92, 0.35], [1.45, 0.8, 0.3], [2.3, 0.72, 0.28]]}, {z: 0.75, o: [[-1.9, 0.5, 0.24], [-0.95, 0.58, 0.27], [0, 0.5, 0.24], [0.95, 0.6, 0.27], [1.9, 0.5, 0.24]]}];
const CC = [['#e8243a', '#ff8a94'], ['#ffb3c4', '#ffffff'], ['#f79a1e', '#ffe08a'], ['#fff4e4', '#ffb0b8'], ['#c41a6a', '#ff86b8']];
const ROWM = ROW.map((w, k) => ({z: w.z, h: hill(['#8cc4a0', '#6fb487', '#52a070', '#3a8a5c'][k]), f: w.o.map(([x, h, s], i) => ({x, m: flower(h, s, CC[(i + k * 2) % 5][0], CC[(i + k * 2) % 5][1], (i + k) % 2), p: r()}))}));
const bf = surf(2, 2, (u, v) => [u * 0.3, (v - 0.5) * (0.2 + 0.3 * u), 0], () => lin('#ffd24a'));
const draw = (t: number) => { const o = hold(t, 0.05, 0.36, 0.7, 0.95), fa = mix(1.5, 0.03, o), it: Item[] = [], X = M(T(0, -1.35, 0.1), RY(0)); // halaman kiri & kanan berengsel pada x=0
  for (const s of [-1, 1]) { const q = M(X, RZ(s * fa)); it.push({m: COVER, x: M(q, T(s * 1.68, -0.05, 0)), c: '#b3141f', rough: 0.5}, {m: PAGE, x: M(q, T(s * 1.62, 0.035, 0)), c: '#fff6e6', rough: 0.9}); }
  ROWM.forEach((w, k) => { const up = Math.min(1, Math.max(0, o * 1.5 - 0.08 * k - 0.3)), e = 1 - (1 - up) ** 2, ang = mix(1.5, 0.02, e) + 0.05 * Math.sin(up * 12) * (1 - up), sq = mix(0.2, 1, Math.min(1, o * 1.25)); if (o < 0.15) return; const B = M(X, T(0, 0.08, w.z), RX(ang), S(sq * 0.62 * 0.98, 1, 1)); it.push({m: w.h, x: M(B, S(1.95 / 1.85, 1, 1)), rough: 0.9}); w.f.forEach((f) => it.push({m: f.m, x: M(B, T(f.x * 1.02, 0.1, 0.05), RZ(0.05 * wave(t, 2, f.p) * up)), rough: 0.85, sss: 0.3})); });
  for (let i = 0; i < 3; i++) { const a = TAU * (t + i / 3), fl = 0.9 * wave(t, 20, i * 0.3); const p = M(T(Math.cos(a) * 2.5, 1.7 + 0.35 * wave(t, 3, i * 0.3), Math.sin(a) * 1.3), RY(-a), RX(-0.5)); if (o > 0) for (const s of [-1, 1]) it.push({m: bf, x: M(p, RY(s > 0 ? -fl * 0.9 - 0.2 : Math.PI + fl * 0.9 + 0.2), S(0.9 * o)), rough: 0.7}); }
  void mixV; return {eye: [0, 3.9, 10.6] as V, at: [0, 0.35, 0] as V, fov: 27, light: [-0.5, 1, 0.7] as V, li: 1.5, sky: '#fff0ea', gnd: '#c98a86', amb: 0.65, floor: -1.46, fs: 0.38, sc: '#5a1420', sr: 5, ao: [[0, 0, 3, 0.35]] as never, items: it}; };
export const X0645PopupGarden: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg,#f6a8a0 0%,#f9c0b0 60%,#f2a39a 100%)'}}><svg viewBox="0 0 1920 1080" style={{position: 'absolute'}}>{ring(12).map((i) => <circle key={i} cx={960} cy={520} r={170 + i * 90} fill="none" stroke="#fff" strokeWidth={2} opacity={0.26 - i * 0.018} />)}</svg><GL draw={draw} /><Grain o={0.05} /><Vig o={0.2} c="120,20,30" /></AbsoluteFill>
);
