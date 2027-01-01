import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** pokok willow lentur dalam ribut tanpa patah | dahan alun */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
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

const BH = R(16, 46, (r, i) => ({u: 0.3 + (i / 46) * 0.7, s: i % 2 ? 1 : -1, l: 250 + r() * 260, p: r() * 0.12, c: Math.floor(r() * 4), w: 7 + r() * 7}));
const S0: React.FC = () => {
  const t = useT();
const g = (0.5 + 0.5 * wave(t, 1)) * 0.8 + 0.2 * wave(t, 3), crown = (u: number, s: number) => { const x = 560 + s * 330 * Math.sin(u * 1.5) + g * 130 * u, y = 560 - 330 * Math.sin(Math.min(1, u * 1.3) * Math.PI * 0.56) + (u > 0.6 ? (u - 0.6) * 150 : 0); return [x, y]; };
return <>
  <Bg c={['#eef4f2', '#dbe8e6', '#f4efe0']} />{[[500, 260, 640, 210, '#c3d6da', 2], [1400, 220, 560, 190, '#d9dfe0', 5], [1000, 480, 900, 130, '#f2e2cf', 8]].map(([x, y, a, b, c, s], i) => <g key={i}><path d={blob(+x + 40 * wave(t, 1, i * 0.2), +y, +a, +b, +s, 0.22, t, 12)} fill={c as string} opacity={0.6} /><path d={blob(+x + 50 + 40 * wave(t, 1, i * 0.2), +y + 14, +a * 0.78, +b * 0.74, +s + 1, 0.26, t, 12)} fill={c as string} opacity={0.5} /></g>)}
  <path d="M-20 690L260 600L520 660L840 580L1180 650L1500 570L1940 660V780H-20Z" fill="#a9c2c0" opacity={0.6} /><path d="M-20 740H1940V1100H-20Z" fill="#9cc3cc" opacity={0.8} />{N(26).map((i) => { const x = mod(i * 197 + 1920 * t * 1, 1980) - 60, y = 770 + (i * 61) % 290; return <path key={i} d={`M${x} ${y}q26 -9 52 0t52 0`} stroke={i % 2 ? '#e9f4f4' : '#6fa0ac'} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.65} />; })}
  <path d="M-20 820Q300 740 700 810Q940 850 1020 930Q900 1040 620 1100H-20Z" fill="#9fb97a" opacity={0.9} /><path d="M-20 900Q300 830 660 890Q800 920 820 980L600 1100H-20Z" fill="#7f9f62" opacity={0.8} /><path d={blob(560, 850, 210, 30, 12, 0.2)} fill="#4a6a4a" opacity={0.35} />
  <path d={`M500 870C530 760 520 680 ${540 + g * 20} 600C${552 + g * 40} 520 ${566 + g * 70} 420 ${590 + g * 100} 300L${622 + g * 100} 306C${606 + g * 70} 430 ${600 + g * 40} 540 ${600 + g * 20} 620C600 720 620 800 670 870Z`} fill="#7a5f48" opacity={0.92} /><path d={`M530 850C556 740 552 660 ${570 + g * 30} 560`} stroke="#a88a6a" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.7} /><path d={`M${575 + g * 50} 470Q${440 + g * 60} 330 ${320 + g * 90} 330M${588 + g * 50} 440Q${720 + g * 80} 300 ${850 + g * 120} 340M${560 + g * 30} 560Q${470 + g * 30} 470 ${390 + g * 50} 450M${580 + g * 30} 540Q${700 + g * 40} 440 ${790 + g * 70} 460`} stroke="#7a5f48" strokeWidth={19} fill="none" strokeLinecap="round" opacity={0.9} />
  {[0, 1].map((L) => <g key={L}>{BH.filter((_, i) => i % 2 === L).map((b, i) => { const p = crown(b.u, b.s), w1 = g * 190 + 26 * wave(t, 4, b.p + b.u * 0.2), P = [[p[0] - b.s * 30, p[1] - 10], [p[0], p[1] + b.l * 0.2], [p[0] + w1 * 0.3, p[1] + b.l * 0.5], [p[0] + w1 * 0.72, p[1] + b.l * (0.82 - g * 0.12)], [p[0] + w1 * 1.15 + 14 * wave(t, 4, b.p + 0.3), p[1] + b.l * (1 - g * 0.22)]], C = ['#7fa04f', '#9fbc62', '#6a8f4a', '#b9cf7a'][b.c]; return <g key={i} opacity={0.82}><path d={sm(P)} stroke={C} strokeWidth={4} fill="none" strokeLinecap="round" />{N(11).map((j) => { const q = (j + 0.5) / 11 * 4, a = Math.min(3, Math.floor(q)), f = q - a, x = mix(P[a][0], P[a + 1][0], f), y = mix(P[a][1], P[a + 1][1], f), an = Math.atan2(P[a + 1][1] - P[a][1], P[a + 1][0] - P[a][0]) * 180 / Math.PI; return <ellipse key={j} cx={17} rx={19} ry={b.w * 0.55} fill={C} transform={`translate(${x} ${y}) rotate(${an + (j % 2 ? 24 : -24)})`} />; })}</g>; })}</g>)}
  {R(8, 16, (r) => [r(), r(), r()]).map((q, i) => { const u = mod(t * (1 + (i % 2)) + q[0]), x = 560 + u * 1350, y = 300 + q[1] * 340 + 90 * Math.sin(u * 7 + i) + u * 160; return <ellipse key={i} rx={17} ry={6} fill="#8fae58" opacity={Math.sin(Math.PI * u) * 0.9} transform={`translate(${x} ${y}) rotate(${u * 500 + i * 40})`} />; })}{N(6).map((i) => { const u = mod(t * 2 + i / 6); return <path key={i} d={`M${-100 + u * 1900} ${180 + i * 84}q90 -26 180 0t130 -6q20 -34 -12 -34`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6 * Math.sin(Math.PI * u) * Math.max(0.15, g)} />; })}{N(24).map((i) => <path key={i} d={`M${i * 36} ${1000 + (i % 3) * 20}q${10 + g * 24} -40 ${26 + g * 44} -56`} stroke="#5f8048" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />)}<Gr c="#5a5a3a" o={0.08} n={800} />
</>;
};

export const Z0758WillowBend: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
