import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const Slice: React.FC<{R: number; c: string; s: number}> = ({R, c, s}) => { const r = mulberry32(s), n = 10; return <g><circle r={R} fill={mix(c, '#7a2f08', 0.35)} /><circle r={R * 0.95} fill={c} /><circle r={R * 0.87} fill="#ffe3b0" /><circle r={R * 0.84} fill={mix(c, '#fff0c0', 0.5)} />{seq(n).map((i) => { const a0 = (i / n) * TAU + 0.05, a1 = ((i + 1) / n) * TAU - 0.05, q = R * (0.8 - r() * 0.03), m = (a0 + a1) / 2; return <g key={i}><path d={`M${Math.cos(m) * R * 0.1} ${Math.sin(m) * R * 0.1}L${Math.cos(a0) * q} ${Math.sin(a0) * q}Q${Math.cos(m) * q * 1.1} ${Math.sin(m) * q * 1.1} ${Math.cos(a1) * q} ${Math.sin(a1) * q}Z`} fill={mix(c, ['#ffb84a', '#e8702a', '#ffcf7a'][i % 3], 0.5)} opacity={0.92} />{seq(5).map((k) => { const b = a0 + (a1 - a0) * (0.2 + k * 0.15); return <path key={k} d={`M${Math.cos(b) * R * (0.3 + r() * 0.1)} ${Math.sin(b) * R * 0.34}L${Math.cos(b) * R * (0.6 + r() * 0.12)} ${Math.sin(b) * R * (0.6 + r() * 0.1)}`} stroke="#fff3cf" strokeWidth={2.4} opacity={0.5} strokeLinecap="round" />; })}</g>; })}<circle r={R * 0.07} fill="#ffe9c0" /><path d={`M${-R * 0.7} ${-R * 0.5}A${R * 0.86} ${R * 0.86} 0 0 1 ${-R * 0.1} ${-R * 0.85}`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.35} strokeLinecap="round" /></g>; };
const Anise: React.FC<{s: number}> = ({s}) => <g transform={`scale(${s})`}>{seq(8).map((i) => <g key={i} transform={`rotate(${i * 45})`}><path d="M0 0C12 -18 15 -40 0 -66C-15 -40 -12 -18 0 0Z" fill="#7a4522" stroke="#4a2410" strokeWidth={2.5} /><path d="M0 -14C5 -24 6 -36 0 -50C-6 -36 -5 -24 0 -14Z" fill="#c98a4a" /><ellipse cy={-32} rx={4} ry={7} fill="#3a1a0a" /></g>)}<circle r={8} fill="#5c3016" /></g>;
const Cin: React.FC<{L: number}> = ({L}) => <g><path d={`M${-L / 2} -20H${L / 2}V20H${-L / 2}Z`} fill="#a8622e" /><path d={`M${-L / 2} -20H${L / 2}V-8H${-L / 2}Z`} fill="#c98148" /><path d={`M${-L / 2} 2H${L / 2}M${-L / 2} 9H${L / 2 - 30}`} stroke="#6b3818" strokeWidth={3} /><ellipse cx={L / 2} rx={9} ry={20} fill="#8a4c22" /><path d={`M${L / 2} -12q5 12 0 22q-4 -8 0 -12`} stroke="#4a2410" strokeWidth={3} fill="none" /></g>;
const OR = [[330, 330, 190, '#f08a24', 1, 3], [690, 250, 140, '#e8641f', -1, 5], [560, 620, 210, '#f59a2e', -1, 7], [190, 790, 160, '#e8641f', 1, 9], [850, 860, 150, '#f08a24', 1, 11], [1000, 130, 96, '#f7ac3e', 1, 13]] as [number, number, number, string, number, number][];
export const X0077OrangeSlices: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#f6ead3">
      <defs><RG id="b" c={['#fffaf0', '#f7ecd6 .6', '#dcc59c']} x={0.55} y={0.4} r={0.85} /><RG id="s" c={['#8a5a2a 0 .4', '#8a5a2a .8 .25', '#8a5a2a 1 0']} /><RG id="w" c={['#f5a94a 0 .22', '#f5a94a 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{[[400, 400, 460], [700, 800, 420], [1500, 900, 300], [1750, 160, 260]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * (1 + 0.02 * wave(t, 1, i / 4))} fill="url(#w)" />)}{rg(4, 90, (r, i) => <circle key={i} cx={r() * W} cy={r() * H} r={1 + r() * 2.4} fill="#c99a5a" opacity={0.3} />)}
      {[[1030, 420, -24, 300], [930, 470, 12, 280], [330, 560, 64, 250]].map(([x, y, a, L], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 2 * wave(t, 1, i / 3)})`}><rect x={-L / 2 + 8} y={-8} width={L} height={40} rx={10} fill="#8a5a2a" opacity={0.28} /><Cin L={L} /></g>)}
      {OR.map(([x, y, R, c, s, k], i) => <g key={i} transform={`translate(${x} ${y + 5 * wave(t, 1, i * 0.17)})`}><circle cx={14} cy={20} r={R * 1.08} fill="url(#s)" /><g transform={`rotate(${s * 360 * t})`}><Slice R={R} c={c} s={k} /></g></g>)}
      {[[860, 590, 1.1, 1], [470, 420, 0.9, -1], [1110, 690, 0.95, -1], [60, 500, 0.9, 1], [640, 990, 0.8, 1]].map(([x, y, s, d], i) => <g key={i} transform={`translate(${x} ${y})`}><circle cx={6} cy={10} r={66 * s} fill="url(#s)" opacity={0.7} /><g transform={`rotate(${d * 90 * t * 1 + i * 13})`}><Anise s={s} /></g></g>)}
      {[[1180, 960, 20, 0.9], [1120, 560, -60, 0.7]].map(([x, y, a, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 3 * wave(t, 1, i / 2)}) scale(${s})`}><path d="M-120 0Q0 -20 130 4" stroke="#6b4a2a" strokeWidth={6} fill="none" />{seq(26).map((j) => <path key={j} d={`M${-112 + j * 9} ${-8 + Math.abs(j - 13) * 0.4}l20 ${j % 2 ? 34 : -34}`} stroke={j % 3 ? '#5f8a5a' : '#7fa872'} strokeWidth={6} strokeLinecap="round" />)}</g>)}
    </Svg>
  );
};
