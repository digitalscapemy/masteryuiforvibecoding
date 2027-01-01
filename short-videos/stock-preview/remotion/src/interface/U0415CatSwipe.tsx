// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** kucing bermain tablet ikan | kaki kucing mengejar ikan skrin | lantai rumah | atas | claymation | jingga, biru | kanan */
export const U0415CatSwipe: React.FC = () => {
  const t = useT();
  const fx = 940 + 150 * Math.cos(TAU * t), fy = 520 + 120 * Math.sin(TAU * t * 2), fa = Math.atan2(240 * Math.cos(TAU * 2 * t), -150 * Math.sin(TAU * t)) * 360 / TAU;
  const k = 0.5 + 0.5 * wave(t, 4, -0.2), px = mx(610, fx - 30, 0.55 + 0.35 * k), py = mx(560, fy, 0.55 + 0.35 * k);
  return (
    <AbsoluteFill style={{background: '#e9c79a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="o" cx="0.36" cy="0.3" r="0.85" c="#ffb765,#f28a35,#c2601c" /><RG id="w" cx="0.36" cy="0.3" r="0.9" c="#fffaf2,#f0dcc4,#c9a784" /><LG id="wt" d c="#4fc6e8,#2387c9,#1b64ac" /><RG id="r" cx="0.35" cy="0.3" r="0.9" c="#ff9b86,#e2503f,#a42d28" /><RG id="y" cx="0.35" cy="0.3" r="0.9" c="#ffec9a,#f5bf35,#bd8714" /><LG id="tb" d c="#4a5061,#1e222d" /><clipPath id="sc"><rect x={720} y={290} width={480} height={500} rx={24} /></clipPath><LG id="fl" h c="#efd0a5,#e2bb88,#efd0a5" /></defs>
        <rect width={W} height={H} fill="url(#fl)" />{A(7, (i) => <g key={i}><path d={`M0 ${i * 160 + 40}H1920`} stroke="#bd9058" strokeWidth={5} opacity={0.55} /><path d={`M${(i % 2) * 400 + 300} ${i * 160 + 40}v160M${(i % 2) * 400 + 1200} ${i * 160 + 40}v160`} stroke="#bd9058" strokeWidth={5} opacity={0.45} /></g>)}
        <rect x={700} y={290} width={560} height={580} rx={60} fill="#6b4318" opacity={0.25} /><rect x={680} y={250} width={560} height={580} rx={54} fill="url(#tb)" /><rect x={686} y={256} width={548} height={568} rx={50} fill="none" stroke="#8790a8" strokeWidth={5} opacity={0.5} />
        <g clipPath="url(#sc)"><rect x={720} y={290} width={480} height={500} fill="url(#wt)" />{A(3, (i) => { const q = fr(t * 4 + 0.3 - i * 0.14); return <circle key={i} cx={fx - 20} cy={fy} r={30 + q * 150} fill="none" stroke="#fff" strokeWidth={7} opacity={0.6 * (1 - q)} />; })}{[[0.5, '#r', 1, 0.6], [0, 'y', 2, 0.7]].map(([p, c, n, s], i) => <g key={i} transform={`translate(${960 + 170 * Math.cos(TAU * (t + p))} ${560 + 170 * Math.sin(TAU * (t + p))}) rotate(${360 * (t + p) + 90}) scale(${s})`}><path d="M-50 0L-88 -34V34Z" fill="url(#y)" /><ellipse rx={62} ry={38} fill="url(#y)" /></g>)}
          <g transform={`translate(${fx} ${fy}) rotate(${fa})`}><path d={`M-54 0L-104 ${-40 + 14 * wave(t, 6)}L-92 ${8 * wave(t, 6)}L-104 ${40 + 14 * wave(t, 6)}Z`} fill="url(#r)" /><ellipse rx={74} ry={44} fill="url(#r)" /><path d="M-10 -40Q20 -66 30 -34ZM-10 40Q20 66 30 34Z" fill="#c23e34" /><circle cx={44} cy={-16} r={9} fill="#fff" /><circle cx={47} cy={-16} r={5} fill="#222" /><circle cx={44} cy={16} r={9} fill="#fff" /><circle cx={47} cy={16} r={5} fill="#222" /></g></g>
        <path d="M750 320L900 300L760 560Z" fill="#fff" opacity={0.12} />
        <ellipse cx={260} cy={690} rx={330} ry={250} fill="#6b4318" opacity={0.25} />
        <path d={`M60 800C-60 940 120 1060 ${300 + 60 * wave(t, 2)} ${980 + 20 * wave(t, 2, 0.2)}`} fill="none" stroke="#c2601c" strokeWidth={64} strokeLinecap="round" /><path d={`M60 794C-60 930 120 1046 ${296 + 60 * wave(t, 2)} ${970 + 20 * wave(t, 2, 0.2)}`} fill="none" stroke="#f28a35" strokeWidth={50} strokeLinecap="round" />
        <ellipse cx={210} cy={640} rx={310} ry={225} fill="url(#o)" />{A(4, (i) => <path key={i} d={`M${60 + i * 90} ${446 - i * -2}Q${90 + i * 90} 520 ${70 + i * 90} 590`} stroke="#b9561a" strokeWidth={24} strokeLinecap="round" fill="none" opacity={0.7} />)}
        <path d={`M420 700Q520 760 640 ${742}`} stroke="#c2601c" strokeWidth={88} strokeLinecap="round" fill="none" /><path d={`M420 694Q520 752 636 ${736}`} stroke="#f28a35" strokeWidth={74} strokeLinecap="round" fill="none" /><circle cx={650} cy={738} r={50} fill="url(#w)" />
        <path d={`M430 560Q${(430 + px) / 2} ${py - 60} ${px - 10} ${py}`} stroke="#6b2f0c" strokeWidth={84} strokeLinecap="round" fill="none" opacity={0.25} transform="translate(14 30)" /><path d={`M430 560Q${(430 + px) / 2} ${py - 60} ${px - 10} ${py}`} stroke="#c2601c" strokeWidth={90} strokeLinecap="round" fill="none" /><path d={`M430 554Q${(430 + px) / 2} ${py - 66} ${px - 12} ${py - 6}`} stroke="#f28a35" strokeWidth={76} strokeLinecap="round" fill="none" />
        <circle cx={px} cy={py} r={54} fill="url(#w)" />{[-26, 0, 26].map((d) => <path key={d} d={`M${px + 26} ${py + d}h22`} stroke="#b99570" strokeWidth={6} strokeLinecap="round" />)}
        <g transform={`translate(430 560) rotate(${Math.atan2(fy - 560, fx - 430) * 30})`}><path d="M-20 -150L70 -210L90 -100Z" fill="url(#o)" /><path d="M-20 150L70 210L90 100Z" fill="url(#o)" /><path d="M14 -148L62 -182L74 -112ZM14 148L62 182L74 112Z" fill="#ffb9a0" /><ellipse cx={30} rx={160} ry={158} fill="url(#o)" />{[-46, 0, 46].map((y) => <path key={y} d={`M-60 ${y}Q0 ${y * 0.8} 60 ${y * 0.7}`} stroke="#b9561a" strokeWidth={20} strokeLinecap="round" fill="none" opacity={0.75} />)}<path d="M150 -40Q186 -30 190 0Q186 30 150 40Z" fill="url(#w)" /><circle cx={190} r={12} fill="#e77b7b" />{[-1, 1].map((s) => <path key={s} d={`M160 ${30 * s}L150 ${120 * s}M170 ${30 * s}L184 ${118 * s}`} stroke="#fff6ea" strokeWidth={4} opacity={0.9} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
