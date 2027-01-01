import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const G = rg(6, 2600, (r) => `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}h${(1 + r() * 2).toFixed(1)}`).join('');
const TR = [[150, 330, 1], [390, 470, 0], [640, 380, 1], [880, 600, 0], [1130, 420, 1], [1370, 520, 0], [1600, 360, 1], [1830, 460, 0]];
const Fir: React.FC<{h: number; w: number; k: number; c: string; o: number}> = ({h, w, k, c, o}) => <g fill={c} opacity={o}>{k ? [0, 1, 2].map((i) => <path key={i} d={`M0 ${-h + i * h * 0.24}L${w * (0.46 + i * 0.22)} ${-h + h * (0.42 + i * 0.27)}H${-w * (0.46 + i * 0.22)}Z`} />) : <path d={`M0 ${-h}L${w} ${-h * 0.05}H${-w}Z`} />}</g>;
export const X0024RisoFirs: React.FC = () => {
  const t = useT();

  const BASE = 900;
  return (
    <Svg bg="#f6efdf">
      <defs><pattern id="dt" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(24)"><circle cx="9" cy="9" r="5" fill="#ff5f7e" /></pattern><pattern id="ln" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><rect width="14" height="5" fill="#0c6f74" /></pattern></defs>
      <circle cx={1480 + 14 * wave(t, 1)} cy={280 + 10 * wave(t, 1, 0.25)} r={150} fill="#ffc93c" opacity={0.95} /><circle cx={1494 - 10 * wave(t, 1)} cy={290} r={150} fill="url(#dt)" opacity={0.4} />
      <path d={`M0 ${BASE - 130}Q480 ${BASE - 250} 960 ${BASE - 120}T${W} ${BASE - 150}V${H}H0Z`} fill="#ffc93c" opacity={0.55} />
      {TR.map(([x, h, k], i) => <g key={i} transform={`translate(${x + 120 + 46 * wave(t, 1, i * 0.13)} ${BASE - 50})`}><Fir h={h * 0.78} w={h * 0.3} k={1 - k} c="#ffc93c" o={0.9} /></g>)}
      {TR.map(([x, h, k], i) => <g key={i} transform={`translate(${x + 40 * wave(t, 1, 0.5 + i * 0.17)} ${BASE})`}><Fir h={h} w={h * 0.36} k={k} c="#ff5f7e" o={0.82} /></g>)}
      {TR.map(([x, h, k], i) => { const dx = 12 + 34 * wave(t, 1, i * 0.21), dy = 8 + 5 * wave(t, 2, i * 0.3); return <g key={i} transform={`translate(${x + dx} ${BASE + dy})`}><Fir h={h * (i % 2 ? 0.94 : 1)} w={h * 0.34} k={k} c={i % 3 === 1 ? 'url(#ln)' : '#0c8f92'} o={0.7} />{seq(5).map((q) => { const on = pulse(t, mod(q * 0.2 + i * 0.13), 0.07); return <circle key={q} cx={(q % 2 ? 1 : -1) * h * 0.05 * (q + 0.4)} cy={-h * 0.82 + q * h * 0.165} r={9 + 7 * on} fill={q % 2 ? '#ffc93c' : '#f6efdf'} />; })}<path transform={`rotate(${mod(t) * 72 * (i % 2 ? 1 : -1)} 0 ${-h})`} d={star(0, -h, 30, 13)} fill={i % 2 ? '#ffc93c' : '#ff5f7e'} /></g>; })}
      <path d={`M0 ${BASE - 10}Q300 ${BASE - 50} 700 ${BASE - 8}T1400 ${BASE - 14}T${W} ${BASE - 20}V${H}H0Z`} fill="#0c8f92" opacity={0.88} /><path d={`M0 ${BASE + 40}Q500 ${BASE} 1000 ${BASE + 44}T${W} ${BASE + 30}V${H}H0Z`} fill="#ff5f7e" opacity={0.8} />
      {rg(5, 46, (r, i) => { const p = mod(r() + t); return <circle key={i} cx={r() * W + 24 * wave(t, 1, r())} cy={p * 1120 - 20} r={5 + r() * 9} fill={['#ff5f7e', '#0c8f92', '#ffc93c'][i % 3]} opacity={0.8} />; })}
      <path d={G} stroke="#f6efdf" strokeWidth={1.8} opacity={0.75} />
    </Svg>
  );
};
