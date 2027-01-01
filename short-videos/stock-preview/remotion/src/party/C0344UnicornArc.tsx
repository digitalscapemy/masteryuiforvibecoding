import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** unikorn berlari atas pelangi | berlari, surai beralun, bintang | awan | sisi | vektor pastel gradien | pink, lavender, pelangi | atas */
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const star = (R: number, r = R * 0.45, n = 5) => pl(Array.from({length: n * 2}, (_, i) => { const a = (i / n) * Math.PI - Math.PI / 2, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; }));
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;


export const C0344UnicornArc: React.FC = () => {
  const t = useT();
const g4 = TAU * 4 * t, hop = -Math.sin(g4 + 0.6) * 20, pt = -Math.cos(g4) * 4, M = ['#ff8fc8', '#b48af5', '#7fd0f5', '#ffd27a', '#ff9f9f'];
  const Leg = ({x, y, p, c, f}: {x: number; y: number; p: number; c: string; f: boolean}) => { const a = Math.sin(g4 + p) * 40 + (f ? 8 : -6), b = Math.max(0, Math.cos(g4 + p)) * 70 * (f ? 1 : -1) * (f ? 1 : 1); return <g transform={`translate(${x} ${y}) rotate(${-a})`}><path d="M-25 -10L-15 92H15L25 -10Z" fill={c} /><g transform={`translate(0 90) rotate(${f ? b : -Math.abs(b) * 0.9})`}><path d="M-14 -6L-10 80H11L14 -6Z" fill={c} /><path d="M-14 76H14L18 102H-18Z" fill="#c98ae0" /></g></g>; };
  const rb = ['#ff7a8a', '#ffb06a', '#ffe27a', '#8fe0a0', '#7fc8f5', '#b89af5'];
  return <AbsoluteFill><Svg>
    <defs><Lg id="bg" s={[[0, '#b9a8f5'], [0.5, '#f5c4e4'], [1, '#ffe6ec']]} /><Lg id="un" s={[[0, '#ffffff'], [1, '#e9dcf8']]} /><Lg id="hn" s={[[0, '#fff3b0'], [1, '#f0b03a']]} /></defs><rect width={W} height={H} fill="url(#bg)" /><Gl x={960} y={560} r={900} c="#fff8f0" o={0.7} />
    {many(50, 6, (r) => [r() * W, r() * 760, r(), 5 + r() * 9]).map((p, i) => <path key={i} d={star(p[3] * 2, p[3] * 0.5, 4)} transform={`translate(${p[0]} ${p[1]}) scale(${Math.max(0, wave(t, 1 + (i % 3), p[2]))})`} fill="#fff" />)}
    {rb.map((c, i) => <circle key={i} cx={960} cy={1880} r={1066 - i * 34} fill="none" stroke={c} strokeWidth={36} />)}{Array.from({length: 28}, (_, i) => { const a = -Math.PI / 2 + ((i / 28 - t * 2 / 28 * 7) % 1 + 1) % 1 * 1.7 - 0.85; return <path key={i} d={star(12, 5)} fill="#fff" opacity={0.8} transform={`translate(${960 + Math.cos(a) * (1050 - (i % 5) * 36)} ${1880 + Math.sin(a) * (1050 - (i % 5) * 36)}) rotate(${i * 30})`} />; })}
    <g transform={`translate(940 ${600 + hop}) rotate(${pt})`}>
      {Array.from({length: 5}, (_, i) => <path key={i} d={`M-190 ${-40 + i * 9}C${-300} ${-110 + i * 18 + wave(t, 4, i * 0.06) * 16} ${-380} ${-30 + i * 24 + wave(t, 4, i * 0.06 + 0.2) * 26} ${-490 + i * 12} ${10 + i * 26 + wave(t, 4, i * 0.06 + 0.4) * 36}C${-390} ${40 + i * 20} ${-290} ${30 + i * 12} -186 ${20 + i * 6}Z`} fill={M[i]} opacity={0.95} />)}
      <Leg x={-140} y={60} p={2.4} c="#d9c8ee" f={false} /><Leg x={130} y={64} p={3.5} c="#d9c8ee" f />
      <path d="M-200 -20C-200 -90 -120 -110 0 -96C60 -90 110 -110 150 -150L240 -110C230 -20 210 70 140 90C60 104 -40 84 -110 100C-180 100 -210 50 -200 -20Z" fill="url(#un)" /><path d={star(36, 16)} transform="translate(-120 0) rotate(10)" fill="#ffd27a" />
      <Leg x={-166} y={56} p={1.5} c="#f4ecfc" f={false} /><Leg x={164} y={60} p={4.4} c="#f4ecfc" f />
      <path d="M120 -60C130 -140 160 -230 220 -270L300 -230C290 -160 260 -90 230 -30Z" fill="url(#un)" /><g transform={`rotate(${-pt * 1.5} 240 -260)`}><path d="M200 -290C230 -330 290 -330 320 -300L400 -226C416 -206 406 -180 380 -180C330 -176 290 -190 260 -210C220 -220 190 -250 200 -290Z" fill="url(#un)" /><path d="M388 -214C410 -204 408 -184 384 -180C366 -184 366 -206 388 -214Z" fill="#f5c4e4" /><path d="M236 -318L228 -384L274 -330Z" fill="url(#un)" /><path d="M242 -328L238 -364L262 -334Z" fill="#f5a8cc" /><path d="M286 -326L348 -446L312 -312Z" fill="url(#hn)" /><path d="M293 -340L314 -332M305 -364L322 -356M318 -388L330 -382M330 -412L338 -408" stroke="#c98a1e" strokeWidth={4} /><path d="M290 -266q16 14 32 2" stroke="#4a2a6a" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M322 -262l10 2M318 -256l8 7" stroke="#4a2a6a" strokeWidth={4} strokeLinecap="round" /><circle cx={292} cy={-226} r={16} fill="#ff9fc8" opacity={0.6} /><circle cx={392} cy={-198} r={4} fill="#a86ab0" /></g>
      {Array.from({length: 6}, (_, i) => { const x = 232 - i * 20, y = -316 + i * 42; return <path key={i} d={`M${x} ${y}C${x - 70} ${y - 30 + wave(t, 4, i * 0.08) * 12} ${x - 120} ${y + 20 + wave(t, 4, i * 0.08 + 0.2) * 20} ${x - 190} ${y + 10 + wave(t, 4, i * 0.08 + 0.4) * 28}C${x - 130} ${y + 64} ${x - 60} ${y + 60} ${x + 6} ${y + 50}Z`} fill={M[i % 5]} />; })}<path d={`M240 -336C280 -350 310 -330 ${300 + wave(t, 4) * 8} -290C280 -310 260 -310 236 -300Z`} fill={M[0]} /></g>
    {Array.from({length: 18}, (_, i) => { const u = md(i / 18 + t * 2); return <path key={i} d={star(20, 9)} transform={`translate(${470 - u * 430} ${640 + Math.sin(i * 2.1) * 90 + u * 60}) rotate(${u * 400 + i * 40}) scale(${(1 - u) * Math.min(1, u * 8)})`} fill={M[i % 5]} />; })}
    {[0, 1].map((l) => Array.from({length: 4}, (_, i) => { const x = md(i / 4 + l * 0.13 - t * (l + 1)) * 2600 - 340, y = [930, 1030][l]; return <g key={`${l}${i}`} transform={`translate(${x} ${y}) scale(${[1.3, 1.7][l]})`} fill={['#f9e0f2', '#ffffff'][l]} opacity={[0.9, 1][l]}><ellipse rx={190} ry={40} cy={34} /><circle cx={-94} cy={4} r={58} /><circle cx={0} cy={-26} r={80} /><circle cx={98} cy={2} r={58} /></g>; }))}
  </Svg></AbsoluteFill>;
};
