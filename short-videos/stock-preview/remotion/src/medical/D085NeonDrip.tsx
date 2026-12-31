import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Neon: beg infusi hijau pada jubin gelap; titisan merah jambu jatuh dan garis cecair turun. */
export const D085NeonDrip: React.FC = () => {
  const t = useT(), G1 = '#3dffa2', PK = '#ff4fa8', WT = '#dff6ff', fl = 0.9 + 0.1 * wave(t, 7) * wave(t, 3);
  const Tb: React.FC<{d: string; c: string; o?: number; w?: number}> = ({d, c, o = 1, w = 13}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#02060a" strokeOpacity={0.55} strokeWidth={w} transform="translate(12 18)" /><path d={d} stroke={mix('#2a3440', c, 0.3)} strokeWidth={w} />{o > 0.03 && <g opacity={o}><path d={d} stroke={c} strokeOpacity={0.09} strokeWidth={w * 6.500} /><path d={d} stroke={c} strokeOpacity={0.17} strokeWidth={w * 3.600} /><path d={d} stroke={c} strokeOpacity={0.4} strokeWidth={w * 1.900} /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeOpacity={0.9} strokeWidth={w * 0.36} /></g>}</g>;
  const dp = 'M0 -40C12 -14 28 2 28 20A28 28 0 0 1 -28 20C-28 2 -12 -14 0 -40Z';
  return (
    <Sv bg="#0a1a1c">
      <defs><R id="g1" s="0 #3dffa2 .5, 1 #3dffa2 0" /><R id="g2" s="0 #ff4fa8 .55, 1 #ff4fa8 0" /><G id="tl" d="0 0 1 1" s="0 #1c4a4a, .5 #113132, 1 #0a2022" /><R id="v" r={0.75} s=".35 #020808 0, 1 #020808 .9" /></defs>
      {N(16).map((i) => N(18).map((j) => <g key={`${i}${j}`}><rect x={i * 124 - (j % 2) * 62 + 3} y={j * 62 + 3} width={118} height={56} rx={6} fill="url(#tl)" /><path d={`M${i * 124 - (j % 2) * 62 + 9} ${j * 62 + 9}h106`} stroke="#8fe8d8" strokeWidth={2.500} opacity={0.13} /></g>))}
      <ellipse cx={680} cy={400} rx={640} ry={520} fill="url(#g1)" opacity={0.7 * fl} /><ellipse cx={680} cy={840} rx={520} ry={330} fill="url(#g2)" opacity={0.55 + 0.35 * pulse(mod(t * 4), 0.72, 0.1)} />
      <g transform="translate(680 0)">
        <Tb c={WT} o={0.95} d="M-150 80H150M0 80V120M-40 150Q-40 120 0 120Q40 120 40 150" w={12} />
        <Tb c={G1} o={fl} d="M-140 160H140Q170 160 166 196L150 480Q146 560 60 580H-60Q-146 560 -150 480L-166 196Q-170 160 -140 160Z" />
        {[0, 1, 2].map((i) => { const y = 330 + i * 62, o = 0.35 + 0.65 * pulse(mod(t * 4), i / 4, 0.16); return <Tb key={i} c="#4fe0ff" w={10} o={o} d={`M${-128 + i * 5} ${y}q32 -24 64 0t64 0t64 0t${54 - i * 6} -4`} />; })}
        <Tb c={PK} o={0.95} d={plus(0, 240, 46)} w={11} /><Tb c={G1} o={fl} d="M-26 584V626H26V584" w={11} /><Tb c={WT} o={0.9} d="M-46 630H46V760Q46 800 0 800Q-46 800 -46 760Z" w={11} />
        {[0, 1, 2, 3, 4].map((i) => { const y = [664, 712, 846, 912, 978][i], o = pulse(mod(t * 4), 0.1 + i * 0.19, 0.095); return i < 2 ? <g key={i} transform={`translate(0 ${y})`}><g transform="scale(.62)"><Tb c={PK} o={o} d={dp} w={13} /></g></g> : <g key={i} transform={`translate(0 ${y})`}><Tb c={PK} o={o} d={dp} w={11} /></g>; })}
      </g>
      <rect width={W} height={H} fill="url(#v)" />
    </Sv>
  );
};
