import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {ball, GL, Item, M, norm, S, sub, surf, T, V, cross, lin, mixV} from './k13gl';
import {Grain, ring, Vig} from './k13';
/** pita 3D mengikut laluan; lebar w, arah kilas tw */
const rib = (p: (s: number) => V, w: (s: number) => number, tw: (s: number) => number, c0: string, c1: string, n = 90) => surf(4, n, (u, v) => { const s = v, c = p(s), d = norm(sub(p(Math.min(1, s + 0.003)), p(Math.max(0, s - 0.003)))), z: V = [0, 0, 1], nn = norm(cross(z, d)), a = tw(s), k = (u - 0.5) * 2 * w(s); return [c[0] + (nn[0] * Math.cos(a)) * k, c[1] + nn[1] * Math.cos(a) * k, c[2] + Math.sin(a) * k]; }, (u, v) => mixV(mixV(lin(c0), lin(c1), v), [0, 0, 0], 0.14 * Math.abs(u - 0.5)), true);
const taper = (W: number, e = 0.35) => (s: number) => W * Math.sin(Math.min(1, s * (1 - e) + 0.02) * Math.PI) ** 0.6 + 0.005;
const dot = ball(16, 12);
const draw = (t: number) => { const it: Item[] = [], o: Partial<Item> = {rough: 0.38, coat: 0.25, sss: 0.25}, fl = (s: number, k: number, p: number) => 0.1 * wave(t, 2, p - s * 0.7) * s * k; const add = (p: (s: number) => V, w: (s: number) => number, a: string, b: string, tw: (s: number) => number = (s) => 0.5 * Math.sin(s * 4), q: Partial<Item> = {}, n = 90) => it.push({m: rib(p, w, tw, a, b, n), x: T(1.35, -0.1, 0), ...o, ...q});
  // badan: satu sapuan S dari kepala ke ekor
  add((s) => { const a = -2.2 + s * 4.3; return [-0.55 + Math.cos(a + 3.5) * (0.35 + s * 0.75) * 1.05 + s * 0.5, 1.45 - s * 1.95 + Math.sin(a + 1.4) * 0.42, 0.22 - 0.3 * s]; }, (s) => 0.4 * Math.sin(Math.min(1, s * 0.85 + 0.12) * Math.PI) ** 0.7, '#ff5a2a', '#c8101e', (s) => 0.35 + 0.5 * Math.sin(s * 3));
  add((s) => [-1.15 + s * 1.85, -0.05 - 0.95 * Math.sin(s * 3.0) + 0.3 * s, 0.1 - 0.15 * s], taper(0.46, 0.12), '#e01e26', '#8c0a18', (s) => 0.3 * Math.sin(s * 5));
  add((s) => [-0.5 + 1.25 * s, 0.1 - 0.62 * Math.sin(s * 2.7), 0.42 - 0.1 * s], taper(0.3, 0.2), '#f6b93a', '#e8801a', (s) => 0.4 * s);
  add((s) => [-0.35 + 1.1 * s, 0.32 - 0.5 * Math.sin(s * 2.6), 0.5 - 0.1 * s], taper(0.17, 0.2), '#2a2026', '#1a1418', (s) => 0.4 * s);
  // ekor: 7 pita melengkung & beralun
  const T7: [number, number, number, string, string][] = [[1.25, 1.55, 0.24, '#1f1a22', '#3a2a36'], [1.05, 2.15, 0.27, '#d81a24', '#8c0a18'], [0.85, 2.65, 0.26, '#1f1a22', '#40303c'], [0.62, 2.85, 0.24, '#f0a82e', '#e0701a'], [0.38, 2.8, 0.25, '#d81a24', '#a00e1c'], [0.14, 2.45, 0.22, '#1f1a22', '#3a2a36'], [-0.14, 2.0, 0.2, '#f0a82e', '#d8601a']];
  T7.forEach(([a, l, w, c0, c1], i) => add((s) => { const q = a + 0.35 - s * s * 1.75 + fl(s, 1.4, i * 0.12), R = s * l; return [0.55 + Math.cos(q) * R, 0.15 + Math.sin(q) * R * 0.95 + fl(s, 1, i * 0.12 + 0.3), -0.1 - 0.12 * i + 0.22 * Math.sin(s * 4 + i)]; }, taper(w, 0.1), c0, c1, (s) => 0.9 * Math.sin(s * 3.2 + i * 0.5 + 0.5 * wave(t, 1, i * 0.1)), i % 3 === 0 && c0 === '#f0a82e' ? {metal: 0.5, rough: 0.3} : {}));
  add((s) => { const a = -1.9 + s * 6.6; return [-1.0 + Math.cos(a) * 0.17, 1.5 + Math.sin(a) * 0.19, 0.3 + 0.05 * s]; }, (s) => 0.2 * Math.min(1, s * 6 + 0.3), '#f8782e', '#ff9a3a', () => 0.15, {}, 60);
  // jambul, paruh, piai, kaki
  for (let i = 0; i < 4; i++) add((s) => [-1.02 + i * 0.16 + 0.1 * s, 1.78 + (0.36 + 0.06 * Math.sin(i * 2)) * Math.sin(s * 2.5), 0.25 + 0.03 * i], taper(0.1, 0.1), '#ff3a30', '#c8101e', () => 0.3, {}, 20);
  add((s) => [-1.28 - 0.36 * s, 1.5 - 0.1 * s * s, 0.26], (s) => 0.13 * (1 - s) + 0.008, '#ffc53a', '#f0901e', () => 0.2, {}, 12); add((s) => [-1.2 - 0.05 * Math.sin(s * 3), 1.32 - 0.42 * s + fl(s, 0.3, 0), 0.32], taper(0.11, 0.1), '#ff3a30', '#b80e1a', (s) => 0.4 + s, {}, 24);
  for (const k of [0, 1]) { add((s) => [-0.1 + k * 0.42 + 0.06 * Math.sin(s * 5), -0.85 - 0.78 * s, 0.1 + 0.1 * k], (s) => 0.06 - 0.02 * s, '#f0a82e', '#d8801a', (s) => s, {}, 24); for (const q of [-1, 0, 1]) add((s) => [-0.1 + k * 0.42 - 0.06 + q * 0.2 * s - 0.1 * s, -1.63 - 0.05 * s, 0.1 + 0.1 * k + 0.1 * s], (s) => 0.045 * (1 - s) + 0.006, '#f0a82e', '#d8801a', () => 1.2, {}, 8); }
  it.push({m: dot, x: M(T(1.35 - 1.02, -0.1 + 1.56, 0.5), S(0.075)), c: '#1a1216', rough: 0.1, coat: 1}, {m: dot, x: M(T(1.35 - 1.045, -0.1 + 1.585, 0.57), S(0.02)), c: '#ffffff', em: 1});
  void TAU; return {eye: [0, 0.5, 11.4] as V, at: [-0.15, 0.1, 0] as V, fov: 27, light: [-0.6, 0.85, 0.75] as V, li: 1.55, sky: '#fff6ea', gnd: '#b08a78', amb: 0.62, floor: -1.82, fs: 0.34, sc: '#6a2a1c', sr: 5, items: it}; };
export const X0686RoosterRibbon: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg,#fbf3e4 0%,#f6e9d2 66%,#ead6b6 74%,#f5e8d0 100%)'}}><svg viewBox="0 0 1920 1080" style={{position: 'absolute'}}><circle cx={1180} cy={470} r={360} fill="#f2c9a4" opacity={0.5} />{ring(4).map((i) => <circle key={i} cx={1180} cy={470} r={390 + i * 34} fill="none" stroke="#e0a070" strokeWidth={2} opacity={0.3 - i * 0.06} />)}</svg><GL draw={draw} /><Grain o={0.05} /><Vig o={0.14} c="120,70,30" /></AbsoluteFill>
);
