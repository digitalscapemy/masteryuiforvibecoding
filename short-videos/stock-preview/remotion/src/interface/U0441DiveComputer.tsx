// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** komputer selam di dasar laut | tolok berubah, buih naik, ikan lalu | terumbu | makro | komik garis | ungu, kuning | kiri */
export const U0441DiveComputer: React.FC = () => {
  const t = useT();
  const X = 1230, Y = 560, k = 0.5 - 0.5 * Math.cos(TAU * t);
  const fish = (p, y, s, c, d) => { const u = fr(p + t * 1), x = -160 + u * 2240; return <g key={p} transform={`translate(${d > 0 ? x : W - x} ${y + 18 * wave(t, 2, p)}) scale(${d * s} ${s})`} stroke="#140b38" strokeWidth={6} strokeLinejoin="round"><path d={`M-40 0L-84 ${-34 + 9 * wave(t, 6)}V${34 + 9 * wave(t, 6)}Z`} fill={c} /><path d="M66 0Q26 -50 -44 0Q26 50 66 0Z" fill={c} /><path d="M4 -24Q16 0 4 24M-18 -14Q-8 0 -18 14" fill="none" /><circle cx={40} cy={-6} r={5} fill="#140b38" stroke="none" /></g>; };
  return (
    <AbsoluteFill style={{background: '#2c1e66'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="bg" c="#7a63d9,#4b389e,#2c1e66,#1c1146" /><pattern id="d" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="10" cy="10" r="4" fill="#1c1146" /></pattern><LG id="fd" c="#000,#fff" /><mask id="m"><rect width={W} height={H} fill="url(#fd)" /></mask></defs>
        <rect width={W} height={H} fill="url(#bg)" />{A(6, (i) => <path key={i} d={`M${260 + i * 280} -20L${60 + i * 300} 900H${170 + i * 310}L${340 + i * 280} -20Z`} fill="#fff" opacity={0.07 + 0.04 * wave(t, 1, i / 6)} />)}<rect width={W} height={H} fill="url(#d)" mask="url(#m)" opacity={0.45} />
        {fish(0.1, 240, 0.9, '#ffd23c', 1)}{fish(0.62, 380, 0.65, '#ff8f6b', -1)}{fish(0.4, 150, 0.5, '#8ff0e0', 1)}
        <g stroke="#140b38" strokeWidth={8} strokeLinejoin="round"><path d="M-10 1090V880Q180 820 360 890T760 860T1160 900T1560 850T1930 890V1090Z" fill="#e0a64a" />{[[180, 900, '#ff6f8e', 1.2], [560, 930, '#ff8f6b', 0.8], [1720, 900, '#ff6f8e', 1.35]].map(([x, y, c, s], i) => <path key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${2 * wave(t, 1, i / 3)})`} d="M-20 80V-20L-70 -60Q-84 -110 -56 -112Q-36 -108 -34 -74L-16 -60V-160Q0 -184 18 -160V-90L44 -110Q50 -150 72 -140Q90 -120 74 -76L20 -36V80Z" fill={c} />)}{A(5, (i) => <path key={i} d={`M${380 + i * 26} 940Q${360 + i * 30 + 30 * wave(t, 1, i * 0.12)} 800 ${390 + i * 30 + 50 * wave(t, 1, i * 0.12 + 0.1)} ${690 + (i % 2) * 50}Q${410 + i * 30 + 30 * wave(t, 1, i * 0.12)} 800 ${402 + i * 26} 940Z`} fill="#5fd08f" strokeWidth={6} />)}</g>
        <g stroke="#140b38" strokeWidth={10} strokeLinejoin="round"><path d={`M${X - 130} ${Y - 170}L${X - 110} ${Y - 420}H${X + 110}L${X + 130} ${Y - 170}ZM${X - 130} ${Y + 170}L${X - 120} ${Y + 420}H${X + 120}L${X + 130} ${Y + 170}Z`} fill="#3a3350" />{[-360, -310, 260, 310, 360].map((d) => <path key={d} d={`M${X - 50} ${Y + d}H${X + 50}`} strokeWidth={14} />)}<circle cx={X} cy={Y} r={262} fill="#ffd23c" />{A(24, (i) => <path key={i} d={`M${X} ${Y - 262}v28`} transform={`rotate(${i * 15} ${X} ${Y})`} strokeWidth={9} />)}<circle cx={X} cy={Y} r={216} fill="#140b38" /><circle cx={X} cy={Y} r={196} fill="#bdf5ea" /></g>
        <g><path d={`M${X - 140} ${Y + 62}A152 152 0 1 1 ${X + 140} ${Y + 62}`} fill="none" stroke="#7ccabb" strokeWidth={26} /><path d={`M${X - 140} ${Y + 62}A152 152 0 1 1 ${X + 140} ${Y + 62}`} fill="none" stroke="#ff6f5b" strokeWidth={26} pathLength={100} strokeDasharray={`${12 + 76 * k} 200`} /><path d={`M${X - 9} ${Y}L${X} ${Y - 118}L${X + 9} ${Y}Z`} fill="#140b38" transform={`rotate(${-96 + 192 * k} ${X} ${Y})`} /><circle cx={X} cy={Y} r={18} fill="#140b38" />{A(6, (i) => <rect key={i} x={X - 84 + i * 30} y={Y + 120 - 52 * cl(1.3 - Math.abs(i / 5 - k) * 1.6, 0.2, 1)} width={18} height={52 * cl(1.3 - Math.abs(i / 5 - k) * 1.6, 0.2, 1)} rx={4} fill="#4b389e" />)}<path d={`M${X - 60} ${Y + 148}h120`} stroke="#140b38" strokeWidth={8} strokeLinecap="round" /><path d={`M${X - 130} ${Y - 110}Q${X - 80} ${Y - 168} ${X - 10} ${Y - 176}`} stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" /></g>
        {A(13, (i) => { const r = mulberry32(i + 9), u = fr(r() + t * (1 + (i % 2))); return <g key={i} opacity={Math.min(1, u * 8, (1 - u) * 8)}><circle cx={1560 + r() * 180 + 30 * Math.sin(u * 12 + i)} cy={920 - u * 940} r={9 + r() * 24} fill="#bdf5ea" fillOpacity={0.35} stroke="#fff" strokeWidth={5} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
