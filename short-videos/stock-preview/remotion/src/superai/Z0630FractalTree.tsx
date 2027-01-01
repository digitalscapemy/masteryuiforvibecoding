import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** pokok hipotesis bercabang, dahan dicantas dan satu berbuah | tumbuh, gugur */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

type Br = {a: number[]; b: number[]; w: number; d: number; id: string}; const BR: Br[] = []; const r0 = mulberry32(12);
const grow = (x: number, y: number, a: number, L: number, d: number, id: string) => { const b = [x + Math.cos(a) * L, y - Math.sin(a) * L]; BR.push({a: [x, y], b, w: 46 * 0.66 ** d, d, id}); if (d < 6) { const s = 0.36 + r0() * 0.2; grow(b[0], b[1], a + s, L * (0.76 + r0() * 0.06), d + 1, id + 'L'); grow(b[0], b[1], a - s * (0.8 + r0() * 0.3), L * (0.76 + r0() * 0.06), d + 1, id + 'R'); } }; grow(660, 930, Math.PI / 2 + 0.03, 205, 0, '');
const CUT = [['LLL', 0], ['RRL', 0.2], ['LRR', 0.4], ['RRRR', 0.6], ['LLRL', 0.8]] as [string, number][], GOOD = 'RLRLRL';
const S0: React.FC = () => {
  const t = useT();
const grp = (pre: string) => BR.filter((b) => b.id.startsWith(pre)), rest = BR.filter((b) => !CUT.some(([c]) => b.id.startsWith(c)));
const dr = (L: Br[]) => <>{L.map((b, i) => { const g = GOOD.startsWith(b.id), s = wave(t, 1, b.d * 0.1) * b.d * 1.4; return <path key={i} d={`M${b.a[0] + (b.d ? s * 0.85 : 0)} ${b.a[1]}Q${(b.a[0] + b.b[0]) / 2 + 6} ${(b.a[1] + b.b[1]) / 2} ${b.b[0] + s} ${b.b[1]}`} stroke={g ? '#1d5a3a' : '#21402f'} strokeWidth={b.w + (g ? 3 : 0)} strokeLinecap="round" fill="none" />; })}{L.filter((b) => b.d === 6).map((b, i) => { const a = Math.atan2(b.b[1] - b.a[1], b.b[0] - b.a[0]) * 180 / Math.PI, s = wave(t, 1, 0.6) * 8.4; return <path key={i} d="M0 0C10 -18 34 -18 48 0C34 14 10 14 0 0ZM4 0H38" fill="#3f8a55" stroke="#f4ecd6" strokeWidth={2} transform={`translate(${b.b[0] + s} ${b.b[1]}) rotate(${a + wave(t, 3, i * 0.17) * 9})`} />; })}</>;
const gb = BR.find((b) => b.id === GOOD)!;
return <>
  <rect width={W} height={H} fill="#f4ecd6" /><circle cx={660} cy={450} r={430} fill="#ecd9a6" /><path d={N(40).map((i) => `M${300 + (i * 83) % 700} ${120 + i * 19}h${60 + (i * 37) % 120}`).join('')} stroke="#f4ecd6" strokeWidth={4} strokeLinecap="round" />
  <path d={`M-20 960Q400 880 700 930T1940 900V1100H-20Z`} fill="#21402f" /><path d={N(70).map((i) => `M${i * 29 - 10} ${970 + (i * 31) % 90}q16 -12 34 -6`).join('')} stroke="#f4ecd6" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
  {dr(rest)}<path d={N(12).map((i) => `M${646 + (i % 3) * 10} ${920 - i * 15}v-22`).join('')} stroke="#f4ecd6" strokeWidth={4} strokeLinecap="round" />
  {CUT.map(([c, o], i) => { const k = mod(t - o), L = grp(c), p = L[0].a, f = ss(0.06, 0.34, k), g = k > 0.42 ? ss(0.5, 0.92, k) : 1, fall = k < 0.42; return <g key={i} transform={`translate(${p[0]} ${p[1] + (fall ? f * f * (930 - p[1]) : 0)}) rotate(${fall ? f * (i % 2 ? 70 : -70) : 0}) scale(${fall ? 1 - ss(0.3, 0.42, k) : g}) translate(${-p[0]} ${-p[1]})`}>{dr(L)}</g>; })}
  {(() => { const q = 1 + 0.12 * wave(t, 3), x = gb.b[0] + wave(t, 1, 0.6) * 8.4, y = gb.b[1] + 30; return <g><Gl x={x} y={y} r={190 * q} c="#ffc93c" o={0.8} />{N(12).map((i) => <path key={i} d="M0 -62V-92" stroke="#d8442e" strokeWidth={7} strokeLinecap="round" transform={`translate(${x} ${y}) rotate(${i * 30 + t * 120})`} />)}<circle cx={x} cy={y} r={42 * q} fill="#d8442e" /><path d={`M${x - 18} ${y - 14}q8 -14 22 -12`} stroke="#f4ecd6" strokeWidth={6} fill="none" strokeLinecap="round" /></g>; })()}
  <Gr c="#21402f" o={0.16} n={500} />
</>;
};

export const Z0630FractalTree: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
