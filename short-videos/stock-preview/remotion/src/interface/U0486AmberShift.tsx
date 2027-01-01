// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** monitor beralih cahaya biru ke ambar | pancaran warna berubah atas tumbuhan | meja malam | sisi | gradien cahaya | biru, ambar | kiri */
export const U0486AmberShift: React.FC = () => {
  const t = useT();
  const k = 0.5 - 0.5 * Math.cos(TAU * t), a = col('#4fa8ff', '#ff9d3a', k), b = col('#d8ecff', '#ffe2b0', k), d = col('#0a1c3a', '#2e1606', k), lf = (x, y, r, s, sd) => <g transform={`translate(${x} ${y}) rotate(${r + 3 * wave(t, 1, sd)}) scale(${s})`}><path d="M0 0C-70 -60 -80 -190 0 -290C80 -190 70 -60 0 0Z" fill={col('#123a3a', '#3a3a16', k)} /><path d="M0 0C70 -60 80 -190 0 -290Z" fill={col('#3f9cae', '#c98a3c', k)} opacity={0.75} /><path d={'M0 -10V-270' + A(6, (i) => `M0 ${-50 - i * 36}L44 ${-86 - i * 34}M0 ${-50 - i * 36}L-44 ${-86 - i * 34}`).join('')} stroke={b} strokeWidth={3} opacity={0.35} fill="none" /></g>;
  return (
    <AbsoluteFill style={{background: '#07080f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="gl" c={`${'#ffffff'}00,#ffffff00`} /><radialGradient id="g"><stop offset="0" stopColor={a} stopOpacity="0.75" /><stop offset="0.45" stopColor={a} stopOpacity="0.28" /><stop offset="1" stopColor={a} stopOpacity="0" /></radialGradient><linearGradient id="sc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={b} /><stop offset="1" stopColor={a} /></linearGradient><linearGradient id="ds" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0a0a12" /><stop offset="0.45" stopColor={a} stopOpacity="0.5" /><stop offset="1" stopColor="#0a0a12" /></linearGradient></defs>
        <rect width={W} height={H} fill="#07080f" /><rect width={W} height={H} fill={d} opacity={0.6} /><ellipse cx={1040} cy={470} rx={1000} ry={640} fill="url(#g)" />
        <rect y={860} width={W} height={220} fill="#0c0c15" /><rect y={860} width={W} height={220} fill="url(#ds)" opacity={0.5} /><rect y={856} width={W} height={6} fill={a} opacity={0.5} />
        <path d="M960 720H1100L1120 850H940Z" fill="#1c1d28" /><rect x={860} y={842} width={340} height={22} rx={11} fill="#262836" /><rect x={600} y={190} width={860} height={540} rx={30} fill="#14151f" /><rect x={622} y={212} width={816} height={480} rx={14} fill="url(#sc)" />
        <circle cx={1230} cy={mx(330, 560, k)} r={64} fill="#fff" opacity={0.85} /><path d="M622 692V600Q760 520 900 590T1180 560T1438 590V692Z" fill={a} opacity={0.6} /><path d="M622 692V650Q800 590 1000 650T1438 640V692Z" fill={d} opacity={0.55} /><rect x={664} y={252} width={230} height={22} rx={11} fill="#fff" opacity={0.85} /><rect x={664} y={290} width={150} height={14} rx={7} fill="#fff" opacity={0.55} />
        <g><rect x={664} y={340} width={340} height={28} rx={14} fill="#fff" opacity={0.4} /><circle cx={678 + 312 * k} cy={354} r={24} fill="#fff" /><circle cx={678 + 312 * k} cy={354} r={13} fill={a} /></g>
        <g>{lf(1650, 780, -44, 0.86, 0)}{lf(1660, 780, 30, 0.9, 0.3)}{lf(1655, 780, -14, 1.12, 0.6)}{lf(1660, 780, 62, 0.7, 0.8)}{lf(1645, 780, -76, 0.68, 0.45)}<path d="M1560 760H1750L1726 900H1584Z" fill="#20212d" /><path d="M1560 760H1620L1630 900H1584Z" fill={a} opacity={0.35} /></g>
        <g transform="translate(470 820)"><path d="M-60 -60H60V20Q60 50 30 50H-30Q-60 50 -60 20Z" fill="#20212d" /><path d="M60 -44Q104 -44 100 -8Q96 24 60 20" stroke="#20212d" strokeWidth={15} fill="none" /><path d="M36 -60H60V20Q60 50 30 50Q40 40 40 20Z" fill={a} opacity={0.5} />{[0, 1].map((i) => <path key={i} d={'M' + A(11, (j) => `${-18 + i * 34 + 9 * Math.sin(j * 0.7 - TAU * t * 2 + i)} ${-76 - j * 11}`).join('L')} stroke={b} strokeWidth={7} fill="none" opacity={0.28} strokeLinecap="round" />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
