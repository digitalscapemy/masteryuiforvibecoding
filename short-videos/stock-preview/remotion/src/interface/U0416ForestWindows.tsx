// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

const TR = A(4, (l) => A(9 - l, (i) => { const r = mulberry32(l * 30 + i + 5); return {x: (i + 0.2 + r() * 0.6) / (9 - l), w: (16 + r() * 12) * (1 + l * 0.9), b: r()}; }));
const C = ['#a9cbb4', '#79a98d', '#477a62', '#1d4236'];

/** tetingkap aplikasi terapung dalam hutan | tetingkap beralun, daun gugur | hutan berkabus | paralaks | kaca | hijau, putih | tengah */
export const U0416ForestWindows: React.FC = () => {
  const t = useT();
  const layer = (l) => <g key={l}>{TR[l].map((q, i) => { if (l === 3 && i > 0 && i < 5) return null; const x = q.x * 2200 - 140 + wave(t, 1) * (8 + l * 16); return <g key={i} fill={C[l]}><path d={`M${x - q.w / 2} -10L${x - q.w * 0.8} 1090H${x + q.w * 0.8}L${x + q.w / 2} -10Z`} />{A(5, (k) => <path key={k} d={`M${x} ${80 + k * 130 + q.b * 90}q${(k % 2 ? 1 : -1) * (70 + l * 26)} ${-20} ${(k % 2 ? 1 : -1) * (120 + l * 46)} ${-70 - l * 12}l${(k % 2 ? 1 : -1) * 4} 8q${(k % 2 ? -1 : 1) * 50} 60 ${(k % 2 ? -1 : 1) * (124 + l * 46)} ${80 + l * 20}Z`} />)}</g>; })}<rect y={500} width={W} height={580} fill={`url(#m${l})`} /></g>;
  const win = (x, y, w, h, p, ch) => <g transform={`translate(${x} ${y + 16 * wave(t, 1, p)}) rotate(${wave(t, 1, p + 0.2) * 0.8})`}><rect x={-w / 2 + 14} y={-h / 2 + 26} width={w} height={h} rx={34} fill="#0c2a20" opacity={0.18} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill="url(#gs)" stroke="#fff" strokeOpacity={0.75} strokeWidth={2.5} />{ch}</g>;
  return (
    <AbsoluteFill style={{background: '#cfe3d3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="sk" c="#f5f6dc,#cfe3d3,#a9cbb4" /><LG id="gs" d c="#ffffffb8,#ffffff58,#e8fff080" />{[0, 1, 2, 3].map((l) => <LG key={l} id={`m${l}`} c={['#dcebdd00,#dcebddcc', '#c5dccb00,#c5dccbb0', '#9dc0aa00,#9dc0aa90', '#1d423600,#1d4236d0'][l]} />)}<LG id="ry" c="#fffbd880,#fffbd800" /></defs>
        <rect width={W} height={H} fill="url(#sk)" />{layer(0)}{A(5, (i) => <path key={i} d={`M${700 + i * 190} -20L${300 + i * 210} 1000H${440 + i * 220}L${770 + i * 190} -20Z`} fill="url(#ry)" opacity={0.5 + 0.3 * wave(t, 1, i * 0.2)} />)}{layer(1)}
        {layer(2)}
        {win(430, 420, 380, 300, 0.1, <>{A(3, (i) => <g key={i}><circle cx={-130} cy={-80 + i * 76} r={24} fill={['#f0a35e', '#5aa583', '#6f9fd8'][i]} /><rect x={-86} y={-92 + i * 76} width={190 - i * 30} height={12} rx={6} fill="#24493b" opacity={0.75} /><rect x={-86} y={-70 + i * 76} width={120} height={9} rx={4} fill="#24493b" opacity={0.35} /></g>)}</>)}
        {win(1480, 380, 430, 320, 0.6, <><path d={'M-180 100' + A(19, (i) => `L${-180 + i * 20} ${(20 - 46 * Math.sin(i * 0.5 + TAU * t) - i * 3).toFixed(1)}`).join('') + 'V100Z'} fill="#5aa583" opacity={0.65} /><rect x={-180} y={-120} width={150} height={16} rx={8} fill="#24493b" opacity={0.75} /><circle cx={160} cy={-112} r={16} fill="#f0a35e" /></>)}
        {win(960, 590, 560, 380, 0.35, <><rect x={-244} y={-154} width={488} height={200} rx={22} fill="#2f6b53" opacity={0.85} /><path d="M-244 46L-120 -60L-40 10L60 -90L244 46Z" fill="#79b894" /><circle cx={150} cy={-96} r={26} fill="#ffe7a1" /><rect x={-244} y={76} width={240} height={16} rx={8} fill="#24493b" opacity={0.8} /><rect x={-244} y={108} width={330} height={11} rx={5} fill="#24493b" opacity={0.35} /><rect x={-244} y={132} width={280} height={11} rx={5} fill="#24493b" opacity={0.35} /><rect x={140} y={84} width={104} height={52} rx={26} fill="#f0a35e" /><path d="M182 98L206 110L182 122Z" fill="#fff" /></>)}
        {layer(3)}
        {A(18, (i) => { const r = mulberry32(i + 80), k = fr(r() + t * (1 + (i % 2))), x = r() * W + 90 * Math.sin(TAU * (k + r())), s = 0.7 + r() * 1.1; return <path key={i} d="M-16 0Q0 -14 18 0Q0 14 -16 0Z" fill={['#e9a14b', '#d9c04f', '#8cbf6a'][i % 3]} transform={`translate(${x} ${-30 + k * 1140}) rotate(${360 * k + i * 40}) scale(${s} ${s * (0.35 + 0.65 * Math.abs(Math.cos(TAU * k * 2)))})`} />; })}
      </svg>
    </AbsoluteFill>
  );
};
