import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Kolaj kertas: laut tinggi di kiri, benteng hijau, ladang tulip rendah di kanan. */
const edge = (s: number) => (x: number) => 4 * Math.sin(x / 17 + s) + 3 * Math.sin(x / 7.3 + s * 3);
const TC = ['#e8413c', '#f7b32b', '#e85d9a', '#f4f0e6', '#8d4fb8'];
export const G0627PolderDike: React.FC = () => {
  const t = useT();
  const sea = (y: number, a: number, l: number, k: number, p: number) => wl(-20, 800, 80, (x) => { const u = fr(x / l - k * t + p); return y - a * (1 - Math.abs(2 * u - 1)) ** 1.6; }) + 'V1090H-20Z';
  const Sh = (d: string, c: string, k: number, dy = -8) => <g key={k}><path d={d} fill="#1b2b3a" opacity={0.25} transform={`translate(5 ${dy + 14})`} /><path d={d} fill="#fbf7ee" transform={`translate(0 ${dy * 0.6})`} /><path d={d} fill={c} /></g>;
  return (
    <Sv bg="#dfe7e4">
      <rect width={W} height={H} fill="#d5e3e6" />{R(36, (i) => <path key={i} d={`M${(i * 211) % W} ${(i * 127) % 600}l${26 + (i % 4) * 9} ${(i % 5) - 2}`} stroke="#bccfd3" strokeWidth={3} opacity={0.7} />)}
      {[[260, 190, 1, '#8fa4b5', 0], [640, 120, 0.8, '#a9bac6', 0.3], [1500, 170, 1.05, '#ffffff', 0.6]].map(([x, y, s, c, p], i) => <g key={i} transform={`translate(${+x + 30 * wave(t, 1, +p)} ${y}) scale(${s})`}>{Sh('M-170 40L-150 -6L-96 -20L-70 -66L-6 -74L40 -44L92 -52L128 -12L172 0L168 42Z', c as string, 1)}</g>)}
      {/* kincir turbin jauh */}
      {[1180, 1330].map((x, i) => <g key={x} transform={`translate(${x} ${640 - i * 10}) scale(${1 - i * 0.2})`}><path d="M-7 90L-3 -150H3L7 90Z" fill="#fbf7ee" /><g transform={`translate(0 -150) rotate(${t * 360 * (i ? 2 : 1) + i * 40})`}>{[0, 120, 240].map((a) => <path key={a} d="M-5 0L-2 -110L6 -6Z" fill="#fbf7ee" stroke="#aebfc4" strokeWidth={2} transform={`rotate(${a})`} />)}</g></g>)}
      {/* laut */}
      {Sh(sea(420, 46, 205, 1, 0), '#7fb3c8', 2)}{Sh(sea(490, 50, 273.4, 1, 0.3), '#4f8fb0', 3)}{Sh(sea(570, 56, 205, 1, 0.6), '#2f6f98', 4)}
      <g transform={`translate(${250 + 10 * wave(t, 1)} ${560 + 16 * wave(t, 2)}) rotate(${5 * wave(t, 2, 0.2)})`}>{Sh('M-90 -10H96L66 44H-60Z', '#d9483b', 5)}<path d="M0 -12V-150" stroke="#5b3a24" strokeWidth={9} />{Sh('M8 -146L84 -30H8ZM-8 -120L-66 -30H-8Z', '#fbf3df', 6)}</g>
      {Sh(sea(655, 52, 273.4, 1, 0.1), '#1f567f', 7)}{Sh(sea(760, 46, 205, 1, 0.45), '#16416a', 8)}
      {R(8, (i) => <g key={i} transform={`translate(${60 + i * 84} ${860 + ((i * 67) % 150)}) scale(${i % 2 ? 1 : -1} 1)`}><path d={`M${20 * wave(t, 1, i * 0.17)} 0q26 -22 54 0q-28 22 -54 0l-18 -14v28z`} fill={i % 3 ? '#f2a65a' : '#8fd0d8'} /></g>)}
      {/* benteng */}
      {Sh(wl(560, 780, 20, (x) => 800 - (x - 560) * 1.77 + edge(1)(x)) + 'L850 408' + wl(850, 1240, 20, (x) => 410 + (x - 850) * 1.05 + edge(2)(x)).replace('M', 'L') + 'L1260 1090H560Z', '#6fa84a', 9)}{Sh('M640 1090L690 800L800 560L880 520L1000 700L1130 900L1180 1090Z', '#b98a58', 10)}{Sh('M700 1090L740 860L810 700L870 680L960 840L1050 1000L1070 1090Z', '#8f6238', 11)}
      {R(26, (i) => { const x = 790 + i * 17, y = x < 850 ? 412 : 410 + (x - 850) * 1.05; return <path key={i} d={`M${x} ${y + 6}l-5 -24l7 14l3 -24l5 24l8 -16l-4 26z`} fill={i % 2 ? '#8cc45c' : '#4f8a3a'} transform={`rotate(${5 * wave(t, 2, i * 0.08)} ${x} ${y})`} />; })}
      {/* ladang rendah */}
      {Sh(wl(1180, W + 20, 30, (x) => 800 + edge(4)(x) * 0.6) + 'V1090H1180Z', '#8cc152', 12)}
      <g>{R(5, (j) => <g key={j}>{Sh(wl(1210 + j * 14, W + 20, 24, (x) => 836 + j * 46 + edge(j)(x) * 0.5) + `V${862 + j * 46}H${1210 + j * 14}Z`, ['#4f8a3a', '#5d9a42', '#4f8a3a', '#5d9a42', '#4f8a3a'][j], 20 + j, -4)}{R(15, (i) => <g key={i} transform={`translate(${1232 + j * 14 + i * 48} ${842 + j * 46}) rotate(${6 * wave(t, 2, i * 0.07 + j * 0.15)}) scale(${0.8 + j * 0.08})`}><path d="M0 10V-16" stroke="#3b7230" strokeWidth={5} /><path d="M-13 -40L-6 -30L0 -44L6 -30L13 -40L11 -18L0 -12L-11 -18Z" fill={TC[j]} /></g>)}</g>)}</g>
      <g transform="translate(1690 800)">{Sh('M-90 0V-80H90V0Z', '#c9573f', 30)}{Sh('M-112 -74L-70 -160H70L112 -74Z', '#7d3b30', 31)}<path d="M-60 -56h34v34h-34zM26 -56h34v34h-34z" fill="#ffe9a8" /><path d="M-14 0v-50h28v50z" fill="#3b2a26" /></g>
      {/* parit bawah + pam */}
      <path d="M1190 1062H1930V1090H1190Z" fill="#3f86ad" /><path d="M1190 1068H1930" stroke="#dff2f7" strokeWidth={6} strokeDasharray="50 30" strokeDashoffset={t * 80 * 4} strokeLinecap="round" />
    </Sv>
  );
};
