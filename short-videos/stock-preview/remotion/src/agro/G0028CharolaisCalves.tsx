import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Flat ceria: dua anak Charolais berlaga kepala, rumput terpelanting, bukit musim bunga. */
const L = '#7a5a3c';
const FLW = R(4, 40, (r) => [r() * W, 800 + r() * 260, 0.6 + r() * 0.9, r()]);
const TUF = R(6, 26, (r) => [r(), r(), r(), r()]);
export const G0028CharolaisCalves: React.FC = () => {
  const t = useT(), k = 4, u = (t * k) % 1, push = Math.sin(u * TAU), hit = pulse2(u, 0.25);
  const calf = (s: number, body: string, dk: string, ph: number) => { const ps = push * 34, tail = wave(t, 8, ph) * 26, st = (X: number, l: number) => tube([X, -120, X - 16 + ps * 0.15 * s, -64, X - ps * 0.7 * s + l, -6], [38, 25, 25]); return <g transform={`translate(${960 + ps} 905) scale(${s} 1)`}>
    <ellipse cx={-330} cy={4} rx={300} ry={26} fill="#4f8a3a" opacity={0.4} />
    {[[-470, -30], [-210, 20]].map(([x, l], i) => <path key={i} d={st(x, l)} fill={dk} stroke={L} strokeWidth={6} />)}
    <path d={tube([-560, -264, -626, -240, -640 + tail * 0.5, -150, -626 + tail, -60], [14, 10, 9, 23])} fill={body} stroke={L} strokeWidth={6} />
    <path d={sm([-560, -280, -440, -316, -290, -296, -170, -300, -120, -220, -160, -130, -290, -96, -440, -90, -560, -130, -590, -210])} fill={body} stroke={L} strokeWidth={7} /><path d={sm([-540, -150, -430, -104, -290, -108, -180, -140, -280, -136, -430, -140])} fill={dk} opacity={0.7} />
    {[[-520, 20], [-260, -20]].map(([x, l], i) => <g key={i}><path d={st(x, l)} fill={body} stroke={L} strokeWidth={6} /><path d={`M${x - 16 + l - ps * 0.7 * s - 30} 6q28 -24 58 0z`} fill={L} /></g>)}
    <g transform={`rotate(${8 + hit * 5} -180 -250)`}><path d={sm([-200, -320, -130, -356, -66, -330, -24, -260, -6, -180, -10, -110, -50, -80, -100, -90, -140, -140, -200, -210])} fill={body} stroke={L} strokeWidth={7} /><path d={sm([-20, -160, -2, -120, -14, -88, -56, -76, -92, -92, -84, -130, -56, -156])} fill="#e8cfae" stroke={L} strokeWidth={5} /><path d="M-34 -138q20 -4 22 14q-10 10 -20 2z" fill={L} /><path d={tube([-140, -350, -146, -384, -128, -404], [13, 10, 4])} fill="#f6e2b8" stroke={L} strokeWidth={5} />
      <path d={sm([-170, -310, -240, -350 + wave(t, 8, ph) * 10, -290, -320, -250, -276, -180, -270])} fill={dk} stroke={L} strokeWidth={6} /><path d={sm([-190, -304, -240, -326 + wave(t, 8, ph) * 8, -266, -312, -236, -288])} fill="#f6b9a6" />
      <path d={`M-126 -248q18 ${-24 + hit * 16} 38 0`} stroke={L} strokeWidth={9} fill="none" strokeLinecap="round" /><path d={`M-108 -290q20 -10 34 6`} stroke={L} strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={-104} cy={-200} r={17} fill="#f6b9a6" opacity={0.6} /><path d="M-124 -346q10 -34 36 -30M-104 -350q16 -20 40 -8M-150 -340q-4 -30 14 -36" stroke={body} strokeWidth={16} fill="none" strokeLinecap="round" /><path d={`M-76 -98q20 12 40 2`} stroke={L} strokeWidth={5} fill="none" strokeLinecap="round" /></g></g>; };
  return (
    <AbsoluteFill style={{background: '#bfe6f5'}}><Svg>
      <circle cx={960} cy={560} r={430} fill="#fff6cf" opacity={0.8} /><circle cx={960} cy={560} r={330} fill="#ffe99a" opacity={0.75} />
      {[[260, 180, 1.1], [1500, 130, 0.9], [1000, 90, 0.6]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t, 1, i / 3) * 50} ${y}) scale(${s})`} d="M-150 40A50 50 0 0 1 -110 -36A74 74 0 0 1 30 -56A60 60 0 0 1 130 -10A30 30 0 0 1 150 40Z" fill="#fff" />)}
      <path d="M0 640C260 520 460 620 700 590S1200 520 1480 600S1800 560 1920 600V1100H0Z" fill="#a5d977" /><path d="M0 730C300 660 620 740 960 690S1600 660 1920 720V1100H0Z" fill="#86c75c" />
      {[[170, 640], [250, 660], [1660, 610], [1760, 640], [1560, 630]].map(([x, y], i) => <g key={i}><path d={`M${x - 7} ${y + 60}h14v-70h-14z`} fill="#8a5f3a" /><ellipse cx={x + wave(t, 1, i / 5) * 4} cy={y - 50} rx={46} ry={60} fill={i % 2 ? '#f9b6c6' : '#f59ab2'} /><circle cx={x - 16} cy={y - 66} r={9} fill="#ffdfe6" /><circle cx={x + 16} cy={y - 40} r={7} fill="#ffdfe6" /></g>)}
      <path d="M0 850C400 800 900 860 1920 810V1100H0Z" fill="#6db348" />
      {FLW.filter(([, y]) => y < 900).map(([x, y, s, q], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s * 0.8})`}><path d="M0 30V0" stroke="#4f8a3a" strokeWidth={6} /><circle r={13} fill={q > 0.5 ? '#fff' : '#ffd84a'} /><circle r={6} fill="#f2a52b" /></g>)}
      {calf(1, '#fff7e6', '#ecdcbd', 0)}{calf(-1, '#f7e7c8', '#dfc79c', 0.5)}
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} transform={`translate(${960 + push * 34} 620) rotate(${-75 + i * 30})`} d={`M0 ${-50 - hit * 40}v${-20 - hit * 34}`} stroke="#f28a3a" strokeWidth={13 * hit} strokeLinecap="round" />)}
      {TUF.map(([a, b, c, d], i) => { const v = (u + a * 0.25 + (i % 2) * 0.5) % 1, s = i % 2 ? 1 : -1; return <path key={i} transform={`translate(${960 + s * (240 + b * 260 + v * 130)} ${905 - Math.sin(v * Math.PI) * (50 + c * 120)}) rotate(${d * 360 + v * 360}) scale(${1 - v})`} d="M-4 14Q-10 -10 6 -22Q10 -4 4 14Z" fill={i % 3 ? '#4f8a3a' : '#8a5f3a'} />; })}
      {FLW.filter(([, y]) => y >= 900).map(([x, y, s, q], i) => <g key={i} transform={`translate(${x + wave(t, 2, q) * 5} ${y + 20}) scale(${s * 1.5})`}><path d="M0 44Q4 20 0 0M0 34q-16 -4 -20 -20M0 30q14 -4 18 -18" stroke="#3f7a30" strokeWidth={6} fill="none" strokeLinecap="round" />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`rotate(${a})`} cy={-11} rx={8} ry={11} fill={q > 0.6 ? '#f77f9a' : q > 0.3 ? '#fff' : '#ffd84a'} />)}<circle r={7} fill="#f2a52b" /></g>)}
    </Svg></AbsoluteFill>
  );
};
function pulse2(u: number, c: number) { return Math.exp(-(((u - c) / 0.09) ** 2)); }
