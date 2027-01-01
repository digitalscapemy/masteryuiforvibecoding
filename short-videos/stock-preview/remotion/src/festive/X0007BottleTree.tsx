import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 1300, ROW = [1, 2, 3, 4, 5], BH = 158;
const WALL = rg(33, 84, (r, i) => { const row = Math.floor(i / 12), x = (i % 12) * 172 - (row % 2) * 86 + r() * 16, y = row * 156 + r() * 10; return {d: `M${x + 14} ${y}L${x + 140 + r() * 20} ${y + r() * 12}Q${x + 166} ${y + 30} ${x + 158} ${y + 110}Q${x + 150} ${y + 146} ${x + 120} ${y + 142}L${x + 22} ${y + 146}Q${x - 4} ${y + 120} ${x} ${y + 40}Z`, c: ['#3c3a44', '#45414a', '#34343f', '#4b4650'][Math.floor(r() * 4)]}; });
const BOT = 'M-11 -150H11V-104C12 -84 36 -78 36 -50V-8Q36 0 28 0H-28Q-36 0 -36 -8V-50C-36 -78 -12 -84 -11 -104Z';
const Bottle: React.FC<{x: number; y: number; t: number; i: number}> = ({x, y, t, i}) => {
  const k = 0.55 + 0.45 * wave(t, 2, i * 0.137), lx = 12 * wave(t, 1, i * 0.21), ly = -44 + 22 * wave(t, 2, i * 0.3);
  return <g transform={`translate(${x} ${y})`}><ellipse cx={0} cy={-50} rx={100} ry={120} fill="url(#h)" opacity={k * 0.5} /><path d={BOT} fill="url(#gb)" /><g clipPath="url(#bc)"><ellipse cx={lx} cy={ly} rx={42} ry={56} fill="url(#in)" opacity={0.45 + 0.5 * k} /><circle cx={lx} cy={ly} r={6} fill="#fffbe0" />
    {seq(4).map((j) => <circle key={j} cx={lx * 0.5 + 16 * Math.sin(j * 2.4 + i)} cy={-22 - j * 27 + 4 * wave(t, 1, j * 0.3)} r={3.4} fill="#fff2b0" opacity={0.35 + 0.65 * (0.5 + 0.5 * wave(t, 3, j * 0.25 + i * 0.1))} />)}</g>
    <path d="M-27 -54V-12M-7 -144V-104" stroke="#d9ffe0" strokeWidth={5} opacity={0.5} strokeLinecap="round" /><path d="M30 -46V-10" stroke="#06261a" strokeWidth={6} opacity={0.5} /><rect x={-14} y={-154} width={28} height={12} rx={4} fill="#0e4630" /><path d={BOT} fill="none" stroke="#9be8b4" strokeWidth={1.4} opacity={0.45} /></g>;
};
export const X0007BottleTree: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#23222b">
      <defs><clipPath id="bc"><path d={BOT} /></clipPath><LG id="gb" h c={['#0b4a30', '#1f8a52 .3', '#0f5f3b .7', '#06301f']} /><RG id="in" c={['#fff6b8 0 1', '#e8f27a .3 .75', '#3fae5c 1 0']} /><RG id="h" c={['#d9ef7c 0 .55', '#7cc45a .5 .18', '#7cc45a 1 0']} /><RG id="v" c={['#000 .35 0', '#08070c 1 .8']} x={0.66} y={0.5} r={0.8} /><LG id="sf" c={['#b98150', '#5f3a20']} /><LG id="fl" c={['#4a3326', '#1b120f']} /></defs>
      {WALL.map((w, i) => <path key={i} d={w.d} fill={w.c} />)}
      <ellipse cx={CX} cy={560} rx={720} ry={560} fill="url(#h)" opacity={0.75 + 0.1 * wave(t, 2)} /><rect width={W} height={H} fill="url(#v)" />
      <rect y={985} width={W} height={95} fill="url(#fl)" /><ellipse cx={CX} cy={1004} rx={430} ry={26} fill="#0a0605" opacity={0.7} /><ellipse cx={CX} cy={1012} rx={330} ry={18} fill="#c8d860" opacity={0.16} />
      <rect x={CX - 9} y={170} width={18} height={830} fill="#3a2416" />
      {ROW.map((n, r) => { const y = 342 + r * (BH + 2), w = n * 104 + 36; return <g key={r}><ellipse cx={CX} cy={y + 9} rx={w / 2 + 20} ry={13} fill="#3a2214" /><rect x={CX - w / 2 - 18} y={y} width={w + 36} height={11} rx={5} fill="url(#sf)" />{seq(n).map((i) => <Bottle key={i} x={CX + (i - (n - 1) / 2) * 104} y={y} t={t} i={r * 7 + i * 3} />)}</g>; })}
      <circle cx={CX} cy={134} r={130} fill="url(#h)" /><path d={star(CX, 134, 50, 21)} fill="#ffe28a" stroke="#fff6cf" strokeWidth={3} strokeLinejoin="round" />
      <path d={`M${CX - 54} 1040L${CX - 40} 985H${CX + 40}L${CX + 54} 1040Z`} fill="#5f3a20" />
    </Svg>
  );
};
