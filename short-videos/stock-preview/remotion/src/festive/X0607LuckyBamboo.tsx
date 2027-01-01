import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {along, GL, Item, lathe, lin, M, merge, mixV, rbox, RX, RY, RZ, S, smooth, surf, T, torus, tube, V} from './k13gl';
import {Grain, ring, rnd, Vig} from './k13';
const r = rnd(6), TIER = [{n: 20, R: 1.0, h: 1.35}, {n: 15, R: 0.68, h: 2.35}, {n: 10, R: 0.36, h: 3.35}];
const stalk = (h: number, tw: number, R: number) => tube((s) => { const a = tw * s; return [Math.cos(a) * R, s * h, Math.sin(a) * R]; }, (s) => 0.1 * (1 + 0.16 * Math.exp(-(((s * h * 3.2) % 1 - 0.5) ** 2) * 160)), 90, 12, (_u, v) => mixV(lin('#3d8a2f'), lin('#8fc64a'), 0.5 + 0.5 * Math.sin(v * h * 3.2 * TAU)));
const ST = TIER.map((q) => { const s = stalk(q.h, 0.85, q.R); return merge(ring(q.n).map((i) => [s, RY((i / q.n) * TAU)] as never)); });
const leaf = surf(6, 14, (u, v) => { const a = u * 2 - 1, w = Math.sin(Math.min(1, v * 0.93 + 0.07) * Math.PI) ** 0.8 * 0.1; return [a * w, v * 0.85 - v * v * 0.25, Math.abs(a) * 0.04 + 0.42 * v * v]; }, (u, v) => mixV(lin('#2d7a2c'), lin('#a4d65a'), 0.6 * v + 0.35 * Math.abs(u - 0.5)));
const LV = TIER.map((q) => merge(ring(q.n).flatMap((i) => ring(5).map((k) => { const a = (i / q.n) * TAU + 0.85; return [leaf, M(along([Math.cos(a) * q.R, q.h, Math.sin(a) * q.R], [Math.cos(a) * 0.35 + r(-0.25, 0.25), 1, -Math.sin(a) * 0 + Math.sin(a) * 0.35 + r(-0.25, 0.25)], r(TAU) + k), S(r(0.5, 0.85)))] as never; }))));
const bands = merge([[torus(1.13, 0.045, 80, 8), M(T(0, 0.72, 0), S(1, 2.6, 1))], [torus(0.81, 0.045, 80, 8), M(T(0, 1.72, 0), S(1, 2.6, 1))], [torus(0.49, 0.045, 80, 8), M(T(0, 2.74, 0), S(1, 2.6, 1))]] as never);
const gold = merge([0.72, 1.72, 2.74].flatMap((y, i) => [-1, 1].map((k) => [torus([1.15, 0.83, 0.51][i], 0.018, 80, 6), T(0, y + k * 0.14, 0)] as never)));
const bow = merge([[torus(0.24, 0.06, 30, 10), M(T(-0.23, 0.04, 0), RZ(0.35), S(1, 0.55, 0.8), RX(1.57))], [torus(0.24, 0.06, 30, 10), M(T(0.23, 0.04, 0), RZ(-0.35), S(1, 0.55, 0.8), RX(1.57))], [rbox(0.07, 0.3, 0.02, 0.015), M(T(-0.14, -0.3, 0), RZ(-0.25))], [rbox(0.07, 0.3, 0.02, 0.015), M(T(0.14, -0.3, 0), RZ(0.25))], [rbox(0.09, 0.09, 0.07, 0.04), T(0)]] as never);
const POT = lathe(smooth([[0, -1.1], [0.7, -1.1], [0.85, -1.05], [1.3, -0.6], [1.45, -0.1], [1.36, 0.16], [1.4, 0.24], [1.3, 0.24], [1.25, 0.05], [0, 0.05]], 10), 96);
const FEET = merge(ring(3).map((i) => [rbox(0.16, 0.12, 0.16, 0.08), M(RY(i * TAU / 3), T(0.72, -1.15, 0))] as never));
const draw = (t: number) => { const g = RY(TAU * t); const it: Item[] = [{m: POT, x: g, c: '#b5101c', rough: 0.15, coat: 1, tex: 1}, {m: FEET, x: g, c: '#e8b64a', metal: 1, rough: 0.25}, {m: bands, x: g, c: '#d4101c', rough: 0.4}, {m: gold, x: g, c: '#f0bf55', metal: 1, rough: 0.2}];
  ST.forEach((m, i) => it.push({m, x: g, rough: 0.25, coat: 0.5, sss: 0.15}, {m: LV[i], x: M(g, T(0), RZ(0.012 * wave(t, 2, i * 0.3)), RX(0.012 * wave(t, 3, i * 0.2))), rough: 0.35, sss: 0.45}));
  [0, 1, 2].forEach((i) => it.push({m: bow, x: M(g, RY(i * 2.1), T(0, [0.72, 1.72, 2.74][i], [1.22, 0.9, 0.58][i]), S([1.1, 0.9, 0.75][i])), c: '#e0141e', rough: 0.35}));
  return {eye: [0, 2.9, 12] as V, at: [1.75, 1.32, 0] as V, fov: 27, light: [0.65, 0.9, 0.7] as V, li: 1.55, sky: '#eafff0', gnd: '#1e4a35', amb: 0.55, floor: -1.25, fs: 0.5, sr: 4.6, ao: [[0, 0, 1.5, 0.55]] as never, items: it}; };
export const X0607LuckyBamboo: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg,#0f5a45 0%,#0b4736 64%,#08352a 70%,#0e4f3c 100%)'}}>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 31% 42%,rgba(190,255,200,.34),transparent 40%)'}} /><svg viewBox="0 0 1920 1080" style={{position: 'absolute'}}><circle cx={590} cy={470} r={400} fill="none" stroke="#e7bd5e" strokeWidth={5} /><circle cx={590} cy={470} r={378} fill="none" stroke="#e7bd5e" strokeWidth={1.5} opacity={0.6} /></svg>
    <GL draw={draw} tex="if(id==1){float a=atan(p.z,p.x);vec2 q=vec2(fract(a/6.2832*7.)-.5,(p.y+.42)*1.05);float d=length(q),k=smoothstep(.02,.008,abs(d-.3))+smoothstep(.02,.008,abs(max(abs(q.x),abs(q.y))-.1))*step(d,.3)+smoothstep(.012,.005,abs(p.y-.02))+smoothstep(.012,.005,abs(p.y+.86));k=clamp(k,0.,1.);c=mix(c,vec3(.9,.55,.16),k);m=k;r=mix(r,.25,k);}" /><Grain o={0.05} /><Vig o={0.4} />
  </AbsoluteFill>
);
