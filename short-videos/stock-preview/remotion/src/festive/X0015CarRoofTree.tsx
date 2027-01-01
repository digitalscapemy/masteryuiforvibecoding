import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

const hill = (y: number, a: number, k: number[], ph: number) => poly([[-10, H], ...seq(99).map((i) => [i * 40 - 10, y + k.reduce((s, q, j) => s + Math.sin((i * 40 * TAU * q) / W + ph * (j + 1)) * a / (j + 1), 0)]), [3920, H]]);
const A = hill(560, 60, [1, 3], 1), B = hill(680, 46, [2, 3], 2.2), C = hill(790, 22, [1, 2], 0.6);
const MT: React.FC<{x: number; y: number; s: number; k: number}> = ({x, y, s, k}) => <g transform={`translate(${x} ${y}) scale(${s})`}>{k === 0 ? <><path d="M0 -200L-46 0H46Z" fill="#1f7a78" /><path d="M0 -200L46 0H0Z" fill="#145a5f" />{[1, 2, 3, 4].map((i) => <path key={i} d={`M${-10 * i} ${-200 + i * 40 + 4}H${10 * i}`} stroke="#f6ead2" strokeWidth={4} />)}</> : k === 1 ? <><path d="M0 -180C50 -120 50 -40 0 -10C-50 -40 -50 -120 0 -180Z" fill="#e39b3b" /><path d="M0 -150V0M0 -60L24 -90M0 -60L-24 -90M0 -96L17 -118M0 -96L-17 -118" stroke="#7c3d22" strokeWidth={4} fill="none" /></> : <><path d="M0 -150L-60 0H60Z" fill="#2c9a8c" /><path d="M0 -210L-42 -76H42Z" fill="#37b3a0" /></>}<rect x={-4} y={-6} width={8} height={16} fill="#7c3d22" /></g>;
const strip = (s: number, n: number, y: number, z: number) => rg(s, n, (r, i) => ({x: ((i + 0.2 + r() * 0.6) / n) * W, y: y + r() * 20, s: z * (0.75 + r() * 0.5), k: Math.floor(r() * 3)}));
const S1 = strip(4, 9, 650, 0.45), S2 = strip(8, 6, 800, 0.95), S3 = strip(12, 3, 1100, 1.7);
const Loop: React.FC<{t: number; k: number; children: React.ReactNode}> = ({t, k, children}) => <g transform={`translate(${-mod(t * k) * W} 0)`}>{[0, 1].map((i) => <g key={i} transform={`translate(${i * W} 0)`}>{children}</g>)}</g>;
const Wheel: React.FC<{x: number; t: number}> = ({x, t}) => <g transform={`translate(${x} 896) rotate(${t * 360 * 12})`}><circle r={45} fill="#22242c" /><circle r={33} fill="#f6ead2" /><circle r={25} fill="#c9402f" /><circle r={9} fill="#f6ead2" />{seq(6).map((i) => <circle key={i} cx={Math.cos(i * TAU / 6) * 17} cy={Math.sin(i * TAU / 6) * 17} r={3} fill="#f6ead2" />)}</g>;
export const X0015CarRoofTree: React.FC = () => {
  const t = useT();

  const b = 2.4 * wave(t, 12) + 1.6 * wave(t, 7), tw = 1.1 * wave(t, 8);
  return (
    <Svg bg="#f6ead2">
      <circle cx={1450} cy={250} r={120} fill="#f0b650" /><circle cx={1450} cy={250} r={176} fill="none" stroke="#f0b650" strokeWidth={4} strokeDasharray="4 21.6" strokeLinecap="round" transform={`rotate(${t * 360} 1450 250)`} />
      {[[0, 170, 1.1], [0.38, 320, 0.8], [0.72, 120, 0.9]].map(([p, y, s], i) => <g key={i} transform={`translate(${mod(p - t) * (W + 500) - 250} ${y}) scale(${s})`}><path d="M-130 0H130M-90 -22H60M-40 22H100" stroke="#fffaf0" strokeWidth={17} strokeLinecap="round" /></g>)}
      <g transform={`translate(${-mod(t) * W} 0)`}><path d={A} fill="#bcd6cf" /></g><Loop t={t} k={1}>{S1.map((q, i) => <MT key={i} {...q} />)}</Loop>
      <g transform={`translate(${-mod(t) * W} 0)`}><path d={B} fill="#dcebe4" /></g><Loop t={t} k={2}>{S2.map((q, i) => <MT key={i} {...q} />)}</Loop>
      <g transform={`translate(${-mod(t * 2) * W} 0)`}><path d={C} fill="#ffffff" /></g>
      <rect y={868} width={W} height={92} fill="#4b5564" /><rect y={868} width={W} height={8} fill="#fff" /><path d={`M${-mod(t * 64) * 120} 914H2100`} stroke="#f0b650" strokeWidth={7} strokeDasharray="70 50" />
      <ellipse cx={800} cy={944} rx={350} ry={12} fill="#2b313c" />
      <g transform={`translate(0 ${b})`}>
        <g transform={`rotate(${tw} 800 640)`}><path d={`M560 636${seq(8).map((i) => `L${1000 - 0 - (7 - i) * 52 - 40} ${636 - 78 + Math.abs(0) + i * 8.6}L${1000 - (7 - i) * 52 - 22} ${636 - 54 + i * 6}`).join('')}L1076 640${seq(8).map((i) => `L${1000 - i * 52 - 22} ${640 + 2 + i * 3}L${1000 - i * 52 - 40} ${644 + 4 + i * 2.4}`).join('')}Z`} fill="#1f7a58" /><path d="M1076 640L620 652L1000 660Z" fill="#14573f" />{seq(7).map((i) => <circle key={i} cx={640 + i * 58} cy={618 + (i % 2) * 20 - (6 - i) * 3} r={8} fill={['#e8503e', '#f0b650', '#fffaf0'][i % 3]} />)}<rect x={530} y={630} width={40} height={16} fill="#7c3d22" /></g>
        <path d="M700 690Q690 600 712 560M900 690Q914 620 896 594" stroke="#f6ead2" strokeWidth={6} fill="none" /><path d="M580 676H960" stroke="#22242c" strokeWidth={7} /><path d="M610 676v18M780 676v18M940 676v18" stroke="#22242c" strokeWidth={7} />
        <path d="M468 800C468 770 486 764 500 760L540 700Q548 690 566 690H930Q950 690 966 704L1036 762L1126 776Q1160 784 1160 812V872Q1160 890 1140 890H484Q464 890 464 872Z" fill="#c9402f" /><path d="M464 822H1160V872Q1160 890 1140 890H484Q464 890 464 872Z" fill="#9c2c25" /><path d="M500 806H1020V850H500Z" fill="#c98e52" /><path d="M500 806H1020V850H500ZM630 806V850M760 806V850M890 806V850" stroke="#f3dcae" strokeWidth={5} fill="none" />
        <path d="M530 758L560 712H660V758ZM680 712H800V758H680ZM820 712H922Q932 712 940 718L990 758H820Z" fill="#bfe0dd" /><path d="M560 750L590 716M700 750L724 716M850 750L874 716" stroke="#fff" strokeWidth={7} opacity={0.7} />
        <rect x={1138} y={796} width={28} height={26} rx={10} fill="#fff1b0" /><rect x={456} y={800} width={16} height={28} rx={5} fill="#f0b650" /><rect x={1120} y={866} width={58} height={16} rx={8} fill="#d9dde2" /><rect x={446} y={866} width={52} height={16} rx={8} fill="#d9dde2" /><path d="M870 786h44" stroke="#f6ead2" strokeWidth={6} strokeLinecap="round" />
      </g>
      <path d="M1168 800L1700 860V930L1168 822Z" fill="#fff1b0" opacity={0.28 + 0.04 * wave(t, 6)} />
      <Wheel x={600} t={t} /><Wheel x={1030} t={t} />
      <path d={`M0 960H${W}V${H}H0Z`} fill="#fff" /><path d={`M${-mod(t * 8) * 480} 984H2500`} stroke="#d3e2e0" strokeWidth={12} strokeLinecap="round" strokeDasharray="150 90 60 180" />
      <Loop t={t} k={4}>{S3.slice(0, 2).map((q, i) => <MT key={i} {...q} s={1.1} y={1075} />)}</Loop>
      <Snow t={t} n={70} s={4} r={[3, 7]} w={60} />
    </Svg>
  );
};
