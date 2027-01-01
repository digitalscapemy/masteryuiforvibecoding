import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const md = (v: number, m = 1) => ((v % m) + m) % m;
const C = ['#ff5f7a', '#ff9f43', '#ffe066', '#4fe3a1', '#45c8ff', '#a97bff'];
/** Sebaris garpu tala bergetar memancarkan gelang bunyi berwarna dalam gelap. */
export const N0790TuningForks: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#0d0a1c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor="#2c2350" /><stop offset="1" stopColor="#090713" /></radialGradient><linearGradient id="m" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a6076" /><stop offset="0.3" stopColor="#f6f8ff" /><stop offset="0.55" stopColor="#a3abc2" /><stop offset="1" stopColor="#3c4156" /></linearGradient><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5534" /><stop offset="1" stopColor="#3a2016" /></linearGradient><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f1838" /><stop offset="1" stopColor="#0a0714" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><rect y={900} width={W} height={180} fill="url(#f)" />
{C.map((c, i) => { const x = 210 + i * 300, top = 330 + Math.abs(i - 2.5) * 0 + i * 34, q = md(t * 2 - i / 6), amp = Math.exp(-q * 2.6) * 1, sh = 9 * amp * Math.sin(TAU * t * 120 + i); return <g key={i}>{[0, 1, 2, 3].map((k) => { const u = (q + k) / 4, R = 40 + u * 560; return <circle key={k} cx={x} cy={top + 30} r={R} fill="none" stroke={c} strokeWidth={9 * (1 - u) + 1.5} opacity={(1 - u) ** 2 * 0.85 * cl(q * 20 + k * 20)} />; })}<ellipse cx={x} cy={930} rx={120} ry={18} fill={c} opacity={0.14 + 0.3 * amp} /></g>; })}
{C.map((c, i) => { const x = 210 + i * 300, top = 330 + i * 34, q = md(t * 2 - i / 6), amp = Math.exp(-q * 2.6) * cl(q * 30), B = 680; return <g key={i}>{[-1, 1].map((s) => [2, 1, 0].map((g) => { const d = s * amp * 15 * (g === 0 ? Math.sin(TAU * t * 120) : g === 1 ? 1 : -1); return <path key={s + '' + g} d={`M${x + s * 40} ${B - 40}Q${x + s * 40} ${(B + top) / 2} ${x + s * 40 + d} ${top}`} stroke={g ? c : '#b4bcd2'} strokeWidth={g ? 20 : 25} strokeLinecap="round" opacity={g ? 0.4 * amp : 1} fill="none" />; }))}<path d={`M${x - 40} ${B - 60}V${B - 40}Q${x - 40} ${B + 8} ${x} ${B + 8}T${x + 40} ${B - 40}V${B - 60}`} stroke="#aab2c8" strokeWidth={25} fill="none" /><path d={`M${x - 47} ${B - 66}V${B - 42}Q${x - 46} ${B + 2} ${x - 8} ${B + 6}`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.75} />{[-1, 1].map((s) => <path key={s} d={`M${x + s * 40 - 6} ${B - 60}Q${x + s * 40 - 6} ${(B + top) / 2} ${x + s * 40 - 6 + s * amp * 15 * Math.sin(TAU * t * 120)} ${top}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.85} fill="none" />)}<rect x={x - 13} y={B} width={26} height={150} fill="url(#m)" /><circle cx={x} cy={B + 14} r={21} fill={c} /><path d={`M${x - 92} 826H${x + 92}V924H${x - 92}Z`} fill="url(#w)" /><path d={`M${x - 92} 826H${x + 92}V838H${x - 92}Z`} fill="#c98a5a" /><ellipse cx={x} cy={882} rx={40} ry={25} fill="#170c0a" /><ellipse cx={x} cy={882} rx={40} ry={25} fill={c} opacity={0.15 + amp * 0.6} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
