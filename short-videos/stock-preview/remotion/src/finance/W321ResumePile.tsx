import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kolaj kertas: resume kosong jatuh satu demi satu ke atas timbunan, kemudian angin menerbangkan semuanya. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const r = mulberry32(321);
const PC = ['#fffaf0', '#f3ead6', '#fff4df', '#e9f0f2'], AC = ['#2f5fa8', '#e4643f', '#f0b43c', '#3c8f83'];
const N = 24;
const S = Array.from({length: N}, (_, i) => ({s: 0.02 + (i / N) * 0.6, tx: 540 + (r() - 0.5) * 560, ty: 860 - i * 13 + r() * 20, a: (r() - 0.5) * 56, sp: (r() > 0.5 ? 1 : -1) * (80 + r() * 160), sw: r(), c: PC[i % 4], k: AC[Math.floor(r() * 4)], v: Math.floor(r() * 3), dl: r() * 0.05}));
const BASE = Array.from({length: 16}, (_, i) => ({x: 540 + (r() - 0.5) * 420, y: 985 - i * 8, a: (r() - 0.5) * 26, c: PC[i % 4], k: AC[i % 4], v: i % 3}));
const Tex = Array.from({length: 260}, () => ({x: r() * W, y: r() * H, l: 6 + r() * 20, a: r() * 180}));
const Sheet: React.FC<{c: string; k: string; v: number}> = ({c, k, v}) => <g>
  <path d="M-118 -160L121 -164L117 158L-121 162Z" fill="#23324a" opacity={0.26} transform="translate(9 13)" /><path d="M-118 -160L121 -164L117 158L-121 162Z" fill={c} /><path d="M-118 -160L121 -164L121 -152L-118 -148Z" fill="#fff" opacity={0.8} />
  {v === 0 ? <circle cx={-70} cy={-104} r={34} fill={k} /> : v === 1 ? <rect x={-104} y={-138} width={66} height={70} fill={k} /> : <path d="M-104 -70L-70 -138L-36 -70Z" fill={k} />}
  <path d="M-20 -124H92M-20 -98H60" stroke="#4d5c70" strokeWidth={11} />{[-36, -14, 8, 48, 70, 92, 114].map((y, i) => <path key={y} d={`M-100 ${y}H${[92, 70, 96, 40, 88, 62, 80][i]}`} stroke={i === 3 ? k : '#b3bac2'} strokeWidth={i === 3 ? 11 : 7} />)}</g>;
export const W321ResumePile: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#9cc3d9'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill="#a5cadd" /><path d="M0 0H820L700 260L880 520L640 830L0 860Z" fill="#8bb6cf" /><path d="M1200 0H1920V620L1690 560L1540 330L1330 250Z" fill="#c3dde8" />
      <path d="M1390 640a190 190 0 1 1 1 0Z" fill="#f0b43c" transform={`rotate(${4 * wave(t, 1)} 1390 450)`} opacity={0} />
      <path d="M-10 830L420 812L980 836L1500 816L1930 832V1090H-10Z" fill="#3a4a66" opacity={0.3} transform="translate(0 -12)" /><path d="M-10 830L420 812L980 836L1500 816L1930 832V1090H-10Z" fill="#d98b56" /><path d="M-10 960L600 940L1300 968L1930 946V1090H-10Z" fill="#c5723f" />
      {Tex.map((q, i) => <path key={i} d={`M${q.x} ${q.y}q${q.l / 2} 4 ${q.l} 0`} transform={`rotate(${q.a} ${q.x} ${q.y})`} stroke="#fff" strokeWidth={1.6} opacity={0.16} fill="none" />)}
      {BASE.map((b, i) => <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.a}) scale(1.1 .42)`}><Sheet {...b} /></g>)}
      {S.map((p, i) => {
        const z = (t + 0.6) % 1, q = (z - p.s) / 0.17; if (q <= 0) return null; const e = Math.min(1, q), g = ss((z - 0.8 - (1 - i / N) * 0.05 - p.dl) / 0.14), land = ss((e - 0.72) / 0.28);
        const x = p.tx + (1 - e) * 130 * Math.sin(e * 7 + p.sw * 6) + g * (1700 + p.dl * 9000), y = -240 + (p.ty + 240) * e - g * (420 + p.sw * 500) - Math.sin(g * Math.PI) * 90;
        return <g key={i} transform={`translate(${x} ${y}) rotate(${p.a + (1 - e) * p.sp + g * p.sp * 2.4}) scale(1.1 ${(1 - land * (1 - g)) * 0.68 + 0.42})`}><Sheet c={p.c} k={p.k} v={p.v} /></g>;
      })}
      {/* mug pensel di kanan */}
      <g transform="translate(1660 850)"><path d="M-86 -190H92L80 60H-74Z" fill="#23324a" opacity={0.28} transform="translate(14 14)" />{[[-44, -8, '#e4643f'], [-8, 3, '#f0b43c'], [36, 11, '#3c8f83']].map(([x, a, c]) => <g key={x} transform={`translate(${x} -170) rotate(${+a + 1.2 * wave(t, 1, +x / 90)})`}><path d="M-13 60V-130L0 -166L13 -130V60Z" fill={c as string} /><path d="M-13 -130L0 -166L13 -130Z" fill="#f6dcb4" /><path d="M-5 -152L0 -166L5 -152Z" fill="#23324a" /></g>)}<path d="M-86 -190H92L80 60H-74Z" fill="#2f5fa8" /><path d="M-84 -120L90 -132L87 -84L-81 -72Z" fill="#fffaf0" /></g>
    </svg></AbsoluteFill>
  );
};
