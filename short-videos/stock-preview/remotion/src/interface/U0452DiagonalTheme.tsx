// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** laman rekaan dibelah terang dan gelap | garis pembahagi menyapu ulang-alik | latar rata | depan | flat vektor | putih, arang, limau | tepi */
export const U0452DiagonalTheme: React.FC = () => {
  const t = useT();
  const s = 960 + 620 * wave(t, 1);
  const pg = (d) => { const b = d ? '#16181d' : '#f6f7f2', p = d ? '#23262e' : '#ffffff', x = d ? '#f1f3ea' : '#1d2026', m = d ? '#4a4f5c' : '#cfd3c8', a = d ? '#c8f542' : '#6a8f00'; return <g><rect width={W} height={H} fill={b} /><rect x={120} y={60} width={1680} height={80} rx={24} fill={p} /><circle cx={170} cy={100} r={20} fill={a} /><rect x={206} y={90} width={120} height={20} rx={10} fill={x} />{[0, 1, 2, 3].map((i) => <rect key={i} x={980 + i * 150} y={92} width={96} height={16} rx={8} fill={i ? m : x} />)}<rect x={1610} y={76} width={160} height={48} rx={24} fill={a} />
    {[0, 1].map((i) => <rect key={i} x={120} y={220 + i * 82} width={i ? 560 : 700} height={54} rx={14} fill={x} />)}{[0, 1, 2].map((i) => <rect key={i} x={120} y={410 + i * 38} width={620 - i * 110} height={16} rx={8} fill={m} />)}<rect x={120} y={548} width={230} height={70} rx={35} fill={a} /><rect x={370} y={551} width={210} height={64} rx={32} fill="none" stroke={x} strokeWidth={5} />
    <rect x={960} y={200} width={840} height={430} rx={34} fill={p} /><rect x={1000} y={240} width={360} height={350} rx={22} fill={a} opacity={d ? 1 : 0.9} /><circle cx={1180} cy={415} r={96 + 8 * wave(t, 2)} fill={b} /><path d="M1150 365L1240 415L1150 465Z" fill={a} />{[0, 1, 2, 3, 4].map((i) => { const h = 60 + 190 * (0.5 + 0.5 * wave(t, 2, i * 0.18)); return <rect key={i} x={1410 + i * 72} y={590 - h} width={46} height={h} rx={12} fill={i === 2 ? a : m} />; })}
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${120 + i * 573} 690)`}><rect width={534} height={310} rx={30} fill={p} /><rect x={36} y={36} width={74} height={74} rx={20} fill={i === 1 ? x : a} /><path d={['M56 90V56H90', 'M54 74L70 90L96 56', 'M73 52V94M52 73H94'][i]} stroke={i === 1 ? b : d ? '#16181d' : '#fff'} strokeWidth={9} fill="none" strokeLinecap="round" /><rect x={36} y={146} width={280} height={24} rx={10} fill={x} />{[0, 1].map((j) => <rect key={j} x={36} y={196 + j * 34} width={440 - j * 130} height={14} rx={7} fill={m} />)}<rect x={380} y={54} width={110} height={42} rx={21} fill={i === (Math.floor(t * 3) % 3) * 0 ? a : m} /><circle cx={i ? 401 : 469} cy={75} r={15} fill={p} /></g>)}</g>; };
  return (
    <AbsoluteFill style={{background: '#f4f5f0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><clipPath id="c"><path d={`M${s + 170} -10L${s - 170} 1090H1930V-10Z`} /></clipPath><LG id="g" h c="#0000,#0003" /></defs>
        {pg(0)}<path d={`M${s + 110} -10L${s - 230} 1090H${s - 170}L${s + 170} -10Z`} fill="url(#g)" /><g clipPath="url(#c)">{pg(1)}</g>
        <path d={`M${s + 170} -10L${s - 170} 1090`} stroke="#c8f542" strokeWidth={10} /><g transform={`translate(${s} 540)`}><circle r={64} fill="#c8f542" /><path d="M-12 -22L-34 0L-12 22M12 -22L34 0L12 22" stroke="#16181d" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
