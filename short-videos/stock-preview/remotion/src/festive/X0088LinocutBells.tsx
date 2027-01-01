import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 960, K = '#a8201f', P = '#f7ecd6';
const BEL = 'M-22 -6C-22 -34 22 -34 22 -6C86 16 104 110 116 214C122 262 150 290 178 316Q0 356 -178 316C-150 290 -122 262 -116 214C-104 110 -86 16 -22 -6Z';
const HT = rg(12, 60, (r) => { const v = r(), y = 30 + v * 250, w = 40 + v * v * 70, x = (r() * 0.9 + 0.05) * w * (r() > 0.25 ? 1 : -0.3) , L = 18 + r() * 34; return `M${x.toFixed(1)} ${y.toFixed(1)}q4 ${(L / 2).toFixed(1)} ${(2 + v * 6).toFixed(1)} ${L.toFixed(1)}q-7 ${(-L * 0.4).toFixed(1)} ${(-2 - v * 6).toFixed(1)} ${(-L).toFixed(1)}Z`; }).join('');
const Needles: React.FC<{s: number; L: number}> = ({s, L}) => <g>{rg(s, 54, (r, i) => { const u = i / 54, k = i % 2 ? 1 : -1, x = u * L, h = 74 - u * 34 + r() * 12; return <path key={i} d={`M${x} ${-26 * Math.sin(u * 3)}l${34 + r() * 12} ${k * h}l6 ${-k * 3}L${x + 9} ${-26 * Math.sin(u * 3)}Z`} fill={K} />; })}<path d={`M-10 0Q${L / 2} -60 ${L + 30} -6`} stroke={K} strokeWidth={13} fill="none" strokeLinecap="round" /><path d={`M0 -4Q${L / 2} -62 ${L} -12`} stroke={P} strokeWidth={3} fill="none" strokeDasharray="22 9" /></g>;
export const X0088LinocutBells: React.FC = () => {
  const t = useT();

  const bell = (x: number, a: number, s: number, p: number) => { const q = a * wave(t, 3, p); return <g transform={`translate(${CX + x} 330) rotate(${(x < 0 ? 17 : -17) + q}) scale(${s})`}><g transform={`translate(${-q * 3.4} 326)`}><path d="M-9 -20H9L7 24H-7Z" fill={K} stroke={P} strokeWidth={6} /><circle cy={38} r={30} fill={K} stroke={P} strokeWidth={8} /></g><path d={BEL} fill={K} stroke={P} strokeWidth={15} strokeLinejoin="round" /><path d={HT} fill={P} /><path d="M-118 204Q0 240 118 204M-124 236Q0 274 124 236" stroke={P} strokeWidth={9} fill="none" /><path d="M-112 218Q0 256 112 218" stroke={P} strokeWidth={8} fill="none" strokeDasharray="10 13" /><path d="M-66 60C-84 110 -90 150 -94 190" stroke={P} strokeWidth={15} fill="none" strokeLinecap="round" /><path d={star(-6, 128, 42, 18)} fill={P} /></g>; };
  return (
    <Svg bg={P}>
      <g>{seq(48).map((i) => { const k = 0.5 + 0.5 * wave(t, 3, i % 2 ? 0.25 : 0.25), a = ((i + 2 * t) / 48) * TAU, r0 = 470 + (i % 2) * 40, r1 = r0 + 90 + 70 * (i % 2 ? k : 1 - k), w = 0.016; const p = (r: number, q: number) => [CX + Math.cos(a + q) * r, 560 + Math.sin(a + q) * r * 0.94]; return <path key={i} d={poly([p(r0, 0), p((r0 + r1) / 2, w), p(r1, 0), p((r0 + r1) / 2, -w)])} fill={K} />; })}</g>
      {rg(5, 46, (r, i) => { const s = 7 + r() * 12, x = r() * W, y = mod(r() + t) * 1120 - 20; return <path key={i} transform={`translate(${x} ${y}) rotate(${r() * 90})`} d={i % 3 ? `M${-s} 0L0 ${-s * 0.5}L${s} 0L0 ${s * 0.5}Z` : star(0, 0, s * 1.2, s * 0.4, 6)} fill={K} opacity={Math.abs(x - CX) > 520 ? 0.9 : 0} />; })}
      {[[200, 1], [200, -1]].map(([a, s], i) => <g key={i} transform={`translate(${CX} 306) scale(${s} 1) rotate(${-6 + 1.4 * wave(t, 1, i / 2)})`}><Needles s={3 + i} L={400} /><g transform={`rotate(${a - 176})`}><Needles s={7 + i} L={300} /></g></g>)}
      {bell(-118, 12, 1.12, 0)}{bell(118, 12, 1.12, 0.5)}
      <g transform={`translate(${CX} 300)`}><path d="M0 0C-90 -110 -240 -90 -224 0C-212 74 -84 60 0 0C84 60 212 74 224 0C240 -90 90 -110 0 0Z" fill={K} stroke={P} strokeWidth={13} strokeLinejoin="round" /><path d="M-36 -8C-90 -56 -176 -56 -176 -4C-170 26 -96 22 -36 -8ZM36 -8C90 -56 176 -56 176 -4C170 26 96 22 36 -8Z" fill={P} /><path d="M-54 -10C-90 -34 -150 -34 -154 -4M54 -10C90 -34 150 -34 154 -4" stroke={K} strokeWidth={6} fill="none" /><path d="M-38 -36Q0 -56 38 -36Q52 0 38 40Q0 58 -38 40Q-52 0 -38 -36Z" fill={K} stroke={P} strokeWidth={11} /><path d="M-16 -32Q-22 4 -14 36M8 -36Q4 4 12 40" stroke={P} strokeWidth={6} fill="none" /></g>
      {[[-92, 214], [92, 214], [0, 196]].map(([x, y], i) => <g key={i}><circle cx={CX + x} cy={y} r={25} fill={K} stroke={P} strokeWidth={8} /><path d={`M${CX + x - 10} ${y - 6}q4 -8 12 -7`} stroke={P} strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}
      <path d={`M0 0H${W}V${H}H0ZM44 40L${W - 48} 46L${W - 40} ${H - 44}L50 ${H - 40}Z`} fill={K} fillRule="evenodd" /><path d={rg(8, 120, (r, i) => { const s = i % 4, u = r(); return s === 0 ? `M${u * W} 14l${20 + r() * 20} 4l-${10} 5Z` : s === 1 ? `M${u * W} ${H - 18}l${20 + r() * 20} 4l-10 5Z` : s === 2 ? `M14 ${u * H}l6 ${20 + r() * 20}l4 -8Z` : `M${W - 20} ${u * H}l6 ${20 + r() * 20}l4 -8Z`; }).join('')} fill={P} />
    </Svg>
  );
};
