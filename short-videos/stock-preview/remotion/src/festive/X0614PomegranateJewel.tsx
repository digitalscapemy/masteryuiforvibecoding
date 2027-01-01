import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {ball, GL, Item, lathe, lin, M, merge, mix, mixV, RX, RY, RZ, S, surf, T, V} from './k13gl';
import {hold, ring, rnd} from './k13';
const r = rnd(66), ico = (k: number) => ball(7, 5, undefined, (u, v) => 1 + k * Math.sin(u * 50 + v * 31) * Math.sin(v * 3.14));
const half = lathe([[0.02, -0.02], [0.35, 0.05], [0.66, 0.24], [0.88, 0.55], [0.97, 0.9], [0.97, 0.9], [0.86, 0.9], [0.86, 0.9], [0.78, 0.58], [0.58, 0.32], [0.3, 0.16], [0.02, 0.1]].map(([a, b]) => [a, b - 0.9]) as [number, number][], 14, (v) => (v > 0.56 ? lin('#f2d9a8') : v > 0.44 ? lin('#f6e3b8') : mixV(lin('#8f0f22'), lin('#dd2b32'), v * 2.2)));
const crown = merge([[lathe([[0.1, 0], [0.16, 0.12], [0.2, 0.26]], 7, () => lin('#c02a2c')), S(1)], ...ring(6).map((i) => [surf(1, 1, (u, v) => [(u - 0.5) * 0.17 * (1 - v), v * 0.26, v * 0.1]), M(RY(i * TAU / 6), T(0, 0.22, 0.17)), lin('#d9432f')])] as never);
const seed = ico(0.1), SEEDS = ring(74).map((i) => { const k = Math.sqrt((i + 0.5) / 74), a = i * 2.39996, R = k * 0.76; return {x: Math.cos(a) * R, z: Math.sin(a) * R, y: -0.1 - 0.16 * k * k + r(0.06), s: r(0.095, 0.125), a: r(6), p: r()}; });
const GEM = ring(26).map((i) => ({a: i * 2.4, R: r(1.55, 3.4), h: r(-0.9, 1.9), s: r(0.07, 0.17), p: r()}));
const leaf = surf(2, 4, (u, v) => { const a = u * 2 - 1, w = Math.sin(v * Math.PI) * 0.22; return [a * w, v * 0.9, Math.abs(a) * 0.1]; });
const draw = (t: number) => {
  const o = 0.16 + 0.84 * hold(t, 0.05, 0.38, 0.62, 0.95), g = M(T(1.35, -0.05 + 0.06 * wave(t, 1), 0), RY(0.35 * wave(t, 1, 0.1)), RZ(-0.1)), it: Item[] = [];
  for (const s of [-1, 1]) { const x = M(g, T(s * (0.18 + 0.95 * o), 0.12 * o * s, 0), RZ(-s * (Math.PI / 2 - mix(0.05, 0.95, o))), RX(0.55 * o), S(1.35)); it.push({m: half, x, flat: true, rough: 0.35, coat: 0.3}); for (const q of SEEDS) it.push({m: seed, x: M(x, T(q.x, q.y + 0.1 * o + 0.03 * o * wave(t, 3, q.p), q.z), RY(q.a + 0.25 * wave(t, 2, q.p)), S(q.s, q.s * 1.3, q.s)), c: q.p > 0.5 ? '#e5102f' : '#b3062a', flat: true, rough: 0.12, sss: 0.5, coat: 1, em: 0.12 + 0.25 * Math.max(0, wave(t, 2, q.p)) ** 4}); if (s < 0) it.push({m: crown, x: M(x, T(0, -0.9, 0), RX(Math.PI), S(0.9)), flat: true, rough: 0.5}); }
  for (const q of GEM) { const a = q.a + TAU * t * (q.p > 0.5 ? 1 : -1) * 0 + 0.35 * wave(t, 1, q.p), y = q.h + 0.22 * wave(t, 1, q.p * 3); it.push({m: seed, x: M(T(1.35 + Math.cos(a) * q.R * 1.2, y, Math.sin(a) * q.R * 0.7), RY(TAU * t * (q.p > 0.5 ? 1 : -1)), RX(q.a), S(q.s, q.s * 1.35, q.s)), c: '#d80c2c', flat: true, rough: 0.1, coat: 1, sss: 0.5, em: 0.12}); }
  [[2.5, -1.25, 0.9], [0.35, -1.3, 2.5], [1.4, -1.35, 1.6]].forEach(([x, y, a], i) => it.push({m: leaf, x: M(T(x, y, 0.5), RY(a + 0.08 * wave(t, 1, i / 3)), RX(1.35), S(1.3)), c: i % 2 ? '#3b9a5a' : '#227a4c', flat: true, rough: 0.5}));
  return {eye: [0, 1.9, 9.6] as V, at: [0, 0.05, 0] as V, fov: 27, light: [-0.5, 1, 0.7] as V, li: 1.6, sky: '#d6fff6', gnd: '#0c5558', amb: 0.55, floor: -1.5, fs: 0.4, sc: '#02282c', sr: 4.5, ao: [[1.35, 0, 2, 0.35]] as never, items: it};
};
const TRI = (() => { const q = rnd(2), c = 13, R = 8, P = ring((c + 1) * (R + 1)).map((i) => [((i % (c + 1)) / c) * 2080 - 80 + q(-50, 50), (Math.floor(i / (c + 1)) / R) * 1220 - 70 + q(-45, 45)]); return ring(c * R).flatMap((i) => { const a = Math.floor(i / c) * (c + 1) + (i % c), T3 = [[a, a + 1, a + c + 1], [a + 1, a + c + 2, a + c + 1]]; return T3.map((k) => ({d: k.map((j) => P[j].map((z) => z.toFixed(0)).join(' ')).join('L'), y: P[k[0]][1] / 1080, k: q()})); }); })();
export const X0614PomegranateJewel: React.FC = () => (
  <AbsoluteFill style={{background: '#138a86'}}><svg viewBox="0 0 1920 1080" style={{position: 'absolute'}}>{TRI.map((q, i) => <path key={i} d={`M${q.d}Z`} fill={`hsl(${178 + q.k * 8},${66}%,${(40 - q.y * 18 + q.k * 5).toFixed(1)}%)`} stroke={`hsl(${178 + q.k * 8},66%,${(40 - q.y * 18 + q.k * 5).toFixed(1)}%)`} />)}</svg><GL draw={draw} /></AbsoluteFill>
);
