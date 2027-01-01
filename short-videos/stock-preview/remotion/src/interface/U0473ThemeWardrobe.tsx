// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

const TH = [['#f7f4ff', '#7a5cff', '#ffb3c7'], ['#1f2340', '#ffd15c', '#6fe0d0'], ['#fff1d9', '#e8633a', '#2f7f78'], ['#dff3e6', '#2f9e63', '#f2a93b'], ['#ffe0ea', '#d9467a', '#5b4bb5'], ['#dceaff', '#2f6fe0', '#ff8a5c']];

/** almari dengan tema sebagai baju | penyangkut beralih, kad tema dipilih | almari | depan | gouache | kayu, pastel | atas */
export const U0473ThemeWardrobe: React.FC = () => {
  const t = useT();
  const q = t * 6, n = Math.floor(q + 1e-6), f = n + ss(0.4, 0.9, q - n), X0 = 1010;
  return (
    <AbsoluteFill style={{background: '#f3dccb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="wd" h c="#b9794a,#cf935f,#a86a3d" /><LG id="in" c="#7d4b2c,#94603a" /><clipPath id="c"><rect x={560} y={150} width={900} height={760} /></clipPath><pattern id="br" width="240" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(-5)"><path d="M0 9Q120 1 240 11" stroke="#fff" strokeWidth="5" opacity=".14" fill="none" /></pattern></defs>
        <rect width={W} height={H} fill="#f3dccb" />{A(11, (i) => <path key={i} d={`M${i * 190 + 40} 0V960`} stroke="#eac9b2" strokeWidth={60} opacity={0.5} />)}<rect y={960} width={W} height={120} fill="#a9785c" />
        <path d="M560 130L330 200V960L560 930ZM1460 130L1690 200V960L1460 930Z" fill="url(#wd)" /><path d="M530 190L370 236V880L530 856ZM1490 190L1650 236V880L1490 856Z" fill="none" stroke="#8a5630" strokeWidth={7} /><circle cx={352} cy={560} r={13} fill="#f4cf7a" /><circle cx={1668} cy={560} r={13} fill="#f4cf7a" />
        <rect x={530} y={100} width={960} height={850} rx={16} fill="url(#wd)" /><rect x={560} y={150} width={900} height={760} fill="url(#in)" /><rect x={510} y={80} width={1000} height={40} rx={12} fill="#c98a56" />
        <g clipPath="url(#c)"><rect x={560} y={222} width={900} height={18} fill="#e8d3a6" /><rect x={560} y={234} width={900} height={6} fill="#b99a62" />
        {A(11, (j) => { const i = n - 4 + j, u = i - f, on = cl(1 - Math.abs(u)), x = X0 + u * 190 + Math.sign(u) * 60 * (1 - on), T = TH[((i % 6) + 6) % 6], sw = 5 * Math.sin(Math.PI * cl((q - n - 0.4) / 0.6)) ** 2 * (1 - 0.3 * Math.abs(u)); return {on, e: <g key={i} transform={`translate(${x} 232) rotate(${sw}) scale(${0.86 + 0.24 * on})`}><path d="M0 0Q22 -4 20 -22Q12 -40 -6 -30M0 0V34" stroke="#d8dbe2" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M0 30L-92 84H92Z" fill="none" stroke="#d8dbe2" strokeWidth={9} strokeLinejoin="round" /><rect x={-106} y={84} width={212} height={400} rx={24} fill="#3a1f0e" opacity={0.35} transform="translate(12 12)" /><rect x={-106} y={84} width={212} height={400} rx={24} fill={T[0]} /><rect x={-84} y={108} width={168} height={120} rx={16} fill={T[1]} /><circle cx={-40} cy={168} r={28} fill={T[0]} /><rect x={4} y={150} width={60} height={12} rx={6} fill={T[0]} /><rect x={4} y={174} width={40} height={10} rx={5} fill={T[0]} opacity={0.7} />{[0, 1].map((k) => <rect key={k} x={-84 + k * 88} y={246} width={80} height={80} rx={14} fill={T[2]} opacity={k ? 0.6 : 1} />)}{[0, 1, 2].map((k) => <rect key={k} x={-84} y={346 + k * 24} width={160 - k * 34} height={11} rx={5} fill={T[1]} opacity={0.45} />)}<rect x={-50} y={428} width={100} height={34} rx={17} fill={T[1]} /></g>}; }).sort((a, b) => a.on - b.on).map((v) => v.e)}</g>
        <rect x={560} y={800} width={900} height={110} fill="#b9794a" /><path d="M1010 800V910M560 800H1460" stroke="#7d4b2c" strokeWidth={7} /><circle cx={785} cy={855} r={12} fill="#f4cf7a" /><circle cx={1235} cy={855} r={12} fill="#f4cf7a" /><rect width={W} height={H} fill="url(#br)" />
      </svg>
    </AbsoluteFill>
  );
};
