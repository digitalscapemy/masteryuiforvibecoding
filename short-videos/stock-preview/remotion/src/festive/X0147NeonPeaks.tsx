import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;

const HZ = 690;
const R1 = [[-40, 690], [150, 560], [270, 610], [480, 380], [600, 500], [690, 450], [930, 210], [1120, 430], [1210, 380], [1400, 560], [1560, 420], [1760, 600], [1840, 560], [1960, 690]], R2 = [[-40, 690], [90, 640], [330, 470], [460, 590], [620, 540], [770, 650], [1000, 500], [1190, 620], [1330, 560], [1530, 640], [1700, 520], [1960, 690]];
const IN = [[[480, 380], [520, 470], [480, 540], [560, 690]], [[930, 210], [900, 330], [960, 430], [910, 560], [940, 690]], [[930, 210], [1010, 360], [1000, 450], [1100, 560], [1090, 690]], [[930, 210], [820, 400], [830, 500], [760, 690]], [[1560, 420], [1540, 520], [1610, 600], [1580, 690]], [[480, 380], [400, 520], [420, 610], [360, 690]]];
const Glow: React.FC<{d: string; c: string; w?: number; o?: number}> = ({d, c, w = 5, o = 1}) => <g fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={o}><path d={d} stroke={c} strokeWidth={w * 7} opacity={0.08} /><path d={d} stroke={c} strokeWidth={w * 3.6} opacity={0.16} /><path d={d} stroke={c} strokeWidth={w * 1.9} opacity={0.45} /><path d={d} stroke="#ffffff" strokeWidth={w * 0.62} opacity={0.92} /></g>;
export const X0147NeonPeaks: React.FC = () => {
  const t = useT();

  const pls = (d: string, c: string, k: number, p: number, w: number) => <g fill="none" strokeLinecap="round">{[[9, 0.1, 0.14], [4.4, 0.34, 0.1], [2, 1, 0.06]].map(([q, o, L], i) => <path key={i} d={d} pathLength={1} stroke={i === 2 ? '#fff' : c} strokeWidth={w * +q} opacity={o} strokeDasharray={`${L} ${1 - +L}`} strokeDashoffset={-mod(t * k + p) + +L / 2} />)}</g>;
  const scene = <g><path d={poly([...R1, [1960, 690], [-40, 690]])} fill="#120a33" /><Glow d={poly(R1, false)} c="#ff3fb4" w={5.5} o={0.9 + 0.1 * wave(t, 3)} />{IN.map((q, i) => <Glow key={i} d={poly(q, false)} c="#b04aff" w={2.6} o={0.45 + 0.3 * wave(t, 2, i * 0.17)} />)}{pls(poly(R1, false), '#ff8ad6', 1, 0, 6)}{pls(poly(R1, false), '#ff8ad6', 1, 0.5, 6)}{IN.map((q, i) => <g key={i}>{pls(poly(q, false), '#d09aff', 2, i * 0.17, 3)}</g>)}<path d={poly([...R2, [1960, 690], [-40, 690]])} fill="#0a0a2c" opacity={0.93} /><Glow d={poly(R2, false)} c="#2fe6ff" w={5} o={0.92} />{pls(poly(R2, false), '#9af6ff', -2, 0.2, 5.5)}</g>;
  return (
    <Svg bg="#070318">
      <defs><LG id="s" c={['#070318', '#160a3a .6', '#4a1560 .95', '#7a1f6a']} /><LG id="i" c={['#1a1046', '#0a0626 .5', '#05021a']} /><LG id="f" c={['#05021a 0 0', '#05021a 1 .94']} /><clipPath id="c"><rect y={HZ} width={W} height={H - HZ} /></clipPath></defs>
      <rect width={W} height={HZ} fill="url(#s)" />{rg(4, 110, (r, i) => { const k = 0.4 + 0.6 * (0.5 + 0.5 * wave(t, 1 + (i % 4), r())); return <circle key={i} cx={r() * W} cy={r() * 600} r={1 + r() * 2.4} fill={i % 3 ? '#fff' : '#9af6ff'} opacity={k} />; })}
      {scene}<rect y={HZ} width={W} height={H - HZ} fill="url(#i)" /><g clipPath="url(#c)"><g transform={`translate(0 ${HZ * 2 - 0}) scale(1 -1)`} opacity={0.42}>{scene}</g>
        {seq(33).map((i) => { const x = (i - 16) * 64; return <path key={i} d={`M${960 + x} ${HZ}L${960 + x * 7} 1080`} stroke="#2fe6ff" strokeWidth={2.4} opacity={0.5} />; })}{seq(13).map((i) => { const u = (i + mod(t * 4)) / 13, y = HZ + 400 * u ** 2.3; return <g key={i}><path d={`M0 ${y}H1920`} stroke="#2fe6ff" strokeWidth={2 + u * 12} opacity={0.14} /><path d={`M0 ${y}H1920`} stroke="#8af4ff" strokeWidth={1 + u * 3.4} opacity={0.35 + 0.5 * u} /></g>; })}<rect y={HZ} width={W} height={H - HZ} fill="url(#f)" opacity={0.6} /></g>
      <Glow d={`M0 ${HZ}H1920`} c="#ff3fb4" w={4} />{rg(9, 70, (r, i) => { const p = mod(r() + t * (1 + (i % 2))), s = 5 + r() * 9; return <path key={i} transform={`translate(${r() * W + 30 * wave(t, 1, r())} ${p * 1140 - 30}) rotate(${360 * t * (i % 2 ? 1 : -1)})`} d={`M${-s} 0H${s}M${-s / 2} ${-s * 0.87}L${s / 2} ${s * 0.87}M${-s / 2} ${s * 0.87}L${s / 2} ${-s * 0.87}`} stroke={i % 3 ? '#9af6ff' : '#ff9adc'} strokeWidth={2} strokeLinecap="round" opacity={0.8} />; })}
    </Svg>
  );
};
