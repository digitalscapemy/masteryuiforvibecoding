// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** fasad konkrit brutalis | bayang matahari menyapu relung | plaza | depan | minimal bayang | kelabu, langit | kiri */
export const U0593ConcreteHall: React.FC = () => {
  const t = useT();
  const s = Math.sin(TAU * t), dx = -70 * s, dy = 50 + 34 * Math.abs(Math.cos(TAU * t)), lit = 0.5 + 0.5 * s;
  const cell = (x, y, w, h, k) => <g key={k}><rect x={x} y={y} width={w} height={h} fill="#8d9298" /><clipPath id={`c${k}`}><rect x={x} y={y} width={w} height={h} /></clipPath><g clipPath={`url(#c${k})`}><rect x={x} y={y} width={w} height={h} fill="#b9bdc1" /><path d={`M${x} ${y}H${x + w}V${y + dy}H${x + (dx > 0 ? dx : 0)}V${y + h}H${x}Z`} fill="#565d67" opacity={dx > 0 ? 1 : 0} /><path d={`M${x} ${y}H${x + w}V${y + h}H${x + w + (dx < 0 ? dx : 0)}V${y + dy}H${x}Z`} fill="#565d67" opacity={dx <= 0 ? 1 : 0} /><rect x={x + w * 0.3} y={y + h * 0.34} width={w * 0.4} height={h * 0.66} fill="#333b47" />{[0, 1, 2, 3].map((j) => <rect key={j} x={x + w * 0.35} y={y + h * (0.42 + j * 0.14)} width={w * 0.3} height={h * 0.05} fill="#ffdf9a" opacity={0.3 + 0.55 * (0.5 + 0.5 * wave(t, 2, (k * 3 + j) * 0.19))} />)}</g></g>;
  return (
    <AbsoluteFill style={{background: '#cfdde8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="sk" c="#a9c4d9,#d3e0e8,#eef0ec" /><LG id="wl" h c="#d6d8d8,#c6c9cb,#b4b8bc" /><pattern id="ct" width="300" height="180" patternUnits="userSpaceOnUse">{A(70, (i) => { const r = mulberry32(i + 1); return <circle key={i} cx={r() * 300} cy={r() * 180} r={0.8 + r() * 2.2} fill={i % 2 ? '#7d848c' : '#fff'} opacity={0.28} />; })}<path d="M0 90H300M0 0H300" stroke="#8d949b" strokeWidth="2" opacity=".35" /></pattern></defs><rect width={W} height={H} fill="url(#sk)" /><circle cx={480 - 330 * s} cy={250 - 60 * Math.abs(Math.cos(TAU * t))} r={54} fill="#fffaf0" opacity={0.9} /><circle cx={480 - 330 * s} cy={250 - 60 * Math.abs(Math.cos(TAU * t))} r={100} fill="#fffaf0" opacity={0.22} />
        <path d="M0 940H1920V1080H0Z" fill="#a9adb0" /><path d={`M760 940H1920L${1920 - dx * 3.2} 1080H${760 - dx * 3.2}Z`} fill="#6b727b" opacity={0.75} /><path d="M0 940H1920V946H0Z" fill="#8d949b" />
        <path d="M900 130H1920V300H900Z" fill="url(#wl)" /><path d="M760 300H1920V940H760Z" fill="url(#wl)" /><path d="M760 300H1920V372H760Z" fill="#dfe1e0" /><path d={`M900 300H1920V${300 + dy * 0.0 + 1}H900Z`} fill="#565d67" /><path d="M760 372H1920V384H760Z" fill="#8d949b" /><path d={`M760 384H1920V${384 + dy * 0.9}H760Z`} fill="#6b727b" opacity={0.8} />
        <rect x={760} y={130} width={1160} height={810} fill="url(#ct)" opacity={0.0} />{A(7, (i) => cell(950 + i * 146, 168, 100, 96, i + 1))}{A(2, (j) => A(6, (i) => cell(816 + i * 190, 470 + j * 232, 138, 190, 10 + j * 6 + i)))}<path d="M900 130H1920V300H1920V940H760V300H900Z" fill="url(#ct)" /><path d="M888 112H1920V136H888Z" fill="#e6e8e6" /><path d="M888 136H1920V144H888Z" fill="#7d848c" />
      </svg>
    </AbsoluteFill>
  );
};
