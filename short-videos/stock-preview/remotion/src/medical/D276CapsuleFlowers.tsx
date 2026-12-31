import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papercut: kapsul tumbuh di hujung batang; separuh atas terangkat dan kelopak kertas mekar keluar, kemudian menguncup. */
const r = mulberry32(276);
const PAL = [['#f2665e', '#ffd3c4', '#ffb347'], ['#f7b32b', '#fff0c2', '#ef6f4c'], ['#e85d92', '#ffd6e6', '#ffe08a'], ['#4ba3c7', '#d6f0fa', '#ffd166'], ['#8a6fd1', '#e6dcfb', '#ffb3c7']];
const FL = [[230, 560, 1, 0], [520, 420, 1.18, 1], [840, 600, 0.95, 2], [1120, 470, 1.12, 3], [1410, 580, 1, 4], [1690, 430, 1.14, 0]].map(([x, y, s, c], i) => ({x, y, s, c, p: i * 0.16}));
const BACK = Array.from({length: 9}, (_, i) => ({x: 90 + i * 220 + (r() - 0.5) * 60, y: 640 + r() * 120, s: 0.46 + r() * 0.14, c: Math.floor(r() * 5), p: r()}));
const sm = (k: number) => k * k * (3 - 2 * k);
export const D276CapsuleFlowers: React.FC = () => {
  const t = useT();
  const Sh: React.FC<{d: string; c: string; dx?: number; dy?: number; o?: number}> = ({d, c, dx = 6, dy = 10, o = 0.22}) => <><path d={d} fill="#233b2e" opacity={o} transform={`translate(${dx} ${dy})`} /><path d={d} fill={c} /></>;
  const flower = (f: (typeof FL)[0], key: string, k: number) => {
    const op = sm(0.5 - 0.5 * Math.cos(TAU * ((k ? 2 : 1) * t + f.p + 0.4))), sw = wave(t, 1, f.p) * 5 + wave(t, 2, f.p) * 2, [a, b, c] = PAL[f.c], hx = f.x + sw * 5;
    return (
      <g key={key}>
        <path d={`M${f.x + 6} 1100Q${f.x - 26} ${(1100 + f.y) / 2} ${hx + 6} ${f.y + 128 * f.s}`} stroke="#233b2e" strokeWidth={22 * f.s} opacity={0.2} fill="none" transform="translate(6 6)" /><path d={`M${f.x} 1100Q${f.x - 32} ${(1100 + f.y) / 2} ${hx} ${f.y + 120 * f.s}`} stroke={k ? '#3f8a5c' : '#8fc3a0'} strokeWidth={20 * f.s} fill="none" />
        {[0.32, 0.58].map((u, i) => {const y = f.y + (1100 - f.y) * (0.36 + u * 0.4), x = f.x - 22 + i * 4; return <g key={u} transform={`translate(${x} ${y}) rotate(${(i ? 24 : 156) + wave(t, 2, f.p + u) * 6}) scale(${f.s * (i ? 1 : 1)})`}><Sh d="M0 0C44 -58 130 -62 190 -8C132 34 48 36 0 0Z" c={k ? (i ? '#57a873' : '#3f8a5c') : '#a9d4b4'} /><path d="M10 -2C70 -20 120 -20 176 -8" stroke="#fff" strokeWidth={4} opacity={0.35} fill="none" /></g>;})}
        <g transform={`translate(${hx} ${f.y}) rotate(${sw}) scale(${f.s})`}>
          {/* kelopak */}
          {[1, 0].map((l) => Array.from({length: l ? 9 : 7}, (_, i) => {const n = l ? 9 : 7, an = ((i / (n - 1)) - 0.5) * (l ? 230 : 190) * op, L = (l ? 176 : 134) * (0.25 + op * 0.75); return op > 0.03 ? <g key={`${l}${i}`} transform={`translate(0 -6) rotate(${an})`}><Sh d={`M0 0C${-46 * op - 8} ${-L * 0.4} ${-40 * op - 6} ${-L * 0.9} 0 ${-L}C${40 * op + 6} ${-L * 0.9} ${46 * op + 8} ${-L * 0.4} 0 0Z`} c={l ? a : b} dx={3} dy={6} o={0.18} /></g> : null;}))}
          {op > 0.2 && Array.from({length: 9}, (_, i) => {const an = ((i / 8) - 0.5) * 2.5, L = 74 * op; return <g key={i}><path d={`M0 0L${Math.sin(an) * L} ${-Math.cos(an) * L}`} stroke={c} strokeWidth={5} /><circle cx={Math.sin(an) * L} cy={-Math.cos(an) * L} r={10} fill={c} /></g>;})}
          {/* separuh bawah */}
          <Sh d="M-54 -4H54V72A54 54 0 0 1 -54 72Z" c={a} /><path d="M-54 -4H54V16H-54Z" fill="#000" opacity={0.12} /><path d="M-34 24V70A34 34 0 0 0 -20 98" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.5} />
          {/* separuh atas terangkat */}
          <g transform={`translate(${op * 30} ${-op * 236}) rotate(${op * 38})`}><Sh d="M-57 0V-74A57 57 0 0 1 57 -74V0Z" c="#fffaf0" /><path d="M-57 0V-18H57V0Z" fill={a} opacity={0.35} /><path d="M-36 -26V-74A36 36 0 0 1 -18 -106" stroke={a} strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.35} /></g>
        </g>
      </g>
    );
  };
  return (
    <AbsoluteFill style={{background: '#fdf3dd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fef7e6" /><stop offset="1" stopColor="#f6e3b9" /></linearGradient><pattern id="gr" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M1 2h1.6M6 6h1.4" stroke="#7a5b33" strokeWidth={1} opacity={0.15} /></pattern></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <circle cx={968} cy={312} r={236} fill="#233b2e" opacity={0.12} /><circle cx={960} cy={300} r={236 + wave(t, 1) * 8} fill="#ffd98f" /><circle cx={960} cy={300} r={180 + wave(t, 1, 0.2) * 8} fill="#ffe8b8" />
        {['M0 760C300 690 700 720 1000 750S1600 700 1920 750V1080H0Z', 'M0 860C400 800 800 850 1200 830S1700 800 1920 850V1080H0Z'].map((d, i) => <React.Fragment key={i}><path d={d} fill="#233b2e" opacity={0.18} transform="translate(0 -9)" /><path d={d} fill={['#cfe6cf', '#a5d1ae'][i]} />{i === 0 && BACK.map((b, k) => flower({...b}, `b${k}`, 0))}</React.Fragment>)}
        {FL.map((f, i) => flower(f, `f${i}`, 1))}
        <path d="M0 990C300 950 700 1000 1000 976S1600 950 1920 990V1080H0Z" fill="#233b2e" opacity={0.25} transform="translate(0 -9)" /><path d="M0 990C300 950 700 1000 1000 976S1600 950 1920 990V1080H0Z" fill="#4f9a68" />{Array.from({length: 40}, (_, i) => <path key={i} d={`M${i * 49} 1090q${-6 + wave(t, 2, i * 0.06) * 5} -46 ${8 + wave(t, 2, i * 0.06) * 10} -${84 + ((i * 31) % 50)}q${14} 50 14 ${84 + ((i * 31) % 50)}Z`} fill={i % 2 ? '#3f8a5c' : '#68b07c'} />)}
        {[[380, 190, 0], [1500, 170, 0.4], [1290, 260, 0.7]].map(([x, y, p], i) => {const fl = Math.abs(wave(t, 9, p)); return <g key={i} transform={`translate(${x + wave(t, 1, p) * 90} ${y + wave(t, 2, p) * 30}) rotate(${wave(t, 1, p + 0.25) * 16})`}>{[-1, 1].map((s) => <g key={s} transform={`scale(${s * (0.35 + fl * 0.65)} 1)`}><Sh d="M0 0C14 -46 60 -60 66 -30C70 -8 34 4 0 6C30 10 52 26 42 42C28 56 6 30 0 6Z" c={PAL[(i * 2 + 1) % 5][0]} dx={3} dy={6} /></g>)}<rect x={-4} y={-14} width={8} height={36} rx={4} fill="#4a3a2a" /></g>;})}
        <rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
