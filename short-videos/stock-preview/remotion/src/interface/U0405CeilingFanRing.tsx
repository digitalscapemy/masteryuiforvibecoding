// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** kipas siling dengan cincin laju | bilah berputar, cincin laju bertambah | siling bilik | bawah ke atas | minimal bayang | krim, terakota | kanan */
export const U0405CeilingFanRing: React.FC = () => {
  const t = useT();
  const X = 660, Y = 540, k = 0.5 - 0.42 * Math.cos(TAU * t), R = 430, a = 360 * 3 * t + 40 * Math.sin(TAU * t) * 0;
  const bl = <>{A(5, (i) => <path key={i} d="M-26 -60C-60 -190 -78 -300 -52 -352Q-10 -384 40 -356C72 -290 44 -170 26 -60Z" transform={`rotate(${i * 72})`} />)}</>;
  return (
    <AbsoluteFill style={{background: '#f3e6d3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.3" cy="0.3" r="1" c="#fdf5e8,#f0dfc8,#dcc4a6" /><LG id="b" h c="#a8522f,#d17a4e,#b55f39" /><RG id="hb" cx="0.35" cy="0.3" r="0.9" c="#fffaf0,#e2cdb0,#a98c6a" /><RG id="lt" c="#fff6d8,#ffe2a0,#f4c778" /></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {A(7, (i) => <path key={i} d={`M0 ${i * 180}H1920`} stroke="#cdb494" strokeWidth={2} opacity={0.35} />)}
        <g fill="#8d6b49" opacity={0.16} transform={`translate(${X + 60} ${Y + 76}) rotate(${a}) scale(1.05)`}>{bl}</g><g fill="#8d6b49" opacity={0.1} transform={`translate(${X + 60} ${Y + 76}) rotate(${a - 9}) scale(1.05)`}>{bl}</g>
        <circle cx={X} cy={Y} r={R} fill="none" stroke="#fff" strokeWidth={26} /><circle cx={X} cy={Y} r={R} fill="none" stroke="#d9c2a4" strokeWidth={2} />
        <circle cx={X} cy={Y} r={R} fill="none" stroke="#c9653b" strokeWidth={26} strokeLinecap="round" strokeDasharray={`${TAU * R * k} 9999`} transform={`rotate(-90 ${X} ${Y})`} />
        <g transform={`rotate(${360 * k} ${X} ${Y})`}><circle cx={X} cy={Y - R + 6} r={34} fill="#8d6b49" opacity={0.25} /><circle cx={X} cy={Y - R} r={32} fill="#fff" /><circle cx={X} cy={Y - R} r={12} fill="#c9653b" /></g>
        <g fill="url(#b)" opacity={0.28} transform={`translate(${X} ${Y}) rotate(${a - 12})`}>{bl}</g><g fill="url(#b)" opacity={0.45} transform={`translate(${X} ${Y}) rotate(${a - 6})`}>{bl}</g>
        <g transform={`translate(${X} ${Y}) rotate(${a})`}><g fill="url(#b)">{bl}</g>{A(5, (i) => <path key={i} d="M-8 -80V-340M16 -90V-330" stroke="#7d3a1e" strokeWidth={3} opacity={0.35} transform={`rotate(${i * 72})`} />)}</g>
        <circle cx={X + 6} cy={Y + 10} r={106} fill="#7a5a3c" opacity={0.3} /><circle cx={X} cy={Y} r={100} fill="url(#hb)" /><circle cx={X} cy={Y} r={62} fill="url(#lt)" opacity={0.85 + 0.15 * wave(t, 1)} /><circle cx={X} cy={Y} r={62} fill="none" stroke="#b08d60" strokeWidth={3} />
        {A(5, (i) => <rect key={i} x={1250 + i * 64} y={760 - i * 26} width={40} height={60 + i * 26} rx={14} fill={k * 5 > i + 0.1 ? '#c9653b' : '#e2cfb4'} />)}
      </svg>
    </AbsoluteFill>
  );
};
