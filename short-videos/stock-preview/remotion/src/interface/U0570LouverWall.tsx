// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** dinding bilah membuka menyedut udara luar | bilah condong, reben udara masuk | dinding bangunan | keratan rentas | keratan rentas | putih, biru, jingga | atas */
export const U0570LouverWall: React.FC = () => {
  const t = useT();
  const k = 0.55 + 0.45 * Math.sin(TAU * t - Math.PI / 2 + 1.2), op = 8 + 52 * k;
  const rb = (y, a, c0, i) => { const P2 = [[-60, y + 30 * Math.sin(i)], [300, y], [520, y], [760, 560 + (i - 3) * 62], [960, 560 + (i - 3) * 62]], d = `M${P2[0].join(' ')}C120 ${P2[0][1]} 180 ${y} ${P2[1].join(' ')}H520C640 ${y} 640 ${P2[3][1]} ${P2[3].join(' ')}H1010`; return d; };
  const hot = (i) => `M1290 ${560 + (i - 3) * 62}C1420 ${560 + (i - 3) * 62} ${1440 + i * 16} 420 ${1440 + i * 16} 300C${1440 + i * 16} 120 ${1460 + i * 22} 60 ${1500 + i * 40} -40`;
  return (
    <AbsoluteFill style={{background: '#e9f3fa'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="sk" c="#bfe3f7,#e9f3fa" /><pattern id="ht" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="18" height="18" fill="#8796a5" /><path d="M0 0V18" stroke="#5f6e7d" strokeWidth="7" /></pattern><linearGradient id="ho" gradientUnits="userSpaceOnUse" x1="0" y1="700" x2="0" y2="0"><stop offset="0" stopColor="#ff7a2e" /><stop offset="1" stopColor="#ffb37a" /></linearGradient><LG id="rm" h c="#dff0fa,#f6f2ee,#ffe3cc" /></defs>
        <rect width={W} height={H} fill="url(#sk)" />{[0, 1].map((i) => { const u = fr(i / 2 + t); return <path key={i} d="M-70 16a22 22 0 0 1 8 -42a42 42 0 0 1 76 -8a32 32 0 0 1 46 50Z" fill="#fff" transform={`translate(${-100 + u * 480} ${120 + i * 90})`} opacity={Math.sin(Math.PI * u)} />; })}<path d="M0 940H1920V1080H0Z" fill="#8fbf74" />
        <path d="M420 180H1820V940H420Z" fill="url(#rm)" /><path d="M380 130H1400V190H380ZM1680 130H1880V190H1680ZM1800 190H1880V940H1800ZM380 190H450V230H380ZM380 830H450V940H380ZM380 940H1880V1000H380Z" fill="url(#ht)" stroke="#3b4a59" strokeWidth={5} /><path d="M400 880H1800" stroke="#3b4a59" strokeWidth={5} />
        <g fill="none">{[0, 1, 2, 3, 4, 5, 6].map((i) => { const d = rb(270 + i * 88, 0, 0, i); return <g key={i}><path d={d} stroke="#4fb0ee" strokeWidth={22} opacity={0.12 + 0.16 * k} /><path d={d} stroke="#2f8fdc" strokeWidth={9} strokeLinecap="round" strokeDasharray="70 90" strokeDashoffset={-160 * 5 * t + i * 47} opacity={0.3 + 0.6 * k} /></g>; })}{[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i}><path d={hot(i)} stroke="url(#ho)" strokeWidth={20} opacity={0.2} /><path d={hot(i)} stroke="url(#ho)" strokeWidth={9} strokeLinecap="round" strokeDasharray="70 90" strokeDashoffset={-160 * 5 * t + i * 61} opacity={0.85} /></g>)}</g>
        {A(7, (i) => <g key={i} transform={`translate(414 ${272 + i * 88}) rotate(${-op + 0})`}><rect x={-52} y={-8} width={104} height={16} rx={8} fill="#3b4a59" /><rect x={-50} y={-7} width={100} height={6} rx={3} fill="#a9b8c6" /><circle r={9} fill="#ffb03d" stroke="#3b4a59" strokeWidth={4} /></g>)}<path d={`M470 ${272}V${272 + 528}`} stroke="#3b4a59" strokeWidth={6} opacity={0} />
        <g><path d="M560 230H620V880H560Z" fill="#fff" stroke="#3b4a59" strokeWidth={5} /><path d={'M590 236' + A(32, (i) => `L${i % 2 ? 566 : 614} ${246 + i * 20}`).join('')} stroke="#7fa3bd" strokeWidth={6} fill="none" strokeLinejoin="round" /></g>
        <g>{[0, 1].map((j) => <g key={j} transform={`translate(${1020 + j * 138} 330)`}><rect width={124} height={550} rx={8} fill="#2b3847" />{A(12, (i) => <g key={i}><rect x={10} y={12 + i * 44} width={104} height={34} rx={4} fill="#45586b" /><path d={`M20 ${22 + i * 44}v14M30 ${22 + i * 44}v14M40 ${22 + i * 44}v14`} stroke="#7f95aa" strokeWidth={4} /><circle cx={84} cy={29 + i * 44} r={5} fill="#5ff0a0" opacity={0.4 + 0.6 * Math.max(0, wave(t, 3 + (i % 3), i * 0.27 + j * 0.4))} /><circle cx={100} cy={29 + i * 44} r={5} fill="#ffb03d" opacity={0.4 + 0.6 * Math.max(0, wave(t, 2 + (i % 4), i * 0.19 + j * 0.3))} /></g>)}</g>)}</g>
        <g transform="translate(1540 160)"><path d="M-140 30V-30H140V30" fill="none" stroke="#3b4a59" strokeWidth={7} /><g transform={`scale(${Math.cos(TAU * t * 9)} 1)`}><path d="M0 -9H124Q132 0 124 9H0ZM0 -9H-124Q-132 0 -124 9H0Z" fill="#3b4a59" /></g><circle r={17} fill="#ffb03d" stroke="#3b4a59" strokeWidth={6} /></g>
      </svg>
    </AbsoluteFill>
  );
};
