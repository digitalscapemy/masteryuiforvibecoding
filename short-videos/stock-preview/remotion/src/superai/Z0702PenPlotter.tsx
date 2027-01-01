import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** plotter pen melukis roset | kepala gerak, garis tumbuh */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};

const RO = N(2401).map((i) => { const a = (i / 2400) * TAU * 12, r = 190 + 92 * Math.cos(a * 17 / 12) + 34 * Math.cos(a * 5 / 12 * 7); return [Math.cos(a) * r, Math.sin(a) * r]; });
const S0: React.FC = () => {
  const t = (useT() + 0.55) % 1;
const B = 0.88, k = Math.min(1, t / B), n = Math.floor(k * 2400), fade = 1 - ss(0.9, 0.99, t), T = (p: number[]) => [690 + p[0] * 1.06 - p[1] * 0.16, 560 + p[1] * 0.8 + p[0] * 0.06], P = T(t < B ? RO[n] : [mix(RO[2400][0], RO[0][0], ss(B, 1, t)), mix(RO[2400][1], RO[0][1], ss(B, 1, t))]), lift = t < B ? 0 : 26 * Math.sin(Math.PI * ss(B, 1, t)), IK = '#27307c';
return <>
  <Bg c={['#f6ecd8', '#ead9b8']} /><Sd x={720} y={640} rx={720} ry={430} c="#5a4420" o={0.35} />
  <path d="M200 190L1120 150L1240 930L250 980Z" fill="#fffdf6" /><path d="M200 190L1120 150L1240 930L250 980Z" fill="none" stroke="#e0d2b2" strokeWidth={4} />
  {N(4).map((j) => { const a = Math.floor(n * j / 4), b = Math.floor(n * (j + 1) / 4); return n > 8 ? <path key={j} d={pl(RO.slice(a, b + 1).map(T), false)} stroke={['#27307c', '#3f4db0', '#27307c', '#5566c8'][j]} strokeWidth={2.6} fill="none" opacity={fade} strokeLinejoin="round" /> : null; })}
  <path d="M170 150L270 1010M1150 110L1290 960" stroke="#c9a463" strokeWidth={34} strokeLinecap="round" /><path d="M164 150L264 1010M1144 110L1284 960" stroke="#f2d79a" strokeWidth={9} strokeLinecap="round" />
  {(() => { const f = (P[1] - 150) / 800, lx = mix(174, 268, f), rx = mix(1158, 1284, f), y = P[1] - 52; return <g><path d={`M${lx} ${y + 30}L${rx} ${y}`} stroke="#000" strokeWidth={30} opacity={0.12} transform="translate(8 26)" /><path d={`M${lx} ${y + 22}L${rx} ${y - 18}`} stroke="#2f3a4a" strokeWidth={30} strokeLinecap="round" /><path d={`M${lx} ${y + 14}L${rx} ${y - 26}`} stroke="#7f8fa6" strokeWidth={7} strokeLinecap="round" />{[[lx, y + 22], [rx, y - 18]].map(([a, b], i) => <rect key={i} x={a - 42} y={b - 34} width={84} height={68} rx={16} fill="#e8603c" />)}</g>; })()}
  <g transform={`translate(${P[0]} ${P[1] - lift})`}><Sd x={6} y={6 + lift} rx={46} ry={14} o={0.35} /><path d="M-5 -16L0 0L5 -16Z" fill={IK} /><path d="M-13 -46H13L5 -14H-5Z" fill="#c9d2dc" /><rect x={-15} y={-210} width={30} height={168} rx={8} fill={IK} /><rect x={-15} y={-210} width={9} height={168} rx={4} fill="#6a78d8" /><rect x={-50} y={-130} width={100} height={92} rx={18} fill="#e8603c" /><rect x={-50} y={-130} width={100} height={26} rx={13} fill="#ff8a66" /><circle cx={28} cy={-64} r={9} fill={t < B ? '#8dffb0' : '#ffe08a'} /></g>
</>;
};

export const Z0702PenPlotter: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
