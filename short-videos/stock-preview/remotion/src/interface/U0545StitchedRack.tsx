// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

const RK = (() => { const o = [], st = (x1, y1, x2, y2, c, n) => { for (let i = 0; i < n; i++) o.push([x1 + (x2 - x1) * i / n, y1 + (y2 - y1) * i / n, x1 + (x2 - x1) * (i + 0.72) / n, y1 + (y2 - y1) * (i + 0.72) / n, c]); }; return o; })();

/** rak disulam atas kain linen | benang lampu dijahit, jarum bergerak | kain | depan | sulaman | linen, biru, merah | kiri */
export const U0545StitchedRack: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const X = 1160, Y = 190, w = 420, h = 700, k = ss(0.04, 0.8, t) * 0.5 + cl((t - 0.04) / 0.76) * 0.5, un = ss(0.9, 0.99, t), N = 8, CL3 = ['#d9483b', '#e9a52f', '#2f8f83', '#d9483b', '#4a6fc4'];
  const lit = A(N * 5, (i) => [X + 236 + (i % 5) * 34, Y + 70 + Math.floor(i / 5) * 82, CL3[(i + Math.floor(i / 5)) % 5]]), pos = k * lit.length, n = Math.min(lit.length - 1, Math.floor(pos)), f = pos - n, done = pos >= lit.length, nx = lit[n][0] + (n + 1 < lit.length ? (lit[n + 1][0] - lit[n][0]) * ss(0.55, 1, f) : 0), ny = lit[n][1] + (n + 1 < lit.length ? (lit[n + 1][1] - lit[n][1]) * ss(0.55, 1, f) : 0), dip = Math.sin(Math.PI * cl(f / 0.55)), ndo = Math.min(ss(0, 0.04, t), 1 - ss(0.82, 0.88, t));
  const S2 = ({d, c, sw = 9, da = '20 7'}) => <g fill="none" strokeLinecap="round"><path d={d} stroke="#5a4a2c" strokeWidth={sw} opacity={0.25} transform="translate(2 5)" strokeDasharray={da} /><path d={d} stroke={c} strokeWidth={sw} strokeDasharray={da} /><path d={d} stroke="#fff" strokeWidth={sw * 0.22} opacity={0.4} strokeDasharray={da} transform="translate(-1 -2)" /></g>;
  return (
    <AbsoluteFill style={{background: '#e9dfc9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="ln" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#e9dfc9" /><path d="M0 3H12M0 9H12" stroke="#d6c9a9" strokeWidth="2.4" /><path d="M3 0V12M9 0V12" stroke="#f6efdf" strokeWidth="2.2" opacity=".75" /></pattern><RG id="vg" cx="0.5" cy="0.45" r="0.8" c="#fff8e600,#8a744600,#6b552b55" /><LG id="nd" h c="#8f98a3,#ffffff,#7c8590" /></defs>
        <rect width={W} height={H} fill="url(#ln)" /><rect width={W} height={H} fill="url(#vg)" />
        <S2 d={`M${X} ${Y}H${X + w}V${Y + h}H${X}Z`} c="#2f4f8f" sw={12} /><S2 d={`M${X + 20} ${Y + 20}H${X + w - 20}V${Y + h - 20}H${X + 20}Z`} c="#5f86cf" sw={7} />{A(N, (i) => <g key={i}><S2 d={`M${X + 38} ${Y + 40 + i * 82}H${X + w - 38}V${Y + 100 + i * 82}H${X + 38}Z`} c="#2f4f8f" sw={6} da="13 5" />{A(7, (j) => <S2 key={j} d={`M${X + 60 + j * 22} ${Y + 54 + i * 82}v32`} c={j % 2 ? '#8fb0e6' : '#5f86cf'} sw={8} da="40 5" />)}</g>)}
        <S2 d={`M${X + 40} ${Y + h + 10}v40h-24M${X + w - 40} ${Y + h + 10}v40h24`} c="#2f4f8f" sw={12} />
        {[[300, 260, 1], [620, 180, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><S2 d="M-90 40a44 44 0 0 1 8 -86a70 70 0 0 1 128 -16a52 52 0 0 1 60 84a40 40 0 0 1 -18 18Z" c="#8fb0e6" sw={10} /></g>)}<S2 d={`M${X} ${Y + 420}C900 620 760 420 560 560S300 800 90 780`} c="#2f8f83" sw={10} />
        {lit.map(([x, y, c], i) => { const o = cl((pos - i) * 3) * (1 - un), g = 0.75 + 0.25 * wave(t, 2, i * 0.13); return o > 0 ? <g key={i} opacity={o}><circle cx={x + 2} cy={y + 4} r={12} fill="#5a4a2c" opacity={0.25} />{[0, 60, 120].map((a) => <path key={a} d={`M${x - 10} ${y}h20`} stroke={c} strokeWidth={7} strokeLinecap="round" transform={`rotate(${a} ${x} ${y})`} />)}<circle cx={x} cy={y} r={3.5} fill="#fff" opacity={0.6 * g} /></g> : <circle key={i} cx={x} cy={y} r={5} fill="#b9a67c" opacity={0.6} />; })}
        <g opacity={ndo} transform={`translate(${nx} ${ny + 30 * dip - 6})`}><path d={`M92 -190Q220 ${-120 + 20 * wave(t, 4)} 260 40T480 120`} stroke={lit[n][2]} strokeWidth={6} fill="none" strokeLinecap="round" /><g transform="rotate(26)"><path d="M0 0L-8 -150L-7 -214Q0 -234 7 -214L8 -150Z" fill="#5a4a2c" opacity={0.25} transform="translate(14 14)" /><path d="M0 0L-8 -150L-7 -214Q0 -234 7 -214L8 -150Z" fill="url(#nd)" /><rect x={-2.6} y={-216} width={5.2} height={34} rx={2.6} fill="#5a4a2c" /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
