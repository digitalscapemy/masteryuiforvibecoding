import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W} from '../lib';

/** mesin isih kitar semula, jet udara tolak botol ke tong | jatuh, tolak */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const S0: React.FC = () => {
  const t = useT();
const K = '#1c1c1c', TY = [['#2a6fc9', 420, 0], ['#3f9e5a', 960, 1], ['#f0b429', 1500, 2]] as [string, number, number][];
const it = (k: number) => k === 0 ? <><path d="M-20 52V-16Q-20 -34 -10 -44V-66H10V-44Q20 -34 20 -16V52Z" fill="#2a6fc9" stroke={K} strokeWidth={6} /><rect x={-20} y={-2} width={40} height={26} fill="#f3ead6" stroke={K} strokeWidth={5} /></> : k === 1 ? <><rect x={-28} y={-42} width={56} height={84} rx={8} fill="#3f9e5a" stroke={K} strokeWidth={6} /><path d="M-28 -20H28M-28 20H28" stroke={K} strokeWidth={5} /><circle r={11} fill="#f3ead6" stroke={K} strokeWidth={5} /></> : <><rect x={-40} y={-34} width={80} height={68} fill="#f0b429" stroke={K} strokeWidth={6} /><path d="M-40 -34L0 -4L40 -34M0 -4V34" stroke={K} strokeWidth={5} fill="none" /></>;
return <>
  <rect width={W} height={H} fill="#f3ead6" /><circle cx={1620} cy={210} r={250} fill="#e9dcc0" /><path d="M0 560L360 200V560Z" fill="#e9dcc0" /><rect x={0} y={560} width={W} height={34} fill={K} /><path d="M0 577H1920" stroke="#f3ead6" strokeWidth={8} strokeDasharray="30 30" strokeDashoffset={-t * 60 * 24} />{N(11).map((i) => <g key={i} transform={`translate(${80 + i * 176} 620) rotate(${360 * 10 * t})`}><circle r={25} fill="#d93a2b" stroke={K} strokeWidth={6} /><path d="M-25 0H25" stroke={K} strokeWidth={6} /></g>)}
  {TY.map(([c, x, k]) => { const f = pulse(mod(t * 3), mod(3 * ((x + 120) / 2208 - k / 9)), 0.07); return <g key={k}><path d={`M${x - 150} 760H${x + 150}L${x + 116} 1030H${x - 116}Z`} fill={c} stroke={K} strokeWidth={9} strokeLinejoin="round" /><circle cx={x} cy={900} r={54} fill="#f3ead6" stroke={K} strokeWidth={7} />{N(3).map((j) => <path key={j} d="M0 -36L17 -10H6V10H-6V-10H-17Z" fill={K} transform={`translate(${x} 900) rotate(${j * 120 + t * 360}) translate(0 -6) scale(0.62)`} />)}<rect x={x - 150} y={740} width={300} height={28} fill={K} /><rect x={x - 46} y={300} width={92} height={90} fill="#d93a2b" stroke={K} strokeWidth={8} /><path d={`M${x - 24} 390H${x + 24}L${x + 12} 424H${x - 12}Z`} fill={K} /><path d={`M${x} 0V300`} stroke={K} strokeWidth={14} /><circle cx={x} cy={345} r={17} fill={cm('#f3ead6', '#ffe36a', f)} stroke={K} strokeWidth={6} />{N(3).map((j) => <path key={j} d={`M${x - 24 + j * 24} 436V${436 + 74 * f}`} stroke="#2a6fc9" strokeWidth={9} strokeLinecap="round" opacity={f} />)}</g>; })}
  {N(9).map((n) => { const k = n % 3, X = TY[k][1], u = mod(t * 3 / 3 + n / 9 + 0), v0 = 1920 * 1.15, s = u * v0 - 120, arr = (X + 0) , xx = Math.min(s, arr), q = (s - arr) / 260, y = s < arr ? 560 - (k === 0 ? 55 : k === 1 ? 45 : 37) : 510 + 420 * Math.min(1, q) ** 2; if (q > 1) return null; return <g key={n} transform={`translate(${xx} ${y}) rotate(${s < arr ? 0 : q * (k - 1 || 0.6) * 70})`}>{it(k)}</g>; })}
  {TY.map(([c, x, k]) => <g key={k}><path d={`M${x - 144} 770H${x + 144}L${x + 139} 812H${x - 139}Z`} fill={c} /></g>)}<Gr c={K} o={0.12} n={500} />
</>;
};

export const Z0665RecycleJets: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
