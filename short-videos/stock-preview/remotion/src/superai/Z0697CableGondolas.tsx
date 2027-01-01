import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** gondola bandar melintasi lembah bangunan | gondola bergerak */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const HV = R(17, 120, (r, i) => ({x: r() * 2060 - 70, v: r(), w: 46 + r() * 44, h: 40 + r() * 50, c: Math.floor(r() * 5)})).map((h) => ({...h, y: 1060 - Math.abs(h.x - 960) ** 1.25 / 13.5 * (1) + h.v * 130 - 50})).filter((h) => h.y > 420).sort((a, b) => a.y - b.y);
const S0: React.FC = () => {
  const t = useT();
const IK = '#173b4a', yc = (x: number, o: number) => 300 + o + 190 * (1 - ((x - 960) / 1100) ** 2);
const gd = (x: number, o: number, c: string, s: number, i: number) => { const y = yc(x, o), a = 3 * wave(t, 2, i * 0.27); return <g key={`${i}${o}`} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M-24 0H24" stroke={IK} strokeWidth={15} strokeLinecap="round" /><path d="M0 0V54" stroke={IK} strokeWidth={10} /><path d="M-62 66Q-60 50 -44 50H44Q60 50 62 66L70 150Q70 178 42 178H-42Q-70 178 -70 150Z" fill={c} stroke={IK} strokeWidth={9} strokeLinejoin="round" /><path d="M-50 72H-6V120H-56ZM6 72H50L56 120H6Z" fill="#fbf0d4" stroke={IK} strokeWidth={6} strokeLinejoin="round" /><path d="M-40 112L-22 82M18 112L36 82" stroke="#8fc9c4" strokeWidth={6} strokeLinecap="round" /><path d="M-60 144H60" stroke="#fbf0d4" strokeWidth={6} /></g>; };
return <>
  <Bg c={['#f4c48a', '#f9dfae', '#fbf0d4']} /><circle cx={960} cy={300} r={150} fill="#e5543f" /><path d={N(20).map((i) => `M${(i * 377) % 1800} ${40 + i * 17}h${160 + (i * 61) % 240}`).join('')} stroke="#fbf0d4" strokeWidth={7} strokeLinecap="round" opacity={0.8} />
  <path d="M-20 640L180 380L300 470L520 260L760 560L960 470L1180 590L1420 240L1600 440L1760 340L1940 560V1100H-20Z" fill="#5f9aa0" /><path d="M520 260L440 336L500 356L530 320L580 372L610 372ZM1420 240L1346 348L1400 340L1436 380L1490 340L1500 330Z" fill="#fbf0d4" />
  <path d="M-20 420Q300 560 620 840T960 1030T1300 840T1940 400V1100H-20Z" fill="#2f6f78" /><path d={N(70).map((i) => { const x = i * 28, d = Math.abs(x - 960); return `M${x} ${1040 - d ** 1.25 / 13.5 + (i % 4) * 26}q10 -12 22 0`; }).join('')} stroke="#8fc9c4" strokeWidth={5} fill="none" strokeLinecap="round" />
  {HV.map((h, i) => <g key={i} transform={`translate(${h.x} ${h.y})`}><path d={`M${-h.w / 2} ${h.h}V0H${h.w / 2}V${h.h}Z`} fill={['#fbf0d4', '#e5543f', '#f2a65a', '#8fc9c4', '#f9dfae'][h.c]} stroke={IK} strokeWidth={4.5} /><path d={`M${-h.w / 2 - 7} 2L0 -26L${h.w / 2 + 7} 2Z`} fill={h.c === 1 ? '#f9dfae' : '#e5543f'} stroke={IK} strokeWidth={4.5} strokeLinejoin="round" /><rect x={-h.w / 4 - 5} y={14} width={12} height={15} fill={cm('#173b4a', '#ffe08a', 0.5 + 0.5 * wave(t, 1, h.v))} /><rect x={h.w / 4 - 7} y={14} width={12} height={15} fill={IK} /></g>)}
  {[[190, 1], [1730, 1]].map(([x], i) => <g key={i}><path d={`M${x - 46} ${i ? 700 : 690}L${x - 8} ${yc(x, 0) + 6}H${x + 8}L${x + 46} ${i ? 700 : 690}M${x - 30} ${yc(x, 0) + 230}H${x + 30}M${x - 20} ${yc(x, 0) + 120}H${x + 20}`} stroke={IK} strokeWidth={12} fill="none" /><path d={`M${x - 70} ${yc(x, 0)}H${x + 70}M${x - 70} ${yc(x, -54)}H${x + 70}M${x} ${yc(x, -54)}V${yc(x, 0)}`} stroke={IK} strokeWidth={13} strokeLinecap="round" /></g>)}
  {[0, -54].map((o) => <path key={o} d={sm(N(21).map((i) => [i * 100 - 40, yc(i * 100 - 40, o)]))} stroke={IK} strokeWidth={6} fill="none" />)}
  {N(4).map((i) => gd(2050 - mod(i * 560 + 2240 * t, 2240), -54, ['#f2a65a', '#8fc9c4'][i % 2], 0.62, i))}{N(4).map((i) => gd(mod(i * 620 + 200 + 2480 * t, 2480) - 240, 0, ['#e5543f', '#2f8f8a', '#f2a65a', '#e5543f'][i], 1, i + 4))}
  <Gr c={IK} o={0.16} n={700} />
</>;
};

export const Z0697CableGondolas: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
