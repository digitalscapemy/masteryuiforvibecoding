import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU} from '../lib';
import {ball, GL, Item, lin, M, merge, mixV, rbox, RX, RY, RZ, S, surf, T, torus, V} from './k13gl';
import {fr, Grain, ring, Vig} from './k13';
const R = 0.52, F = ball(32, 22, (_u, v) => mixV(lin('#8fae2c'), lin('#c9c83c'), v), (_u, v) => (1 - 0.12 * v) * (1 + 0.24 * Math.exp(-(((v - 1) / 0.2) ** 2))) - 0.05 * Math.exp(-((v / 0.05) ** 2)));
const band = (rx: number) => surf(64, 2, (u, v) => { const a = u * TAU, k = 1.03 + 0.06 * (rx ? 0 : Math.max(0, Math.sin(a) - 0.9)); return [Math.cos(a) * k, (v - 0.5) * 0.17, Math.sin(a) * k]; });
const LF = surf(6, 10, (u, v) => { const a = u * 2 - 1, w = Math.sin(v * Math.PI) ** 0.7 * 0.3; return [a * w, v, Math.abs(a) * 0.1]; }, () => lin('#2f7a2e'));
const BOW = merge([[torus(0.22, 0.05, 20, 6), M(T(-0.22, 0.06, 0), RZ(0.3), S(1, 0.5, 0.8), RX(1.57))], [torus(0.22, 0.05, 20, 6), M(T(0.22, 0.06, 0), RZ(-0.3), S(1, 0.5, 0.8), RX(1.57))], [ball(12, 8), S(0.09)]] as never);
const POM = merge([[F, S(1)], [band(1), RX(Math.PI / 2)], [band(1), RZ(Math.PI / 2)]].map(([m, x], i) => [m, x, i ? lin('#d3121f') : lin('#ffffff')]).concat([[BOW, M(T(0, 1.1, 0), S(1.5)), lin('#d3121f')], [LF, M(T(0, 1.05, 0), RZ(-1), S(0.8))], [LF, M(T(0, 1.05, 0), RZ(1.1), S(0.7))]] as never) as never);
/** tiga landai: [x0,y0]->[x1,y1] */
const RMP: [number, number, number, number][] = [[-8.2, 2.86, 2.9, 1.55], [3.9, 0.45, -2.9, -0.35], [-3.9, -1.55, 8.6, -2.66]];
const SEGS: {l: number; f: (s: number) => [number, number]}[] = [];
RMP.forEach(([a, b, c, d], i) => { const l = Math.hypot(c - a, d - b); SEGS.push({l, f: (s) => [a + (c - a) * s, b + (d - b) * s]}); const n = RMP[i + 1]; if (n) { const e = Math.sign(c - a), L = 1.9, X = c + e * 0.55, s1 = (X - n[0]) / (n[2] - n[0]), Y = n[1] + (n[3] - n[1]) * s1; SEGS.push({l: L, f: (s) => [c + (X - c) * s * (2 - s), d + (Y - d) * s * s]}); n[0] = X; n[1] = Y; } });
const TOT = SEGS.reduce((s, q) => s + q.l, 0), at = (s: number) => { let q = s * TOT; for (const g of SEGS) { if (q <= g.l) return g.f(q / g.l); q -= g.l; } return SEGS[SEGS.length - 1].f(1); };
const shelf = (x0: number, y0: number, x1: number, y1: number) => { const l = Math.hypot(x1 - x0, y1 - y0) / 2; return {m: merge([[rbox(l, 0.07, 0.72, 0.05), T(0)], [rbox(l, 0.1, 0.05, 0.03), T(0, 0.12, 0.74)], [rbox(l, 0.1, 0.05, 0.03), T(0, 0.12, -0.74)]] as never), x: M(T((x0 + x1) / 2, (y0 + y1) / 2 - R - 0.07, 0), RZ(Math.atan2(y1 - y0, x1 - x0)))}; };
const SH = [[-9, 2.95, 2.9, 1.55], [4.15, 0.48, -2.9, -0.35], [-4.15, -1.53, 9.5, -2.74]].map((q) => shelf(...(q as [number, number, number, number])));
const POST = rbox(0.09, 5, 0.09, 0.03), N = 12;
const draw = (t: number) => {
  const it: Item[] = SH.map((s) => ({...s, c: '#b47a45', rough: 0.55, tex: 1, coat: 0.15}));
  for (const x of [-4.5, 0.2, 4.6]) for (const z of [-0.85, 0.85]) if (z < 0 || x !== 0.2) it.push({m: POST, x: T(x, 0, z), c: '#8f1f1f', rough: 0.45, coat: 0.3});
  for (let i = 0; i < N; i++) { const s = fr((i + t * 3) / N), [x, y] = at(s), d = s * TOT, a1 = SEGS[0].l + 0.95, a2 = a1 + SEGS[1].l + SEGS[2].l, rot = d < a1 ? -d : d < a2 ? d - 2 * a1 : 2 * a2 - 2 * a1 - d; it.push({m: POM, x: M(T(x, y, 0), RZ(rot / R), RY(i * 0), S(R)), rough: 0.42, coat: 0.2, sss: 0.2, tex: 2}); }
  return {eye: [1.6, 1.3, 15] as V, at: [0, 0, 0] as V, fov: 25, light: [-0.4, 0.9, 0.75] as V, li: 1.5, sky: '#ffeede', gnd: '#7c3b22', amb: 0.6, sr: 7.5, items: it};
};
export const X0606PomeloRoll: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(200deg,#a51a22,#7c0f18 60%,#5a0910)'}}>
    <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(90deg,rgba(0,0,0,.16) 0 3px,transparent 3px 192px)'}} /><AbsoluteFill style={{background: 'radial-gradient(circle at 74% 12%,rgba(255,190,120,.35),transparent 48%)'}} />
    <GL draw={draw} tex="if(id==1){float g=fbm(vec3(p.x*.9,p.y*14.,p.z*9.));c*=.72+.62*g;}if(id==2){if(c.r<c.g*1.8){float k=ns(p*26.);c*=.9+.18*k;n=normalize(n+.12*(vec3(k,ns(p*26.+5.),ns(p*26.+9.))-.5));}else{r=.35;}}" /><Grain o={0.05} /><Vig o={0.35} />
  </AbsoluteFill>
);
void ring;
