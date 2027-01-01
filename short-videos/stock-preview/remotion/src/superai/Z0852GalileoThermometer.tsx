// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const X = 1330, CL = [['#ff8f9c', '#c41f3f'], ['#ffd58a', '#e0911a'], ['#9cf0c0', '#14966a'], ['#9fd2ff', '#1f66cc'], ['#dcb0ff', '#7e37c4'], ['#ffb38f', '#dd5524'], ['#a5f3f2', '#158fa2']];
/** tiub kaca dengan mentol warna terapung: mentol naik turun. */
export const Z0852GalileoThermometer: React.FC = () => {
  const t = useT();
  const B = CL.map((c, i) => { const up = 262 + i * 66, dn = 520 + i * 66 - 20, e = ss(0.15 + i * 0.04, 0.45 + i * 0.045, 0.5 - 0.5 * Math.cos(TAU * t)); return {x: X + [0, -24, 22, -18, 20, -22, 10][i] * (0.7 + 0.3 * wave(t, 1, i * 0.3)), y: lp(dn, up, e) + 5 * wave(t, 2, i * 0.27), c, r: 33 }; });
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" h s={[[0, '#f4ead9'], [0.6, '#fff8ea'], [1, '#e2cfb2']]} /><LG id="gl" h s={[[0, '#a9c6cf', 0.75], [0.12, '#ffffff', 0.5], [0.3, '#dcecef', 0.16], [0.72, '#cfe3e8', 0.2], [0.9, '#8fb4c0', 0.5], [1, '#6f97a5', 0.75]]} />{CL.map((c, i) => <RG key={i} id={`b${i}`} c={[0.38, 0.34, 0.75]} s={[[0, '#fff'], [0.25, c[0]], [1, c[1]]]} />)}<LG id="wd" s={[[0, '#b27a4a'], [1, '#7a4a28']]} /><LG id="br" h s={[[0, '#8d6420'], [0.4, '#ffe9ac'], [1, '#a97a2c']]} /><filter id="bl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={11} /></filter></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g opacity={0.85}><rect x={120} y={-20} width={760} height={820} fill="#cfe7f2" /><circle cx={610} cy={250} r={90} fill="#fff7d8" /><path d="M120 620Q320 500 520 590T880 560V800H120Z" fill="#a8cfae" /><path d="M120 700Q400 610 880 690V800H120Z" fill="#82b38f" /><path d="M500-20V800M120 360H880" stroke="#fffaf0" strokeWidth={26} /><rect x={120} y={-20} width={760} height={820} fill="none" stroke="#fffaf0" strokeWidth={44} /></g>
        {rg(3, (i) => <path key={i} d={`M${200 + i * 230} 0L${900 + i * 330} 900h210L${380 + i * 230} 0Z`} fill="#fff6d8" opacity={0.16 + 0.05 * wave(t, 1, i * 0.33)} />)}
        <rect y={900} width={W} height={180} fill="url(#wd)" /><rect y={900} width={W} height={12} fill="#d9a470" />{rg(6, (i) => <path key={i} d={`M0 ${930 + i * 26}q500 ${i % 2 ? 10 : -10} 960 0t960 0`} stroke="#5d3518" strokeWidth={3} fill="none" opacity={0.35} />)}
        <path d={`M${X - 60} 915h300l240 90h-440Z`} fill="#4a2a12" opacity={0.35} filter="url(#bl)" />{B.map((b, i) => <ellipse key={i} cx={X + 190 + i * 32} cy={950 + i * 8} rx={26} ry={9} fill={b.c[0]} opacity={0.55} />)}
        <path d={`M${X - 78} 188Q${X - 78} 104 ${X} 92Q${X + 78} 104 ${X + 78} 188V880H${X - 78}Z`} fill="#dff0f3" opacity={0.5} /><path d={`M${X - 72} 226H${X + 72}V880H${X - 72}Z`} fill="#bfe0ea" opacity={0.3} /><ellipse cx={X} cy={226} rx={72} ry={10} fill="#eef9fb" opacity={0.8} />
        {B.map((b, i) => <g key={i}><path d={`M${b.x} ${b.y + 30}v14`} stroke="#8d6420" strokeWidth={3} /><rect x={b.x - 11} y={b.y + 42} width={22} height={15} rx={4} fill="url(#br)" /><circle cx={b.x - 4} cy={b.y + 49} r={2.4} fill="#7a5418" /><circle cx={b.x + 4} cy={b.y + 49} r={2.4} fill="#7a5418" opacity={i % 2} /><path d={`M${b.x - 6} ${b.y - b.r + 3}q6-14 12 0Z`} fill={b.c[1]} /><circle cx={b.x} cy={b.y} r={b.r} fill={`url(#b${i})`} /><path d={`M${b.x - b.r + 3} ${b.y + 4}a${b.r - 3} ${b.r - 3} 0 0 0 ${2 * b.r - 6} 0Z`} fill={b.c[1]} opacity={0.55} /><ellipse cx={b.x - 12} cy={b.y - 14} rx={8} ry={5} fill="#fff" opacity={0.9} transform={`rotate(-40 ${b.x - 12} ${b.y - 14})`} /></g>)}
        <path d={`M${X - 78} 188Q${X - 78} 104 ${X} 92Q${X + 78} 104 ${X + 78} 188V880H${X - 78}Z`} fill="url(#gl)" stroke="#8fb4c0" strokeWidth={3} /><path d={`M${X - 54} 190V850`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.75} /><path d={`M${X + 58} 260V640`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.6} /><circle cx={X} cy={86} r={15} fill="#dff0f3" stroke="#8fb4c0" strokeWidth={3} />
        <path d={`M${X - 96} 868H${X + 96}L${X + 124} 926H${X - 124}Z`} fill="url(#br)" /><path d={`M${X - 130} 924H${X + 130}v16H${X - 130}Z`} fill="#8d6420" />
      </svg>
    </AbsoluteFill>
  );
};
