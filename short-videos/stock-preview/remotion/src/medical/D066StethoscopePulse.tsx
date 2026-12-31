import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Stetoskop potongan kertas membentuk hati; denyut cahaya bergerak di sepanjang tiub ke keping dada. */
export const D066StethoscopePulse: React.FC = () => {
  const t = useT(), HT = 'M960 820C700 640 560 500 560 340C560 210 660 140 770 150C870 160 930 230 960 310C990 230 1050 160 1150 150C1260 140 1360 210 1360 340C1360 500 1220 640 960 820';
  const b = mod(t * 6), bt = Math.exp(-((b - 0.12) ** 2) / 0.004) + 0.6 * Math.exp(-((b - 0.34) ** 2) / 0.005);
  return (
    <Sv bg="#f5ddd2">
      <defs><R id="bg" cx={0.5} cy={0.42} r={0.8} s="0 #fdf1ea, .6 #f5d9cc, 1 #dfae9d" /><G id="nv" v s="0 #3a5488, 1 #1f3259" /></defs>
      <rect width={W} height={H} fill="url(#bg)" />{[520, 420, 320].map((r, i) => <g key={r}><circle cx={960} cy={470} r={r + 6 * wave(t, 2, i / 5) + 14 * bt} fill="#8a4a3a" opacity={0.08} transform="translate(6 12)" /><circle cx={960} cy={470} r={r + 6 * wave(t, 2, i / 5) + 14 * bt} fill={['#f9e4da', '#f6cfc0', '#f3b9a6'][i]} /></g>)}
      <g transform={`translate(960 470) scale(${1 + 0.03 * bt}) translate(-960 -470)`}><path d={HT + 'Z'} fill="#8a3a30" opacity={0.22} transform="translate(10 20)" /><path d={HT + 'Z'} fill="#ee6a5c" /><path d="M960 760C760 620 620 490 620 350C620 260 690 208 766 214C860 222 920 290 960 390C1000 290 1060 222 1154 214C1230 208 1300 260 1300 350C1300 490 1160 620 960 760Z" fill="#f58a78" /></g>
      {[[9, 17, '#5a2a26', 0.25], [0, 0, '', 1]].map(([dx, dy, c, o], i) => <g key={i} transform={`translate(${dx} ${dy})`} opacity={o as number} fill="none" strokeLinecap="round"><path d={HT} stroke={(c as string) || '#1f3259'} strokeWidth={40} /><path d="M960 820V900Q960 1000 1070 1000H1290Q1400 1000 1400 900V840" stroke={(c as string) || '#1f3259'} strokeWidth={40} />{i === 1 && <><path d={HT} stroke="#4a6aa8" strokeWidth={13} transform="translate(-7 -9)" /><path d="M960 820V900Q960 1000 1070 1000H1290Q1400 1000 1400 900V840" stroke="#4a6aa8" strokeWidth={13} transform="translate(-7 -9)" /></>}</g>)}
      <path d={HT} pathLength={100} stroke="#ffe3a8" strokeWidth={15} strokeLinecap="round" fill="none" strokeDasharray="5 28.33" strokeDashoffset={-t * 33.333 * 6} /><path d="M960 820V900Q960 1000 1070 1000H1290Q1400 1000 1400 900V840" pathLength={100} stroke="#ffe3a8" strokeWidth={15} strokeLinecap="round" fill="none" strokeDasharray="7 43" strokeDashoffset={-t * 50 * 6} />
      <g transform={`translate(1400 740) scale(${1 + 0.05 * bt})`}>{[0, 1, 2].map((i) => { const p = mod(i / 3 + t * 6); return <circle key={i} r={110 + p * 120} fill="none" stroke="#ee6a5c" strokeWidth={9 * (1 - p)} opacity={0.6 * (1 - p)} />; })}<circle r={112} fill="#5a2a26" opacity={0.25} transform="translate(9 17)" /><circle r={112} fill="#1f3259" /><circle r={94} fill="#f9efe6" /><circle r={74} fill="#e3d3c6" /><path d={plus(0, 0, 40)} fill="#1f9d86" /></g>
      <g transform="translate(960 316)"><path d="M-22 -14H22V40L0 66L-22 40Z" fill="#c9b9ac" stroke="#fff" strokeWidth={4} /></g>
      {[[770, 150, -1], [1150, 150, 1]].map(([x, y, s]) => <g key={s} transform={`translate(${x} ${y})`} opacity={0}><circle r={10} /></g>)}
      {N(14).map((i) => { const p = mod(i / 14 + t), x = 120 + ((i * 397) % 1700), far = Math.abs(x - 960) > 560; return far ? <path key={i} transform={`translate(${x + 20 * wave(t, 2, i / 14)} ${1140 - p * 1240}) scale(${0.5 + (i % 3) * 0.25}) rotate(${16 * wave(t, 1, i / 5)})`} d="M0 40C-60 -2 -58 -50 -26 -50C-10 -50 -3 -42 0 -30C3 -42 10 -50 26 -50C58 -50 60 -2 0 40Z" fill={i % 2 ? '#ee6a5c' : '#fdf6f0'} opacity={0.85} /> : null; })}
    </Sv>
  );
};
