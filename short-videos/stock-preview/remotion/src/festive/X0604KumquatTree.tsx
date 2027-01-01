import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {along, ball, GL, lathe, lin, M, merge, mixV, norm, rbox, RX, RY, S, surf, T, torus, tube, V} from './k13gl';
import {Grain, ring, rnd} from './k13';
const r = rnd(12), leaf = surf(4, 8, (u, v) => { const a = u * 2 - 1, w = Math.sin(v * Math.PI) ** 0.75 * 0.13; return [a * w, v * 0.5, Math.abs(a) * 0.05 - v * v * 0.12]; });
const pt = (): [V, V] => { const y = r() ** 0.8, a = r(TAU), R = (1 - y) * 0.92 + 0.22 * Math.sin(y * Math.PI), k = 0.8 + r(0.24); return [[Math.cos(a) * R * k, 1.15 + y * 2.35, Math.sin(a) * R * k], norm([Math.cos(a), 0.5 - 0.4 * y, Math.sin(a)])]; };
const LEAVES = merge(ring(900).map(() => { const [p, d] = pt(), q: V = [p[0] * 0.95, p[1], p[2] * 0.95]; return [leaf, M(along(q, [d[0] + r(-0.6, 0.6), d[1] + r(-0.5, 0.7), d[2] + r(-0.6, 0.6)], r(6)), S(r(0.8, 1.25))), mixV(lin('#1d5a2b'), lin('#57a33c'), r())] as never; }));
const or = ball(18, 12, (_u, v) => mixV(lin('#f07a08'), lin('#ffab1f'), v)), FR = merge(ring(120).map(() => { const [p] = pt(), k = 1.17; return [or, M(T(p[0] * k, p[1], p[2] * k), S(0.155, 0.19, 0.155))] as never; }));
const CORE = lathe([[0, 0.9], [0.85, 1.15], [0.8, 1.7], [0.5, 2.6], [0.1, 3.35], [0, 3.4]], 24);
const TR = merge(ring(4).map((i) => [tube((s) => [Math.sin(s * 5 + i * 1.57) * 0.1, s * 1.3, Math.cos(s * 5 + i * 1.57) * 0.1], () => 0.07, 20, 8), T(0, 0.1, 0)] as never));
const POT = lathe([[0, -0.85], [0.62, -0.85], [0.62, -0.85], [0.66, -0.78], [0.86, 0.1], [0.86, 0.1], [0.98, 0.1], [0.98, 0.1], [0.98, 0.3], [0.98, 0.3], [0.84, 0.3], [0.84, 0.3], [0.84, 0.16], [0.84, 0.16], [0, 0.2]], 64);
const SOIL = lathe([[0.84, 0.18], [0, 0.22]], 32);
const BOW = merge([[torus(0.2, 0.05, 30, 10), M(T(-0.2, 0, 0), RX(1.57), S(1, 0.5, 0.6))], [torus(0.2, 0.05, 30, 10), M(T(0.2, 0, 0), RX(1.57), S(1, 0.5, 0.6))], [ball(12, 8), S(0.08)], [rbox(0.05, 0.28, 0.02, 0.015), M(T(-0.12, -0.3, 0), RY(0.2))], [rbox(0.05, 0.28, 0.02, 0.015), T(0.12, -0.3, 0)]] as never);
const disc = (R: number, h: number) => lathe([[0, 0], [R, 0], [R, 0], [R, h - 0.04], [R - 0.04, h], [R - 0.04, h], [0, h]], 96);
const D1 = disc(2.3, 0.28), D2 = disc(1.7, 0.28), TG = merge(ring(7).map((i) => { const a = (i / 7) * TAU; return [or, M(T(Math.cos(a) * 1.98, 0.48, Math.sin(a) * 1.98), S(0.2))] as never; }));
const draw = (t: number) => { const g = RY(TAU * t), w = RX(0.012 * wave(t, 2)); return {ortho: 3.25, eye: [6, 5.4, 6] as V, at: [-1.05, 0.75, 1.05] as V, light: [0.15, 1, 0.75] as V, li: 1.5, sky: '#ffe9d6', gnd: '#a01a1a', amb: 0.6, floor: -1.42, fs: 0.35, sr: 5, ao: [[0, 0, 2.9, 0.35]] as never, items: [
  {m: D1, x: T(0, -1.42, 0), c: '#c8161d', rough: 0.35, coat: 0.4}, {m: D2, x: T(0, -1.14, 0), c: '#e6b04a', rough: 0.25, metal: 0.8}, {m: TG, x: M(T(0, -1.42, 0), RY(-TAU * t)), rough: 0.4, coat: 0.3},
  {m: POT, x: M(g, T(0, 0, 0)), c: '#e9eef2', rough: 0.15, coat: 0.9, tex: 1}, {m: SOIL, x: g, c: '#4a2f1e', rough: 1}, {m: TR, x: g, c: '#8a5a34', rough: 0.8}, {m: CORE, x: M(g, w), c: '#123d1e', rough: 1}, {m: LEAVES, x: M(g, w), rough: 0.45, sss: 0.35}, {m: FR, x: M(g, w), rough: 0.3, coat: 0.5}, ...ring(4).map((i) => ({m: BOW, x: M(g, RY(i * TAU / 4), T(0, 1.02, 0.98), RX(-0.2)), c: '#e0141e', rough: 0.4}))]}; };
const s = rnd(5), DOT = ring(9).map((i) => [i, s()]);
export const X0604KumquatTree: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(160deg,#f6c98f,#ee9e6a 60%,#dd7a55)'}}>
    <AbsoluteFill>{DOT.map(([i]) => <div key={i} style={{position: 'absolute', left: 1240 - (200 + i * 130), top: 560 - (200 + i * 130), width: 2 * (200 + i * 130), height: 2 * (200 + i * 130), borderRadius: '50%', border: '2px solid rgba(255,246,224,.28)'}} />)}</AbsoluteFill>
    <GL draw={draw} tex="if(id==1){float a=atan(p.z,p.x)*8.;float k=smoothstep(.05,.03,abs(p.y+.35-.09*sin(a)))+smoothstep(.05,.03,abs(p.y+.35+.09*sin(a)));if(p.y<.08&&p.y>-.7)c=mix(c,vec3(.02,.13,.45),clamp(k,0.,1.));if(p.y>.1)c=vec3(.02,.13,.45);}" /><Grain o={0.04} />
  </AbsoluteFill>
);
