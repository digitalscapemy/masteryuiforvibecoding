// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const WV = (k, P, am) => `M-400 0${rg(Math.ceil(2200 / P), (i) => `q${P / 4} ${-am} ${P / 2} 0t${P / 2} 0`).join('')}V600H-400Z`;
/** laut kertas berengkol dengan satelit kecil: gelombang kertas berputar, engkol. */
export const Z0903PaperSeaCrank: React.FC = () => {
  const t = useT();
  const a = TAU * t * 2;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#f8ead2'], [1, '#eccfa6']]} /><clipPath id="c"><rect x={360} y={190} width={1200} height={610} /></clipPath><LG id="wd" s={[[0, '#d9925a'], [1, '#a5602f']]} /><LG id="sk" s={[[0, '#ffe7c4'], [1, '#ffd0a8']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={980} cy={1010} rx={800} ry={30} fill="#8a5a2c" opacity={0.28} />
        <rect x={360} y={190} width={1200} height={610} fill="url(#sk)" />
        <g clipPath="url(#c)"><circle cx={1220} cy={400} r={130} fill="#8a4a2c" opacity={0.2} transform="translate(8 12)" /><circle cx={1220} cy={400} r={130} fill="#fff6e2" />{rg(14, (i) => <path key={i} d="M0 -158V-196" stroke="#ef8f5a" strokeWidth={13} strokeLinecap="round" transform={`translate(1220 400) rotate(${i * 360 / 14 + t * 360 / 14 * 2})`} />)}{[[560, 300, 1], [860, 250, 0.75]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 24 * wave(t, 1, i * 0.4)} ${y}) scale(${s})`}><path d="M-90 24a36 36 0 0 1 12-66a50 50 0 0 1 92-14a42 42 0 0 1 72 40a24 24 0 0 1-2 40Z" fill="#8a4a2c" opacity={0.2} transform="translate(6 9)" /><path d="M-90 24a36 36 0 0 1 12-66a50 50 0 0 1 92-14a42 42 0 0 1 72 40a24 24 0 0 1-2 40Z" fill="#fff" /></g>)}
          {/* satelit atas dawai */}<g transform={`translate(${790 + 26 * Math.cos(a)} ${440 + 46 * Math.sin(a)}) rotate(${10 * Math.cos(a)})`}><path d="M0 40L-10 520" stroke="#6b4a33" strokeWidth={5} /><g transform="translate(7 11)" fill="#8a4a2c" opacity={0.25}><rect x={-46} y={-40} width={92} height={84} rx={12} /><rect x={-176} y={-28} width={112} height={56} /><rect x={64} y={-28} width={112} height={56} /></g><path d="M-64 0H64" stroke="#6b4a33" strokeWidth={9} /><rect x={-46} y={-40} width={92} height={84} rx={12} fill="#e2493c" /><rect x={-46} y={-40} width={92} height={24} rx={12} fill="#f4776a" />{[-176, 64].map((x) => <g key={x}><rect x={x} y={-28} width={112} height={56} fill="#2f6fb5" /><path d={`M${x + 37} -28V28M${x + 75} -28V28M${x} 0h112`} stroke="#fff6e2" strokeWidth={4} /></g>)}<circle cy={6} r={19} fill="#fff6e2" /><circle cy={6} r={10} fill="#2f6fb5" /><path d="M0-40V-76" stroke="#6b4a33" strokeWidth={6} /><path d="M-26-98Q0-60 26-98Z" fill="#fff6e2" stroke="#6b4a33" strokeWidth={4} /></g>
          {[[520, 240, 46, '#9fd0e8', 0], [590, 300, 52, '#5fa9d6', 0.25], [655, 260, 44, '#2f7fb8', 0.5], [720, 340, 50, '#1f5a92', 0.75]].map(([y, P, am, c, p], i) => { const q = a + p * TAU, dx = 36 * Math.cos(q), dy = 20 * Math.sin(q), d = WV(i, P, am); return <g key={i}><path d={d} transform={`translate(${dx + 360} ${y + dy - 9})`} fill="#123a5c" opacity={0.22} /><path d={d} transform={`translate(${dx + 360} ${y + dy})`} fill={c} /><path d={d} transform={`translate(${dx + 360} ${y + dy + 22})`} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="3 15" strokeLinecap="round" opacity={0.6} /></g>; })}</g>
        {/* rangka kotak */}<path d="M300 130H1620V860H300ZM360 190V800H1560V190Z" fillRule="evenodd" fill="#7a4420" opacity={0.3} transform="translate(8 14)" /><path d="M300 130H1620V860H300ZM360 190V800H1560V190Z" fillRule="evenodd" fill="url(#wd)" /><path d="M300 130H1620V142H300ZM360 800H1560V812H360Z" fill="#f4bd8c" />{[[330, 160], [1590, 160], [330, 830], [1590, 830]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={11} fill="#7a4420" />)}<rect x={270} y={860} width={1380} height={130} rx={10} fill="#8f4f26" /><rect x={270} y={860} width={1380} height={14} rx={7} fill="#d9925a" />{rg(6, (i) => { const q = a + i * 0.25 * TAU; return <g key={i} transform={`translate(${440 + i * 200} 930)`}><circle r={44} fill="#5d3015" /><circle r={36} fill="#ecc088" /><path d={`M0 0L${24 * Math.cos(q)} ${24 * Math.sin(q)}`} stroke="#5d3015" strokeWidth={12} strokeLinecap="round" /><circle cx={24 * Math.cos(q)} cy={24 * Math.sin(q)} r={9} fill="#e2493c" /></g>; })}
        {/* engkol */}<path d="M1650 925H1716" stroke="#6b4a33" strokeWidth={20} strokeLinecap="round" /><g transform={`translate(1716 925)`}>{(() => { const y = 104 * Math.sin(a), x = 22 * Math.cos(a); return <g><path d={`M0 0L${x} ${y}`} stroke="#7a4420" strokeWidth={24} strokeLinecap="round" /><path d={`M${x} ${y}h62`} stroke="#e2493c" strokeWidth={36} strokeLinecap="round" /><path d={`M${x + 4} ${y - 8}h50`} stroke="#f4776a" strokeWidth={8} strokeLinecap="round" /><circle r={19} fill="#ecc088" /></g>; })()}</g>
      </svg>
    </AbsoluteFill>
  );
};
