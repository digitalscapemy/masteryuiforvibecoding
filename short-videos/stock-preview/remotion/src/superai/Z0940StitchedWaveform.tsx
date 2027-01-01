// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const PI = 26, N = 42, am = (i) => 24 + 190 * Math.pow(0.5 + 0.5 * Math.sin(i / N * TAU * 2 + 0.8), 1.4) * (0.55 + 0.45 * Math.sin(i / N * TAU * 7 + 1)) + 46 * hs(((i % N) + N) % N, 3);
/** bentuk gelombang dijahit pada linen: jahitan bergerak maju. */
export const Z0940StitchedWaveform: React.FC = () => {
  const t = useT();
  const s = t * N, S0 = Math.floor(s + 1e-6), f = s - S0, ox = -f * PI, NX = 1290, ni = 50;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#efe4cf'], [1, '#dccbab']]} /><pattern id="ln" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 3H12M0 9H12" stroke="#c9b78f" strokeWidth="2.4" opacity="0.5" /><path d="M3 0V12M9 0V12" stroke="#fffaf0" strokeWidth="2.4" opacity="0.5" /></pattern><LG id="nd" h s={[[0, '#8d979e'], [0.5, '#ffffff'], [1, '#6b757c']]} /><RG id="v" u={[960, 540, 1180]} s={[[0.5, '#5a3f1c', 0], [1, '#5a3f1c', 0.28]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><g transform={`translate(${-((s * PI) % 12)} 0)`}><rect x={0} width={W + 24} height={H} fill="url(#ln)" /></g>
        {[300, 960].map((y) => <g key={y} transform={`translate(${ox - (S0 % 2) * PI} 0)`}>{rg(42, (i) => <path key={i} d={`M${i * PI * 2 - 20} ${y}h32`} stroke="#2b3f86" strokeWidth={9} strokeLinecap="round" />)}</g>)}
        {rg(80, (q) => { const i = q + S0, x = NX + (q - ni) * PI + ox, h = am(i), dn = x < NX - 2 ? 1 : x < NX + PI - 2 ? 1 - (x - NX) / PI : 0, hh = h * 1, c = ((i % 6) + 6) % 6 < 2 ? 1 : 0, C = c ? ['#1d2c66', '#3f5bb8', '#8fa4e8'] : ['#8f1a1a', '#cf3530', '#f58a7c']; if (x < -30 || x > W + 30) return null; return <g key={i}>{[-1, 0, 1].map((k) => <circle key={k} cx={x} cy={630 + k * hh} r={3.4} fill="#8a744a" opacity={dn < 1 ? 0.55 : 0} />)}{dn > 0 && <g strokeLinecap="round"><path d={`M${x + 4} ${630 - hh + 5}V${630 - hh + 2 * hh * dn + 5}`} stroke="#4d3a1a" strokeWidth={15} opacity={0.28} /><path d={`M${x} ${630 - hh}V${630 - hh + 2 * hh * dn}`} stroke={C[0]} strokeWidth={15} /><path d={`M${x} ${630 - hh}V${630 - hh + 2 * hh * dn}`} stroke={C[1]} strokeWidth={10} /><path d={`M${x - 2} ${630 - hh}V${630 - hh + 2 * hh * dn}`} stroke={C[2]} strokeWidth={3.4} strokeDasharray="8 7" /></g>}</g>; })}
        {/* jarum */}{(() => { const k = f, i = ni + S0 + 1, h0 = am(i), x = NX + PI * (1 - 0) + ox + 0, y = lp(630 - h0, 630 + h0, k), lift = 44 * Math.sin(Math.PI * k); return <g><path d={`M${x} ${y}C${x + 60} ${y - 130} ${x + 210} ${y - 240 - lift} ${x + 330} ${y - 190}S${x + 560} ${y - 330} 2000 300`} fill="none" stroke="#4d3a1a" strokeWidth={8} opacity={0.18} transform="translate(8 24)" /><path d={`M${x + 128} ${y - 178 - lift}C${x + 210} ${y - 280 - lift} ${x + 330} ${y - 120} ${x + 430} ${y - 210}S${x + 600} ${y - 330} 2000 340`} fill="none" stroke="#cf3530" strokeWidth={7} strokeLinecap="round" /><g transform={`translate(${x + 6} ${y - lift * 0.5}) rotate(36)`}><path d="M10 14L3 -214Q10 -240 18 -214Z" fill="#4d3a1a" opacity={0.25} transform="translate(12 12)" /><path d="M0 10L-8 -206Q0 -238 8 -206Z" fill="url(#nd)" stroke="#59636a" strokeWidth={1.5} /><ellipse cy={-204} rx={3} ry={15} fill="#4d3a1a" /></g></g>; })()}
        <rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
