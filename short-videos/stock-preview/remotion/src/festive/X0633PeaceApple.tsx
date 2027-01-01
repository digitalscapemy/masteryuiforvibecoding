import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {ball, GL, Item, lathe, lin, M, RX, RY, RZ, S, surf, T, tube, V} from './k13gl';
import {ring, rnd, Vig} from './k13';
const ap = lathe(ring(33).map((i) => { const a = (i / 32) * Math.PI, R = 1 + 0.1 * Math.cos(a) * -1; const r0 = Math.sin(a) * R * (1.02 + 0.06 * Math.cos(a)), y = -Math.cos(a) * 0.92 - 0.3 * Math.exp(-((Math.sin(a) / 0.3) ** 2)) * -Math.cos(a) * 1; return [Math.max(0, r0), y] as [number, number]; }), 64, undefined, (u, v) => 1 + 0.03 * Math.cos(u * TAU * 5) * (1 - v));
const stem = tube((s) => [0.14 * s * s, 0.5 + s * 0.75, 0], (s) => 0.035 + 0.03 * s * s, 12, 8), leaf = surf(8, 14, (u, v) => { const a = u * 2 - 1, w = Math.sin(v * Math.PI) ** 0.75 * 0.27; return [a * w, v * 1.15, Math.abs(a) * 0.1 - v * v * 0.25]; });
const flake = surf(4, 4, (u, v) => { const a = u * TAU, k = v * (1 + 0.35 * Math.sin(a * 2 + 1)); return [Math.cos(a) * k, 0.25 * Math.sin(a * 3) * v, Math.sin(a) * k]; });
const r = rnd(62), FK = ring(130).map(() => ({a: r(TAU), R: r(1.5, 4.6), y: r(-1.4, 2.8), s: r(0.02, 0.075), p: r(), k: r() > 0.5 ? 1 : 2, e: r(0.4, 1.2)}));
const draw = (t: number) => { const g = RY(TAU * t), it: Item[] = [{m: ap, x: M(T(0, 0.05, 0), g, S(1.45)), c: '#b30a14', rough: 0.14, coat: 1, tex: 1}, {m: stem, x: M(T(0, 0.05, 0), g, S(1.45)), c: '#3b2415', rough: 0.6}, {m: leaf, x: M(T(0, 0.05, 0), g, T(0.05, 1.5, 0), RZ(-1.15), S(1.2)), c: '#e9b04a', metal: 1, rough: 0.28}];
  for (const f of FK) { const a = f.a + TAU * t * f.k, y = f.y + 0.3 * wave(t, 1, f.p); it.push({m: flake, x: M(T(Math.cos(a) * f.R, y, Math.sin(a) * f.R * 0.8), RY(TAU * t * 2 + f.a), RX(f.e * 3 + TAU * t), S(f.s)), c: '#f3c25a', metal: 1, rough: 0.22, em: 0.15, noShadow: f.R > 2.5}); }
  it.push({m: ap, x: M(T(0, -2.79, 0), S(1.45, -1.45, 1.45), g), c: '#4a0408', rough: 0.3, tex: 1, a: 0.3, noShadow: true});
  return {eye: [0, 1.3, 9.4] as V, at: [-1.65, 0.35, 0] as V, fov: 27, light: [0.5, 0.9, 0.7] as V, li: 1.7, lc: '#ffe9cf', sky: '#ffcfa0', gnd: '#2a0608', amb: 0.35, rim: 0.4, sr: 4.5, items: it}; };
void ball; void lin;
export const X0633PeaceApple: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg,#14090a 0%,#1f0a0c 62%,#0b0506 64%,#1a0a0b 100%)'}}><AbsoluteFill style={{background: 'radial-gradient(ellipse at 66% 48%,rgba(190,40,30,.55),transparent 42%)'}} />
    <GL draw={draw} tex={`if(id==1){float a=atan(p.z,p.x);vec3 q=p*vec3(3.,3.,3.);float cr=fbm(q*1.2);float fl=0.;for(int k=0;k<6;k++){float fa=float(k)*1.047+.3*float(k%2),fy=float(k%2)*.62-.28;vec2 d=vec2(mod(a-fa+3.1416,6.2832)-3.1416,(p.y-fy)*1.05);float R=length(d),th=atan(d.y,d.x);fl=max(fl,smoothstep(.02,-.01,R-.2*(.72+.28*abs(cos(th*2.5)))));fl*=1.-smoothstep(.012,.0,abs(R-.07))*.9;}float br=smoothstep(.05,.03,abs(p.y-.05-.25*sin(a*3.)))*step(.2,ns(q*2.));float g=max(fl,br);g=max(g,smoothstep(.62,.66,cr+.28*smoothstep(-.3,-1.,p.y)));g=max(g,smoothstep(.985,1.,ns(p*60.)));c=mix(c,vec3(.93,.56,.15),g);m=g;r=mix(r,.3+.15*ns(p*30.),g);n=normalize(n+g*.25*(vec3(ns(p*22.),ns(p*22.+4.),ns(p*22.+8.))-.5));}`} /><Vig o={0.5} /></AbsoluteFill>
);
