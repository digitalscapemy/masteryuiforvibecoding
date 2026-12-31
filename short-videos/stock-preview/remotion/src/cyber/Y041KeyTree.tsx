import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(73), CX = 960, IN = '#3a2c18';
type Br = {d: string; w: number}; const BR: Br[] = []; const LF: {x: number; y: number; a: number; s: number; p: number; c: number}[] = [];
const grow = (x: number, y: number, a: number, l: number, w: number, dep: number) => {
  const b = (r() - 0.5) * 0.7, x1 = x + Math.cos(a) * l, y1 = y + Math.sin(a) * l, mx = x + Math.cos(a + b) * l * 0.5, my = y + Math.sin(a + b) * l * 0.5;
  BR.push({d: `M${x.toFixed(1)} ${y.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`, w});
  if (dep <= 2) for (let i = 0; i < (dep === 0 ? 3 : 1); i++) LF.push({x: x1 + (r() - 0.5) * 30, y: y1 + (r() - 0.5) * 24, a: 90 + (r() - 0.5) * 110, s: 0.55 + r() * 0.42, p: r(), c: Math.floor(r() * 4)});
  if (dep > 0) { const n = dep > 3 ? 3 : 2; for (let i = 0; i < n; i++) grow(x1, y1, a + (i - (n - 1) / 2) * (0.62 + r() * 0.22) + (r() - 0.5) * 0.24, l * (0.68 + r() * 0.14), w * 0.66, dep - 1); }
};
grow(CX, 760, -Math.PI / 2, 190, 62, 5);
const GO = ['#e9b84a', '#d99a2e', '#f4d27a', '#c98a3a'];
const KeyLeaf: React.FC<{c: string}> = ({c}) => <g><path d="M0 -4V14" stroke={IN} strokeWidth={3} /><path d="M0 10A17 17 0 1 1 -0.1 10ZM0 19A8 8 0 1 0 0.1 19Z" fillRule="evenodd" fill={c} stroke={IN} strokeWidth={2.6} /><path d="M-4 43H4V80H17V70H12V64H17V56H4V43Z" fill={c} stroke={IN} strokeWidth={2.6} strokeLinejoin="round" /></g>;
/** Pokok kunci gaya art nouveau: daun berbentuk kunci berayun dan berguguran, matahari bergaris di belakang. */
export const Y041KeyTree: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#e8e2c2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.42" r="0.75"><stop offset="0" stopColor="#fbf3d2" /><stop offset="0.55" stopColor="#dfe0b8" /><stop offset="1" stopColor="#8fa57c" /></radialGradient>
          <linearGradient id="hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7f9a5e" /><stop offset="1" stopColor="#4b6643" /></linearGradient>
          <linearGradient id="tr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a6238" /><stop offset="1" stopColor="#4f341b" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <circle cx={CX} cy={400} r={372} fill="#f6d98c" opacity={0.75} />{[372, 392, 436].map((q, i) => <circle key={q} cx={CX} cy={400} r={q} fill="none" stroke={i === 1 ? '#b8792c' : IN} strokeWidth={i === 1 ? 9 : 4} />)}
        <g transform={`rotate(${t * 15} ${CX} 400)`}>{Array.from({length: 48}, (_, i) => <path key={i} d={`M${CX + 402} 400h26`} stroke="#b8792c" strokeWidth={i % 2 ? 4 : 9} transform={`rotate(${i * 7.5} ${CX} 400)`} />)}</g>
        {/* awan lengkung */}
        {[[220, 270, 1], [1690, 330, -1], [150, 560, 1], [1800, 620, -1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.25) * 22} ${y}) scale(${s} 1)`} fill="#f7f0d4" stroke={IN} strokeWidth={4}><path d="M-190 40C-220 0 -160 -30 -130 -6C-120 -60 -40 -66 -20 -20C10 -60 90 -50 90 -4C140 -20 180 10 150 40Z" /><path d="M-110 10a26 26 0 1 1 34 10M10 4a30 30 0 1 1 40 14" fill="none" /></g>)}
        <path d="M0 860C300 760 620 790 960 760C1320 790 1640 760 1920 870V1080H0Z" fill="url(#hl)" stroke={IN} strokeWidth={5} />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M0 ${892 + i * 24}C${300 + i * 20} ${800 + i * 26} 700 ${836 + i * 26} 960 ${800 + i * 30}S1700 ${810 + i * 26} 1920 ${902 + i * 24}`} fill="none" stroke="#a9bf7c" strokeWidth={4} opacity={0.5} />)}
        {/* akar + batang */}
        <g fill="none" strokeLinecap="round">{BR.map((b, i) => <path key={i} d={b.d} stroke={IN} strokeWidth={b.w * 0.9 + 9} />)}{BR.map((b, i) => <path key={i} d={b.d} stroke="#7a5530" strokeWidth={b.w * 0.9} />)}</g>
        <path d={`M${CX - 34} 560C${CX - 40} 700 ${CX - 60} 780 ${CX - 220} 850C${CX - 120} 830 ${CX - 80} 840 ${CX - 60} 890C${CX - 30} 830 ${CX + 20} 830 ${CX + 50} 896C${CX + 70} 836 ${CX + 130} 830 ${CX + 230} 852C${CX + 80} 780 ${CX + 40} 700 ${CX + 34} 560Z`} fill="url(#tr)" /><path d={`M${CX - 34} 600C${CX - 40} 700 ${CX - 60} 780 ${CX - 220} 850C${CX - 120} 830 ${CX - 80} 840 ${CX - 60} 890C${CX - 30} 830 ${CX + 20} 830 ${CX + 50} 896C${CX + 70} 836 ${CX + 130} 830 ${CX + 230} 852C${CX + 80} 780 ${CX + 40} 700 ${CX + 34} 600`} fill="none" stroke={IN} strokeWidth={6} strokeLinejoin="round" /><path d={`M${CX - 12} 580C${CX - 10} 720 ${CX - 40} 790 ${CX - 110} 836M${CX + 10} 580C${CX + 8} 720 ${CX + 40} 790 ${CX + 120} 836M${CX} 640V850`} fill="none" stroke="#c99a5e" strokeWidth={4} opacity={0.75} />
        {LF.map((l, i) => <g key={i} transform={`translate(${l.x.toFixed(1)} ${l.y.toFixed(1)}) rotate(${(l.a - 90 + wave(t, 2, l.x / 1500 + l.p * 0.2) * 14 + wave(t, 3, l.p) * 5).toFixed(1)}) scale(${l.s.toFixed(2)})`}><KeyLeaf c={GO[l.c]} /></g>)}
        {Array.from({length: 22}, (_, i) => { const u = (i * 0.0459 + t * 1) % 1, x0 = 480 + ((i * 167) % 960), x = x0 + Math.sin(TAU * (u * 2 + i * 0.17)) * 70 + u * 90, y = 330 + u * 620, s = Math.min(1, u * 9, (1 - u) * 9) * 0.72; return <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(TAU * (u * 2 + i * 0.17)) * 60 + i * 30}) scale(${s})`}><KeyLeaf c={GO[i % 4]} /></g>; })}
        {/* bingkai art nouveau */}
        <rect x={26} y={26} width={W - 52} height={H - 52} fill="none" stroke={IN} strokeWidth={8} /><rect x={44} y={44} width={W - 88} height={H - 88} fill="none" stroke="#b8792c" strokeWidth={4} />
        {[[44, 44, 1, 1], [W - 44, 44, -1, 1], [44, H - 44, 1, -1], [W - 44, H - 44, -1, -1]].map(([x, y, a, b], i) => <g key={i} transform={`translate(${x} ${y}) scale(${a} ${b})`} fill="none" stroke="#b8792c" strokeWidth={8} strokeLinecap="round"><path d="M0 230C10 120 60 110 60 60C60 30 24 30 24 56C24 84 90 90 120 60C150 30 190 14 250 0" /><path d="M60 130C100 120 130 90 140 52" strokeWidth={5} /><circle cx={148} cy={42} r={9} fill="#d4552c" stroke="none" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
