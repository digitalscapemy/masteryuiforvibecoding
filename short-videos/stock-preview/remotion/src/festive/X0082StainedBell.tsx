import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const CX = 960;
type P = {p: number[][]; c: string; k: number; g: number};
const BX = (v: number) => 60 + 30 * v + 250 * v ** 2.6 + 30 * Math.sin(v * Math.PI);
const {BGP, BEL} = (() => { const r = mulberry32(44), BGP: P[] = [], BEL: P[] = []; const pu = (o: P[], p: number[][], c: string) => o.push({p, c, k: r(), g: 0});
  const VI = ['#4b2a8a', '#6a3fb0', '#3a1f6e', '#8a5fd0', '#5a2f9c', '#2f2470', '#9a7ad8']; const nx = 13, ny = 8, G = seq(ny + 1).map((j) => seq(nx + 1).map((i) => [(i / nx) * W + (i > 0 && i < nx ? (r() - 0.5) * 84 + (j % 2) * 30 - 15 : 0), (j / ny) * H + (j > 0 && j < ny ? (r() - 0.5) * 70 : 0)])); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = G[j][i], b = G[j][i + 1], c = G[j + 1][i + 1], d = G[j + 1][i]; if (r() > 0.45) { pu(BGP, [a, b, c], VI[Math.floor(r() * 7)]); pu(BGP, [a, c, d], VI[Math.floor(r() * 7)]); } else pu(BGP, [a, b, c, d], VI[Math.floor(r() * 7)]); }
  const YE = ['#f5c236', '#e89a24', '#ffd968', '#d9801c', '#f7b02c'], V = [0, 0.16, 0.34, 0.54, 0.74, 0.88, 1], Y = (v: number) => 250 + v * 520; for (let j = 0; j < V.length - 1; j++) { const n = [2, 3, 4, 5, 6, 9][j]; for (let i = 0; i < n; i++) { const f = (v: number, q: number) => { const u = (q / n) * 2 - 1; return [CX + u * BX(v) + (q > 0 && q < n && v < 1 ? Math.sin(q * 5 + v * 20) * 10 : 0), Y(v) + (1 - u * u) * 26 * v]; }; pu(BEL, [f(V[j], i), f(V[j], i + 1), f(V[j + 1], i + 1), f(V[j + 1], i)], j === 4 ? ['#c92f4a', '#e8556a'][i % 2] : j === 5 ? ['#ffd968', '#f5c236'][i % 2] : YE[Math.floor(r() * 5)]); } } return {BGP, BEL}; })();
const Pane: React.FC<{q: P; t: number; rx?: number; w?: number}> = ({q, t, w = 9}) => { const x = q.p.reduce((s, a) => s + a[0], 0) / q.p.length, y = q.p.reduce((s, a) => s + a[1], 0) / q.p.length, k = 0.5 + 0.5 * wave(t, 1, -Math.hypot(x - CX, y - 480) / 1500), s = 0.5 + 0.5 * wave(t, 2, q.k); return <path d={poly(q.p)} fill={mix(mix(q.c, '#06030e', 0.42), mix(q.c, '#fff6d8', 0.34), k * k * 0.72 + s * 0.28)} stroke="#0b0812" strokeWidth={w} strokeLinejoin="round" />; };
const LF = (s: number) => [`M0 0Q40 -14 62 -44Q84 -22 118 -34Q128 -60 164 -62Q176 -34 220 -28L0 0Z`, `M0 0Q40 14 62 44Q84 22 118 34Q128 60 164 62Q176 34 220 28L220 -28L0 0Z`][s];
export const X0082StainedBell: React.FC = () => {
  const t = useT();

  const a = 7 * wave(t, 2);
  return (
    <Svg bg="#0b0812">
      <defs><RG id="h" c={['#fff6cf 0 .5', '#ffd968 .5 .14', '#ffd968 1 0']} /><RG id="v" c={['#000 .5 0', '#05020c 1 .6']} r={0.75} /></defs>
      {BGP.map((q, i) => <Pane key={i} q={q} t={t} />)}
      <circle cx={CX} cy={500} r={520 + 14 * wave(t, 1)} fill="none" stroke="#0b0812" strokeWidth={64} /><circle cx={CX} cy={500} r={520 + 14 * wave(t, 1)} fill="none" stroke={mix('#e0a02f', '#fff0b0', 0.3 + 0.3 * wave(t, 1))} strokeWidth={44} strokeDasharray="128 8" strokeDashoffset={-t * 136} />
      <g transform={`rotate(${a} ${CX} 210)`}>
        <path d={`M${CX - 20 - a * 3} 800h40l14 66q-34 34 -68 0Z`} fill={mix('#c92f4a', '#ffb0a0', 0.3 + 0.3 * wave(t, 2))} stroke="#0b0812" strokeWidth={10} strokeLinejoin="round" />
        {BEL.map((q, i) => <Pane key={i} q={q} t={t} w={10} />)}<path d={`M${CX - 58} 252C${CX - 62} 190 ${CX + 62} 190 ${CX + 58} 252Z`} fill="#ffd968" stroke="#0b0812" strokeWidth={10} /><circle cx={CX} cy={180} r={34} fill="none" stroke="#0b0812" strokeWidth={32} /><circle cx={CX} cy={180} r={34} fill="none" stroke="#f5c236" strokeWidth={14} />
      </g>
      {[[-1, 24, 0], [-1, -14, 1], [1, 24, 2], [1, -14, 3]].map(([s, r, i]) => <g key={i} transform={`translate(${CX + s * 26} 214) scale(${s} 1) rotate(${r})`}>{[0, 1].map((k) => <path key={k} d={LF(k)} fill={mix(['#1f7a4c', '#2f9a62'][k], '#d8ffd0', 0.18 + 0.18 * wave(t, 1, i * 0.2 + k * 0.1))} stroke="#0b0812" strokeWidth={9} strokeLinejoin="round" />)}</g>)}
      {[[-30, 226], [30, 226], [0, 262]].map(([x, y], i) => <g key={i}><circle cx={CX + x} cy={y} r={27} fill={mix('#d6283c', '#ffc0a8', 0.15 + 0.2 * wave(t, 2, i / 3))} stroke="#0b0812" strokeWidth={9} /><circle cx={CX + x - 7} cy={y - 8} r={7} fill="#fff" opacity={0.6} /></g>)}
      <circle cx={CX} cy={500} r={640} fill="url(#h)" opacity={0.3 + 0.16 * wave(t, 1)} /><rect width={W} height={H} fill="url(#v)" /><rect x={9} y={9} width={W - 18} height={H - 18} fill="none" stroke="#17131f" strokeWidth={20} />
    </Svg>
  );
};
