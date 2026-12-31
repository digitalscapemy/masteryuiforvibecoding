import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;

/** Hutan surreal: tiang infusi menjadi pokok, beg menjadi daun, titisan menumbuhkan tunas dalam kabus. */
const TRE = L(15, 8, (r, i) => ({x: 60 + i * 132 + r() * 60, d: [0.42, 0.7, 1][i % 3], s: r(), n: 3 + Math.floor(r() * 2)})).sort((a, b) => a.d - b.d);
export const D090DripForest: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#cfe6d6">
      <defs><G id="sk" v s="0 #7fb8a8, .4 #bfe0cc, .75 #f2f1d2, 1 #dbe8c0" /><R id="sn" s="0 #fffdf0, .14 #fffbe0 .95, .2 #fff3c0 .5, 1 #fff3c0 0" /><G id="ms" v s="0 #f4f8e6 0, .5 #f4f8e6 .85, 1 #f4f8e6 0" /><G id="gd" v s="0 #7faf7a, 1 #2f5f4a" />{[0, 1, 2].map((i) => <G key={i} id={`b${i}`} v s={['0 #d5ecdc, 1 #a9d5bf', '0 #c9f2dc, 1 #63b592', '0 #d9fbe8, .35 #8fe0b8, 1 #2f9a72'][i]} />)}</defs>
      <rect width={W} height={H} fill="url(#sk)" /><circle cx={1220} cy={430} r={560} fill="url(#sn)" />{N(7).map((i) => <path key={i} d={`M1220 430L${700 + i * 190} 1100H${780 + i * 190}Z`} fill="#fffbe0" opacity={0.13 + 0.07 * wave(t, 1, i / 7)} />)}
      <path d="M0 800Q400 730 900 790T1920 760V1080H0Z" fill="#a9cba0" />
      {[0, 1, 2].map((l) => { const d = [0.42, 0.7, 1][l], gy = [800, 890, 1010][l], trunk = ['#a5c2b0', '#6f9a86', '#2f5a4a'][l]; return <g key={l}>
        {TRE.filter((q) => q.d === d).map((q, i) => { const h = 620 * d + q.s * 90, sw = 6 * wave(t, 1, q.s) * d; return <g key={i} transform={`translate(${q.x} ${gy})`}>
          <path d={`M-${50 * d} 6Q-${12 * d} -8 -${7 * d} ${-60 * d}Q${-6 * d + sw * 0.4} ${-h * 0.6} ${sw - 4 * d} ${-h}H${sw + 4 * d}Q${7 * d + sw * 0.4} ${-h * 0.6} ${7 * d} ${-60 * d}Q${12 * d} -8 ${50 * d} 6Z`} fill={trunk} />
          {N(q.n * 2).map((k) => { const sd = k % 2 ? 1 : -1, y = -h + 20 * d + Math.floor(k / 2) * 74 * d + (k % 2) * 34 * d, ln = (150 - Math.floor(k / 2) * -14) * d, ex = sw * (1 - k * 0.06) + sd * ln, ey = y - 34 * d, a = 7 * wave(t, 2, q.s + k * 0.13), s = d * (0.95 + 0.1 * (k % 3)), dp = mod(t * 3 + q.s + k * 0.29); return <g key={k}><path d={`M${sw * (1 - k * 0.06)} ${y + 34 * d}Q${ex * 0.6} ${y - 30 * d} ${ex} ${ey}`} stroke={trunk} strokeWidth={8 * d} fill="none" strokeLinecap="round" />
            <g transform={`translate(${ex} ${ey}) rotate(${a}) scale(${s})`}><path d="M0 0V16" stroke={trunk} strokeWidth={5} /><path d="M-32 18H32Q40 18 38 30L32 92Q28 124 0 128Q-28 124 -32 92L-38 30Q-40 18 -32 18Z" fill={`url(#b${l})`} stroke="#fff" strokeOpacity={0.7} strokeWidth={3} /><path d="M0 28V112M0 50L20 38M0 50L-20 38M0 74L22 62M0 74L-22 62M0 96L16 86M0 96L-16 86" stroke="#fff" strokeOpacity={0.55} strokeWidth={3} fill="none" /><path d="M-7 126H7V142H-7Z" fill={trunk} /></g>
            {l > 0 && <path transform={`translate(${ex} ${ey + 150 * s + dp * dp * (-(ey + 150 * s))}) scale(${d * Math.min(1, dp * 7)})`} d="M0 -14C5 -5 9 0 9 6A9 9 0 0 1 -9 6C-9 0 -5 -5 0 -14Z" fill={l === 2 ? '#e9fff4' : '#d5f5e4'} opacity={0.95} />}</g>; })}</g>; })}
        {l < 2 && <rect y={gy - 170} width={W} height={300} fill="url(#ms)" opacity={0.8 + 0.12 * wave(t, 1, l / 2)} />}{l === 0 && <path d="M0 890Q500 830 1000 880T1920 860V1080H0Z" fill="#7fb087" />}{l === 1 && <path d="M0 1000Q500 950 1000 1000T1920 976V1080H0Z" fill="url(#gd)" />}</g>; })}
      {N(26).map((i) => { const x = 30 + i * 75 + ((i * 37) % 40), g = 0.55 + 0.45 * wave(t, 2, i * 0.17), y = 1040 + ((i * 29) % 34); return <g key={i} transform={`translate(${x} ${y}) scale(${0.7 + (i % 3) * 0.22})`}><path d={`M0 0Q${4 * wave(t, 2, i / 9)} -24 0 ${-34 - 16 * g}`} stroke="#8fd89a" strokeWidth={6} fill="none" strokeLinecap="round" /><path d={`M0 ${-34 - 16 * g}Q-26 ${-60 - 12 * g} -36 ${-36 - 16 * g}Q-18 ${-24 - 16 * g} 0 ${-34 - 16 * g}Q26 ${-64 - 12 * g} 38 ${-42 - 16 * g}Q18 ${-26 - 16 * g} 0 ${-34 - 16 * g}Z`} fill={i % 2 ? '#a9ec9f' : '#6fcf8f'} /></g>; })}
    </Sv>
  );
};
