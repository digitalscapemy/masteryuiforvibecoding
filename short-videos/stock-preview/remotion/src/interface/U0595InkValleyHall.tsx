// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** dewan data rendah dalam lembah kabus | kabus mengalir, burung bangau terbang | lembah | depan | dakwat cair | hitam, merah | kiri */
export const U0595InkValleyHall: React.FC = () => {
  const t = useT();
  const mt = (L, y, h, n, c, o) => { const r = mulberry32(L * 17 + 3), K = A(n + 1, (i) => [i * 1960 / n - 20, y - (i % 2 ? h * (0.6 + r() * 0.4) : h * r() * 0.3)]); let d = `M-20 1090V${K[0][1]}`; for (let i = 1; i <= n; i++) { const [a, b] = [K[i - 1], K[i]], m = (a[0] + b[0]) / 2; d += `C${m} ${a[1]} ${m + 20} ${b[1]} ${b[0]} ${b[1]}`; } return <g key={L}><path d={d + 'V1090Z'} fill={`url(#${c})`} opacity={o} /><path d={d + 'V1090Z'} fill="none" stroke="#23242a" strokeWidth={5 + L * 2} opacity={o * 0.55} strokeDasharray="220 14 90 30 340 20" strokeLinecap="round" />{A(n * 3, (i) => { const k = Math.floor(i / 3), p = K[Math.min(n, k)], q = r(); return k % 2 ? <path key={i} d={`M${p[0] + (i % 3 - 1) * 34} ${p[1] + 34 + q * 30}q${(i % 3 - 1) * 24} ${50 + q * 40} ${(i % 3 - 1) * 60} ${110 + q * 60}`} stroke="#23242a" strokeWidth={4 + q * 9} strokeLinecap="round" fill="none" opacity={0.16 + 0.1 * q} /> : null; })}</g>; };
  const mist = (y, h, s, o, k) => [0, 1].map((j) => A(5, (i) => <ellipse key={`${k}${j}${i}`} cx={(fr(t * s + k * 0.37) + j - 1) * 1920 + 200 + i * 384} cy={y + (i % 2) * 26 + 8 * wave(t, 1, i * 0.2)} rx={430} ry={h} fill="url(#ms)" opacity={o} />));
  const crane = (u, y, s, p, k) => { const f = Math.sin(TAU * (t * 7 + p)), x = -160 + u * 2240; return <g key={k} transform={`translate(${x} ${y + 30 * Math.sin(u * 6 + p * 6) - 8 * f}) scale(${s})`}><path d="M-66 8Q-30 -6 20 0L78 -14L24 10Q-20 20 -66 8Z" fill="#fbf9f2" stroke="#23242a" strokeWidth={4} /><path d="M78 -14L106 -12L80 -7Z" fill="#23242a" /><circle cx={78} cy={-13} r={6} fill="#d1382c" /><path d="M-60 8L-122 20M-60 10L-116 28" stroke="#23242a" strokeWidth={4} strokeLinecap="round" /><path d={`M-14 2Q-26 ${-50 * f} -64 ${-88 * f}Q-8 ${-70 * f} 18 2Z`} fill="#fbf9f2" stroke="#23242a" strokeWidth={4} strokeLinejoin="round" /><path d={`M-64 ${-88 * f}Q-44 ${-58 * f} -32 ${-50 * f}Q-44 ${-82 * f} -64 ${-88 * f}Z`} fill="#23242a" stroke="#23242a" strokeWidth={6} /></g>; };
  return (
    <AbsoluteFill style={{background: '#f4f0e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="a" c="#a9aaac,#d9d6ce66,#f4f0e600" /><LG id="b" c="#6f7176,#b9b8b488,#f4f0e600" /><LG id="c" c="#34353b,#7f8083aa,#f4f0e600" /><RG id="ms" c="#f6f3eaee,#f6f3ea88,#f6f3ea00" /><pattern id="pp" width="120" height="120" patternUnits="userSpaceOnUse">{A(30, (i) => <path key={i} d={`M${(i * 41) % 120} ${(i * 67) % 120}l${5 + i % 8} ${(i % 5) - 2}`} stroke="#9a8f74" strokeWidth="1.3" opacity=".22" />)}</pattern></defs><rect width={W} height={H} fill="#f4f0e6" />
        <circle cx={1330} cy={250} r={108} fill="#d1382c" /><circle cx={1330} cy={250} r={116} fill="none" stroke="#d1382c" strokeWidth={7} opacity={0.25} strokeDasharray="120 16 60 24" />{mt(0, 560, 300, 6, 'a', 0.75)}{mist(600, 90, 1, 0.9, 1)}{mt(1, 720, 310, 5, 'b', 0.85)}{mist(740, 90, -1, 0.95, 2)}
        <g><path d="M1010 700H1590V850H1010Z" fill="#fbf9f2" stroke="#23242a" strokeWidth={6} /><path d="M960 706Q1000 690 1030 640H1570Q1600 690 1640 706Z" fill="#23242a" /><path d="M1060 640Q1080 626 1090 600H1510Q1520 626 1540 640Z" fill="#4a4b51" />{A(9, (i) => <g key={i}><rect x={1032 + i * 61} y={724} width={44} height={118} fill="#34353b" />{[0, 1, 2, 3].map((j) => <rect key={j} x={1038 + i * 61} y={734 + j * 26} width={32} height={10} fill={(i + j) % 5 === 0 ? '#e0523f' : '#e9e2cf'} opacity={0.45 + 0.5 * (0.5 + 0.5 * wave(t, 2, (i * 3 + j) * 0.17))} />)}</g>)}</g>{mist(880, 80, 1, 0.95, 3)}{mt(2, 1010, 150, 4, 'c', 0.9)}
        <g transform={`rotate(${1.1 * wave(t, 1)} 1800 1080)`}><path d="M1800 1090Q1770 900 1830 780Q1880 680 1810 560" stroke="#23242a" strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M1822 800Q1740 760 1690 770M1836 700Q1890 660 1930 670M1822 620Q1760 590 1720 596" stroke="#23242a" strokeWidth={12} fill="none" strokeLinecap="round" />{[[1680, 756, 1], [1750, 744, 0.8], [1900, 650, 1], [1716, 582, 0.9], [1810, 540, 1.1], [1850, 590, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{A(13, (j) => <path key={j} d={`M${-66 + j * 11} 14Q${-60 + j * 10} -14 ${-78 + j * 13} ${-26 - 20 * Math.sin(j / 12 * Math.PI)}`} stroke="#23242a" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.85} />)}<path d="M-74 14Q0 24 74 14" stroke="#23242a" strokeWidth={9} strokeLinecap="round" fill="none" /></g>)}</g>
        {crane(fr(t + 0.3), 330, 0.95, 0, 1)}{crane(fr(t + 0.2), 240, 0.72, 0.4, 2)}{crane(fr(t + 0.13), 400, 0.6, 0.7, 3)}<rect width={W} height={H} fill="url(#pp)" />
      </svg>
    </AbsoluteFill>
  );
};
