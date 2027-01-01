import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

/** piano besar diangkat belon | piano bergoyang, tuts turun naik | atas awan | sisi | surreal gradient | hitam, merah, langit pic | kiri */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
/** Belon getah: asal di tengah, simpul di bawah. */
const Bal: React.FC<{x: number; y: number; r: number; c: string; a?: number; o?: number; sx?: number}> = ({x, y, r, c, a = 0, o = 1, sx = 1}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(r * sx) / 100} ${r / 100})`}><radialGradient id={'bl' + c.slice(1)} cx={0.36} cy={0.28} r={0.8}><stop offset="0" stopColor={mix(c, '#ffffff', 0.5)} /><stop offset="0.3" stopColor={mix(c, '#ffffff', 0.12)} /><stop offset="0.68" stopColor={c} /><stop offset="1" stopColor={mix(c, '#1a0526', 0.42)} /></radialGradient><path d="M-9 128L9 128L4 113L-4 113Z" fill={mix(c, '#1a0526', 0.3)} /><path d="M0 -106C62 -106 98 -58 96 -4C94 54 40 100 0 117C-40 100 -94 54 -96 -4C-98 -58 -62 -106 0 -106Z" fill={`url(#bl${c.slice(1)})`} fillOpacity={o} /><path d="M-66 -18C-68 -56 -46 -80 -20 -86C-44 -68 -54 -46 -54 -18Q-60 -8 -66 -18Z" fill="#fff" opacity={0.62} /><path d="M78 24C70 54 44 78 18 92C46 68 62 46 70 22Z" fill="#fff" opacity={0.16} /></g>;
const B = many(24, 90, (r, i) => ({x: Math.cos(i * 2.4) * Math.sqrt(i) * 44, y: Math.sin(i * 2.4) * Math.sqrt(i) * 34, r: 66 + r() * 16, c: ['#e0202f', '#f2484a', '#b8122a', '#ff7d72'][i % 4], p: r()})).sort((a, b) => a.y - b.y);
const Cl: React.FC<{x: number; y: number; s: number; c: string; o?: number}> = ({x, y, s, c, o = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} fill={c} opacity={o}><ellipse rx={330} ry={60} cy={40} /><circle cx={-170} cy={10} r={80} /><circle cx={-50} cy={-46} r={112} /><circle cx={92} cy={-20} r={90} /><circle cx={200} cy={20} r={62} /></g>;

export const C0220PianoLift: React.FC = () => {
  const t = useT();
const px = 1290 + wave(t, 1) * 26, py = 720 + wave(t, 2) * 20, a = wave(t, 1, 0.2) * 3.5;
  return <AbsoluteFill><Svg>
    <defs><Lg id="bg" s={[[0, '#7fa9dc'], [0.45, '#f3c3cc'], [0.8, '#ffdcb8'], [1, '#ffc2ae']]} /><Lg id="pn" s={[[0, '#3a3442'], [0.3, '#15121b'], [1, '#060509']]} /><Lg id="ld" a={[0, 0, 1, 1]} s={[[0, '#55505f'], [0.4, '#1a1720'], [1, '#0a080e']]} /></defs><rect width={W} height={H} fill="url(#bg)" /><Gl x={480} y={760} r={820} c="#fff2d6" o={0.8} />
    {[[200, 560, 0.7], [860, 660, 0.55], [1700, 520, 0.8]].map((c, i) => <Cl key={i} x={c[0] + wave(t, 1, i * 0.33) * 50} y={c[1]} s={c[2]} c="#fff0ee" o={0.75} />)}
    <g transform={`translate(${px} ${py}) rotate(${a})`}>
      {[[-250, -40], [-60, -200], [210, -90], [255, -30]].map((p, k) => [0, 1, 2].map((j) => <path key={`${k}${j}`} d={`M${p[0]} ${p[1]}Q${p[0] * 0.5} ${-250} ${(j - 1) * 44 + wave(t, 2, j * 0.3) * 6} -356`} stroke="#5a3a48" strokeWidth={2.4} fill="none" />))}
      {B.map((b, i) => <Bal key={i} x={b.x * 1.05 + wave(t, 2, b.p) * 9} y={b.y - 500 + wave(t, 3, b.p) * 7} r={b.r} c={b.c} a={b.x * 0.06 + wave(t, 2, b.p) * 3} />)}
      <path d="M-232 -46L-60 -214Q40 -236 130 -190Q236 -150 262 -46Z" fill="url(#ld)" stroke="#6c6678" strokeWidth={3} /><path d="M-60 -50L10 -168" stroke="#c9a24a" strokeWidth={6} /><path d="M-240 -40H270Q282 -20 270 24H-240Z" fill="#c79a3e" />{Array.from({length: 15}, (_, i) => <path key={i} d={`M${-180 + i * 28} -38L${-130 + i * 24} -6`} stroke="#fff3c9" strokeWidth={2} opacity={0.7} />)}
      <path d="M-292 -4H276Q296 30 262 70H-292Z" fill="url(#pn)" /><path d="M-280 4H262" stroke="#8d8799" strokeWidth={4} opacity={0.7} /><rect x={-330} y={14} width={120} height={56} rx={6} fill="#0c0a11" />
      <g>{Array.from({length: 12}, (_, i) => { const k = Math.max(0, wave(t, 5, i * 0.29) - 0.45) * 12; return <path key={i} d={`M${-326 + i * 9} ${24 + k}h8v22h-8Z`} fill={i % 3 === 1 ? '#15121b' : '#fffaf0'} />; })}</g>
      <path d="M-262 70L-250 196H-236L-226 70ZM200 70L214 196H228L240 70ZM-10 70L-2 180H12L22 70Z" fill="#0c0a11" />{[-243, 221, 5].map((x, i) => <circle key={i} cx={x} cy={i === 2 ? 186 : 204} r={11} fill="#c79a3e" />)}<path d="M-120 70V150M-104 70V150M-132 150H-92" stroke="#c79a3e" strokeWidth={6} /></g>
    {[0, 1, 2, 3, 4].map((i) => { const u = md(t + i / 5); return <g key={i} transform={`translate(${px - 380 - u * 420 + Math.sin(u * 9) * 30} ${py - 10 - u * 300}) rotate(${Math.sin(u * 8 + i) * 16}) scale(${Math.sin(u * Math.PI) * 1.2})`} fill="#7a2338"><ellipse rx={18} ry={13} transform="rotate(-20)" /><path d="M14 -4V-74L46 -62V-46L19 -58V-4Z" /></g>; })}
    {[[330, 980, 1.25], [1080, 1040, 1.3], [1720, 990, 1.2]].map((c, i) => <Cl key={i} x={c[0] + wave(t, 1, i * 0.4) * 70} y={c[1]} s={c[2]} c={['#ffe3dd', '#fff4ee', '#ffd9d6'][i]} />)}
  </Svg></AbsoluteFill>;
};
