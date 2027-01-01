import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const CA = [[560, 640, 0.8, 0], [960, 560, 0.62, 0.3], [1380, 650, 0.84, 0.6], [820, 830, 1.15, 0.15], [1240, 900, 1.25, 0.8], [330, 880, 1.1, 0.5], [1690, 840, 1.05, 0.05]].sort((a, b) => a[1] - b[1]);
const CB = rg(9, 44, (r, i) => { const y = 520 + r() ** 0.8 * 520; return {x: r() * W, y, s: 0.35 + ((y - 500) / 560) * 0.85, p: r(), k: i}; }).filter((c) => CA.every((q) => Math.hypot(q[0] - c.x, (q[1] - c.y) * 2) > 190 * q[2])).sort((a, b) => a.y - b.y);
export const X0092FloatingCandles: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#0b2e35">
      <defs><LG id="b" c={['#06191f', '#0d3740 .42', '#14535a .7', '#0a2f36']} /><RG id="g" c={['#ffd98a 0 .95', '#ff9a4a .28 .4', '#ff7a3a 1 0']} /><RG id="wg" c={['#ffb45a 0 .75', '#ff8a4a .5 .25', '#ff8a4a 1 0']} /><LG id="c" h c={['#7d0f1c', '#e5404a .3', '#c4202f .6', '#650a16']} /><RG id="tp" c={['#ffd9a0', '#ff8a6a .45', '#d22c38']} /><RG id="cr" c={['#ff7d7a', '#b8172a .55', '#5c0714']} x={0.35} y={0.3} r={0.75} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {rg(3, 24, (r, i) => <circle key={i} cx={r() * W} cy={60 + r() * 330} r={12 + r() * 42} fill={i % 2 ? '#ffb45a' : '#4fa5a0'} opacity={0.05 + 0.09 * (0.5 + 0.5 * wave(t, 1, r()))} />)}
      {rg(5, 120, (r, i) => { const y = 440 + r() ** 1.3 * 640, k = (y - 420) / 660, L = 40 + k * 260; return <path key={i} d={`M${r() * W + 40 * wave(t, 1, r())} ${y}q${L / 2} ${-4 - 6 * k} ${L} 0`} stroke={i % 3 ? '#4fa8a8' : '#031216'} strokeWidth={1.4 + k * 3} fill="none" strokeLinecap="round" opacity={0.14 + 0.16 * (0.5 + 0.5 * wave(t, 2, r()))} />; })}
      {CA.map(([x, y, s, p], i) => { const X = x + 14 * wave(t, 1, p), f = 0.86 + 0.14 * wave(t, 5, p); return <g key={`r${i}`}><ellipse cx={X} cy={y + 30 * s} rx={330 * s} ry={110 * s} fill="url(#wg)" opacity={f * 0.8} />{seq(3).map((j) => { const q = mod(t * 2 + p + j / 3); return <ellipse key={j} cx={X} cy={y + 12 * s} rx={(100 + q * 230) * s} ry={(30 + q * 72) * s} fill="none" stroke="#ffcf9a" strokeWidth={3 * (1 - q) + 0.6} opacity={(1 - q) * 0.5} />; })}{seq(9).map((j) => <path key={j} d={`M${X - (34 - j * 3) * s + 9 * wave(t, 3, j * 0.17 + p)} ${y + (44 + j * 17) * s}h${(68 - j * 6) * s}`} stroke="#ffe0a0" strokeWidth={6 * s} strokeLinecap="round" opacity={(0.5 - j * 0.05) * f} />)}</g>; })}
      {[...CA.map((c) => ({y: c[1], c})), ...CB.map((b) => ({y: b.y, b}))].sort((a, b) => a.y - b.y).map((o, n) => { if ('b' in o) { const b = o.b, X = b.x + 16 * wave(t, 1, b.p), Y = b.y + 3 * wave(t, 2, b.p); return b.k % 6 === 0 ? <g key={n} transform={`translate(${X} ${Y}) rotate(${b.p * 360 + 7 * wave(t, 1, b.p)}) scale(${b.s} ${b.s * 0.55})`}>{seq(24).map((j) => <path key={j} d={`M${-90 + j * 8} 0l${22} ${j % 2 ? 40 - j : -40 + j}`} stroke={j % 3 ? '#2f7a58' : '#56a37c'} strokeWidth={8} strokeLinecap="round" />)}<path d="M-96 0H110" stroke="#4a3320" strokeWidth={8} strokeLinecap="round" /></g> : <g key={n} transform={`translate(${X} ${Y}) scale(${b.s})`}><ellipse cy={20} rx={36} ry={9} fill="#02090b" opacity={0.45} /><circle r={27} fill="url(#cr)" /><path d="M-27 9Q0 24 27 9" stroke="#7fd0d0" strokeWidth={3} fill="none" opacity={0.4} /><ellipse cx={-9} cy={-11} rx={7} ry={4.5} fill="#fff" opacity={0.8} /></g>; }
        const [x, y, s, p] = o.c, X = x + 14 * wave(t, 1, p), Y = y + 4 * wave(t, 2, p); return <g key={n} transform={`translate(${X} ${Y}) rotate(${1.6 * wave(t, 2, p + 0.2)}) scale(${s})`}><circle cy={-74} r={170} fill="url(#g)" opacity={0.8 + 0.12 * wave(t, 5, p)} /><path d="M-104 -34C-100 20 -60 44 0 44C60 44 100 20 104 -34Z" fill="url(#c)" /><path d="M-92 14Q0 54 92 14" stroke="#7fd0d0" strokeWidth={4} fill="none" opacity={0.45} /><ellipse cy={-34} rx={104} ry={27} fill="#8f1420" /><ellipse cy={-34} rx={94} ry={22} fill="url(#tp)" /><path d="M0 -36v-16" stroke="#2a120c" strokeWidth={5} /><path d={`M0 -48C-21 -72 ${-9 + 6 * wave(t, 5, p)} -106 ${7 * wave(t, 4, p)} -142C${15 + 5 * wave(t, 6, p)} -104 21 -72 0 -48Z`} fill="#ffae42" /><path d={`M0 -50C-10 -66 -4 -86 ${3 * wave(t, 4, p)} -106C9 -84 10 -66 0 -50Z`} fill="#fff6d0" /></g>; })}
    </Svg>
  );
};
