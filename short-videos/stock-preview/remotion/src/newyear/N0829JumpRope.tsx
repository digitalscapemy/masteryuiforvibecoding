import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W} from '../lib';

/** tali lompat berputar sendiri: tali membentuk lengkung, debu lantai. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

export const N0829JumpRope: React.FC = () => {
  const t = useT();
const q = md(t * 6), a = TAU * q, fr = Math.sin(a);
const rope = (o: number) => { const b = a - o, y = Math.cos(b), z = Math.sin(b), yy = y > 0 ? 540 - y * 352 : 540 - y * 322; return {d: `M470 540C${470 - z * 30} ${yy} 700 ${540 + (yy - 540) * 1.3} 960 ${540 + (yy - 540) * 1.3 * 0.985}S${1450 + z * 30} ${yy} 1450 540`, z, y}; };
const M = rope(0), low = pulse(q, 0.5, 0.06), hop = Math.max(0, Math.sin(Math.PI * cl((q - 0.3) / 0.4))) * 74;
const hnd = (x: number, s: number) => <g transform={`translate(${x} 540) rotate(${s * (64 + 10 * fr)})`}><rect x={-23} y={-16} width={46} height={200} rx={23} fill="#ffffff" /><rect x={-23} y={34} width={46} height={110} fill="#ff5f4a" />{[50, 76, 102, 128].map((y) => <rect key={y} x={-23} y={y} width={46} height={7} fill="#c9392a" />)}<circle cy={-16} r={14} fill="#0f2f8f" /></g>;
  return (
    <AbsoluteFill style={{background: '#1f4fd8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="f" s="#173fb4 #0f2f8f" /></defs><rect {...R(W, H)} fill="#1f4fd8" /><path d="M0 820H1920V1080H0Z" fill="url(#f)" /><path d="M0 814H1920V826H0Z" fill="#d6ff4a" />{rep(9, (i) => <path key={i} d={`M${960 + (i - 4) * 210} 826L${960 + (i - 4) * 400} 1080`} stroke="#1f4fd8" strokeWidth={6} opacity={0.8} />)}{rep(9, (i) => <rect key={i} x={i * 230 - 20} y={130} width={120} height={220} fill="#2b5df0" opacity={0.6} />)}<path d="M300 96H1620" stroke="#2b5df0" strokeWidth={17} strokeLinecap="round" />
<g opacity={0.5}><circle cx={960} cy={540} r={440} fill="none" stroke="#3f70ff" strokeWidth={5} strokeDasharray="26 30" strokeDashoffset={-56 * md(t * 6)} /></g>
<ellipse cx={960} cy={946} rx={330 + 90 * low} ry={26} fill="#0a1f66" opacity={0.4 + 0.3 * low} />
{rep(9, (i) => { const r = rope((9 - i) * 0.17); return <path key={i} d={r.d} stroke="#d6ff4a" strokeWidth={8} fill="none" opacity={0.05 + i * 0.035} strokeLinecap="round" />; })}
{M.z < 0 && <><path d={M.d} stroke="#9fc21f" strokeWidth={17} fill="none" strokeLinecap="round" /><path d={M.d} stroke="#d6ff4a" strokeWidth={11} fill="none" strokeLinecap="round" /></>}
<g transform={`translate(960 ${918 - hop}) scale(${1.2 + 0.05 * low} ${1.2 - 0.06 * low})`}>{[-74, 74].map((x, i) => <g key={i} transform={`translate(${x} 0) rotate(${(i ? 1 : -1) * hop * 0.06})`}><path d="M-56 -30C-58 -76 -40 -130 -36 -146H30C36 -110 60 -76 64 -36V-4H-56Z" fill="#ffffff" /><path d="M-60 -14H68V4A14 14 0 0 1 54 18H-46A14 14 0 0 1 -60 4Z" fill="#ff5f4a" /><path d="M-22 -120L24 -116M-26 -96L32 -92M-28 -72L42 -66" stroke="#1f4fd8" strokeWidth={9} strokeLinecap="round" /><path d="M-52 -50C-20 -40 30 -40 62 -46" stroke="#d6ff4a" strokeWidth={13} fill="none" /><path d="M-38 -146H32V-164H-38Z" fill="#dfe6ff" /></g>)}</g>
{rep(10, (i) => { const k = cl(md(q - 0.5) * 2.6), s = i % 2 ? 1 : -1, d = 60 + (i % 5) * 60; return <circle key={i} cx={960 + s * (130 + d * k * 2.2)} cy={948 - Math.sin(Math.PI * k) * (26 + (i % 3) * 22)} r={(15 - (i % 3) * 3) * (1 - k)} fill="#a9c2ff" opacity={0.9 * (1 - k)} />; })}
{M.z >= 0 && <><path d={M.d} stroke="#9fc21f" strokeWidth={19} fill="none" strokeLinecap="round" /><path d={M.d} stroke="#d6ff4a" strokeWidth={13} fill="none" strokeLinecap="round" /></>}{hnd(470, 1)}{hnd(1450, -1)}
{rep(6, (i) => { const on = i < 1 + 5.5 * (0.5 - 0.5 * Math.cos(TAU * t)); return <rect key={i} x={120} y={930 - i * 58} width={90} height={38} rx={10} fill={on ? '#d6ff4a' : '#2b5df0'} />; })}
      </svg>
    </AbsoluteFill>
  );
};
