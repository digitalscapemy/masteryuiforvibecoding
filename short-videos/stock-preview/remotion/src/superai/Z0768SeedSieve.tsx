import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** ayak nilai: biji baik jatuh, batu tertahan | ayak goyang */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const blob = (x: number, y: number, rx: number, ry: number, seed: number, amp = 0.12, t = 0, n = 9) => { const r = mulberry32(seed); return sm(Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, k = 1 + amp * ((r() - 0.5) * 2 + wave(t, 1, r()) * 0.6); return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const SD = R(5, 34, (r) => ({p: r(), x: 620 + r() * 680, k: r()})), SN = R(9, 17, (r, i) => ({x: 590 + i * 46 + r() * 16, r: 24 + r() * 17, k: r(), c: ['#8f8a94', '#a8a2aa', '#77727f'][i % 3]}));
const S0: React.FC = () => {
  const t = useT();
const sx = 46 * wave(t, 6), sy = 6 * wave(t, 12);
return <>
  <Bg c={['#fdf0d2', '#fbe3b0', '#f2d394']} /><circle cx={1560} cy={210} r={96} fill="#fff6dc" /><path d="M-20 800Q480 770 960 800T1940 790V1100H-20Z" fill="#7a4c2c" /><path d="M-20 880Q500 850 1000 890T1940 870V1100H-20Z" fill="#62391f" /><path d="M-20 980Q500 950 1000 990T1940 970V1100H-20Z" fill="#4a2a16" />{R(3, 60, (r) => [r() * 1920, 830 + r() * 240, 4 + r() * 12, r()]).map((q, i) => <ellipse key={i} cx={q[0]} cy={q[1]} rx={q[2]} ry={q[2] * 0.7} fill={q[3] > 0.5 ? '#94643e' : '#3a1f0f'} opacity={0.7} />)}<path d="M-20 800Q480 770 960 800T1940 790" stroke="#9a6a40" strokeWidth={15} fill="none" />
  {N(13).map((i) => { const x = 590 + i * 62, u = mod(t + i * 0.383), g = ss(0.16, 0.6, u) * (1 - ss(0.88, 0.99, u)), y0 = 868 + (i % 3) * 16, sd = ss(0.02, 0.07, u) * (1 - ss(0.9, 0.99, u)), h = 150 + (i * 37) % 60, sw = 7 * wave(t, 2, i * 0.13); return <g key={i}><path d={`M${x} ${y0}q-4 ${40 * g} ${6} ${92 * g}M${x} ${y0 + 34 * g}q-24 ${10 * g} ${-34 * g} ${38 * g}M${x} ${y0 + 44 * g}q22 ${10 * g} ${30 * g} ${34 * g}`} stroke="#f2e0bd" strokeWidth={5} fill="none" strokeLinecap="round" opacity={g} /><path d={`M${x} ${y0}Q${x - 5} ${y0 - h * g * 0.6} ${x + sw * g} ${y0 - h * g}`} stroke="#5fa04a" strokeWidth={9} fill="none" strokeLinecap="round" opacity={g > 0.02 ? 1 : 0} /><g transform={`translate(${x + sw * g} ${y0 - h * g}) scale(${ss(0.45, 1, g)})`}><path d="M0 0Q12 -40 60 -40Q52 4 0 0Z" fill="#7cc35a" /><path d="M0 0Q-12 -40 -60 -40Q-52 4 0 0Z" fill="#5fae4a" /></g><ellipse cx={x} cy={y0} rx={15} ry={10} fill="#f2b632" opacity={sd} /><ellipse cx={x - 4} cy={y0 - 3} rx={5} ry={3} fill="#fff0b8" opacity={sd} /></g>; })}
  {SD.map((s, i) => { const u = mod(t * 4 + s.p), x = s.x + sx * (1 - u), y = 540 + u * u * 290; return <g key={i} opacity={Math.min(1, u * 12, (1 - u) * 9)}><ellipse cx={x} cy={y} rx={13} ry={9} fill="#f2b632" transform={`rotate(${u * 300 + i * 30} ${x} ${y})`} /><ellipse cx={x - 3} cy={y - 3} rx={4} ry={3} fill="#fff0b8" /></g>; })}
  <g transform={`translate(${sx} ${sy})`}><path d="M560 420L470 330M1360 420L1450 330" stroke="#8a5a2e" strokeWidth={26} strokeLinecap="round" /><path d="M540 400H1380V530H540Z" fill="#8a5a2e" /><path d="M560 420H1360V516H560Z" fill="#5a3818" />{SN.map((s, i) => { const j = 11 * Math.abs(wave(t, 6, s.k)); return <g key={i}><path d={blob(s.x, 512 - s.r * 0.8 - j, s.r, s.r * 0.82, i + 4, 0.14)} fill={s.c} transform={`rotate(${6 * wave(t, 6, s.k)} ${s.x} 490)`} /><path d={`M${s.x - s.r * 0.5} ${506 - s.r - j}q${s.r * 0.3} ${-s.r * 0.3} ${s.r * 0.6} ${-s.r * 0.14}`} stroke="#d9d3dc" strokeWidth={5} fill="none" strokeLinecap="round" /></g>; })}{N(26).map((i) => <ellipse key={i} cx={580 + i * 30} cy={508 - 5 * Math.abs(wave(t, 12, i * 0.17))} rx={12} ry={8} fill={i % 3 ? '#f2b632' : '#ffcf5a'} />)}<path d="M536 380H1384V446Q960 470 536 446Z" fill="#c98a4a" /><path d="M536 380H1384V396H536Z" fill="#e8b276" /><path d={N(36).map((i) => `M${556 + i * 23} 518v16`).join('')} stroke="#d9dfe4" strokeWidth={5} /><path d="M548 518H1372M548 534H1372" stroke="#d9dfe4" strokeWidth={6} /></g>
  {[-1, 1].map((s) => <path key={s} d={`M${960 + s * 560 + sx * 0.5} 400q${s * 34} 40 0 86M${960 + s * 610 + sx * 0.5} 380q${s * 44} 58 0 126`} stroke="#c98a4a" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.3 + 0.5 * Math.abs(wave(t, 6))} />)}<Gr c="#5a3818" o={0.1} n={600} />
</>;
};

export const Z0768SeedSieve: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
