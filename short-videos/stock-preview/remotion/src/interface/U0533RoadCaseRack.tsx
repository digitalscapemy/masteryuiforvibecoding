// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

const SPK = A(150, (i) => { const r = mulberry32(i + 8), a = r() * TAU, d = Math.pow(r(), 0.5); return [1230 + Math.cos(a) * d * 760, 560 + Math.sin(a) * d * 470, 1 + r() * 5]; });

/** kotak jelajah beroda berisi pelayan | penutup terbuka, roda bergolek | belakang pentas | sisi | stensil grafiti | hitam, kuning | kiri */
export const U0533RoadCaseRack: React.FC = () => {
  const t = useT();
  const o = hump(t, 0.14, 0.34, 0.66, 0.86), rl = 46 * Math.sin(TAU * t), X = 1230 + rl, x0 = X - 330, y0 = 210, w = 660, h = 660, LX = x0 - 40 - 250 * o, tl = -16 * o, K1 = '#17150f', yl = '#f5c518';
  const cor = (x, y, sx, sy) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) scale(${sx} ${sy})`}><path d="M-8 -8H64L30 30L-8 64Z" fill="#efe6c8" /><circle cx={14} cy={14} r={6} fill={K1} /></g>;
  return (
    <AbsoluteFill style={{background: '#f5c518'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill={yl} />{A(7, (i) => <path key={i} d={`M${-200 + i * 330} 1100L${160 + i * 330} -20H${240 + i * 330}L${-120 + i * 330} 1100Z`} fill="#e9b400" opacity={0.6} />)}{SPK.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={K1} opacity={0.55} />)}
        <path d="M0 960H1920V1080H0Z" fill={K1} />{A(20, (i) => <path key={i} d={`M${i * 110 - 30} 960l50 -0l-60 120h-50Z`} fill={yl} opacity={0.9} />)}<path d="M0 956H1920" stroke={K1} strokeWidth={12} />
        <g fill={K1} opacity={0.9}><path d={`M150 330L250 150L232 270H320L210 470L236 345H150Z`} transform={`translate(${6 * wave(t, 2)} 0)`} />{[0, 1, 2].map((i) => <path key={i} d={`M${420 + i * 60} ${420 - i * 70}a${40 + i * 50} ${40 + i * 50} 0 0 1 0 ${80 + i * 140 - i * 40}`} stroke={K1} strokeWidth={16} fill="none" opacity={0} />)}{[180, 230, 292].map((x, i) => <path key={x} d={`M${x} ${476 - i * 20}v${70 + 26 * wave(t, 1, i / 3) + i * 22}`} stroke={K1} strokeWidth={9} strokeLinecap="round" />)}</g>
        <rect x={x0} y={y0} width={w} height={h} rx={16} fill={K1} /><rect x={x0 + 16} y={y0 + 16} width={w - 32} height={h - 32} rx={8} fill="none" stroke="#efe6c8" strokeWidth={9} /><rect x={x0 + 60} y={y0 + 60} width={w - 120} height={h - 120} fill="#2c2a20" />
        {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${x0 + 74} ${y0 + 74 + i * 103})`}><rect width={w - 148} height={92} rx={6} fill={i === 2 ? yl : '#efe6c8'} />{i === 1 || i === 4 ? A(10, (j) => <rect key={j} x={26 + j * 30} y={18} width={17} height={56} rx={4} fill={K1} />) : i === 2 ? <>{A(5, (j) => <g key={j} transform={`translate(${52 + j * 66} 46)`}><circle r={25} fill={K1} /><path d="M0 -6V-20" stroke={yl} strokeWidth={6} transform={`rotate(${130 * wave(t, 1 + (j % 2), j * 0.2)})`} /></g>)}</> : A(4, (j) => <rect key={j} x={24 + j * 78} y={16} width={66} height={60} rx={5} fill={K1} />)}{[0, 1, 2].map((j) => <circle key={j} cx={392 + j * 34} cy={46} r={11} fill={wave(t, 4 + ((i + j) % 4), i * 0.3 + j * 0.37) > -0.1 ? (i === 2 ? K1 : yl) : 'none'} stroke={K1} strokeWidth={6} />)}</g>)}
        {cor(x0, y0, 1, 1)}{cor(x0 + w, y0, -1, 1)}{cor(x0, y0 + h, 1, -1)}{cor(x0 + w, y0 + h, -1, -1)}
        <g transform={`translate(${mx(0, -430, o)} ${mx(0, 96, o)}) rotate(${tl} ${x0} ${y0 + h}) `} opacity={1}><g transform={`translate(${x0} 0) scale(${mx(1, 0.56, o)} 1) translate(${-x0} 0)`}><rect x={x0} y={y0} width={w} height={h} rx={16} fill={K1} /><rect x={x0 + 16} y={y0 + 16} width={w - 32} height={h - 32} rx={8} fill="none" stroke="#efe6c8" strokeWidth={9} /><rect x={x0 + 44} y={y0 + 44} width={w - 88} height={h - 88} fill="#26241b" /><g transform={`translate(${x0 + w / 2} ${y0 + h / 2 - 40})`} fill={yl}><path d="M-150 40A62 62 0 0 1 -126 -80A92 92 0 0 1 46 -106A76 76 0 0 1 150 -36A52 52 0 0 1 140 62H-130Q-146 56 -150 40Z" /><path d="M-20 76H20V150H62L0 214L-62 150H-20Z" /><rect x={-170} y={-16} width={340} height={9} fill="#26241b" /><rect x={-6} y={-130} width={9} height={360} fill="#26241b" /></g><rect x={x0 + w / 2 - 60} y={y0 + h - 84} width={120} height={22} rx={11} fill="#efe6c8" />{[[y0 + 170], [y0 + 480]].map(([y]) => <g key={y}><rect x={x0 + w - 34} y={y} width={46} height={74} rx={6} fill="#efe6c8" /><path d={`M${x0 + w - 22} ${y + 37}h24`} stroke={K1} strokeWidth={9} /></g>)}{cor(x0, y0, 1, 1)}{cor(x0 + w, y0, -1, 1)}{cor(x0, y0 + h, 1, -1)}{cor(x0 + w, y0 + h, -1, -1)}</g></g>
        {[x0 + 90, x0 + w - 90].map((x) => <g key={x}><path d={`M${x - 34} ${y0 + h}h68l-16 38h-36Z`} fill="#efe6c8" /><circle cx={x} cy={y0 + h + 48} r={38} fill={K1} /><circle cx={x} cy={y0 + h + 48} r={24} fill="#efe6c8" /><path d={`M${x - 17} ${y0 + h + 48}h34M${x} ${y0 + h + 31}v34`} stroke={K1} strokeWidth={6} transform={`rotate(${rl / 38 * 57.3} ${x} ${y0 + h + 48})`} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
