// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const X = 1290, LF = [[-62, 250, 1.1], [-34, 330, 1.25], [-8, 400, 1.35], [20, 350, 1.25], [46, 280, 1.1], [70, 200, 0.9], [-84, 170, 0.85]];
const Lf = ({s}) => <g transform={`scale(${s})`}><path d="M0 0C-92 -24 -112 -128 0 -214C112 -128 92 -24 0 0Z" fill="#2f9460" /><path d="M0 0C92 -24 112 -128 0 -214Z" fill="#46b67c" /><path d="M0 0V-196" stroke="#c9f0d3" strokeWidth={5} />{[40, 80, 120].map((y) => <path key={y} d={`M0 ${-y}L-56 ${-y - 40}M0 ${-y}L56 ${-y - 40}`} stroke="#c9f0d3" strokeWidth={3.5} opacity={0.75} />)}{[56, 98].map((y) => <g key={`c${y}`}><path d={`M-90 ${-y - 20}L-44 ${-y - 6}L-88 ${-y + 6}Z`} fill="#eef6ef" opacity={0} /></g>)}</g>;
const Card = ({x, y, w, h, ch, p, t}) => <g transform={`translate(${x} ${y + 10 * wave(t, 1, p)})`}><rect x={8} y={14} width={w} height={h} rx={30} fill="#2b5a44" opacity={0.13} /><rect width={w} height={h} rx={30} fill="#fff" />{ch}</g>;
/** pokok pasu dengan widget terapung tanpa teks: gelang isi, graf bergerak. */
export const Z0923PlantSensorTags: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#eff7ef'], [1, '#d5eadb']]} /><LG id="pt" h s={[[0, '#ffffff'], [0.6, '#f0efe9'], [1, '#cfcfc6']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={X} cy={520} r={430} fill="#fff" opacity={0.5} /><rect y={890} width={W} height={190} fill="#fbfbf8" /><rect y={890} width={W} height={9} fill="#fff" /><ellipse cx={X + 40} cy={930} rx={290} ry={26} fill="#6d8f7a" opacity={0.28} />
        {LF.map(([a, L, s], i) => { const q = a + 2.6 * wave(t, 2, i * 0.14), e = pol(X, 700, L, (q - 90) / 57.3), m = pol(X, 700, L * 0.5, (q * 0.5 - 90) / 57.3); return <g key={i}><path d={`M${X} 712Q${m[0]} ${m[1]} ${e[0]} ${e[1]}`} stroke="#2a7a50" strokeWidth={11} fill="none" strokeLinecap="round" /><g transform={`translate(${e[0]} ${e[1]}) rotate(${q * 0.9})`}><Lf s={s * 0.82} /></g></g>; })}
        <path d={`M${X - 150} 690H${X + 150}L${X + 116} 912Q${X + 112} 930 ${X + 90} 930H${X - 90}Q${X - 112} 930 ${X - 116} 912Z`} fill="url(#pt)" /><rect x={X - 166} y={672} width={332} height={48} rx={14} fill="#fff" /><rect x={X - 166} y={708} width={332} height={12} rx={6} fill="#d9d9d0" /><ellipse cx={X} cy={680} rx={140} ry={12} fill="#6b4a33" />
        <g transform={`translate(${X + 84} 684)`}><rect x={-9} y={-120} width={18} height={130} rx={8} fill="#e9eef0" stroke="#a9bab2" strokeWidth={3} /><circle cy={-132} r={26} fill="#fff" stroke="#a9bab2" strokeWidth={4} /><circle cy={-132} r={10} fill="#2fc47f" opacity={0.5 + 0.5 * wave(t, 4)} />{rg(3, (i) => { const k = fr(t * 2 + i / 3); return <circle key={i} cy={-132} r={26 + 60 * k} fill="none" stroke="#2fc47f" strokeWidth={4} opacity={0.7 * (1 - k)} />; })}</g>
        {[[830, 300, 1060, 420], [820, 640, 1100, 660], [1610, 330, 1500, 400]].map(([a, b, d, e], i) => <g key={i}><path d={`M${a} ${b}Q${(a + d) / 2} ${b} ${d} ${e}`} stroke="#6fae8c" strokeWidth={4} strokeDasharray="3 13" strokeLinecap="round" fill="none" strokeDashoffset={-t * 160} /><circle cx={d} cy={e} r={10} fill="#fff" stroke="#2fc47f" strokeWidth={5} /></g>)}
        <Card t={t} x={540} y={200} w={290} h={220} p={0} ch={<g>{(() => { const k = 0.62 + 0.2 * wave(t, 1), C = TAU * 62; return <g><circle cx={92} cy={110} r={62} fill="none" stroke="#dff0e4" strokeWidth={20} /><circle cx={92} cy={110} r={62} fill="none" stroke="#2f9be0" strokeWidth={20} strokeLinecap="round" strokeDasharray={`${C * k} ${C}`} transform="rotate(-90 92 110)" /><path d="M92 76q28 36 0 58q-28-22 0-58Z" fill="#2f9be0" /></g>; })()}{[0, 1, 2].map((i) => <rect key={i} x={182} y={70 + i * 32} width={80 - i * 18} height={14} rx={7} fill={i ? '#dff0e4' : '#8fc7ee'} />)}</g>} />
        <Card t={t} x={500} y={540} w={320} h={210} p={0.35} ch={<g>{rg(7, (i) => { const h = 40 + 84 * (0.5 + 0.5 * wave(t, 1, i * 0.14)); return <rect key={i} x={34 + i * 37} y={170 - h} width={24} height={h} rx={9} fill={i === 4 ? '#ffb02e' : '#4fbf86'} />; })}<rect x={34} y={26} width={110} height={12} rx={6} fill="#dff0e4" /></g>} />
        <Card t={t} x={1600} y={230} w={230} h={210} p={0.6} ch={<g><circle cx={115} cy={84} r={34} fill="#ffc23c" />{rg(8, (i) => <path key={i} d="M0 -48V-62" stroke="#ffc23c" strokeWidth={9} strokeLinecap="round" transform={`translate(115 84) rotate(${i * 45 + t * 90})`} />)}<rect x={34} y={164} width={162} height={14} rx={7} fill="#dff0e4" /><rect x={34} y={164} width={100 + 40 * wave(t, 1, 0.2)} height={14} rx={7} fill="#ffc23c" /></g>} />
      </svg>
    </AbsoluteFill>
  );
};
