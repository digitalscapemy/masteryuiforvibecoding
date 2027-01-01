// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** kepingan kaca penapis warna atas landskap | kepingan bergelongsor bertindih | pantai bukit | depan | cat air gradien | biru, koral | atas */
export const U0492TintedPanes: React.FC = () => {
  const t = useT();
  const P = [[420, '#ff7a5c', 1, 0], [800, '#3f7fd0', -1, 0.2], [1180, '#ffc247', 1, 0.5], [1540, '#4fae8f', -1, 0.75]];
  return (
    <AbsoluteFill style={{background: '#dbe9ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="sk" c="#bcdcea,#e7f0ec,#fbe6d2" /><RG id="bl" c="#ffffffaa,#ffffff00" /><LG id="se" c="#7fb9c9,#4f93ad,#3b7891" />{['#8fb3b8', '#6f9c97', '#54836f', '#3d6650'].map((c, i) => <LG key={i} id={`h${i}`} c={`${c},${c}cc`} />)}<pattern id="wc" width="420" height="420" patternUnits="userSpaceOnUse">{A(9, (i) => <circle key={i} cx={(i * 137) % 420} cy={(i * 211) % 420} r={40 + (i % 4) * 22} fill={i % 2 ? '#fff' : '#3d6650'} opacity={i % 2 ? '.07' : '.035'} />)}</pattern></defs>
        <rect width={W} height={H} fill="url(#sk)" />{A(5, (i) => <ellipse key={i} cx={fr(i / 5 + t) * 2500 - 300} cy={160 + (i % 3) * 80} rx={220} ry={56} fill="url(#bl)" />)}<circle cx={1330} cy={330} r={84} fill="#fff4dc" /><circle cx={1330} cy={330} r={170} fill="url(#bl)" />
        <path d="M0 560Q160 430 330 520T700 480T1060 550T1500 470T1920 540V700H0Z" fill="url(#h0)" opacity={0.75} /><path d="M0 620Q240 520 460 590T900 570T1180 640V720H0Z" fill="url(#h1)" opacity={0.85} /><rect y={640} width={W} height={440} fill="url(#se)" />{A(13, (i) => <path key={i} d={'M' + A(21, (k) => `${k * 100 - 40} ${(672 + i * i * 2.4 + i * 8 + 5 * Math.sin(k * 0.9 + i * 1.7 + TAU * t * (i % 2 ? 1 : -1))).toFixed(1)}`).join('L')} stroke="#fff" strokeWidth={1.5 + i * 0.35} strokeDasharray={`${40 + i * 14} ${50 + i * 9}`} strokeDashoffset={(i % 2 ? 1 : -1) * (90 + i * 23) * t} fill="none" opacity={0.3} />)}
        <path d="M0 690Q200 640 420 720T760 900T900 1090H0Z" fill="url(#h2)" /><path d="M0 820Q220 780 400 880T620 1090H0Z" fill="url(#h3)" /><g transform={`translate(1480 ${676 + 6 * wave(t, 1)}) rotate(${2 * wave(t, 1, 0.2)})`}><path d="M-60 0H70L50 26H-44Z" fill="#8b4f3a" /><path d="M0 -4V-150L66 -14ZM-8 -4V-130L-54 -14Z" fill="#fffaf0" /></g>
        {[[150, 690], [250, 700], [90, 760]].map(([x, y], i) => <path key={i} d={`M${x} ${y}Q${x + 34} ${y - 60} ${x + 4 * wave(t, 1, i / 3)} ${y - 170}Q${x - 34} ${y - 60} ${x} ${y}Z`} fill="#335a47" />)}<rect width={W} height={H} fill="url(#wc)" />
        {P.map(([x, c, d, p], i) => { const X = x + d * 250 * wave(t, 1, p), a = d * 5 + 3 * wave(t, 1, p + 0.25); return <g key={i} transform={`translate(${X} 580) rotate(${a})`}><rect x={-170} y={-330} width={340} height={660} rx={26} fill="#1b3a44" opacity={0.12} transform="translate(12 18)" /><rect x={-170} y={-330} width={340} height={660} rx={26} fill={c} opacity={0.42} /><rect x={-170} y={-330} width={340} height={660} rx={26} fill="none" stroke="#fff" strokeWidth={4} opacity={0.8} /><path d="M-146 -300L-40 -300L-146 -60Z" fill="#fff" opacity={0.2} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
