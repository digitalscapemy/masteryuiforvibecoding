import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** bot kertas mengikut lampu suluh terapung | bot hanyut */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};

const S0: React.FC = () => {
  const t = useT();
const P = (u: number) => { const q = u; return {x: mix(330, 1640, q) + 130 * Math.sin(q * 5), y: mix(1010, 470, q), s: mix(1.45, 0.42, q)}; }, bt = (u: number, c: string, i: number) => { const p = P(u), b = 8 * wave(t, 3, i * 0.21) * p.s, r = 4 * wave(t, 3, i * 0.21 + 0.2), o = Math.min(1, u * 7, (0.86 - u) * 9); return o > 0 ? <g key={i} opacity={o}><path d={`M${p.x - 120 * p.s} ${p.y + 12 * p.s}Q${p.x} ${p.y + 44 * p.s} ${p.x + 130 * p.s} ${p.y + 6 * p.s}L${p.x + 40 * p.s} ${p.y + 130 * p.s}H${p.x - 50 * p.s}Z`} fill={c} opacity={0.16} /><g transform={`translate(${p.x} ${p.y + b}) scale(${p.s}) rotate(${r - 5})`}><path d="M-150 -46L0 -12L150 -62L96 26H-88Z" fill={sh(c, -0.18)} /><path d="M-150 -46L0 -12L-10 26H-88Z" fill={c} /><path d="M0 -12L14 -150L-74 -28Z" fill={sh(c, 0.35)} /><path d="M0 -12L14 -150L84 -38Z" fill={sh(c, -0.08)} /><path d="M-150 -46L0 -12L150 -62" stroke="#fff" strokeWidth={3} fill="none" opacity={0.6} /></g><path d={`M${p.x - 130 * p.s} ${p.y + 30 * p.s}q${65 * p.s} ${20 * p.s} ${130 * p.s} 0t${130 * p.s} 0`} stroke="#ffd79a" strokeWidth={5 * p.s} fill="none" strokeLinecap="round" opacity={0.6} /></g> : null; }, L = P(0.93), lb = 7 * wave(t, 2);
return <>
  <Bg c={['#0b1438', '#1b2a63', '#3a4a8a', '#132252', '#0a1233']} />{R(3, 90, (r) => [r() * 1920, r() * 360, 0.8 + r() * 2, r()]).map((s, i) => <circle key={i} cx={s[0]} cy={s[1]} r={s[2]} fill="#fff" opacity={0.4 + 0.4 * wave(t, 2, s[3])} />)}<path d="M-20 430L150 330L300 410L520 290L760 420L980 340L1200 430L1450 310L1640 410L1800 350L1940 420V480H-20Z" fill="#1a2656" /><path d="M150 330L300 410L180 430ZM520 290L760 420L560 440ZM980 340L1200 430L1000 440ZM1450 310L1640 410L1480 440Z" fill="#273772" />
  <path d="M-20 470H1940V1100H-20Z" fill="#14235a" /><path d="M-20 470L700 470L-20 800ZM1940 470H1760Q1900 640 1700 1100H1940Z" fill="#101a44" /><path d="M-20 470L560 470L-20 700Z" fill="#1c2a62" /><path d="M1940 470H1820Q1960 700 1800 1100H1940Z" fill="#1c2a62" />
  <Gl x={L.x} y={L.y} r={560} ry={330} c="#ffb54a" o={0.55} />{N(26).map((i) => { const u = mod(i / 26 + t * 0.0), p = P(1 - u * 0.95 - 0.02), q = mod(t * 3 + i * 0.37); return <path key={i} d={`M${p.x - 60 * p.s + 30 * p.s * Math.sin(TAU * q)} ${p.y}h${120 * p.s}`} stroke="#ffc46a" strokeWidth={7 * p.s} strokeLinecap="round" opacity={0.14 + 0.3 * Math.sin(Math.PI * q) * (1 - u)} />; })}{N(30).map((i) => { const y = 500 + i * 19, x = mod(i * 397 + 50 * wave(t, 1, i * 0.13), 1700) + 60; return <path key={i} d={`M${x} ${y}h${30 + i * 4}`} stroke="#6f86d0" strokeWidth={2 + i * 0.12} strokeLinecap="round" opacity={0.35} />; })}
  <g transform={`translate(${L.x} ${L.y - 62 + lb})`}><path d={`M-40 ${74 - lb}Q0 ${90 - lb} 40 ${74 - lb}L16 ${190 - lb}H-16Z`} fill="#ffc46a" opacity={0.5} /><path d="M-34 -58L0 -76L34 -58L42 30L0 48L-42 30Z" fill="#ffdf9a" /><path d="M0 -76L34 -58L42 30L0 48Z" fill="#ffb54a" /><path d="M-34 -58L0 -40L34 -58M0 -40V48M-38 -12L0 6L38 -12" stroke="#fff3d6" strokeWidth={3} fill="none" /><Gl x={0} y={-10} r={130 + 12 * wave(t, 5)} c="#fff0c0" o={0.85} /></g>
  {N(5).map((i) => ({u: mod(t + i / 5) * 0.86, i})).sort((a, b) => b.u - a.u).map(({u, i}) => bt(u, ['#ffffff', '#ffd9b0', '#cfe0ff', '#ffc4b0', '#e6dcff'][i], i))}
  {N(14).map((i) => { const x = i < 8 ? i * 50 : 1560 + (i - 8) * 66, sw = 12 * wave(t, 2, i * 0.13); return <path key={i} d={`M${x} 1100L${x + 20 + sw} ${860 + (i % 3) * 50}L${x + 40} 1100Z`} fill={i % 2 ? '#0a1233' : '#0d1740'} />; })}
</>;
};

export const Z0775GuidedBoats: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
