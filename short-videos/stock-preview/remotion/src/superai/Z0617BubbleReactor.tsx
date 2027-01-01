import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** fotobioreaktor tiub gegelung mengalir buih alga | buih naik */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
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
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};

const X0 = 620, TN = 9, RX = 270, RY = 54, Y0 = 880, DY = 76, pt = (u: number) => { const a = u * TN * TAU; return [X0 + Math.cos(a) * RX, Y0 - u * TN * DY + Math.sin(a) * RY, Math.sin(a)]; };
const half = (n: number, fr: boolean) => { const s = n + (fr ? 0 : 0.5); return sm(N(17).map((i) => pt((s + i / 32) / TN))); };
const S0: React.FC = () => {
  const t = useT();
const tb = (fr: boolean) => N(TN).map((n) => <g key={n}><path d={half(n, fr)} stroke="#2e6b3a" strokeWidth={44} fill="none" strokeLinecap="round" /><path d={half(n, fr)} stroke={fr ? '#a5e05a' : '#7fbf4a'} strokeWidth={34} fill="none" strokeLinecap="round" />{fr && <path d={half(n, fr)} stroke="#f4ffe0" strokeWidth={6} fill="none" strokeLinecap="round" transform="translate(0 -9)" opacity={0.85} />}</g>);
const bb = (fr: boolean) => N(64).map((i) => { const u = mod(i / 64 + t * 0.25 * 1 + 0) , uu = mod(i / 64 + t * (16 / 64)), p = pt(uu); return p[2] >= 0 === fr ? <circle key={i} cx={p[0]} cy={p[1] + ((i % 3) - 1) * 5} r={6 + (i % 4) * 2.2} fill="#ffffff" stroke="#2e6b3a" strokeWidth={2.5} opacity={(fr ? 0.95 : 0.5) * Math.min(1, uu * 12, (1 - uu) * 12)} /> : null; });
return <>
  <Bg c={['#fbfef4', '#e6f5d6']} /><circle cx={1000} cy={540} r={430} fill="#eef9dc" /><Sd x={620} y={985} rx={420} ry={34} c="#2e6b3a" o={0.35} />
  <rect x={300} y={936} width={640} height={44} rx={16} fill="#ffffff" stroke="#2e6b3a" strokeWidth={7} />
  {tb(false)}{bb(false)}
  <Gl x={620} y={540} r={330} c="#ffd9f2" o={0.75 + 0.2 * wave(t, 2)} /><rect x={592} y={170} width={56} height={770} rx={28} fill="#fff" stroke="#2e6b3a" strokeWidth={7} /><rect x={610} y={210} width={20} height={680} rx={10} fill="#ff9ad5" opacity={0.75 + 0.2 * wave(t, 2)} />
  {tb(true)}{bb(true)}
  <path d={`M${X0 + RX} ${Y0}V938M${X0 + RX} ${Y0 - TN * DY}V150Q${X0 + RX} 110 ${X0 + RX - 50} 110H680`} stroke="#2e6b3a" strokeWidth={44} fill="none" /><path d={`M${X0 + RX} ${Y0}V934M${X0 + RX} ${Y0 - TN * DY}V150Q${X0 + RX} 110 ${X0 + RX - 50} 110H680`} stroke="#a5e05a" strokeWidth={34} fill="none" />
  <rect x={560} y={76} width={124} height={68} rx={16} fill="#fff" stroke="#2e6b3a" strokeWidth={7} /><path d={`M590 110h64`} stroke="#2e6b3a" strokeWidth={6} /><circle cx={622 + 24 * wave(t, 1)} cy={110} r={12} fill="#ff9ad5" stroke="#2e6b3a" strokeWidth={5} />
  <circle cx={386} cy={958} r={9} fill="#58b84a" /><circle cx={420} cy={958} r={9} fill="#ff9ad5" opacity={0.4 + 0.6 * pulse(t * 4, 0.5, 0.2)} /><path d="M700 958h190" stroke="#2e6b3a" strokeWidth={6} strokeLinecap="round" />
  {N(3).map((i) => <circle key={i} cx={1130 + i * 90} cy={880 - i * 20 + wave(t, 1, i / 3) * 12} r={20 - i * 5} fill="none" stroke="#9ccf6a" strokeWidth={6} />)}
</>;
};

export const Z0617BubbleReactor: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
