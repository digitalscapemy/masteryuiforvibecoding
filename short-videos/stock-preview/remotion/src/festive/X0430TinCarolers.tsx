import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
const star = (x: number, y: number, r: number, n = 5, k = 0.42, a = -90) => poly(ar(n * 2, (i) => { const q = ((a + (i * 180) / n) * Math.PI) / 180, R = i % 2 ? r * k : r; return [x + Math.cos(q) * R, y + Math.sin(q) * R]; }));
/** Hablur salji enam lengan (garis). */
const flake = (x: number, y: number, r: number, a = 0) => ar(6, (i) => { const q = a + (i * TAU) / 6, c = Math.cos(q), s = Math.sin(q), P = (u: number, v: number) => `${f1(x + (c * u - s * v) * r)} ${f1(y + (s * u + c * v) * r)}`; return `M${P(0, 0)}L${P(1, 0)}M${P(0.45, 0)}L${P(0.68, 0.2)}M${P(0.45, 0)}L${P(0.68, -0.2)}M${P(0.7, 0)}L${P(0.88, 0.15)}M${P(0.7, 0)}L${P(0.88, -0.15)}`; }).join('');
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
/** Topi merah berbulu putih; asas di (0,0), lebar ~100. */
const Hat: React.FC<{x: number; y: number; s?: number; r?: number; w?: number; c?: string}> = ({x, y, s = 1, r = 0, w = 0, c = '#d3222f'}) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})`}>
    <path d={`M-50 -6C-46 -60 -12 -98 26 -96C58 -92 ${78 + w} -66 ${82 + w} -32C64 -52 50 -56 40 -52C48 -36 50 -20 50 -6Z`} fill={c} />
    <path d={`M40 -52C22 -62 4 -58 -8 -44C10 -52 26 -44 34 -6L50 -6C50 -20 48 -36 40 -52Z`} fill="#000" opacity={0.18} />
    <circle cx={82 + w} cy={-26} r={15} fill="#fff" /><circle cx={85 + w} cy={-22} r={11} fill="#dfe6f2" />
    <rect x={-60} y={-18} width={120} height={28} rx={14} fill="#fff" /><rect x={-52} y={-2} width={106} height={10} rx={5} fill="#d9e1ee" />
  </g>
);
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0430TinCarolers: React.FC = () => {
  const t = useT();
  const bot = (x: number, s: number, c: string, d: string, ph: number, kind: number) => { const o = Math.max(0, wave(t, 5, ph)) * 0.6 + Math.max(0, wave(t, 10, ph * 2)) * 0.4, sw = wave(t, 5, ph) * 3.2, up = Math.abs(wave(t, 5, ph)) * 9; return <g key={x} transform={`translate(${x} 930) scale(${s}) rotate(${f1(sw)})`}>
    <ellipse cy={4} rx={150} ry={18} fill="#5c2b2f" opacity={0.3} /><rect x={-78} y={-64} width={58} height={64} rx={8} fill={d} /><rect x={20} y={-64} width={58} height={64} rx={8} fill={d} /><path d="M-92 0V-20H-10V0ZM10 0V-20H92V0Z" fill="#3b2230" />
    <g transform={`translate(0 ${f1(-up)})`}><path d="M-112 -270H112L96 -58H-96Z" fill={c} /><path d="M20 -270H112L96 -58H20Z" fill={d} opacity={0.55} /><path d="M-112 -270H112L96 -58H-96Z" fill="url(#ht)" opacity={0.3} />
      {kind === 0 ? <g><circle cy={-166} r={48} fill="#fff1d2" /><path d={`M0 -166L${f1(Math.sin(wave(t, 5, ph) * 0.9) * 36)} ${f1(-166 - Math.cos(wave(t, 5, ph) * 0.9) * 36)}`} stroke="#d93a3a" strokeWidth={7} strokeLinecap="round" /><circle cy={-166} r={7} fill="#3b2230" /></g> : kind === 1 ? <g>{ar(6, (i) => <circle key={i} cx={-40 + (i % 3) * 40} cy={-190 + Math.floor(i / 3) * 44} r={14} fill={wave(t, 5, i / 6) > 0 ? '#ffe27a' : '#fff1d2'} stroke="#3b2230" strokeWidth={4} />)}</g> : <g>{ar(5, (i) => <rect key={i} x={-52} y={-212 + i * 22} width={f1(104 * (0.45 + 0.55 * Math.abs(wave(t, 5, i * 0.13))))} height={12} rx={6} fill="#fff1d2" />)}</g>}
      {[-1, 1].map((f) => <g key={f} transform={`translate(${f * 112} -250) rotate(${f1(f * (-18 - 15 * Math.abs(wave(t, 5, ph))))})`}><path d="M0 0V100" stroke="#b9a58c" strokeWidth={26} strokeDasharray="10 5" /><path d="M0 96C-26 96 -28 132 -14 140M0 96C26 96 28 132 14 140" stroke="#3b2230" strokeWidth={11} fill="none" strokeLinecap="round" /><circle r={20} fill={d} /></g>)}
      <g transform={`translate(-44 -198) rotate(-6)`} />
      <rect x={-30} y={-296} width={60} height={30} fill="#b9a58c" /><g transform={`rotate(${f1(sw * 1.6)} 0 -290)`}>{kind === 1 ? <path d="M-96 -296V-380A96 96 0 0 1 96 -380V-296Z" fill={c} /> : <rect x={-100} y={-446} width={200} height={154} rx={kind ? 50 : 14} fill={c} />}<rect x={20} y={-430} width={78} height={132} rx={20} fill={d} opacity={0.4} />{[-42, 42].map((e) => <g key={e}><circle cx={e} cy={-392} r={25} fill="#fff1d2" stroke="#3b2230" strokeWidth={5} /><circle cx={e} cy={-396} r={11} fill="#3b2230" /></g>)}<rect x={-40} y={f1(-352)} width={80} height={f1(14 + 34 * o)} rx={12} fill="#3b2230" />{ar(4, (i) => <path key={i} d={`M${-24 + i * 16} -350v${f1(10 + 32 * o)}`} stroke="#fff1d2" strokeWidth={4} opacity={0.7} />)}<circle cx={-112} cy={-376} r={15} fill={d} /><circle cx={112} cy={-376} r={15} fill={d} />{kind === 2 ? <g><path d="M0 -446V-496" stroke="#3b2230" strokeWidth={7} /><path d={star(0, -512, 30, 5, 0.5)} fill="#ffd257" stroke="#3b2230" strokeWidth={5} /></g> : <Hat x={4} y={kind ? -470 : -446} s={1.4} r={kind ? 0 : -5} w={sw} />}</g></g>
    {kind === 0 && <g transform={`rotate(${f1(t * 360 * 5)} 132 -150)`}><circle cx={132} cy={-150} r={8} fill="#3b2230" /></g>}</g>; };
  const note = (i: number) => { const k = mod(t + i / 9), x = 760 + (i * 263) % 980 - k * 120, y = 470 - k * 440, s = 0.8 + (i % 3) * 0.25, c = ['#d93a3a', '#2b8a78', '#3b2230'][i % 3]; return <T key={i} x={x + wave(t, 3, i * 0.2) * 20} y={y} s={s} r={wave(t, 2, i * 0.3) * 16} o={f1(Math.min(1, k * 7, (1 - k) * 4))}>{i % 2 ? <path d="M-34 30a17 13 0 1 0 14 12V-32L36 -46V20a17 13 0 1 0 14 12V-76L-34 -54Z" fill={c} /> : <path d="M-6 34a20 15 0 1 0 14 14V-26C26 -18 36 0 30 22C50 -4 36 -34 8 -62H-6Z" fill={c} />}</T>; };
  return (
    <Svg bg="#f9dfa6">
      <defs><pattern id="ht" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={7} cy={7} r={3.6} fill="#3b2230" /></pattern><pattern id="h2" width={22} height={22} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={11} cy={11} r={6} fill="#f2a65a" /></pattern><Lg id="fa" s={[[0, '#fff', 0], [1, '#fff', 1]]} /><mask id="m"><rect width={W} height={H} fill="url(#fa)" /></mask></defs>
      {ar(18, (i) => { const a = (i / 18) * TAU + t * TAU / 18, b = a + TAU / 36; return <path key={i} d={`M1230 620L${f1(1230 + Math.cos(a) * 1600)} ${f1(620 + Math.sin(a) * 1600)}L${f1(1230 + Math.cos(b) * 1600)} ${f1(620 + Math.sin(b) * 1600)}Z`} fill="#fbeccb" />; })}<rect width={W} height={H} fill="url(#h2)" mask="url(#m)" opacity={0.6} />
      {rng(8, 34, (r, i) => <path key={i} d={flake(r() * W, mod(r() + t) * 1140 - 30, 9 + r() * 13, t * TAU / 6)} stroke="#d93a3a" strokeWidth={4} strokeLinecap="round" opacity={0.5} />)}
      {ar(9, note)}
      <path d="M560 930C560 890 660 880 760 886C900 860 1100 880 1240 872C1420 860 1620 876 1740 888C1860 884 1900 900 1920 930V1080H560C520 1040 540 970 560 930Z" fill="#fffaf0" /><path d="M0 960C200 930 420 950 600 940L1920 950V1080H0Z" fill="#fffaf0" /><path d="M0 1010C500 980 1200 1040 1920 1000V1080H0Z" fill="#e9d3b4" />
      {bot(860, 1, '#3fa08f', '#1f6b62', 0.1, 2)}{bot(1610, 1, '#f2b23e', '#c67d1e', 0.55, 1)}{bot(1236, 1.2, '#e2493f', '#a32a32', 0.3, 0)}
    </Svg>
  );
};
