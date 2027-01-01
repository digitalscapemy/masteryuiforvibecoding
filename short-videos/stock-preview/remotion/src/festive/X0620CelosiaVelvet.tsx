import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {GL, Item, lin, M, mixV, RX, RY, RZ, S, surf, T, tube, V} from './k13gl';
import {Grain, ring, rnd, Vig} from './k13';
/** jambul berkerut: tepi atas kipas berlipat makin kuat */
const crest = (t: number, sd: number, sp: number) => surf(170, 9, (u, v) => { const a = (u - 0.5) * sp, k = v ** 1.5, R = 0.5 + v * 1.25 + 0.07 * k * Math.sin(u * 40 + sd), z = k * (0.34 * Math.sin(u * 46 + sd + 0.5 * wave(t, 1, u * 2)) + 0.17 * Math.sin(u * 91 + sd * 2 + 0.6 * wave(t, 1, u * 3 + 0.3))) + 0.05 * v * wave(t, 1, u), x = k * 0.1 * Math.sin(u * 70 + sd); return [Math.sin(a) * R + x, Math.cos(a) * R * 0.95 - 0.4, z]; }, (u, v) => mixV(mixV(lin('#5b0636'), lin('#c20f5b'), Math.min(1, v * 1.5)), lin('#ff5a92'), Math.max(0, v - 0.72) * 2.6), true);
const stem = tube((s) => [0.1 * Math.sin(s * 3), -s * 2.6, 0], (s) => 0.17 - 0.06 * s, 20, 14, () => lin('#8c2a4c'));
const leaf = surf(8, 16, (u, v) => { const a = u * 2 - 1, w = Math.sin(v * Math.PI) ** 0.8 * 0.27; return [a * w, v * 1.5, Math.abs(a) * 0.1 - v * v * 0.4]; }, (u) => mixV(lin('#1d4d2a'), lin('#5aa049'), Math.abs(u - 0.5) * 1.6));
const r = rnd(3), HD = [{x: 0, y: 0, z: 0, s: 1.5, a: 0, sd: 0}, {x: -2.35, y: -0.75, z: -0.9, s: 1.15, a: 0.5, sd: 2}, {x: 2.4, y: -0.65, z: -0.8, s: 1.2, a: -0.5, sd: 5}, {x: -4.3, y: -1.2, z: -0.3, s: 1.05, a: 0.2, sd: 7}, {x: 4.4, y: -1.25, z: -0.2, s: 1.08, a: -0.25, sd: 9}], LV = HD.flatMap((h, k) => ring(4).map((i) => ({k, a: i * 1.6 + r(0.6), y: -0.9 - 0.34 * i})));
const draw = (t: number) => { const it: Item[] = []; const X = HD.map((h) => M(T(h.x, h.y - 0.35, h.z), RZ(0.05 * wave(t, 1, h.sd * 0.11)), RY(h.a + 0.08 * wave(t, 1, h.sd * 0.2)), S(h.s)));
  HD.forEach((h, i) => it.push({m: crest(t, h.sd, 2.9), x: X[i], rough: 0.95, sss: 0.55, tex: 1}, {m: stem, x: X[i], rough: 0.6}, ...(i > 2 ? [] : [{m: crest(t, h.sd + 1.7, 2.3), x: M(X[i], T(0, -0.16, 0.24), RX(0.2), S(0.86)), rough: 0.95, sss: 0.55, tex: 1}, {m: crest(t, h.sd + 3.1, 2.5), x: M(X[i], T(0, -0.1, -0.24), RX(-0.2), S(0.92)), rough: 0.95, sss: 0.55, tex: 1}])));
  for (const l of LV) it.push({m: leaf, x: M(X[l.k], T(0, l.y, 0), RY(l.a), RX(1.05 + 0.05 * wave(t, 1, l.a)), S(0.8)), rough: 0.5, sss: 0.3});
  return {eye: [0, 1.1, 9.6] as V, at: [0, 0.75, 0] as V, fov: 27, light: [-0.5, 0.95, 0.7] as V, li: 1.5, sky: '#ffcbe6', gnd: '#3a0a3c', amb: 0.5, rim: 0.9, sr: 6.5, items: it}; };
export const X0620CelosiaVelvet: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg,#3b1550 0%,#4b1a5e 45%,#2a0c3a 100%)'}}><AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 30%,rgba(255,170,90,.28),transparent 55%)'}} />
    <GL draw={draw} tex="if(id==1){float k=ns(p*80.);c*=.62+.72*k;n=normalize(n+.6*vec3(k-.5,ns(p*70.+9.)-.5,.5-k));}" /><Grain o={0.05} /><Vig o={0.45} c="16,2,26" /></AbsoluteFill>
);
