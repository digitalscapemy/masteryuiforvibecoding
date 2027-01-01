import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** pokok berhias di bawah ais tasik Baikal: gelembung naik, cahaya ais. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Gw: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 0.6}) => {
  const id = "g" + React.useId().replace(/\W/g, "");
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.4" stopColor={c} stopOpacity={o * 0.35} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const BU = rnd(41, 110, 6), DIS = rnd(42, 34, 5);

export const N0874IceLakePine: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#0b3a4c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="b" s="#8fe6e6 #2f9fb0:0.35 #0f4f66:0.7 #07283a" cx={0.62} cy={0.02} r={1} /><LG id="i" s="#eafcff #a9e2ea@0.7 #6fc4d2@0" /><LG id="r" s="#dffcff@0.35 #dffcff@0" /></defs><rect {...R(W, H)} fill="url(#b)" />
{rep(7, (i) => <path key={i} d={`M${560 + i * 190} 0L${160 + i * 210 + 50 * wave(t, 1, i * 0.15)} 1080H${300 + i * 220 + 50 * wave(t, 1, i * 0.15)}L${650 + i * 190} 0Z`} fill="url(#r)" opacity={0.55 + 0.35 * wave(t, 1, i * 0.23)} />)}
<path d="M0 0H1920V96C1700 130 1500 80 1300 118S900 150 700 104S260 140 0 92Z" fill="url(#i)" /><g stroke="#fff" strokeWidth={4} fill="none" opacity={0.75}><path d="M120 0L210 60L180 110M210 60L360 70L420 20M700 0L760 74L900 90M760 74L720 110M1200 0L1180 60L1290 116M1180 60L1040 84L1000 20M1600 0L1660 66L1800 60L1860 110M1660 66L1600 110" /></g>
{DIS.map((s, i) => <ellipse key={i} cx={s[0] * W} cy={70 + s[1] * 130} rx={26 + s[2] * 74} ry={8 + s[2] * 13} fill="#f4feff" stroke="#8fd6e2" strokeWidth={3} opacity={0.85} />)}
<path d="M0 960C240 900 420 990 700 940S1200 900 1500 950S1800 900 1920 930V1080H0Z" fill="#0a2c3c" /><path d="M0 1010C300 970 600 1040 960 1000S1600 980 1920 1010V1080H0Z" fill="#071f2c" />{rep(16, (i) => <path key={i} d={`M${i * 124 + 20} 1000C${i * 124 + 20 + 22 * wave(t, 1, i * 0.13)} 930 ${i * 124 - 10} 890 ${i * 124 + 30 * wave(t, 1, i * 0.13 + 0.1)} ${830 + (i * 37) % 70}`} stroke="#1f6b62" strokeWidth={11} fill="none" strokeLinecap="round" />)}
<g transform={`translate(1290 960) rotate(${1.2 * wave(t, 1)} 0 0)`}><Gw x={0} y={-380} r={560} c="#ffe9a0" o={0.35 + 0.08 * wave(t, 2)} /><path d="M-16 0V-90H16V0Z" fill="#3a2a22" />{rep(9, (i) => { const y = -60 - i * 74, w = 300 - i * 31, s = 9 * wave(t, 1, i * 0.08); return <path key={i} d={`M${s} ${y - 150}C${w * 0.3} ${y - 90} ${w * 0.6} ${y - 50} ${w + s} ${y}C${w * 0.72} ${y - 8} ${w * 0.66} ${y + 20} ${w * 0.5} ${y + 2}C${w * 0.36} ${y + 26} ${w * 0.2} ${y + 24} 0 ${y + 10}C${-w * 0.2} ${y + 24} ${-w * 0.36} ${y + 26} ${-w * 0.5} ${y + 2}C${-w * 0.66} ${y + 20} ${-w * 0.72} ${y - 8} ${-w + s} ${y}C${-w * 0.6} ${y - 50} ${-w * 0.3} ${y - 90} ${s} ${y - 150}Z`} fill={i % 2 ? '#1f6b52' : '#2a8062'} stroke="#124a3a" strokeWidth={4} />; })}
{rep(26, (i) => { const r = Math.floor(i / 3), y = -62 - r * 74, w = (300 - r * 31) * 0.74, x = ((i % 3) - 1) * w + (r % 2) * 18; return <g key={i}><circle cx={x} cy={y} r={17} fill={['#ff5f6a', '#ffd24a', '#7fd8ff', '#ff9ad0'][i % 4]} /><circle cx={x - 5} cy={y - 6} r={5} fill="#fff" opacity={0.85} /></g>; })}{rep(40, (i) => { const r = i / 40, w = (1 - r) * 290 + 10, x = Math.sin(i * 1.7) * w; return <circle key={i} cx={x} cy={-50 - r * 690} r={6 + 4 * pulse(t * 2, (i * 0.37) % 1, 0.1)} fill="#fff3b8" opacity={0.5 + 0.5 * pulse(t * 2, (i * 0.37) % 1, 0.15)} />; })}<path d="M0 -860L17 -808L72 -808L28 -775L44 -722L0 -754L-44 -722L-28 -775L-72 -808L-17 -808Z" fill="#ffe27a" transform={`rotate(${8 * wave(t, 1)} 0 -790)`} /></g>
{[0, 1, 2, 3, 4].map((i) => { const k = md(t + i * 0.2), x = -120 + k * 2160, y = 420 + i * 90 + 40 * wave(t, 2, i * 0.3); return <g key={i} transform={`translate(${x} ${y}) scale(${0.7 + (i % 3) * 0.25})`}><path d={`M-60 0C-30 -34 40 -30 70 0C40 30 -30 34 -60 0ZM-54 0L-92 ${-24 + 10 * wave(t, 12, i * 0.2)}V${24 + 10 * wave(t, 12, i * 0.2)}Z`} fill="#8fd0dc" opacity={0.8} /><circle cx={48} cy={-5} r={5} fill="#07283a" /></g>; })}
{BU.map((s, i) => { const k = md(s[0] + t * (1 + Math.floor(s[1] * 2))), x = s[2] * W + 22 * wave(t, 2, s[3]), y = 1060 - k * 880, r = 4 + s[4] * 13; return <g key={i} opacity={Math.sin(Math.PI * k) ** 0.5}><circle cx={x} cy={y} r={r} fill="#dffcff" fillOpacity={0.14} stroke="#eafeff" strokeWidth={2.4} /><path d={`M${x - r * 0.5} ${y - r * 0.2}a${r * 0.6} ${r * 0.6} 0 0 1 ${r * 0.4} ${-r * 0.4}`} stroke="#fff" strokeWidth={2.4} fill="none" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
