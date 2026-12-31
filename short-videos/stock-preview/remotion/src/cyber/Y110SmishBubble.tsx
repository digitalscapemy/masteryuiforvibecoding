import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** UI rata: perbualan telefon menatal; satu gelembung kuning membawa mata kail yang menusuk keluar. */
const MSG = [[0, 300, 2], [1, 220, 1], [0, 250, 1], [2, 330, 2], [1, 180, 1], [0, 280, 2]] as const;
const GAP = 178, LOOP = GAP * MSG.length;

export const Y110SmishBubble: React.FC = () => {
  const t = useT();
  const bubble = (m: (typeof MSG)[number], y: number, k: number) => {
    const [who, w, lines] = m, h = lines === 2 ? 128 : 88, x = who === 1 ? 470 - w : 40, bad = who === 2;
    const near = Math.exp(-(((y - 420) / 210) ** 2)), sh = bad ? wave(t, 12) * 5 * near : 0;
    return (
      <g key={k} transform={`translate(${x + sh} ${y})`}>
        <path d={who === 1 ? `M26 0H${w - 26}A26 26 0 0 1 ${w} 26V${h}H26A26 26 0 0 1 0 ${h - 26}V26A26 26 0 0 1 26 0Z` : `M26 0H${w - 26}A26 26 0 0 1 ${w} 26V${h - 26}A26 26 0 0 1 ${w - 26} ${h}H0V26A26 26 0 0 1 26 0Z`} fill={bad ? '#ffcf3f' : who === 1 ? '#7b5cf0' : '#e8e2fb'} />
        {Array.from({length: lines}, (_, i) => <rect key={i} x={26} y={30 + i * 38} width={(w - 52) * (i ? 0.62 : 1)} height={14} rx={7} fill={bad ? '#b67a00' : who === 1 ? '#c9bcff' : '#b0a3dc'} />)}
        {bad && <g><rect x={26} y={h - 34} width={0} height={0} /><g transform={`translate(${w - 40} ${h - 16}) scale(${0.35 + near * 0.95})`}>
          <path d="M0 -40V70C0 128 -86 128 -86 66V44" fill="none" stroke="#3a1e8f" strokeWidth={30} strokeLinecap="round" /><path d="M-104 56L-86 4L-56 58Z" fill="#3a1e8f" stroke="#3a1e8f" strokeWidth={8} strokeLinejoin="round" />
          <path d="M0 -40V70C0 128 -86 128 -86 66V44" fill="none" stroke="#ff4f6d" strokeWidth={16} strokeLinecap="round" /><path d="M-98 54L-86 18L-66 54Z" fill="#ff4f6d" /></g></g>}
      </g>
    );
  };
  const off = t * LOOP;
  return (
    <AbsoluteFill style={{background: '#5b3fd6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="sc"><rect x={0} y={96} width={510} height={800} /></clipPath><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7a5cf2" /><stop offset="1" stopColor="#4527b0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <circle cx={1330} cy={560} r={470} fill="#8f74fa" /><circle cx={1330} cy={560} r={350} fill="#a58dff" opacity={0.7} />
        {[[1000, 220, 60, 0.1], [1735, 300, 46, 0.4], [940, 800, 40, 0.7], [1760, 820, 64, 0.9]].map(([x, y, s, p], i) => { const k = 1 + pulse(t, p, 0.05) * 0.35; return <g key={i} transform={`translate(${x} ${y + wave(t, 1, p) * 18}) scale(${k})`}><path d={`M${-s} ${-s * 0.7}H${s}V${s * 0.5}H${-s * 0.2}L${-s * 0.6} ${s}V${s * 0.5}H${-s}Z`} fill={i % 2 ? '#ffcf3f' : '#fff'} stroke={i % 2 ? '#ffcf3f' : '#fff'} strokeWidth={18} strokeLinejoin="round" />{[-1, 0, 1].map((j) => <circle key={j} cx={j * s * 0.5} cy={-s * 0.1 - Math.max(0, wave(t, 5, p - j * 0.1)) * 8} r={s * 0.13} fill="#5b3fd6" />)}</g>; })}
        <g transform={`rotate(${7 + wave(t, 1) * 1.2} 1330 560) translate(1046 20)`}>
          <rect x={26} y={40} width={570} height={1030} rx={72} fill="#2b1580" opacity={0.45} /><rect x={-6} y={0} width={582} height={1030} rx={74} fill="#1f1060" /><rect x={16} y={22} width={538} height={986} rx={54} fill="#fbfaff" />
          <g transform="translate(30 0)">
            <g clipPath="url(#sc)">{MSG.flatMap((m, i) => [0, 1].map((r) => { const y = 96 + i * GAP + r * LOOP - off; return y > -160 && y < 920 ? bubble(m, y, i + r * 10) : null; }))}</g>
          </g>
          <path d="M16 76A54 54 0 0 1 70 22H500A54 54 0 0 1 554 76V122H16Z" fill="#fff" /><path d="M16 122H554" stroke="#e3dcfa" strokeWidth={3} />
          <circle cx={88} cy={82} r={26} fill="#ff4f6d" /><path d="M88 68V86" stroke="#fff" strokeWidth={7} strokeLinecap="round" /><circle cx={88} cy={97} r={4.4} fill="#fff" /><rect x={132} y={70} width={170} height={16} rx={8} fill="#4a3c86" /><rect x={132} y={95} width={96} height={10} rx={5} fill="#c4b8ec" /><rect x={215} y={36} width={140} height={20} rx={10} fill="#1f1060" />
          <path d="M16 900H554V954A54 54 0 0 1 500 1008H70A54 54 0 0 1 16 954Z" fill="#fff" /><rect x={48} y={920} width={390} height={56} rx={28} fill="#eee9fd" /><rect x={76} y={941} width={4} height={26} fill="#5b3fd6" opacity={wave(t, 10) > 0 ? 1 : 0.15} /><circle cx={490} cy={948} r={30} fill="#7b5cf0" /><path d="M478 936L506 948L478 960L483 948Z" fill="#fff" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
