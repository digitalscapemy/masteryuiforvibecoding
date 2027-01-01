import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** kertas nasib terikat pada dahan: kertas berkibar, salji. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const KN = rnd(23, 54, 6);

export const N0860KnottedFortunes: React.FC = () => {
  const t = useT();
const sw = (p: number, a = 1) => a * (5 * wave(t, 1, p) + 2 * wave(t, 3, p));
  return (
    <AbsoluteFill style={{background: '#eef0ec'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="b" s="#f5f5f0 #dfe5e4" /></defs><rect {...R(W, H)} fill="url(#b)" /><circle cx={560} cy={420} r={250} fill="#f2b8b0" opacity={0.55} /><path d="M1180 1080C1160 800 1300 640 1240 420S1380 120 1330 -20" stroke="#dbe0dd" strokeWidth={60} fill="none" />
<g fill="none" stroke="#3a322e" strokeLinecap="round"><path d="M-20 140C300 170 560 120 820 190S1300 210 1940 90" strokeWidth={17} /><path d="M-20 430C260 400 480 470 760 440S1200 380 1480 430S1780 440 1940 400" strokeWidth={13} /><path d="M1940 760C1720 720 1560 760 1380 730S1120 680 980 700" strokeWidth={10} /><path d="M420 150C470 90 540 60 620 50M1200 200C1260 260 1320 280 1400 280M1540 430C1600 370 1660 350 1720 340M300 412C340 350 400 330 450 326" strokeWidth={8} /></g>
{KN.map((k, i) => { const r = i % 3, x = r === 2 ? 1010 + Math.floor(i / 3) * 50 : 20 + i * 36, y = r === 0 ? 150 + 30 * Math.sin(x / 260) + (x > 1300 ? -40 : 14) : r === 1 ? 430 + 18 * Math.sin(x / 190 + 1) : 722 + 12 * Math.sin(x / 120), l = 90 + k[1] * 70, a = sw(k[2], 1 + k[3]), pink = k[4] > 0.8; return <g key={i} transform={`translate(${x} ${y}) rotate(${a + (k[5] - 0.5) * 14})`} stroke="#3a322e" strokeWidth={3.6} strokeLinejoin="round"><path d={`M-10 8L${-26 - a} ${l}L${2 - a} ${l + 8}L8 10Z`} fill={pink ? '#f7c9c2' : '#ffffff'} /><path d={`M6 8L${20 - a * 1.4} ${l * 0.84}L${44 - a * 1.4} ${l * 0.78}L16 4Z`} fill={pink ? '#f2b0a8' : '#f4f4ee'} /><path d="M-20 -16L18 -20L24 12L-14 18Z" fill={pink ? '#f7c9c2' : '#fff'} /><path d="M-16 10L20 -12" /><path d={`M${-16 - a * 0.6} ${l * 0.45}l16 3M${-19 - a * 0.8} ${l * 0.62}l16 3`} stroke="#d2382c" strokeWidth={4} /></g>; })}
{[[140, 560, 0.1], [520, 590, 0.4], [860, 560, 0.7]].map(([x, y, p], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${5 * wave(t, 1, p)})`}><path d="M0 -126V-40" stroke="#d2382c" strokeWidth={6} /><circle cy={-10} r={34} fill="#f2c14e" stroke="#3a322e" strokeWidth={4} /><path d="M-34 -10H34M0 0V24" stroke="#3a322e" strokeWidth={5} /><circle r={6} fill="#3a322e" /><path d="M-9 24L-16 90M0 26V96M9 24L16 90" stroke="#d2382c" strokeWidth={6} /></g>)}
{rnd(7, 90, 4).map((s, i) => { const q = md(s[1] + t * (1 + Math.floor(s[2] * 2))); return <circle key={i} cx={s[0] * W + 30 * wave(t, 1, s[3])} cy={-20 + q * 1120} r={3 + s[2] * 6} fill="#fff" stroke="#c9d2d0" strokeWidth={1.5} />; })}
      </svg>
    </AbsoluteFill>
  );
};
