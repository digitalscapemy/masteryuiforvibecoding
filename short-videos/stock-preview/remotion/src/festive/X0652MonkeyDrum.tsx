import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {GL, Item, lathe, lin, M, merge, RX, RY, RZ, S, sm, T, torus, V, ball} from './k13gl';
import {B, chain, limb, MH3} from './k14';
import {fr, Grain, ring, Vig} from './k13';
const DR = merge([[lathe([[0.86, -0.62], [1.02, -0.3], [1.06, 0], [1.02, 0.3], [0.86, 0.62]], 48), S(1), lin('#c4141e')], [lathe([[0, 0.64], [0.84, 0.64], [0.9, 0.6]], 48), S(1), lin('#f6e6c4')], [torus(0.88, 0.05, 48, 8), T(0, 0.6, 0), lin('#e2aa3c')], [torus(0.88, 0.05, 48, 8), T(0, -0.6, 0), lin('#e2aa3c')], ...ring(18).map((i) => [ball(8, 6), M(RY(i * TAU / 18), T(0.95, 0.47, 0), S(0.055)), lin('#f0c04c')]), ...ring(4).map((i) => [torus(0.16, 0.035, 20, 6), M(RY(i * TAU / 4 + 0.4), T(1.08, 0, 0), RZ(1.57)), lin('#f0c04c')])] as never);
const STG = lathe([[0, 0], [3.4, 0], [3.4, 0], [3.4, -0.3], [3.4, -0.3], [3.7, -0.3], [3.7, -0.3], [3.7, -0.7]], 80), F = '#9a5226', FC = '#f4c792';
/** ketukan: 0 atas .. 1 mengena */
const hit = (t: number, k: number) => { const q = fr(t * 10 + k * 0.5); return q < 0.3 ? sm(0, 0.3, q) ** 2 : 1 - sm(0.3, 1, q) ** 0.8; };
const draw = (t: number) => { const a = hit(t, 0), b = hit(t, 1), bob = -0.05 * (a + b), X = M(T(1.55, 0, 0), RY(-0.28)), it: Item[] = [{m: STG, x: T(1.55, -1.35, 0), c: '#8f1820', rough: 0.6}, {m: torus(3.4, 0.06, 80, 8), x: T(1.55, -1.36, 0), c: '#e2aa3c', metal: 0.8, rough: 0.3}];
  const U = M(X, T(0, bob, -0.55)), o = {tex: 1, rough: 0.8, sss: 0.15};
  it.push({m: DR, x: M(X, T(0, -0.72, 0.95), S(1 + 0.02 * (a + b), 1 - 0.03 * (a + b), 1 + 0.02 * (a + b))), rough: 0.4, coat: 0.3});
  it.push(B(U, [0, -0.3, 0], [0.8, 0.95, 0.7], F, o), B(U, [0, -0.28, 0.32], [0.56, 0.72, 0.46], FC, o), B(U, [0, 0.42, 0.02], [0.72, 0.2, 0.62], '#d2141e', {...o, rough: 0.6}));
  for (const s of [-1, 1]) { it.push(...limb(U, [s * 0.55, -0.9, 0.2], [s * 1.15, -0.75, 0.75], 0.25, F, o), ...limb(U, [s * 1.15, -0.75, 0.75], [s * 1.2, -1.2, 0.95], 0.21, F, o), B(U, [s * 1.22, -1.24, 1.12], [0.25, 0.14, 0.38], FC, o)); const h = s < 0 ? a : b, el: V = [s * 1.25, 0.1 + 0.35 * (1 - h), 0.45], hd: V = [s * (0.95 - 0.2 * h), 0.85 - 0.72 * h + 0.1, 1.05], tp: V = [s * (0.55 - 0.15 * h), 1.25 - 1.3 * h + 0.06, 1.5]; it.push(...limb(U, [s * 0.68, 0.25, 0.05], el, 0.2, F, o), ...limb(U, el, hd, 0.18, F, o), B(U, hd, 0.23, FC, o), ...limb(U, [hd[0] * 1.15, hd[1] + 0.05, hd[2] - 0.3], tp, 0.055, '#e8c07a', {rough: 0.5}), B(U, tp, 0.14, '#d2141e', {rough: 0.5, coat: 0.3})); }
  it.push(...chain(U, ring(12).map((i) => { const q = i / 11; return [0.5 + Math.sin(q * 3.4) * 0.95, -0.9 + q * 2.1, -0.75 - 0.3 * Math.sin(q * 3) + 0.1 * wave(t, 2, q * 0.5)] as V; }), (s) => 0.14 - 0.05 * s, F, o));
  const Hd = M(U, T(0, 1.18 + 0.03 * wave(t, 5), 0.12), RZ(0.13 * wave(t, 5, 0.25)), RX(0.1 + 0.07 * (a + b)), S(0.92)); it.push(...MH3(Hd, F, FC, o, {eye: fr(t * 2 + 0.3) < 0.04 ? 0.05 : 1, mouth: 0.5 + 0.5 * Math.max(a, b)}), {m: torus(0.98, 0.1, 40, 8), x: M(Hd, T(0, 0.48, -0.04), RX(-0.12), S(0.93, 1.3, 0.88)), c: '#d2141e', rough: 0.5});
  return {eye: [0, 2.1, 11.2] as V, at: [0.45, 0.25, 0] as V, fov: 27, light: [-0.55, 1, 0.75] as V, li: 1.5, sky: '#fff0dc', gnd: '#8a2a1e', amb: 0.6, floor: -2.05, fs: 0.3, sr: 5, items: it}; };
export const X0652MonkeyDrum: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg,#f2a24a 0%,#f6bd6a 60%,#e58a3a 100%)'}}><svg viewBox="0 0 1920 1080" style={{position: 'absolute'}}>{ring(5).map((i) => <circle key={i} cx={1290} cy={500} r={330 + i * 130} fill="#fff3d0" opacity={0.13} />)}</svg><GL draw={draw} tex="if(id==1){float k=fbm(p*7.);n=normalize(n+.35*(vec3(ns(p*6.),ns(p*6.+5.),ns(p*6.+9.))-.5)*.5);c*=.86+.3*k;}" /><Grain o={0.05} /><Vig o={0.25} c="120,40,10" /></AbsoluteFill>
);
