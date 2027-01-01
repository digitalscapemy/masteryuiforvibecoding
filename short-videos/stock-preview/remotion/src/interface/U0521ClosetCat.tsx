// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

const SC = A(190, (i) => { const r = mulberry32(i + 61), x = r() * 1920, y = r() * 1080, l = 50 + r() * 130; return `M${x.toFixed()} ${y.toFixed()}l${(l * 0.8).toFixed()} ${(l * 0.4).toFixed()}`; });

/** kucing tidur atas pelayan hangat | nafas kucing, ekor, haba naik | almari | depan | krayon | hangat, kelabu | kiri */
export const U0521ClosetCat: React.FC = () => {
  const t = useT();
  const b = wave(t, 2), X = 1220, tl = 24 * wave(t, 1);
  return (
    <AbsoluteFill style={{background: '#e9c9a0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="gw" cx="0.63" cy="0.5" r="0.7" c="#ffdf9a,#e0a66a,#a86b3e" /><LG id="sv" h c="#5a6478,#3b4355" /></defs>
        <rect width={W} height={H} fill="#e9c9a0" /><rect x={720} y={40} width={1020} height={1060} fill="#8a5630" /><rect x={760} y={80} width={940} height={1020} fill="url(#gw)" /><path d="M720 40L560 110V1100H720ZM1740 40L1900 110V1100H1740Z" fill="#a86a3c" /><path d="M700 110L590 160V1000L700 1040ZM1760 110L1870 160V1000L1760 1040Z" fill="none" stroke="#7c4a26" strokeWidth={8} /><circle cx={700} cy={560} r={13} fill="#ffd88a" /><circle cx={1760} cy={560} r={13} fill="#ffd88a" />
        <rect x={760} y={170} width={940} height={16} fill="#6b4022" />{[['#d9654a', 860], ['#4f8f8a', 980], ['#e3a83c', 1110], ['#7a6bb0', 1230], ['#c9566f', 1350]].map(([c, x], i) => <g key={i} transform={`rotate(${1.6 * wave(t, 1, i / 5)} ${x} 176)`}><path d={`M${x} 176q14 0 12 14q-4 10 -12 12M${x} 200L${x - 46} 224H${x + 46}Z`} stroke="#4a3222" strokeWidth={6} fill="none" /><path d={`M${x - 44} 222L${x - 66} ${340 - (i % 2) * 20}L${x - 40} ${346 - (i % 2) * 20}V${420 - (i % 3) * 30}H${x + 40}V${346 - (i % 2) * 20}L${x + 66} ${340 - (i % 2) * 20}L${x + 44} 222Q${x} 246 ${x - 44} 222Z`} fill={c} />{[0, 1, 2].map((j) => <path key={j} d={`M${x - 36} ${270 + j * 34}h72`} stroke="#fff" strokeWidth={6} opacity={0.35} />)}</g>)}
        <rect x={760} y={960} width={940} height={22} fill="#6b4022" />{[0, 1].map((i) => <g key={i}><rect x={1500 + i * 8} y={810 + i * 76 - 0} width={170 - i * 10} height={74} rx={8} fill={['#c98a50', '#b9763f'][i]} /><rect x={1556} y={828 + i * 76} width={54} height={20} rx={5} fill="#fff3dd" /></g>)}
        <rect x={930} y={640} width={520} height={320} rx={22} fill="#5b3418" opacity={0.35} transform="translate(14 8)" /><rect x={930} y={640} width={520} height={320} rx={22} fill="url(#sv)" />{[0, 1, 2].map((i) => <g key={i}><rect x={956} y={664 + i * 92} width={468} height={76} rx={12} fill="#2a3040" />{A(9, (j) => <rect key={j} x={976 + j * 20} y={682 + i * 92} width={11} height={40} rx={4} fill="#4a5368" />)}<rect x={1180} y={696 + i * 92} width={110} height={12} rx={6} fill="#4a5368" />{[0, 1, 2].map((j) => <circle key={j} cx={1326 + j * 32} cy={702 + i * 92} r={9} fill={['#7df0a0', '#ffc24a', '#7fd4ff'][j]} opacity={0.55 + 0.45 * wave(t, 3 + j, i * 0.31)} />)}</g>)}
        {A(5, (i) => { const u = fr(i / 5 + t * 2); return <path key={i} d={'M' + A(11, (k) => `${960 + i * 115 + 12 * Math.sin(k * 0.7 + u * 7)} ${600 - u * 180 - k * 11}`).join('L')} stroke="#fff3cf" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.5 * Math.sin(Math.PI * u) * (i === 2 ? 1 : 1)} />; })}
        <g><path d={`M1400 622Q1500 630 1480 ${720 + tl * 0.5}Q${1470 + tl} ${800} ${1504 + tl} ${820}`} stroke="#6d7280" strokeWidth={40} fill="none" strokeLinecap="round" /><path d={`M1492 ${700 + tl * 0.4}l-38 6M1476 ${770}l36 -2`} stroke="#4f5462" strokeWidth={9} strokeLinecap="round" /><g transform={`translate(${X} 642) scale(${1 + 0.012 * b} ${1 + 0.035 * b})`}><path d="M-260 0Q-270 -110 -140 -130Q20 -196 150 -130Q236 -80 220 0Z" fill="#868c9c" />{[[-20, -158], [50, -160], [116, -142]].map(([x, y], i) => <path key={i} d={`M${x} ${y}q16 40 2 78`} stroke="#5f6474" strokeWidth={18} fill="none" strokeLinecap="round" />)}<path d="M120 0Q110 -76 180 -70Q232 -54 224 0Z" fill="#7a8090" /></g>
          <g transform={`translate(${X - 170} ${600 - 4 * b})`}><path d="M-92 -30L-98 -122L-34 -84ZM92 -30L98 -122L34 -84Z" fill="#868c9c" /><path d="M-82 -56L-84 -100L-52 -80ZM82 -56L84 -100L52 -80Z" fill="#f2a9a0" /><ellipse rx={112} ry={84} cy={-20} fill="#868c9c" /><path d="M-20 -102V-66M0 -104V-62M20 -102V-66" stroke="#5f6474" strokeWidth={10} strokeLinecap="round" /><path d="M-66 -22q20 20 40 0M26 -22q20 20 40 0" stroke="#33363f" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-10 2H10L0 14Z" fill="#f2a9a0" /><path d="M0 14q-12 16 -24 6M0 14q12 16 24 6" stroke="#33363f" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-60 8l-60 -8M-60 18l-58 8M60 8l60 -8M60 18l58 8" stroke="#f2eee6" strokeWidth={4} strokeLinecap="round" /></g><path d={`M${X - 130} 640q-4 -32 34 -32t36 32Z`} fill="#9aa0af" /></g>
        <path d={SC.join('')} stroke="#fff" strokeWidth={6} opacity={0.08} strokeLinecap="round" /><path d={SC.slice(0, 110).join('')} stroke="#4a2a12" strokeWidth={6} opacity={0.07} transform="translate(40 26)" strokeLinecap="round" />
      </svg>
    </AbsoluteFill>
  );
};
