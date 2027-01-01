// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X = 960, G0 = '#e8c46a', GD = '#8a6224';
/** kad ilham gaya tarot dengan orb dan tangga bintang: sinar berputar, kad terapung. */
export const Z0998TarotEye: React.FC = () => {
  const t = useT();
  const by = 12 * wave(t, 1), rz = 1.6 * wave(t, 1, 0.3);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[960, 540, 1150]} s={[[0, '#4a2f86'], [0.6, '#281850'], [1, '#120a2a']]} /><LG id="cd" s={[[0, '#2a1a5c'], [0.6, '#4a2f86'], [1, '#7a4f9a']]} /><LG id="gd" u={[660, 90, 1260, 990]} s={[[0, '#fff0b8'], [0.3, '#d9a84a'], [0.6, '#f7dc8f'], [1, '#a8741f']]} /><RG id="o" c={[0.38, 0.32, 0.8]} s={[[0, '#fffdf0'], [0.5, '#ffe08a'], [1, '#d98f2a']]} /><RG id="g" s={[[0, '#fff3c0', 0.9], [0.35, '#ffd980', 0.35], [1, '#ffd980', 0]]} /><clipPath id="c"><rect x={706} y={136} width={508} height={808} rx={12} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(9, (i) => <path key={i} d={`M${i * 250 - 160} -20Q${i * 250 + 60 + 26 * wave(t, 1, i * 0.13)} 300 ${i * 250 - 60} 600T${i * 250 + 30} 1100`} stroke={i % 2 ? '#0c0620' : '#7a5ac0'} strokeWidth={70} fill="none" opacity={0.13} />)}{rg(70, (i) => { const x = hs(i, 1) * W, y = hs(i, 2) * H, s = 0.4 + 0.9 * hs(i, 3); return <path key={i} d="M0 -17Q2 -2 17 0Q2 2 0 17Q-2 2 -17 0Q-2 -2 0 -17Z" fill={G0} opacity={0.4 + 0.45 * wave(t, 1 + (i % 3), hs(i, 4))} transform={`translate(${x} ${y}) scale(${s})`} />; })}
        <rect x={686} y={126} width={580} height={860} rx={34} fill="#07031a" opacity={0.5} transform={`translate(${10 - by * 0.3} ${10 - by}) rotate(${rz} 960 540)`} />
        <g transform={`translate(0 ${by}) rotate(${rz} 960 540)`}><rect x={670} y={100} width={580} height={880} rx={34} fill="#1a0f3a" stroke="url(#gd)" strokeWidth={9} /><rect x={692} y={122} width={536} height={836} rx={20} fill="url(#cd)" stroke="url(#gd)" strokeWidth={5} />
          <g clipPath="url(#c)"><g transform={`rotate(${t * 45} ${X} 420)`}>{rg(32, (i) => <path key={i} d={i % 4 === 0 ? 'M-15 -150L0 -700L15 -150Z' : i % 2 === 0 ? 'M-9 -150L0 -560L9 -150Z' : 'M-2.5 -165V-440H2.5V-165Z'} fill={i % 4 === 0 ? G0 : '#c99a4a'} opacity={i % 4 === 0 ? 0.85 : 0.6} transform={`translate(${X} 420) rotate(${i * 11.25})`} />)}</g>
            {rg(3, (i) => <circle key={i} cx={X} cy={420} r={176 + i * 42} fill="none" stroke={G0} strokeWidth={4} strokeDasharray={['4 14.43', '38 10', '3 20.3'][i]} strokeLinecap="round" opacity={0.85} transform={`rotate(${(i % 2 ? -1 : 1) * t * 180} ${X} 420)`} />)}<circle cx={X} cy={420} r={330} fill="url(#g)" opacity={0.8 + 0.2 * wave(t, 2)} />
            <path d="M700 800Q820 700 960 740T1220 700V960H700Z" fill="#2a1a5c" /><path d="M700 800Q820 700 960 740T1220 700" stroke={G0} strokeWidth={4} fill="none" />{rg(40, (i) => <path key={i} d={`M${706 + i * 13} ${790 - 50 * Math.sin(i * 0.1) + 20 * hs(i, 7)}v${60 + 60 * hs(i, 8)}`} stroke={GD} strokeWidth={2.5} opacity={0.7} />)}
            {rg(8, (i) => { const y = 918 - i * 40, w = 190 - i * 17; return <g key={i}><path d={`M${X - w} ${y}H${X + w}V${y + 40}H${X - w}Z`} fill="#3a2570" stroke={G0} strokeWidth={4} /><path d={`M${X - w} ${y}L${X - w + 17} ${y - 11}H${X + w - 17}L${X + w} ${y}Z`} fill="#f2d88f" opacity={0.55 + 0.45 * Math.pow(0.5 + 0.5 * wave(t, 2, -i / 8), 3)} />{rg(Math.floor(w / 9), (j) => <path key={j} d={`M${X + 6 + j * 9} ${y + 6}v28`} stroke={GD} strokeWidth={2} />)}</g>; })}
            {[[772, 220, 1], [1148, 220, -1]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s} 1) rotate(${7 * wave(t, 1)})`}><path d="M0 -40A40 40 0 1 0 0 40A52 52 0 0 1 0 -40Z" fill={G0} /><path d="M-22 -14v28M-14 -24v48" stroke={GD} strokeWidth={3} /></g>)}</g>
          <circle cx={X} cy={420} r={118} fill="url(#o)" stroke={GD} strokeWidth={6} /><g stroke="#b5762a" strokeWidth={3} fill="none" opacity={0.65}>{rg(8, (i) => <path key={i} d={`M${X + 30 + i * 9} ${420 - 104 + i * 9}A118 118 0 0 1 ${X + 16 + i * 4} ${420 + 112 - i * 5}`} />)}</g><g fill="none" stroke="#8a5a1c" strokeWidth={4}>{[0, 1, 2].map((i) => <ellipse key={i} cx={X} cy={420} rx={Math.abs(118 * Math.cos(Math.PI * (t + i / 3)))} ry={118} opacity={0.5} />)}</g>
          {[[706, 136, 0], [1214, 136, 90], [1214, 944, 180], [706, 944, 270]].map(([x, y, a]) => <g key={a} transform={`translate(${x} ${y}) rotate(${a})`}><path d="M-14 -14H110Q60 10 50 50Q10 60 -14 110Z" fill="#1a0f3a" stroke="url(#gd)" strokeWidth={5} /><circle cx={24} cy={24} r={13} fill={G0} /><path d="M46 6Q40 40 6 46" stroke={G0} strokeWidth={4} fill="none" /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
