import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const LEAF = 'M0 0C20 -14 40 -60 62 -84C70 -66 84 -58 104 -60C108 -84 124 -108 150 -124C156 -104 172 -94 194 -96C200 -116 218 -134 244 -142C250 -124 266 -112 288 -110C304 -106 330 -60 372 0C330 60 304 106 288 110C266 112 250 124 244 142C218 134 200 116 194 96C172 94 156 104 150 124C124 108 108 84 104 60C84 58 70 66 62 84C40 60 20 14 0 0Z';
const VN = ['M6 0H352', 'M70 0Q86 -30 104 -56', 'M140 0Q150 -50 154 -112', 'M206 0Q222 -60 244 -130', 'M270 0Q284 -40 292 -92', 'M70 0Q86 30 104 56', 'M140 0Q150 50 154 112', 'M206 0Q222 60 244 130', 'M270 0Q284 40 292 92'];
const LV = [[610, 560, -32, 1.05, 0], [590, 590, 196, 1.0, 0.07], [620, 610, 74, 0.86, 0.14]] as number[][];
const BE = [[600, 560, 42], [668, 616, 38], [560, 634, 40], [628, 668, 34]];
export const X0073HollySprig: React.FC = () => {
  const t = useT();

  const u = mod(t + 0.67);
  const pr = (a: number, L = 0.2) => { const p = ss(a, a + L, u), q = ss(0.78 + a * 0.22, 0.9 + a * 0.22, u); return {pathLength: 1, strokeDasharray: `${Math.max(0, p - q)} 2`, strokeDashoffset: -q, opacity: p - q > 0.003 ? 1 : 0}; }, f = (a: number) => ss(a, a + 0.12, u) - ss(0.74 + a * 0.1, 0.84 + a * 0.1, u);
  return (
    <Svg bg="#fbfaf5">
      <defs><RG id="b" c={['#ffffff', '#f8f5ea .7', '#e9e3d0']} r={0.8} /><LG id="lf" h c={['#1d6b4a 0 .9', '#3f9a6c .6 .8', '#8fcaa0 1 .7']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><rect x={50} y={50} width={W - 100} height={H - 100} fill="none" stroke="#1d5c42" strokeWidth={2.5} opacity={0.35} /><rect x={64} y={64} width={W - 128} height={H - 128} fill="none" stroke="#c9302f" strokeWidth={1.5} opacity={0.35} />
      <g transform={`rotate(${1.2 * wave(t, 1)} 600 600)`}>
        <path d="M560 1010C548 880 560 740 600 600" {...pr(0, 0.16)} stroke="#5c4226" strokeWidth={9} fill="none" strokeLinecap="round" />
        {LV.map(([x, y, a, s, d], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 1.4 * wave(t, 2, i / 3)}) scale(${s})`}><path d={LEAF} fill="url(#lf)" opacity={f(0.24 + d) * 0.85} transform="translate(9 10)" /><path d={LEAF} {...pr(0.06 + d, 0.24)} stroke="#123f2c" strokeWidth={6} fill="none" strokeLinejoin="round" />{VN.map((v, k) => <path key={k} d={v} {...pr(0.2 + d + k * 0.012, 0.1)} stroke="#123f2c" strokeWidth={k ? 2.6 : 4} fill="none" strokeLinecap="round" />)}</g>)}
        {BE.map(([x, y, r], i) => { const k = f(0.42 + i * 0.03); return <g key={i} transform={`translate(${x} ${y})`}><circle r={r} fill="#fbfaf5" opacity={k > 0.02 ? 1 : 0} /><circle cx={4} cy={4} r={r * k} fill="#d9343a" /><path d={`M${r} 0A${r} ${r} 0 1 1 ${r - 0.1} -1`} {...pr(0.36 + i * 0.03, 0.12)} stroke="#6b0f1c" strokeWidth={5} fill="none" /><path d={`M${-r * 0.5} ${-r * 0.3}Q${-r * 0.3} ${-r * 0.6} ${r * 0.05} ${-r * 0.6}`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={k} /><circle cx={r * 0.3} cy={r * 0.3} r={4} fill="#6b0f1c" opacity={k} /></g>; })}
      </g>
      {rg(4, 22, (r, i) => { const p = mod(r() + t), x = 1060 + r() * 780, s = 8 + r() * 12; return <g key={i} transform={`translate(${x + 20 * wave(t, 1, r())} ${90 + p * 900}) rotate(${60 * t + r() * 60})`} stroke={i % 3 ? '#1d6b4a' : '#d9343a'} strokeWidth={2.4} strokeLinecap="round" opacity={Math.sin(p * Math.PI) * 0.5}>{[0, 60, 120].map((a) => <path key={a} transform={`rotate(${a})`} d={`M0 ${-s}V${s}`} />)}</g>; })}
    </Svg>
  );
};
