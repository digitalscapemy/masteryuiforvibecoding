// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** palam rangkaian masuk ke panel | palam menekan masuk, lampu port menyala | panel | depan dekat | komik garis | kuning, biru | bawah */
export const U0511PatchCords: React.FC = () => {
  const t = (useT() + 0.3) % 1;
  const PX = [210, 500, 790, 1080, 1370, 1660], k = (i) => { const a = 0.04 + i * 0.07; return hump(t, a, a + 0.07, 0.72 + i * 0.025, 0.8 + i * 0.025); }, C = ['#2f6fe0', '#ff5b45', '#2fb58a', '#2f6fe0', '#ff5b45', '#2fb58a'];
  return (
    <AbsoluteFill style={{background: '#ffd23d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="d" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="13" cy="13" r="6" fill="#ff9f2d" /></pattern><LG id="fd" c="#000,#fff" /><mask id="m"><rect y={400} width={W} height={680} fill="url(#fd)" /></mask></defs>
        <rect width={W} height={H} fill="#ffd23d" /><rect width={W} height={H} fill="url(#d)" mask="url(#m)" opacity={0.7} />
        <g stroke="#161a24" strokeWidth={10} strokeLinejoin="round"><rect x={-30} y={90} width={1980} height={400} fill="#4a5670" /><path d="M-30 90H1950V130H-30Z" fill="#6f7d9b" /><rect x={40} y={170} width={1840} height={290} rx={20} fill="#2f3850" />
        {PX.map((x, i) => { const on = ss(0.9, 1, k(i)); return <g key={i}><path d={`M${x - 78} 210H${x + 78}V380H${x + 44}V410H${x - 44}V380H${x - 78}Z`} fill="#0f131c" />{A(8, (j) => <path key={j} d={`M${x - 49 + j * 14} 222v34`} stroke="#ffd23d" strokeWidth={6} />)}<rect x={x - 70} y={428} width={40} height={18} rx={6} fill={col('#4a5670', '#7dff9a', on)} strokeWidth={6} /><rect x={x + 30} y={428} width={40} height={18} rx={6} fill={col('#4a5670', '#ffb02e', on * (wave(t, 14, i * 0.2) > 0 ? 1 : 0.25))} strokeWidth={6} /></g>; })}</g>
        {PX.map((x, i) => { const q = k(i), y = mx(700, 330, q), sw = 16 * wave(t, 1, i * 0.2) * (1 - q), xb = x + (i - 2.5) * -40; return <g key={i}><path d={`M${x + sw} ${y + 190}C${x + sw} ${y + 420} ${xb} 900 ${xb} 1120`} stroke="#161a24" strokeWidth={56} fill="none" /><path d={`M${x + sw} ${y + 190}C${x + sw} ${y + 420} ${xb} 900 ${xb} 1120`} stroke={C[i]} strokeWidth={36} fill="none" /><path d={`M${x + sw - 8} ${y + 190}C${x + sw - 8} ${y + 420} ${xb - 8} 900 ${xb - 8} 1120`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.5} />
          <g transform={`translate(${x + sw} ${y})`} stroke="#161a24" strokeWidth={9} strokeLinejoin="round"><path d="M-62 -60H62V80H-62Z" fill="#dff1fb" /><path d="M-62 -60H-34V80H-62Z" fill="#fff" stroke="none" /><path d="M-62 -60H62V80H-62Z" fill="none" />{A(8, (j) => <path key={j} d={`M${-45 + j * 13} -56v44`} stroke="#e0962a" strokeWidth={6} />)}<path d="M-20 -8H20V70L0 84L-20 70Z" fill="#b9dcef" /><path d="M-50 80H50L36 200H-36Z" fill={C[i]} />{[108, 134, 160].map((d) => <path key={d} d={`M${-44 + (d - 80) * 0.11} ${d}H${44 - (d - 80) * 0.11}`} strokeWidth={6} />)}</g>
          {q > 0.97 && t < 0.3 + i * 0.07 && [-1, 1].map((s) => [0, 1].map((j) => <path key={`${s}${j}`} d={`M${x + s * 96} ${250 + j * 60}l${s * 26} ${-14 + j * 28}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={1 - ss(0.13 + i * 0.07, 0.19 + i * 0.07, t)} />))}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
