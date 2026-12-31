import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';

/** Cat air: dulang ginjal keluli dengan cecair antiseptik biru, kapas terapung dan riak titisan. */
const bb = (seed: number, cx: number, cy: number, rx: number, ry: number, j: number) => P(L(34, seed, (r, i) => { const a = (i / 34) * TAU, k = 1 + (r() - 0.5) * j; return [cx + rx * k * Math.cos(a), cy + ry * k * Math.sin(a)] as [number, number]; }));
const KD = 'M-470 -40C-480 -210 -300 -270 -160 -210C-70 -170 60 -170 160 -210C310 -270 480 -200 470 -30C460 150 280 230 0 230C-280 230 -460 130 -470 -40Z';
export const D095KidneyDish: React.FC = () => {
  const t = useT(), dp = mod(t * 4), CT = [[-250, 10, 74, 0], [-120, 90, 60, 0.3], [230, 20, 80, 0.6], [330, -70, 54, 0.8]];
  return (
    <Sv bg="#fbf8f0">
      <defs><R id="w1" r={0.6} s="0 #9fd3e2 .6, .75 #b9e0e6 .38, .92 #7fbfd2 .4, 1 #7fbfd2 0" /><R id="w2" r={0.6} s="0 #f5c9b5 .55, .8 #f9ddd0 .35, 1 #f5c9b5 0" /><G id="st" d="0 0 1 1" s="0 #f7fafb, .35 #a9bcc6, .55 #eef4f6, .8 #8fa5b1, 1 #dbe5ea" /><G id="lq" d="0 0 1 1" s="0 #a9e3ee .95, .5 #4fb3d0 .92, 1 #2a7fa8 .95" /><clipPath id="ck"><path d={KD} transform="translate(0 14) scale(.86 .84)" /></clipPath><pattern id="pp" width={240} height={240} patternUnits="userSpaceOnUse">{L(130, 9, (r, i) => <circle key={i} cx={r() * 240} cy={r() * 240} r={0.8 + r() * 2.200} fill={r() > 0.5 ? '#fff' : '#9a8a68'} opacity={0.14} />)}</pattern><R id="cb" cx={0.38} cy={0.32} r={0.8} s="0 #fff, .6 #f7f5f2, 1 #c9d5dc" /></defs>
      {[[500, 420, 620, 360, 0], [1300, 700, 700, 380, 0.4], [200, 900, 420, 260, 0.7]].map(([x, y, a, b, q], i) => <path key={i} d={bb(i + 3, x as number, y as number, a as number, b as number, 0.16)} fill={i === 1 ? 'url(#w2)' : 'url(#w1)'} transform={`translate(${12 * wave(t, 1, q as number)} ${8 * wave(t, 1, (q as number) + 0.25)})`} />)}
      <path d="M150 900Q900 980 1500 880L1560 930Q900 1040 170 960Z" fill="#9fd3c4" opacity={0.35} />
      <g transform="translate(780 560) rotate(-7) scale(1.12)">
        <path d={KD} fill="#5f7f90" opacity={0.28} transform="translate(26 44)" /><path d={KD} fill="url(#st)" stroke="#7f95a1" strokeWidth={3} /><path d={KD} fill="none" stroke="#fff" strokeWidth={9} opacity={0.8} transform="translate(0 4) scale(.965)" /><path d={KD} fill="#8fa5b1" transform="translate(0 10) scale(.9 .88)" />
        <path d={KD} transform="translate(0 14) scale(.86 .84)" fill="url(#lq)" />
        <g clipPath="url(#ck)">{L(16, 4, (r, i) => { const x = (r() - 0.5) * 800, y = (r() - 0.4) * 380, w = 70 + r() * 150; return <path key={i} d={`M${x + 24 * wave(t, 1, r())} ${y}q${w * 0.25} ${-9 + 5 * wave(t, 3, r())} ${w * 0.5} 0t${w * 0.5} 0`} stroke={i % 3 ? '#e4fbff' : '#1f6d94'} strokeWidth={4 + r() * 6} fill="none" opacity={0.35 + 0.2 * wave(t, 2, r())} strokeLinecap="round" />; })}
          {[0, 1, 2].map((i) => { const p = mod(dp + 0.45 - i * 0.13); return <ellipse key={i} cx={60} cy={-20} rx={12 + p * 230} ry={6 + p * 118} fill="none" stroke="#f4feff" strokeWidth={7 * (1 - p)} opacity={0.9 * (1 - p)} />; })}</g>
        {CT.map(([x, y, r, q], i) => <g key={i} transform={`translate(${x + 9 * wave(t, 1, q)} ${y + 7 * wave(t, 2, q)}) rotate(${7 * wave(t, 1, q + 0.2)})`}><ellipse cx={5} cy={r * 0.62} rx={r * 0.95} ry={r * 0.36} fill="#1f6d94" opacity={0.35} />{N(7).map((k) => <circle key={k} cx={r * 0.42 * Math.cos((k / 7) * TAU)} cy={r * 0.34 * Math.sin((k / 7) * TAU)} r={r * 0.56} fill="url(#cb)" />)}<circle r={r * 0.6} cy={-r * 0.12} fill="#fff" /><path d={`M${-r * 0.4} ${r * 0.1}q${r * 0.3} ${r * 0.3} ${r * 0.8} 0`} stroke="#c9d5dc" strokeWidth={4} fill="none" /></g>)}
      </g>
      <g transform="translate(850 0)">{dp < 0.55 && <path transform={`translate(0 ${120 + 400 * (dp / 0.55) ** 2})`} d="M0 -34C9 -12 22 0 22 16A22 22 0 0 1 -22 16C-22 0 -9 -12 0 -34Z" fill="#4fb3d0" opacity={0.9} />}<path d="M-34 -40H34L22 56Q18 74 0 78Q-18 74 -22 56Z" fill="#e9f4f7" stroke="#8fb5c4" strokeWidth={4} /><path d="M-26 0H26L20 52Q16 68 0 72Q-16 68 -20 52Z" fill="#7fcbe0" opacity={0.8} /></g>
      <g transform="translate(1470 640) rotate(24)"><path d="M-14 -330Q-22 -40 -10 300M14 -330Q22 -40 10 300" stroke="#5f7f90" strokeWidth={20} fill="none" opacity={0.22} transform="translate(18 26)" /><path d={`M-14 -330Q${-26 - 6 * wave(t, 2)} -40 -8 300M14 -330Q${26 + 6 * wave(t, 2)} -40 8 300`} stroke="#8fa5b1" strokeWidth={20} fill="none" strokeLinecap="round" /><path d={`M-17 -326Q${-29 - 6 * wave(t, 2)} -40 -11 296M11 -326Q${23 + 6 * wave(t, 2)} -40 5 296`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85} /></g>
      <rect width={W} height={H} fill="url(#pp)" />
    </Sv>
  );
};
