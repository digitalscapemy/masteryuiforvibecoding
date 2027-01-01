import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

/** hadiah dibungkus kain furoshiki | hujung simpul beralun, corak ombak mengalir | rak zen | depan | ukiyo-e rata | indigo, putih, vermilion | kiri */
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;


export const C0282FuroshikiKnot: React.FC = () => {
  const t = useT();
const s = wave(t, 2) * 9, off = md(t * 2) * 52, INK = '#14264a';
  const wv = (x: number, y: number, r: number, k: number) => <g key={k} fill="none" stroke="#dfe8f2" strokeWidth={3.5}><circle cx={x} cy={y} r={r} fill="#1f3f7c" />{[0.74, 0.48, 0.22].map((m) => <circle key={m} cx={x} cy={y} r={r * m} />)}</g>;
  return <AbsoluteFill><Svg>
    <defs><clipPath id="bd"><path d="M880 880C850 760 900 600 1040 520C1160 460 1320 456 1440 520C1580 600 1640 760 1606 880C1560 920 920 920 880 880Z" /></clipPath><Lg id="bg" s={[[0, '#f2e6cc'], [0.55, '#f6eed9'], [1, '#e9d6b0']]} /></defs><rect width={W} height={H} fill="url(#bg)" /><circle cx={1250} cy={400} r={310} fill="#d8452e" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${-100 + wave(t, 1, i * 0.3) * 60} ${210 + i * 90}H${520 + i * 120 + wave(t, 1, i * 0.3) * 60}a22 22 0 0 1 0 44H${200 + i * 60 + wave(t, 1, i * 0.3) * 60}a18 18 0 0 0 0 36H${640 + i * 60 + wave(t, 1, i * 0.3) * 60}`} stroke="#c9b48a" strokeWidth={5} fill="none" opacity={0.6} />)}
    <rect y={880} width={W} height={34} fill="#7a4a2c" /><rect y={880} width={W} height={8} fill="#a8703e" /><rect y={914} width={W} height={166} fill="#dcc69a" /><path d="M700 914V1080M1780 914V1080" stroke="#7a4a2c" strokeWidth={26} /><ellipse cx={1246} cy={884} rx={390} ry={14} fill={INK} opacity={0.3} />
    <g clipPath="url(#bd)"><rect x={800} y={400} width={900} height={540} fill="#1f3f7c" /><g transform={`translate(${off * 2} 0)`}>{Array.from({length: 11}, (_, j) => Array.from({length: 11}, (_, i) => wv(720 + i * 104 + (j % 2) * 52 - 60, 440 + j * 50, 52, j * 20 + i)))}</g><path d="M1240 470C1180 620 1100 760 900 900M1240 470C1260 640 1330 790 1580 900" stroke={INK} strokeWidth={9} fill="none" opacity={0.6} /><path d="M1240 470C1240 660 1300 900 1610 920L1660 700L1500 480Z" fill={INK} opacity={0.24} /></g>
    <path d="M880 880C850 760 900 600 1040 520C1160 460 1320 456 1440 520C1580 600 1640 760 1606 880C1560 920 920 920 880 880Z" fill="none" stroke={INK} strokeWidth={8} />
    {[-1, 1].map((k) => <g key={k} transform={`translate(1240 470) scale(${k} 1)`}><path d={`M0 0C60 ${-40 - s} 160 ${-150 - s * 2} ${290 + s} ${-170 - s * 3}C${300 + s} ${-110 - s * 2} ${260 + s} ${-50 - s} 210 ${-10}C150 30 60 30 0 20Z`} fill="#2f5aa6" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d={`M10 4C90 ${-30 - s} 180 ${-90 - s * 2} ${270 + s} ${-150 - s * 3}M16 12C100 0 170 ${-30 - s} 236 ${-60 - s}`} stroke="#dfe8f2" strokeWidth={4} fill="none" />{[0.35, 0.55, 0.75].map((m, i) => <circle key={i} cx={m * 270} cy={-m * 120 - s * m * 2 + 10} r={11} fill="#f2e6cc" />)}</g>)}
    <path d="M1180 440C1210 410 1280 410 1304 444C1324 480 1300 520 1242 522C1184 520 1158 478 1180 440Z" fill="#2f5aa6" stroke={INK} strokeWidth={8} /><path d="M1200 440Q1240 470 1290 448M1196 480Q1240 500 1294 482" stroke={INK} strokeWidth={5} fill="none" />
    <g transform="translate(1690 880)"><path d="M-46 0C-60 -70 -40 -110 -24 -120H24C40 -110 60 -70 46 0Z" fill="#e9e2cf" stroke={INK} strokeWidth={6} /><path d={`M0 -120C${-10 + s} -240 ${30 + s} -330 ${-10 + s * 2} -440`} stroke="#5a3a24" strokeWidth={10} fill="none" />{[[0, -200, 1], [18, -270, -1], [6, -340, 1], [-8, -420, -1], [14, -310, 1]].map((b, i) => <g key={i} transform={`translate(${b[0] + b[2] * 24 + s * 1.3} ${b[1]}) rotate(${i * 50 + s * 2})`}>{[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={Math.cos(j * 1.257) * 13} cy={Math.sin(j * 1.257) * 13} r={12} fill="#f4a9ae" stroke="#c9545e" strokeWidth={2} />)}<circle r={6} fill="#d8452e" /></g>)}</g>
    {many(9, 6, (r) => [r(), r(), 0.6 + r() * 0.5]).map((p, i) => { const u = md(p[0] + t); return <path key={i} d="M0 -14C12 -8 12 8 0 14C-12 8 -12 -8 0 -14Z" fill="#f4a9ae" transform={`translate(${1750 - u * 1900 + p[1] * 300} ${200 + u * 680 + Math.sin(u * 14 + i) * 36}) rotate(${u * 700}) scale(${p[2] * Math.min(1, (1 - u) * 8, u * 8)})`} />; })}
  </Svg></AbsoluteFill>;
};
