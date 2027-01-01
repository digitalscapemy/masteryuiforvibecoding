import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** taman dalam kubah kaca, embun dan cahaya dikawal | kabus, daun */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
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
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};

const S0: React.FC = () => {
  const t = useT();
const DC = '#0a1210', dt = (cx: number, cy: number, rx: number, ry: number, n: number, s: number, f: (x: number, y: number) => number) => R(s, n, (r) => { const a = r() * TAU, q = Math.sqrt(r()); return [Math.cos(a) * q, Math.sin(a) * q, r(), r()]; }).filter((p) => p[2] < f(p[0], p[1])).map((p) => `M${(cx + p[0] * rx).toFixed(1)} ${(cy + p[1] * ry).toFixed(1)}h.01`).join(''), sw = (p: number) => 5 * wave(t, 2, p);
return <>
  <Bg c={['#050a0c', '#0a1613', '#12241d']} />{R(9, 130, (r) => [r() * 1920, r() * 640, 1 + r() * 2.6, r()]).map((s, i) => <circle key={i} cx={s[0]} cy={s[1]} r={s[2]} fill="#eafff2" opacity={0.4 + 0.45 * wave(t, 2 + (i % 2), s[3])} />)}
  <circle cx={360} cy={270} r={120} fill="#14403a" /><path d="M280 220Q330 180 380 200Q400 240 350 250Q330 290 290 270ZM370 290Q430 270 460 300Q440 360 390 370Q360 330 370 290Z" fill="#3f9a6a" /><path d={dt(360, 270, 118, 118, 700, 3, (x, y) => 0.5 + 0.5 * x * 0.9 + y * 0.2)} stroke={DC} strokeWidth={6} strokeLinecap="round" /><path d={dt(360, 270, 116, 116, 400, 4, (x, y) => -x * 0.5 - y * 0.3)} stroke="#c9ffe2" strokeWidth={3.5} strokeLinecap="round" /><path d="M270 190Q330 160 400 190M260 290Q330 320 430 250" stroke="#eafff2" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.5} />
  <path d="M-20 820L160 700L330 790L520 680L700 800L1200 790L1420 690L1610 780L1790 700L1940 800V1100H-20Z" fill="#2a3a35" /><path d={dt(960, 780, 980, 110, 1500, 6, (x) => 0.35 + 0.3 * Math.sin(x * 20))} stroke="#0a1210" strokeWidth={4.5} strokeLinecap="round" opacity={0.7} /><path d="M-20 860Q480 790 960 840T1940 850V1100H-20Z" fill="#8fa399" />
  {[[240, 950, 130, 30], [520, 1020, 90, 20], [1560, 960, 150, 34], [1760, 1040, 80, 18], [1330, 1040, 100, 20]].map(([x, y, a, b], i) => <g key={i}><ellipse cx={x} cy={y} rx={a} ry={b} fill="#5f736a" /><ellipse cx={x + 8} cy={y + b * 0.3} rx={a * 0.86} ry={b * 0.66} fill="#a9bdb2" /></g>)}<path d={dt(960, 980, 1000, 120, 3200, 8, (x, y) => 0.25 + 0.5 * (y + 0.6) * 0.6)} stroke="#2f4239" strokeWidth={4.2} strokeLinecap="round" /><path d={dt(960, 900, 900, 60, 700, 12, () => 0.5)} stroke="#e6f5ec" strokeWidth={4} strokeLinecap="round" />
  <Gl x={960} y={760} r={620} ry={430} c="#5fffa0" o={0.35 + 0.08 * wave(t, 2)} /><path d="M560 870C560 560 740 400 960 400S1360 560 1360 870Z" fill="#0f2b20" /><path d="M560 870C560 560 740 400 960 400S1360 560 1360 870Z" fill="#9dffc4" opacity={0.1} />
  <path d="M580 870Q760 800 960 820T1340 870Z" fill="#3f6b3a" /><path d={dt(960, 850, 370, 30, 600, 15, () => 0.6)} stroke="#a9e88a" strokeWidth={5} strokeLinecap="round" />
  <g><path d={`M930 850C940 760 ${920 + sw(0)} 700 ${940 + sw(0)} 620L${970 + sw(0)} 620C${966 + sw(0)} 700 980 770 990 850Z`} fill="#6b4a34" />{[[940, 580, 110, 84], [860, 640, 78, 56], [1030, 630, 84, 60], [960, 520, 76, 56]].map(([x, y, a, b], i) => <g key={i} transform={`translate(${sw(i * 0.1) * 1.4} 0)`}><path d={blob(x, y, a, b, i + 30, 0.16)} fill={['#3f9a5a', '#2f8050', '#358c54', '#5fbf6a'][i]} /><path d={dt(x + 12, y + 14, a * 0.9, b * 0.85, 420, i + 50, (u, v) => 0.3 + 0.5 * (u + v))} stroke="#0f3a24" strokeWidth={4.5} strokeLinecap="round" /><path d={dt(x - 16, y - 16, a * 0.75, b * 0.7, 200, i + 70, (u, v) => 0.5 - 0.5 * (u + v))} stroke="#d2ffb0" strokeWidth={4} strokeLinecap="round" /></g>)}{N(7).map((i) => <circle key={i} cx={870 + i * 27 + sw(0.1)} cy={580 + (i * 37) % 76} r={10} fill="#ffcf6a" />)}</g>
  {N(11).map((i) => { const x = 630 + i * 66, h = 60 + (i * 41) % 70, s = sw(i * 0.13) * 1.3, c = ['#ff9ac0', '#fff0a8', '#c9a8ff', '#ffb07a'][i % 4]; return Math.abs(x - 960) < 50 ? null : <g key={i}><path d={`M${x} 858Q${x + s * 0.4} ${858 - h * 0.6} ${x + s} ${858 - h}`} stroke="#6fd07a" strokeWidth={7} fill="none" /><path d={`M${x} ${838}q-26 -6 -34 -26q26 0 34 26q20 -12 32 -36q-28 4 -32 36Z`} fill="#5fbf6a" />{N(5).map((j) => <circle key={j} cx={x + s + Math.cos(j * TAU / 5) * 13} cy={858 - h + Math.sin(j * TAU / 5) * 13} r={11} fill={c} />)}<circle cx={x + s} cy={858 - h} r={8} fill="#fff8e0" /></g>; })}
  {N(4).map((j) => { const u = mod(t * (j % 2 ? 1 : 2) + j / 4); return <ellipse key={j} cx={960 + 130 * Math.sin(u * TAU)} cy={800 - j * 26} rx={200} ry={20} fill="#dffff0" opacity={0.1} />; })}{N(16).map((i) => { const u = mod(t * 2 + i / 16); return <circle key={i} cx={680 + (i * 137) % 560 + 20 * Math.sin(u * 8 + i)} cy={840 - u * 330} r={4 + i % 3} fill="#d9ffb0" opacity={0.9 * Math.sin(Math.PI * u)} />; })}
  <g stroke="#c9ffe2" strokeWidth={5} fill="none" opacity={0.75}><path d="M560 870C560 560 740 400 960 400S1360 560 1360 870" strokeWidth={9} />{[-240, -90, 90, 240].map((d) => <path key={d} d={`M${960 + d * 1.1} 870C${960 + d * 1.1} 600 ${960 + d * 0.8} 440 960 400`} opacity={0.6} />)}<path d="M578 730Q960 670 1342 730M650 560Q960 510 1270 560" opacity={0.6} /></g><path d="M640 640Q690 510 800 450" stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none" opacity={0.5} /><path d="M530 866H1390V904H530Z" fill="#4a5f56" /><path d="M530 866H1390V877H530Z" fill="#c9dcd2" />{N(13).map((i) => <circle key={i} cx={566 + i * 66} cy={891} r={6} fill={pulse(mod(t * 4 + i / 13), 0.5, 0.12) > 0.4 ? '#9dffc4' : '#2f4239'} />)}
</>;
};

export const Z0799VaultGarden: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
