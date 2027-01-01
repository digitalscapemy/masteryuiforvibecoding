// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** dewan kayu di hutan pain Nordik | kabus bergerak, burung, lampu tingkap | hutan | depan | cetakan blok | hijau tua, krim | atas */
export const U0561PineHall: React.FC = () => {
  const t = useT();
  const C = ['#a9bda0', '#7c9a80', '#4b705c', '#274a3c', '#14302a'];
  const pine = (x, y, h, c, k) => <g key={k} transform={`translate(${x} ${y})`} fill={c}><rect x={-h * 0.025} y={-h * 0.12} width={h * 0.05} height={h * 0.14} />{A(6, (i) => { const w = h * (0.07 + i * 0.042), y0 = -h + i * h * 0.15; return <path key={i} d={`M0 ${y0}L${w} ${y0 + h * 0.22}L${w * 0.62} ${y0 + h * 0.19}L${w * 0.3} ${y0 + h * 0.235}L0 ${y0 + h * 0.2}L${-w * 0.3} ${y0 + h * 0.235}L${-w * 0.62} ${y0 + h * 0.19}L${-w} ${y0 + h * 0.22}Z`} />; })}</g>;
  const row = (l, n, y, h) => A(n, (i) => { const r = mulberry32(l * 40 + i + 2); return pine((i + 0.1 + r() * 0.8) / n * 2000 - 40, y + r() * 30, h * (0.75 + r() * 0.5), C[l], `${l}${i}`); });
  const fog = (y, h, s, o, p) => <g opacity={o}>{[0, 1].map((k) => <path key={k} transform={`translate(${(-fr(t * s + p) + k) * 1920} 0)`} d={`M0 ${y + h}` + A(33, (i) => `L${i * 60} ${(y + 24 * Math.sin(TAU * i / 32 * 2 + p * 9) + 14 * Math.sin(TAU * i / 32 * 5)).toFixed(1)}`).join('') + `L1921 ${y + h}` + A(33, (i) => `L${1920 - i * 60} ${(y + h + 20 * Math.sin(TAU * i / 32 * 3 + p * 5)).toFixed(1)}`).join('') + 'Z'} fill="url(#fg)" />)}</g>;
  return (
    <AbsoluteFill style={{background: '#e9e2c8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="sk" c="#d9d6b8,#efe8cf,#e9e2c8" /><LG id="fg" c="#f3eed9,#f3eed900" /><pattern id="gr" width="150" height="40" patternUnits="userSpaceOnUse"><path d="M4 8h40M70 14h50M20 26h60M100 33h34" stroke="#f3eed9" strokeWidth="3" opacity=".16" /></pattern><pattern id="wd" width="18" height="400" patternUnits="userSpaceOnUse"><rect width="18" height="400" fill="#8a5a38" /><path d="M1 0V400" stroke="#5c3a22" strokeWidth="3.5" /><path d="M9 20V90M12 150V230M7 280V360" stroke="#6f4629" strokeWidth="2" /></pattern></defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={420} cy={260} r={92} fill="#e2703f" /><path d="M0 620L300 430L560 560L860 380L1180 570L1480 420L1920 600V900H0Z" fill="#c3cdb0" />
        {A(7, (i) => { const u = fr(i * 0.03 + t), x = -120 + u * 2160, y = 250 - 60 * Math.sin(u * 5) + (i % 3) * 30 + Math.abs(i - 3) * 14, f = 12 * Math.sin(TAU * t * 12 + i); return <path key={i} d={`M${x - 26} ${y - f}Q${x - 12} ${y - 8} ${x} ${y}Q${x + 12} ${y - 8} ${x + 26} ${y - f}`} stroke="#14302a" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
        {row(0, 26, 660, 250)}{fog(560, 190, 1, 0.9, 0)}{row(1, 20, 740, 330)}{fog(650, 190, 1, 0.9, 0.4)}{row(2, 15, 820, 420)}{fog(730, 170, 2, 0.75, 0.7)}
        <g><path d="M780 870H1560V650L1540 640H800L780 650Z" fill="url(#wd)" /><path d="M740 656L820 590H1520L1600 656Z" fill="#14302a" /><path d="M740 656H1600V676H740Z" fill="#0c211c" />{A(9, (i) => <g key={i}><rect x={816 + i * 82} y={706} width={54} height={104} fill="#14302a" /><rect x={822 + i * 82} y={712} width={42} height={92} fill="#ffcf6b" opacity={0.78 + 0.22 * wave(t, 2, i * 0.17)} /><path d={`M${843 + i * 82} 712V804M${822 + i * 82} 758h42`} stroke="#14302a" strokeWidth={4} /></g>)}{[900, 1100, 1300, 1460].map((x, i) => <g key={x}><path d={`M${x} 612V556h44v56Z`} fill="#14302a" />{[0, 1, 2].map((j) => { const u = fr(t + j / 3 + i * 0.21); return <circle key={j} cx={x + 22 + 40 * u + 10 * Math.sin(u * 9)} cy={548 - u * 130} r={12 + 26 * u} fill="#f3eed9" opacity={0.75 * Math.sin(Math.PI * u)} />; })}</g>)}</g>
        <path d="M0 880Q480 840 960 872T1920 850V1080H0Z" fill="#274a3c" />{fog(820, 130, 1, 0.55, 0.2)}{[[90, 1010, 640], [300, 1040, 500], [1690, 1020, 620], [1860, 1050, 720]].map(([x, y, h], i) => pine(x, y, h, C[4], `f${i}`))}<path d="M0 990Q480 950 960 985T1920 965V1080H0Z" fill="#14302a" /><rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
