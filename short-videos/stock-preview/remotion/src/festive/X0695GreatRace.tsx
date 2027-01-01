import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {CLOUD, f1, fr, Grain, LG, ring, spline, Svg, SWIRL, TAU} from './k13';
import {Zo} from './k14z';
const Sh: React.FC<{d: string; f: string; k?: number}> = ({d, f, k = 1}) => <><path d={d} fill="#04222a" opacity={0.28} transform={`translate(${6 * k} ${10 * k})`} /><path d={d} fill={f} /></>;
/** jalur ombak: y dasar, amplitud, laju (tempoh 480 px) */
const wv = (y: number, a: number, sh: number) => `M-20 1100V${f1(y)}${ring(61).map((i) => { const x = i * 33 - 20; return `L${x} ${f1(y - a * Math.abs(Math.sin(((x + sh) / 480) * Math.PI * 2)) ** 1.5)}`; }).join('')}V1100Z`;
const C = ['#9a8f98', '#a0653a', '#f2922e', '#f4f1ea', '#2f9a6a', '#4fae5a', '#8c4a2a', '#efe2c8', '#b8662e', '#e2402f', '#c98a4a', '#f59ab0'], D = ['#3a2f3a', '#2f180c', '#2a1408', '#e06a80', '#ffe08a', '#123a1c', '#24100a', '#5a4630', '#ffe2b8', '#ffe08a', '#3a1f10', '#a8385a'];
/** dua laluan; setiap haiwan naik turun ikut ombak lorongnya */
const A = [[1560, 0], [1330, 1], [1120, 0], [900, 1], [690, 0], [470, 1], [250, 0], [1700, 2], [1250, 2], [820, 2], [420, 2], [90, 1]].map(([x, l], k) => ({i: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11][k], x, l}));
const LN = [{y: 560, a: 34, v: 2, s: 0.95}, {y: 690, a: 40, v: 2, s: 1.15}, {y: 840, a: 46, v: 3, s: 1.4}];
export const X0695GreatRace: React.FC = () => { const t = useT(); return (
  <AbsoluteFill style={{background: '#f6d9a0'}}><Svg><defs><LG id="s" s={['#f28a5a', '#f9be78', '#fbe2b0']} /></defs><rect width={W} height={H} fill="url(#s)" /><Sh d="M1500 250a130 130 0 1 1 -260 0a130 130 0 1 1 260 0Z" f="#fff2cc" />
    {[[0, 130, 1.3], [0.35, 250, 1], [0.7, 90, 0.9]].map(([p, y, s], i) => <g key={i} transform={`translate(${f1(2200 - fr(t + p) * 2500)} ${y}) scale(${s})`}><Sh d={CLOUD} f="#fffaf0" k={0.7} /><path d={SWIRL} stroke="#e8a45a" strokeWidth={4} fill="none" /></g>)}
    {[['#d8785a', 430, 150, 1], ['#b8504a', 490, 120, 2]].map(([c, y, a, k], i) => <Sh key={i} d={`${spline(ring(13).map((q) => [q * 170 - 60, +y - +a * Math.abs(Math.sin(q * 0.83 + +k))] as [number, number]))}V700H-60Z`} f={String(c)} />)}
    {/* garis penamat: gerbang kosong */}<g transform="translate(1790 440) scale(.9)"><Sh d="M-90 -130H90V-108H-90ZM-74 -108H-54V90H-74ZM54 -108H74V90H54ZM-112 -150C-60 -160 60 -160 112 -150L96 -128H-96Z" f="#c8202c" k={0.6} /></g>
    <Sh d={wv(520, 24, -t * 480)} f="#5cc0b8" />
    {LN.map((L, l) => <g key={l}>{A.filter((q) => q.l === l).map((q) => { const ph = ((q.x + t * 480 * L.v) / 480) * TAU, y = L.y - L.a * Math.abs(Math.sin(ph)) ** 1.5 - 44 * L.s, r = 9 * Math.cos(ph * 2); return <g key={q.i} transform={`translate(${f1(q.x + 16 * wave(t, 1, q.i / 12))} ${f1(y)}) rotate(${f1(r)}) scale(${(L.s * 1.15).toFixed(3)})`}><g opacity={0.26} transform="translate(5 9)"><Zo i={q.i} f="#04222a" d="#04222a" /></g><path d="M-36 30C-60 50 -60 90 -30 100H30C60 90 60 50 36 30Z" fill={C[q.i]} /><Zo i={q.i} f={C[q.i]} d={D[q.i]} /><path d="M-30 46Q0 62 30 46L26 58Q0 72 -26 58Z" fill="#c8202c" /></g>; })}
      <Sh d={wv(L.y, L.a, t * 480 * L.v)} f={['#35a3a0', '#1f7f88', '#135f70'][l]} /><path d={`M-20 ${L.y}${ring(61).map((i) => { const x = i * 33 - 20; return `L${x} ${f1(L.y + 16 - L.a * Math.abs(Math.sin(((x + t * 480 * L.v) / 480) * TAU)) ** 1.5)}`; }).join('')}`} stroke="#dff6ee" strokeWidth={5} fill="none" opacity={0.6} strokeDasharray="60 30 110 40" strokeDashoffset={f1(-t * 480)} />
      {A.filter((q) => q.l === l).map((q) => { const z = fr(t * 6 + q.i * 0.17); return <g key={q.i} transform={`translate(${q.x - 20} ${L.y - 12})`}>{[-1, 0, 1].map((k) => <circle key={k} cx={f1(k * 26 * L.s - z * 40)} cy={f1(-60 * L.s * z * (1 - z) * 2 + 8)} r={f1(7 * L.s * (1 - z))} fill="#eafaf4" />)}</g>; })}</g>)}
    <Sh d={wv(980, 50, t * 480 * 4)} f="#0c4458" />
  </Svg><Grain o={0.08} /></AbsoluteFill>); };
