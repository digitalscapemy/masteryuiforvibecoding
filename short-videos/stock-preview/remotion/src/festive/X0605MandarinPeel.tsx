import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {ball, GL, Item, lin, M, merge, mix, mixV, RX, RY, RZ, S, surf, T, V} from './k13gl';
import {Grain, hold, ring, rnd} from './k13';
const N = 7;
/** sehelai kulit: busur dari bawah ke atas, lengkung berkurang bila terbuka */
const peel = (i: number, o: number) => { const out = (inn: boolean) => surf(10, 22, (u, v) => {
  const L = v * Math.PI * 0.97, k = mix(1, -0.28, o), R0 = inn ? 0.955 : 1.03, a0 = (i + 0.5) / N * TAU; let x = 0, y = -1, th = 0; const n = 24; for (let q = 0; q < n * v; q++) { const ds = Math.min(1, n * v - q) * (L / v / n) || 0; const kk = q / n < 0.16 ? mix(1, 0.75, o) : k; x += Math.cos(th) * ds; y += Math.sin(th) * ds; th += kk * ds; }
  const w = Math.sin(Math.min(Math.PI, L)) * (Math.PI / N) * (1 + 0.03 * Math.sin(v * 20 + i)) * mix(1.09, 0.95, o), off = (R0 - 1); const s = (u * 2 - 1) * w, nx = Math.sin(th) * off, ny = -Math.cos(th) * off, X = x + nx, sag = mix(1, 0.35, o) * (1 - Math.cos(s / Math.max(0.35, Math.sin(Math.min(Math.PI, L)) || 1))) * Math.sin(Math.min(Math.PI, L));
  const rx = X - sag, c = Math.cos(a0), z = Math.sin(a0), sw = s * (1 - 0.1 * (1 - o)); return [c * rx - z * sw, y + ny, z * rx + c * sw]; }, () => (inn ? lin('#ffe6bf') : lin('#ff7a0c')), true); return [out(false), out(true)]; };
const SEG = 10, seg = surf(12, 20, (u, v) => { const a = (u - 0.5) * (TAU / SEG) * 0.94, b = (v - 0.5) * Math.PI, e = Math.cos((u - 0.5) * Math.PI) ** 0.35, R = 0.9 * (0.12 + 0.88 * e); return [Math.cos(a) * Math.cos(b) * R, Math.sin(b) * 0.84, Math.sin(a) * Math.cos(b) * R]; }, (u, v) => mixV(lin('#ff9a24'), lin('#ffd9a0'), Math.max(0, Math.abs(u - 0.5) * 2 - 0.55) * 1.4 + 0.15 * Math.sin(v * 40) ** 8));
const leaf = surf(8, 14, (u, v) => { const a = u * 2 - 1, w = Math.sin(v * Math.PI) ** 0.7 * 0.24; return [a * w, v * 0.95, Math.abs(a) * 0.08 + 0.15 * v * v]; }, (u) => mixV(lin('#2c6b2d'), lin('#74b244'), Math.abs(u - 0.5) * 2));
const small = merge([[ball(36, 24, undefined, (_u, v) => 1 - 0.1 * Math.exp(-(((v - 1) / 0.08) ** 2))), S(1, 0.86, 1), lin('#ff8512')], [leaf, M(T(0, 0.74, 0), RZ(-0.9), S(0.9)), lin('#ffffff')]] as never);
const r = rnd(4), ZT = ring(5).map(() => r());
const draw = (t: number) => {
  const o = hold(t, 0.06, 0.4, 0.62, 0.94), g = M(T(1.15 - 2.6, 0.06 * wave(t, 2) * o, 0), RZ(-0.08), RX(0.34), RY(TAU * t / 1)), it: Item[] = [];
  for (let i = 0; i < N; i++) { const q = Math.min(1, Math.max(0, o * 1.35 - 0.05 * ((i * 3) % N))); const [a, b] = peel(i, q); it.push({m: a, x: M(g, S(1.02)), tex: 1, rough: 0.5, sss: 0.25, coat: 0.15}, {m: b, x: M(g, S(1.02)), rough: 0.9, sss: 0.3, tex: 2}); }
  for (let i = 0; i < SEG; i++) { const a = (i / SEG) * TAU, k = 0.16 * o * (0.6 + 0.4 * wave(t, 2, i / SEG)); it.push({m: seg, x: M(g, RY(-a), T(k, 0.05 * o, 0), S(1.07)), rough: 0.35, sss: 0.9, coat: 0.35}); }
  it.push({m: small, x: M(T(1.75, -0.55, -1.3), RY(0.6), RZ(0.1 + 0.03 * wave(t, 1)), S(0.78)), tex: 1, rough: 0.5, coat: 0.15}, {m: small, x: M(T(3.05, -0.62, -0.35), RY(2.6), RZ(-0.16 + 0.03 * wave(t, 1, 0.4)), S(0.68)), tex: 1, rough: 0.5, coat: 0.15});
  return {eye: [0, 2.3, 9.2] as V, at: [0.35, -0.2, 0] as V, fov: 27, light: [-0.6, 1, 0.55] as V, li: 1.45, sky: '#fff2df', gnd: '#f0a060', amb: 0.7, floor: -1.09, fs: 0.42, sr: 4, ao: [[-1.45, 0, 1.5, 0.4], [1.75, -1.3, 0.8, 0.5], [3.05, -0.35, 0.7, 0.5]] as never, items: it};
};
void ZT;
export const X0605MandarinPeel: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg,#ffd9a8 0%,#ffc98d 58%,#ffb877 72%,#ffcf9a 100%)'}}>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 30% 40%,rgba(255,250,235,.75),rgba(255,250,235,0) 42%)'}} />
    <GL draw={draw} tex="if(id==1){float k=ns(p*34.);n=normalize(n+.22*vec3(ns(p*34.+3.)-.5,ns(p*34.+7.)-.5,ns(p*34.+11.)-.5));c*=.9+.16*k;}if(id==2){c*=.9+.16*fbm(p*9.);}" /><Grain o={0.05} />
  </AbsoluteFill>
);
