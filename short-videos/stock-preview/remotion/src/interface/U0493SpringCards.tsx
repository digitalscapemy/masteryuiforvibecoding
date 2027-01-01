// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** kad antara muka tergantung pada spring | kad melantun, spring memampat | rangka mekanikal | depan | mekanikal flat | tembaga, pudina | kanan */
export const U0493SpringCards: React.FC = () => {
  const t = (useT() + 0.06) % 1;
  const os = (i) => { const q = fr(t * 2 - i * 0.13); return 1.25 * Math.exp(-q * 3.6) * Math.sin(TAU * q * 4); }, X = [330, 660, 990];
  const sp = (x, y0, y1, n, w) => 'M' + A(n * 12 + 1, (k) => { const a = k / 12 * TAU, y = y0 + (y1 - y0) * k / (n * 12); return `${(x + w * Math.sin(a)).toFixed(1)} ${(y + 7 * Math.cos(a)).toFixed(1)}`; }).join('L');
  return (
    <AbsoluteFill style={{background: '#d5efe6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="cu" h c="#8a4a22,#f0b07c,#b8683a,#7a3d1a" /><LG id="bg" c="#e4f6ef,#bfe3d6" /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{A(22, (i) => A(12, (j) => <circle key={`${i}${j}`} cx={i * 92 + 20} cy={j * 94 + 20} r={4} fill="#a9d6c6" />))}
        <rect x={100} y={70} width={1120} height={54} rx={20} fill="#2f5a50" /><rect x={100} y={956} width={1120} height={54} rx={20} fill="#2f5a50" /><rect x={110} y={100} width={40} height={880} fill="#3f7568" /><rect x={1170} y={100} width={40} height={880} fill="#3f7568" />{[[130, 97], [1190, 97], [130, 983], [1190, 983], [500, 97], [820, 97], [500, 983], [820, 983]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={12} fill="#a9d6c6" /><path d={`M${x - 7} ${y - 5}l14 10`} stroke="#2f5a50" strokeWidth={4} /></g>)}
        {X.map((x, i) => { const y = 380 + 130 * os(i), h = 300, sq = 1; return <g key={i}><path d={sp(x, 130, y, 7, 42)} stroke="#5e2f14" strokeWidth={17} fill="none" strokeLinejoin="round" opacity={0.3} transform="translate(8 10)" /><path d={sp(x, 130, y, 7, 42)} stroke="url(#cu)" strokeWidth={14} fill="none" strokeLinejoin="round" /><path d={sp(x, y + h, 950, 5, 42)} stroke="url(#cu)" strokeWidth={14} fill="none" strokeLinejoin="round" /><rect x={x - 54} y={118} width={108} height={22} rx={8} fill="#8a4a22" /><rect x={x - 54} y={942} width={108} height={22} rx={8} fill="#8a4a22" />
          <g transform={`translate(${x} ${y})`}><rect x={-130} y={0} width={260} height={h} rx={30} fill="#2f5a50" opacity={0.25} transform="translate(12 16)" /><rect x={-130} y={0} width={260} height={h} rx={30} fill="#fff" /><rect x={-104} y={26} width={208} height={120} rx={20} fill={['#ff8f6b', '#2fa98a', '#f2b93b'][i]} />{i === 0 && <path d="M-50 86L-16 118L52 54" stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" />}{i === 1 && A(5, (k) => <rect key={k} x={-76 + k * 34} y={124 - 24 - k * 12} width={20} height={24 + k * 12} rx={6} fill="#fff" />)}{i === 2 && <path d="M0 48L13 76L44 79L20 99L28 130L0 113L-28 130L-20 99L-44 79L-13 76Z" fill="#fff" />}<rect x={-104} y={172} width={150} height={18} rx={9} fill="#2f5a50" /><rect x={-104} y={204} width={200} height={12} rx={6} fill="#bcd9cf" /><rect x={-104} y={228} width={160} height={12} rx={6} fill="#bcd9cf" /><rect x={34} y={252} width={70} height={28} rx={14} fill={['#ff8f6b', '#2fa98a', '#f2b93b'][i]} /></g></g>; })}
        <g transform="translate(1540 760)"><path d="M-190 0H210M-190 120V-130" stroke="#3f7568" strokeWidth={6} strokeLinecap="round" opacity={0.6} /><path d={'M' + A(61, (k) => { const u = k / 60; return `${-186 + u * 380} ${-110 * Math.exp(-u * 3.6) * Math.sin(TAU * u * 4)}`; }).join('L')} stroke="#b8683a" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx={-186 + fr(t * 2) * 380} cy={-110 * Math.exp(-fr(t * 2) * 3.6) * Math.sin(TAU * fr(t * 2) * 4)} r={17 * Math.min(1, fr(t * 2) * 12, (1 - fr(t * 2)) * 12)} fill="#ff8f6b" /></g>
      </svg>
    </AbsoluteFill>
  );
};
