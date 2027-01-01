import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {ball, GL, Item, lin, M, merge, mix, mixV, RX, RY, RZ, S, sm, surf, T, V} from './k13gl';
import {Cv, fr, Grain, hold, ring, rnd} from './k13';
const SHN = 9;
/** seludang rebung: kon separuh terbungkus */
const sheath = surf(14, 12, (u, v) => { const a = (u - 0.5) * 3.9, R = (1 - v) ** 0.72 * 0.5 + 0.02; return [Math.sin(a) * R, v * 1.25, Math.cos(a) * R + 0.02 * v]; }, (u, v) => mixV(mixV(lin('#c98d4e'), lin('#5b341f'), v), lin('#e8c98a'), Math.max(0, 0.25 - v) * 2 + 0.18 * Math.abs(Math.sin(u * 30))));
const tip = surf(5, 6, (u, v) => { const a = u * 2 - 1; return [a * 0.06 * (1 - v), v * 0.34, 0.2 * v * v]; }, () => lin('#6fa043'));
const core = merge([[surf(20, 12, (u, v) => { const a = u * TAU, R = 0.46 * (1 - v) ** 0.8; return [Math.cos(a) * R, v * 2.5, Math.sin(a) * R]; }, (_u, v) => mixV(lin('#e9dfae'), lin('#9fbf58'), v)), S(1)]] as never);
const r = rnd(44), snow = surf(64, 40, (u, v) => { const x = (u - 0.5) * 17, z = (v - 0.62) * 13, d = (c: number, e: number) => Math.exp(-((x - c) ** 2 + (z - e) ** 2) / 0.55); return [x, 0.16 * Math.sin(x * 0.9 + 1) * Math.cos(z * 0.8) + 0.07 * Math.sin(x * 2.3 + z * 1.7) + 0.22 * d(-1.5, 0.2) + 0.17 * d(-0.1, 0.9) + 0.14 * d(-2.75, 0.95), z]; });
const CH = ring(26).map(() => ({a: r(TAU), v: r(0.4, 0.95), s: r(0.05, 0.14), p: r()})), ck = ball(6, 5), stone = ball(18, 12, undefined, (u, v) => 1 + 0.1 * Math.sin(u * 19) * Math.sin(v * 9));
const SHT = [{x: -1.5, z: 0.2, s: 1.15, d: 0.05, a: 0.3}, {x: -0.1, z: 0.9, s: 0.78, d: 0.16, a: 1.4}, {x: -2.75, z: 0.95, s: 0.62, d: 0.24, a: 2.6}];
const draw = (t: number) => { const it: Item[] = [{m: snow, c: '#eef4fb', rough: 0.85, sss: 0.4, tex: 1}, {m: stone, x: M(T(1.7, 0.0, -1.2), RY(0.6), S(0.95, 0.5, 0.7)), c: '#65717a', rough: 0.8, tex: 2}, {m: stone, x: M(T(1.72, 0.3, -1.22), RY(0.6), S(0.8, 0.26, 0.6)), c: '#f3f8fd', rough: 0.9}];
  for (const q of SHT) { const g = hold(t, q.d, q.d + 0.42, 0.78, 0.97), up = mix(-2.35, 0, g) * q.s, X = M(T(q.x, up + 0.05, q.z), RY(q.a), RZ(0.03 * wave(t, 1, q.a)), S(q.s)); it.push({m: core, x: X, rough: 0.6, sss: 0.4}); for (let i = 0; i < SHN; i++) { const k = i / SHN, op = sm(0.45 + k * 0.5, 1.15 + k * 0.5, g * 1.5) * (1 - k) * 0.5, s = 1.08 - 0.62 * k; it.push({m: sheath, x: M(X, T(0, k * 1.68, 0), RY(i * 2.55), T(0, 0, 0), RX(op), S(s, s * 0.95, s)), rough: 0.7, sss: 0.25, tex: 3}, {m: tip, x: M(X, T(0, k * 1.68, 0), RY(i * 2.55), RX(op), T(0, 1.14 * s, 0.03), RX(0.3 + op), S(0.8 * s + 0.2)), sss: 0.5}); }
    const brk = sm(0.12, 0.3, g) * (1 - sm(0.9, 1, t) * 0); for (const c of CH) { const R = (0.48 + c.v * 0.5 * brk) * q.s, h = 0.16 + Math.sin(Math.min(1, brk) * Math.PI) * c.v * 0.5; it.push({m: ck, x: M(T(q.x + Math.cos(c.a) * R, h * q.s + 0.02, q.z + Math.sin(c.a) * R), RY(c.a * 3), S(c.s * q.s * 1.3, c.s * q.s, c.s * q.s * 1.1)), c: '#f4f9ff', rough: 0.9, sss: 0.4}); } }
  return {eye: [0, 2.5, 10] as V, at: [0.3, 1.05, 0] as V, fov: 28, light: [-0.75, 0.75, 0.25] as V, li: 1.5, sky: '#d8e8ff', gnd: '#8fa6c0', amb: 0.55, sr: 5.5, items: it}; };
const SN = ring(130).map(() => ({x: r(-100, 1960), p: r(), s: r(1.5, 6.5), w: r(20, 80), k: 1 + Math.floor(r(2))}));
export const X0632BambooShoot: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg,#6f8fae 0%,#a9c0d2 45%,#dfe7ea 70%)'}}><svg viewBox="0 0 1920 1080" style={{position: 'absolute'}}>{ring(15).map((i) => { const x = 60 + i * 133 + ((i * 47) % 60), w = 16 + ((i * 7) % 16); return <g key={i} opacity={0.5}><rect x={x} width={w} height={700} fill={i % 2 ? '#7d9c8c' : '#8eab99'} />{ring(6).map((j) => <rect key={j} x={x - 2} y={((i * 61) % 110) + j * 120} width={w + 4} height={5} fill="#dfe9dd" />)}</g>; })}</svg>
    <GL draw={draw} tex="if(id==1){float s=step(.93,ns(p*90.));c+=s*.25;c*=.95+.08*fbm(p*3.);}if(id==2)c*=.7+.6*fbm(p*4.);if(id==3){c*=.8+.35*ns(vec3(atan(p.x,p.z)*30.,p.y*2.,0.));}" />
    <Cv draw={(c, t) => { c.fillStyle = '#fff'; for (const s of SN) { const q = fr(t * s.k + s.p); c.globalAlpha = 0.85; c.beginPath(); c.arc(s.x + s.w * Math.sin(q * TAU), -10 + q * 1100, s.s, 0, TAU); c.fill(); } }} /><Grain o={0.04} /></AbsoluteFill>
);
