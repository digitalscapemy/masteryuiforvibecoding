import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
const ST = [[0, 250, 62], [14, 200, 52], [-10, 156, 44], [8, 116, 38], [-4, 80, 30], [3, 48, 24]];
const YB = ST.reduce<number[]>((a, s, i) => [...a, i ? a[i - 1] - ST[i - 1][2] * 0.86 - s[2] * 0.86 : 830], []);
const ro = (a: number, b: number, s: number) => { const q = mulberry32(s), n = 12, P = Array.from({length: n}, (_, i) => { const k = (i / n) * TAU, e = 1 + (q() - 0.5) * 0.12; return [Math.sign(Math.cos(k)) * Math.abs(Math.cos(k)) ** 0.8 * a * e, Math.sign(Math.sin(k)) * Math.abs(Math.sin(k)) ** 0.8 * b * e]; }); return `M${P.map((p, i) => { const c = P[(i + 1) % n], l = P[(i - 1 + n) % n]; return `${i ? '' : `${((l[0] + p[0]) / 2).toFixed(1)} ${((l[1] + p[1]) / 2).toFixed(1)}`}Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${((p[0] + c[0]) / 2).toFixed(1)} ${((p[1] + c[1]) / 2).toFixed(1)}`; }).join('')}Z`; };
const RK = ST.map((s, i) => ro(s[1], s[2], 50 + i));
const MT = (y: number, a: number, s: number) => { const q = mulberry32(s), p = [q() * 6, q() * 6]; return `M0 ${720}V${y}${Array.from({length: 49}, (_, i) => `L${i * 40} ${(y - a * (0.5 + 0.5 * Math.sin(i * 0.19 + p[0])) - 14 * Math.sin(i * 0.7 + p[1])).toFixed(1)}`).join('')}V720Z`; };
/** Batu bertindih satu demi satu menjadi menara seimbang di tepi air, lukisan dakwat. */
export const N0730CairnBalance: React.FC = () => {
  const t = useT();
  const T = md(t + 0.55);
  const Stack = () => <>{ST.map((s, i) => { const a = i ? 0.02 + i * 0.075 : -1, g = i ? ss(a, a + 0.08, T) : 1, o = i ? ss(0.84 + (5 - i) * 0.02, 0.9 + (5 - i) * 0.02, T) : 0, w = Math.exp(-Math.max(0, T - a - 0.08) * 26) * Math.sin(Math.max(0, T - a - 0.08) * 120) * (g >= 1 ? 3 : 0), v = g * (1 - o); return v > 0.01 && <g key={i} transform={`translate(${1230 + s[0]} ${YB[i] - (1 - g) * 190 - o * 150}) rotate(${w + (1 - g) * 12})`} opacity={v}><path d={RK[i]} fill={`url(#r${i % 3})`} /><path d={RK[i]} fill="none" stroke="#2c3438" strokeWidth={5} opacity={0.8} /><path d={`M${-s[1] * 0.6} ${-s[2] * 0.35}Q0 ${-s[2] * 0.75} ${s[1] * 0.5} ${-s[2] * 0.4}`} stroke="#fff" strokeWidth={s[2] * 0.14} fill="none" opacity={0.4} strokeLinecap="round" /><path d={`M${-s[1] * 0.3} ${s[2] * 0.3}q${s[1] * 0.3} ${s[2] * 0.2} ${s[1] * 0.6} 0M${s[1] * 0.1} ${s[2] * 0.02}q${s[1] * 0.2} ${s[2] * 0.1} ${s[1] * 0.4} 0`} stroke="#2c3438" strokeWidth={4} fill="none" opacity={0.35} strokeLinecap="round" /></g>; })}</>;
  return (
    <AbsoluteFill style={{background: '#eceae2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs>{[['#a8afac', '#59636a'], ['#c4c4b8', '#747a78'], ['#8d9a94', '#46524f']].map((c, i) => <radialGradient key={i} id={'r' + i} cx="0.35" cy="0.2" r="0.95"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></radialGradient>)}<linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f1f1ea" /><stop offset="1" stopColor="#9fb4ac" /></linearGradient>{['#a9b8b4', '#7b8f8a'].map((c, i) => <linearGradient key={i} id={'m' + i} x1="0" y1="0" x2="0" y2="1"><stop offset="0.1" stopColor={c} /><stop offset="1" stopColor="#eceae2" stopOpacity="0.2" /></linearGradient>)}<radialGradient id="f"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="#eceae2" /><circle cx={480} cy={250} r={110} fill="#dfe0d2" /><circle cx={480} cy={250} r={110} fill="none" stroke="#8d9a94" strokeWidth={10} strokeDasharray="560 131" transform={`rotate(${t * 360} 480 250)`} strokeLinecap="round" opacity={0.45} /><path d={MT(560, 220, 4)} fill="url(#m0)" /><path d={MT(640, 130, 9)} fill="url(#m1)" /><rect y={700} width={W} height={380} fill="url(#w)" />{[0, 1, 2].map((i) => <ellipse key={i} cx={md(i * 950 + t * 2850, 2850) - 460} cy={690 + i * 14} rx={420} ry={40} fill="url(#f)" />)}
<g transform="translate(0 1786) scale(1 -1)" opacity={0.28}><Stack /></g>{[0, 1, 2, 3].map((i) => { const u = md(t * 2 + i / 4); return <ellipse key={i} cx={1230} cy={892} rx={250 + u * 420} ry={26 + u * 74} fill="none" stroke="#4d5f5a" strokeWidth={6 * (1 - u) + 1} opacity={Math.sin(Math.PI * Math.sqrt(u)) * 0.6} />; })}<Stack />
{Array.from({length: 18}, (_, i) => <path key={i} d={`M${(i * 311) % 1900 + wave(t, 1, i * 0.13) * 30} ${760 + i * 17}q60 -8 120 0`} stroke="#4d5f5a" strokeWidth={3} fill="none" opacity={0.3} strokeLinecap="round" />)}{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-20 + i * 16} 1090Q${60 + i * 50} ${820 - i * 30} ${180 + i * 74 + wave(t, 2, i * 0.1) * 16} ${700 - i * 40 + wave(t, 2, i * 0.1) * 8}`} stroke="#2f4a40" strokeWidth={13 - i} fill="none" strokeLinecap="round" opacity={0.85} />)}{Array.from({length: 16}, (_, i) => { const k = i % 5, v = 0.5 + (i % 4) * 0.15, x = -20 + k * 16 + (200 + k * 58 + wave(t, 2, k * 0.1) * 16) * v, y = 1090 - (390 + k * 40) * (1 - (1 - v) ** 2); return <path key={i} d="M0 0Q50 -26 120 4Q56 22 0 0Z" fill="#3f6a58" opacity={0.85} transform={`translate(${x} ${y}) rotate(${(i % 2 ? 24 : -50) + wave(t, 2, i * 0.13) * 8})`} />; })}
      </svg>
    </AbsoluteFill>
  );
};
