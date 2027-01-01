import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, TAU, wave} from '../lib';
import {along, ball, GL, Item, lathe, lin, M, merge, mixV, RX, RY, S, smooth, surf, T, tube, V} from './k13gl';
import {Grain, LG, ring, rnd, Svg} from './k13';
const r = rnd(21), BOWL = lathe(smooth([[0, -0.9], [0.9, -0.9], [1, -0.82], [1.55, -0.45], [1.85, 0.1], [1.93, 0.2], [1.84, 0.18], [1.5, -0.35], [0.6, -0.72], [0, -0.74]], 9), 96);
const PEB = merge(ring(120).map(() => { const a = r(TAU), q = Math.sqrt(r()) * 1.62, s = r(0.1, 0.19); return [ball(12, 8), M(T(Math.cos(a) * q, -0.02 + r(0.1), Math.sin(a) * q), RY(r(6)), S(s * 1.25, s * 0.75, s)), mixV(lin('#e9e2d6'), lin(r() > 0.5 ? '#8b8f95' : '#b58f72'), r())] as never; }));
const BULB = lathe(smooth([[0, -0.3], [0.28, -0.22], [0.34, 0], [0.2, 0.26], [0.1, 0.44], [0.08, 0.5]], 8), 32, (v) => mixV(lin('#7a4a26'), lin('#e8dcc0'), v), (u) => 1 + 0.03 * Math.sin(u * TAU * 12));
const petal = surf(12, 14, (u, v) => { const a = u * 2 - 1, w = Math.sin(Math.min(1, v * 0.96 + 0.05) * Math.PI) ** 0.7 * 0.17; return [a * w, v * 0.44, a * a * 0.05 * v + 0.07 * Math.sin(v * 3)]; }, (u, v) => mixV(lin('#eef3d8'), lin('#ffffff'), v * 1.6 > 1 ? 1 : v * 1.6));
const cup = surf(32, 8, (u, v) => { const a = u * TAU, k = 0.06 + 0.1 * v + 0.012 * Math.sin(a * 9) * v; return [Math.cos(a) * k, Math.sin(a) * k, v * 0.14]; }, (_u, v) => mixV(lin('#f2a313'), lin('#ffcf2e'), v));
const FLO = merge([...ring(6).map((i) => [petal, M(RZ6(i), T(0, 0.04, 0.004 * (i % 2)))] as never), [cup, T(0, 0, 0.02)] as never, [ball(10, 8), M(T(0, 0, 0.05), S(0.045)), lin('#e7b21a')] as never]);
function RZ6(i: number) { const a = (i * TAU) / 6, c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); }
const PL = ring(5).map((i) => ({x: [-0.85, -0.2, 0.45, 0.95, 0.1][i], z: [0.2, 0.55, 0.3, -0.25, -0.6][i]}));
const LV = PL.flatMap((p, k) => ring(6).map((i) => ({p, h: r(1.3, 2.25), a: (i / 6) * TAU + r(0.8), b: r(0.12, 0.6), ph: r(), k})));
const ST = PL.flatMap((p, k) => ring(2).map((i) => ({p, h: 1.75 + 0.42 * ((k * 2 + i) % 4) / 2 + r(0.3), a: r(TAU), b: r(0.08, 0.32), ph: r(), fl: ring(4).map(() => ({a: r(TAU), e: r(0.25, 1.1)}))})));
const leafM = (h: number, a: number, b: number, sw: number) => surf(4, 18, (u, v) => { const q = (u * 2 - 1) * 0.07 * Math.sin(Math.min(1, v * 0.9 + 0.1) * Math.PI) ** 0.4, d = b * v * v * h * 0.55 + sw * v * v, c = Math.cos(a), s = Math.sin(a); return [c * d - s * q, v * h * (1 - 0.14 * b * v), s * d + c * q]; }, (_u, v) => mixV(lin('#dfe8b0'), lin('#2f7a35'), Math.min(1, v * 3)), true);
const WAT = surf(64, 1, (u, v) => [Math.cos(u * TAU) * 1.74 * v, 0.02, Math.sin(u * TAU) * 1.74 * v]);
const draw = (t: number) => {
  const it: Item[] = [{m: BOWL, tex: 1, rough: 0.16, coat: 1, c: '#f6f8fb'}, {m: PEB, rough: 0.35, coat: 0.5}];
  PL.forEach((p, i) => it.push({m: BULB, x: M(T(p.x, 0.16, p.z), RY(i), S(1.05)), rough: 0.5}));
  for (const l of LV) it.push({m: leafM(l.h, l.a, l.b, 0.07 * wave(t, 1, l.ph) + 0.03 * wave(t, 2, l.ph * 3)), x: T(l.p.x, 0.5, l.p.z), sss: 0.5, rough: 0.45});
  for (const s of ST) { const sw = 0.09 * wave(t, 1, s.ph) + 0.03 * wave(t, 3, s.ph), P = (q: number): V => { const d = (s.b * s.h * 0.5 + sw) * q * q; return [s.p.x + Math.cos(s.a) * d, 0.5 + s.h * q, s.p.z + Math.sin(s.a) * d]; }; it.push({m: tube(P, () => 0.035, 12, 7, undefined, true), c: '#5d9a3e', sss: 0.3}); const e = P(1); s.fl.forEach((f, k) => { const d: V = [Math.cos(f.a) * 0.22 * f.e, 0.14 + 0.05 * k, Math.sin(f.a) * 0.2 * f.e + 0.1], q: V = [e[0] + d[0], e[1] + d[1], e[2] + d[2]]; it.push({m: tube((z) => [e[0] + d[0] * z, e[1] + d[1] * z + 0.04 * Math.sin(z * 3), e[2] + d[2] * z], () => 0.014, 5, 5, undefined, true), c: '#7bae4a'}, {m: FLO, x: M(along(q, [d[0] * 1.6 + 0.05 * wave(t, 2, f.a), 0.1 + 0.1 * wave(t, 1, s.ph), d[2] + 0.55]), RX(-Math.PI / 2), RY(0)), rough: 0.55, sss: 0.55}); }); }
  it.push({m: WAT, c: '#9cc6d8', rough: 0.08, a: 0.42, tex: 2, coat: 1, em: t});
  return {eye: [0, 3.3, 12.6] as V, at: [-1.95, 1.3, 0] as V, fov: 27, light: [0.9, 0.95, 0.35] as V, li: 1.45, sky: '#eaf4ff', gnd: '#8a7a68', amb: 0.62, floor: -0.9, fs: 0.5, sr: 4.5, ao: [[0, 0, 1.5, 0.5]] as never, items: it};
};
const q = mulberry32(3), DOT = ring(60).map(() => [q() * 1920, 60 + q() * 760, 1.5 + q() * 3, q()]);
export const X0603NarcissusBowl: React.FC = () => (
  <AbsoluteFill style={{background: '#cfe0e6'}}>
    <Svg><defs><LG id="a" s={['#dcebf0', '#bcd3dc']} /><LG id="b" s={['#b98a5c', '#8a5c38']} /><LG id="c" a={0} s={[[0, '#fff', 0.75], [1, '#fff', 0]]} /></defs>
      <rect width={1920} height={770} fill="url(#a)" /><path d="M1920 0H1120L560 770H1380ZM1040 0H820L230 770H480Z" fill="#fffdf2" opacity={0.42} /><rect y={770} width={1920} height={310} fill="url(#b)" />
      {ring(9).map((i) => <path key={i} d={`M0 ${790 + i * i * 4.2}Q900 ${782 + i * i * 4.6} 1920 ${792 + i * i * 4}`} stroke="#6d4526" strokeWidth={1.5} opacity={0.35} fill="none" />)}<path d="M1380 770L1740 1080H600L560 770Z" fill="#ffe9c4" opacity={0.25} /><rect y={766} width={1920} height={7} fill="#fff" opacity={0.25} /></Svg>
    <GL draw={draw} tex={`if(id==1){float a=atan(p.z,p.x),y=p.y;vec3 B=vec3(.02,.07,.34);float k=0.;k=max(k,smoothstep(.02,.01,abs(y-.1)));k=max(k,smoothstep(.02,.01,abs(y+.66)));float s=a*9.;float w=y+.28+.1*sin(s);k=max(k,smoothstep(.028,.014,abs(w)));vec2 q=vec2(fract(a*9./6.2832*2.)-.5,(y+.28)*1.9);float f=abs(length(q)-.2-.07*cos(atan(q.y,q.x)*5.));k=max(k,smoothstep(.05,.03,f));k=max(k,smoothstep(.07,.05,length(q)));if(length(p.xz)<1.5&&y>-.5)k=0.;c=mix(c,B,k*.92);}
if(id==2){float t=e;e=0.;float d=length(p.xz-vec2(.2,.3));n=normalize(n+vec3(.09*sin(d*16.-t*6.2832*3.)*exp(-d),0.,.05*sin(p.x*9.+t*6.2832)));}`} />
    <Svg>{DOT.map(([x, y, s, p], i) => <Mote key={i} x={x} y={y} s={s} p={p} />)}</Svg><Grain o={0.04} />
  </AbsoluteFill>
);
const Mote: React.FC<{x: number; y: number; s: number; p: number}> = ({x, y, s, p}) => <circle cx={x} cy={y} r={s} fill="#fff" opacity={0.25 + 0.2 * p} />;
