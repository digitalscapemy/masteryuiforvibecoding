import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

/** khemah sarkas belang dengan lampu sorot | lampu menyapu, bendera berkibar | padang malam | depan | poster vintaj | merah, krem, nila | atas */
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const star = (R: number, r = R * 0.45, n = 5) => pl(Array.from({length: n * 2}, (_, i) => { const a = (i / n) * Math.PI - Math.PI / 2, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; }));
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;


export const C0323BigTopSpots: React.FC = () => {
  const t = useT();
const fl = (x: number, y: number, c: string, p: number, s = 1) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0V-74" stroke="#f3dfb0" strokeWidth={6} /><path d={`M2 -74Q34 ${-88 + wave(t, 5, p) * 9} 62 ${-70 + wave(t, 5, p + 0.2) * 9}L84 ${-58 + wave(t, 5, p + 0.3) * 12}L62 ${-44 + wave(t, 5, p + 0.2) * 9}Q34 ${-56 + wave(t, 5, p) * 9} 2 -40Z`} fill={c} /></g>;
  const strp = (n: number, top: (u: number) => number[], bot: (u: number) => number[], c1: string, c2: string) => Array.from({length: n}, (_, i) => { const a = i / n, b = (i + 1) / n, K = 6; return <path key={i} d={pl(Array.from({length: K + 1}, (_, k) => top(a + ((b - a) * k) / K)).concat(Array.from({length: K + 1}, (_, k) => bot(b - ((b - a) * k) / K))))} fill={i % 2 ? c1 : c2} />; });
  const roof = (x0: number, w: number, y0: number, y1: number, pk: number) => (v: number) => (u: number) => { const e = (u - 0.5) * 2; return [x0 + e * w * (pk + (1 - pk) * v ** 1.7), y0 + (y1 - y0) * v]; };
  const Rf = ({x, w, y0, y1, n}: {x: number; w: number; y0: number; y1: number; n: number}) => <g>{Array.from({length: 7}, (_, k) => { const f = roof(x, w, y0, y1, 0.03); return <g key={k}>{strp(n, f(k / 7), f((k + 1) / 7), '#c8352e', '#f6e6c0')}</g>; })}<path d={pl(Array.from({length: 15}, (_, k) => roof(x, w, y0, y1, 0.03)(k / 14)(0.62)).concat(Array.from({length: 15}, (_, k) => roof(x, w, y0, y1, 0.03)(1 - k / 14)(1))))} fill="#2a0c1c" opacity={0.22} /></g>;
  return <AbsoluteFill><Svg>
    <defs><Lg id="bg" s={[[0, '#14163c'], [0.6, '#2d2a66'], [1, '#6a3a6e']]} /><Lg id="bm" s={[[0, '#fff2c0', 0], [1, '#fff2c0', 0.6]]} /></defs><rect width={W} height={H} fill="url(#bg)" />
    {many(60, 4, (r) => [60 + r() * 1800, 50 + r() * 520, r(), 7 + r() * 9]).map((p, i) => <path key={i} d={star(p[3], p[3] * 0.4)} transform={`translate(${p[0]} ${p[1]}) scale(${0.7 + 0.35 * wave(t, 2, p[2])})`} fill="#f3dfb0" opacity={0.75} />)}
    {[[330, 0], [560, 0.3], [1360, 0.5], [1590, 0.8]].map((q, i) => <g key={i} transform={`translate(${q[0]} 950) rotate(${(i < 2 ? 8 : -8) + wave(t, 1, q[1]) * 24})`}><path d="M-16 0L-130 -1100H130L16 0Z" fill="url(#bm)" transform="scale(1 1)" opacity={0.75} /></g>)}
    <path d="M0 920Q480 890 960 912T1920 900V1080H0Z" fill="#3a1a3c" />
    {[-1, 1].map((k) => <g key={k}><path d={`M${960 + k * 300 - 190} 700H${960 + k * 300 + 190}L${960 + k * 300 + 210} 930H${960 + k * 300 - 210}Z`} fill="#8a2230" />{strp(8, (u) => [960 + k * 300 - 190 + u * 380, 700], (u) => [960 + k * 300 - 210 + u * 420, 930], '#a82a30', '#dcc79a')}<Rf x={960 + k * 300} w={230} y0={500} y1={710} n={8} />{fl(960 + k * 300, 504, '#f0b43c', k * 0.2 + 0.3, 0.9)}</g>)}
    {strp(14, (u) => [960 - 330 + u * 660, 620], (u) => [960 - 360 + u * 720, 950], '#c8352e', '#f6e6c0')}<path d="M630 620H1290V676H632Z" fill="#2a0c1c" opacity={0.25} /><Rf x={960} w={400} y0={270} y1={626} n={14} /><path d={`M560 622` + Array.from({length: 14}, (_, i) => `q${28.6} ${66 + wave(t, 2, i * 0.07) * 7} 57.1 0`).join('')} fill="#f0b43c" stroke="#c98a1f" strokeWidth={4} />
    <path d="M880 950C884 830 900 740 960 700C1020 740 1036 830 1040 950Z" fill="#1a0a18" /><Gl x={960} y={900} r={130} c="#ffb84a" o={0.8 + 0.15 * wave(t, 6)} /><path d={`M960 700C900 740 880 830 ${860 - wave(t, 2) * 6} 950H900C904 850 920 770 960 700ZM960 700C1020 740 1040 830 ${1060 + wave(t, 2) * 6} 950H1020C1016 850 1000 770 960 700Z`} fill="#f0b43c" />{fl(960, 276, '#c8352e', 0, 1.2)}{fl(560, 626, '#3f9a9a', 0.5, 0.7)}{fl(1360, 626, '#3f9a9a', 0.7, 0.7)}
    {Array.from({length: 27}, (_, i) => { const u = i / 26, x = 80 + u * 1760, y = 640 + Math.abs(Math.sin(u * Math.PI * 4)) * 60; return Math.abs(x - 960) > 430 ? <g key={i}><circle cx={x} cy={y + 60} r={20} fill="#ffe08a" opacity={(Math.floor(t * 10 + 1e-6) + i) % 2 ? 0.28 : 0.1} /><circle cx={x} cy={y + 60} r={8} fill="#fff0b8" /></g> : null; })}
    {[330, 560, 1360, 1590].map((x) => <g key={x} transform={`translate(${x} 950)`}><path d="M-34 30L-20 -14H20L34 30Z" fill="#1a0a18" /><ellipse cy={-16} rx={22} ry={8} fill="#fff6d0" /></g>)}<path d="M0 972Q480 950 960 968T1920 960V1080H0Z" fill="#1f0e24" /><rect x={28} y={28} width={1864} height={1024} rx={26} fill="none" stroke="#f3dfb0" strokeWidth={9} /><rect x={46} y={46} width={1828} height={988} rx={16} fill="none" stroke="#c8352e" strokeWidth={4} />
  </Svg></AbsoluteFill>;
};
