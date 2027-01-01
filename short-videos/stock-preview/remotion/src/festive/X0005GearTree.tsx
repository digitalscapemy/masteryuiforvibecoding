import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const MO = 8.6;
type G = {x: number; y: number; N: number; u: number; s: number; c: number};
const GS: G[] = [];
const add = (p: G | null, N: number, a: number, c: number, x = 0, y = 0) => {
  if (!p) { const g = {x, y, N, u: 0, s: 1, c}; GS.push(g); return g; }
  const d = ((p.N + N) * MO) / 2, uA = ((a - p.u) * p.N) / TAU, g = {x: p.x + Math.cos(a) * d, y: p.y + Math.sin(a) * d, N, u: a + Math.PI - ((0.5 - uA) * TAU) / N, s: -p.s, c}; GS.push(g); return g;
};
(() => { let m = add(null, 12, 0, 0, 640, 236); [[16, 1], [16, 2], [16, 3], [16, 4]].forEach(([N, k], row) => { m = add(m, N, Math.PI / 2, row % 3); [0, Math.PI].forEach((a, q) => { let s = m; for (let i = 0; i < k - (row ? 0 : 0); i++) s = add(s, 12, a, (row + i + q + 1) % 3); }); }); })();
const gear = (N: number) => { const R = (N * MO) / 2, p: number[][] = []; for (let i = 0; i < N; i++) { const a = (i / N) * TAU, w = TAU / N; ([[-0.3, -8.4], [-0.17, 7], [0.17, 7], [0.3, -8.4]] as number[][]).forEach(([q, r]) => p.push([Math.cos(a + q * w) * (R + r), Math.sin(a + q * w) * (R + r)])); } return poly(p); };
const SP: Record<number, string> = {12: gear(12), 16: gear(16)};
const COL = [['#f3cf7a', '#b07a2a', '#6a431a'], ['#eaa27a', '#a4532f', '#5b2717'], ['#d9dad2', '#8b8d88', '#4b4d4c']];
const Gear: React.FC<{g: G; t: number}> = ({g, t}) => {
  const R = (g.N * MO) / 2, sp = g.N / 4, rot = (g.u * 180) / Math.PI + g.s * t * 360 * (12 / g.N), c = COL[g.c];
  return <g transform={`translate(${g.x} ${g.y})`}><circle cx={7} cy={10} r={R + 4} fill="#050403" opacity={0.5} /><g transform={`rotate(${rot})`}><path d={SP[g.N]} fill={c[1]} stroke={c[2]} strokeWidth={2} /><circle r={R - 15} fill="#17100c" />{seq(sp).map((i) => <path key={i} transform={`rotate(${(i * 360) / sp})`} d={`M-8 0L-5 ${-R + 12}H5L8 0Z`} fill={c[1]} stroke={c[2]} strokeWidth={1} />)}</g><circle r={R - 11} fill="none" stroke={`url(#m${g.c})`} strokeWidth={9} /><circle r={R - 16} fill="none" stroke={c[2]} strokeWidth={2} /><circle r={15} fill={`url(#m${g.c})`} stroke={c[2]} strokeWidth={2} /><circle r={5.5} fill="#1c120c" /></g>;
};
export const X0005GearTree: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#15100d">
      <defs><RG id="b" c={['#5b3a22', '#2a1b13 .55', '#0f0b09']} x={0.34} y={0.45} r={0.8} />{COL.map((c, i) => <LG key={i} id={`m${i}`} d c={[c[0], c[1] + ' .5', c[2]]} />)}<RG id="gl" c={['#ffe6a0 0 .9', '#ffb84d .3 .4', '#ffb84d 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {seq(5).map((i) => <g key={i}><path d={`M${i * 480} 0V${H}`} stroke="#0c0806" strokeWidth={5} opacity={0.6} /><path d={`M${i * 480 + 4} 0V${H}`} stroke="#8a5a34" strokeWidth={1.5} opacity={0.35} />{seq(9).map((k) => <circle key={k} cx={i * 480 + 24} cy={60 + k * 120} r={6} fill="#7a5233" opacity={0.5} />)}</g>)}
      {[[1560, 300, 3.1, 1], [1830, 860, 3.9, -1], [1240, 960, 2.2, 1]].map(([x, y, s, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${k * 90 * t})`} opacity={0.16}><path d={SP[16]} fill="#c98a4a" /><circle r={48} fill="#1d130d" />{seq(4).map((q) => <path key={q} transform={`rotate(${q * 90})`} d="M-9 0L-6 -56H6L9 0Z" fill="#c98a4a" />)}</g>)}
      <rect x={612} y={800} width={56} height={240} fill="url(#m1)" /><path d="M500 1036H780L800 1080H480Z" fill="url(#m0)" /><path d="M500 1036H780" stroke="#ffe7ae" strokeWidth={3} />
      {GS.map((g, i) => <Gear key={i} g={g} t={t} />)}
      <circle cx={640} cy={140} r={170} fill="url(#gl)" opacity={0.7 + 0.2 * wave(t, 3)} /><g transform={`translate(640 140) rotate(${t * 45})`}><path d={star(0, 0, 62, 34, 8)} fill="url(#m0)" stroke="#6a431a" strokeWidth={3} /><circle r={18} fill="#2a1a10" stroke="#ffe7ae" strokeWidth={3} /></g>
      {rg(12, 22, (r, i) => { const g = GS[1 + Math.floor(r() * (GS.length - 1))], k = pulse(t, r(), 0.05); return <g key={i} opacity={k}><circle cx={g.x - 20} cy={g.y - 24} r={34} fill="url(#gl)" /></g>; })}
    </Svg>
  );
};
