import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** pesawat kertas menghantar bungkusan ke balkoni | terbang lalu */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const S0: React.FC = () => {
  const t = useT();
const pc = (d: string, f: string, k: string | number = 0, o = 0.2) => <g key={k}><path d={d} fill="#4a2418" opacity={o} transform="translate(7 11)" /><path d={d} fill={f} /></g>;
const plane = (x: number, y: number, a: number, s: number, c: string, box: number, k: number) => <g key={k} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{box > 0 && <g opacity={box}><path d="M-20 10L-20 46M26 8L26 46" stroke="#8a5a3c" strokeWidth={4} /><rect x={-36} y={46} width={78} height={60} fill="#d99a5b" /><path d="M-4 46v60M-36 70h78" stroke="#f4e3c4" strokeWidth={9} /></g>}<path d="M150 0L-110 -58L-66 2Z" fill={c} /><path d="M150 0L-66 2L-84 56Z" fill={sh(c, -0.2)} /><path d="M150 0L-66 2L-50 34Z" fill={sh(c, -0.4)} /><path d="M150 0L-110 -58L-96 -40Z" fill="#fff" opacity={0.6} /></g>;
const FL = [[0, 620, 0.0, '#ffffff'], [1, 300, 0.33, '#ffd98a'], [2, 800, 0.66, '#9fd6e8']] as [number, number, number, string][];
return <>
  <Bg c={['#8fcfe6', '#cfeaf0', '#fff0dd']} /><circle cx={330} cy={250} r={110} fill="#fff6df" />
  {N(3).map((i) => <g key={i}>{pc('M-170 30C-190 -10 -140 -44 -104 -30C-92 -84 -20 -96 4 -54C34 -86 92 -68 92 -28C134 -38 172 -6 156 30Z', '#fff', 0, 0.1)}</g>).map((e, i) => <g key={i} transform={`translate(${mod(200 + i * 560 + 1700 * t, 1700) - 220} ${170 + i * 120}) scale(${0.7 + i * 0.16})`}>{e}</g>)}
  {pc('M-20 1100V880Q200 820 420 890T900 870T1400 900V1100Z', '#8fbf9a', 1)}{pc('M-20 1100V960Q260 900 560 970T1300 960V1100Z', '#5f9a78', 2)}
  {pc('M1130 1100V90H1940V1100Z', '#d9734e')}{pc('M1100 90H1940V50H1100Z', '#b9553a')}{N(12).flatMap((j) => N(9).map((i) => <rect key={`${i}${j}`} x={1150 + i * 92 + (j % 2) * 40} y={120 + j * 84} width={54} height={13} fill="#c9633f" />))}
  {N(3).flatMap((f) => N(2).map((c) => { const x = 1190 + c * 370, y = 170 + f * 300, hit = FL.find((q) => q[0] === f && c === 0), u = hit ? mod(t - hit[2]) : 0, bx = hit ? ss(0.4, 0.42, u) * (1 - ss(0.9, 0.97, u)) : 0; return <g key={`${f}${c}`}><rect x={x + 30} y={y} width={220} height={190} rx={110} fill="#5a2c20" /><rect x={x + 42} y={y + 12} width={196} height={178} rx={98} fill={['#ffe3a8', '#bfe3ea'][(f + c) % 2]} /><path d={`M${x + 140} ${y + 12}V${y + 190}M${x + 42} ${y + 100}H${x + 238}`} stroke="#fff" strokeWidth={9} /><path d={`M${x + 42} ${y + 100}Q${x + 50} ${y + 20} ${x + 110} ${y + 14}Q${x + 100} ${y + 110} ${x + 62 + 5 * wave(t, 2, f * 0.2)} ${y + 190}H${x + 42}Z`} fill="#fff6ea" opacity={0.9} />
    {bx > 0 && <g transform={`translate(${x + 150} ${y + 130}) scale(${bx})`}><rect x={-36} y={0} width={78} height={60} fill="#d99a5b" /><path d="M-4 0v60M-36 24h78" stroke="#f4e3c4" strokeWidth={9} /></g>}
    {N(4).map((i) => <g key={i} transform={`translate(${x + 20 + i * 24} ${y + 178})`}>{N(4).map((j) => <path key={j} d="M0 10Q16 -12 4 -38Q-14 -14 0 10Z" fill={j % 2 ? '#4f9a62' : '#7cc084'} transform={`rotate(${-48 + j * 32 + 4 * wave(t, 2, i * 0.2 + j * 0.1)} 0 10)`} />)}{i % 2 === 0 && <circle cy={-24} r={9} fill="#ff6f5a" />}</g>)}
    {pc(`M${x - 6} ${y + 188}H${x + 286}V${y + 206}H${x - 6}Z`, '#fff3e0')}{N(14).map((i) => <rect key={i} x={x + 4 + i * 20.5} y={y + 206} width={7} height={54} fill="#fff3e0" />)}{pc(`M${x - 14} ${y + 258}H${x + 294}V${y + 278}H${x - 14}Z`, '#fff3e0', 1)}</g>; }))}
  {FL.map(([f, y0, o, c], i) => { const u = mod(t - o), T = [1290, 170 + f * 300 + 30], a = ss(0, 0.4, u), b = ss(0.42, 0.95, u), x = u < 0.42 ? mix(-220, T[0], a) : mix(T[0], -220, b), y = u < 0.42 ? mix(y0, T[1], a) - Math.sin(Math.PI * a) * 110 : mix(T[1], y0 - 90, b) + Math.sin(Math.PI * b) * 130, back = u > 0.42, an = back ? 6 * Math.cos(b * 5) : 9 * Math.cos(a * 4 + 2); return <g key={i}>{N(6).map((j) => <circle key={j} cx={x + (back ? 1 : -1) * (160 + j * 34)} cy={y + Math.sin(j * 0.8 + t * 20) * 5 + (back ? -j * 5 : j * 7)} r={5} fill="#fff" opacity={0.8 - j * 0.12} />)}<g transform={back ? `translate(${2 * x} 0) scale(-1 1)` : undefined}>{plane(x, y, an, 0.95, c, back ? 0 : 1 - ss(0.4, 0.42, u), i)}</g></g>; })}
  <Gr c="#4a2418" o={0.08} n={600} />
</>;
};

export const Z0672BalconyParcels: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
