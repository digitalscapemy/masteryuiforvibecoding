import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

/** sampul bersayap terbang berkumpulan | sayap mengepak | langit pagi | sisi | buku cerita | krem, biru, pink | kiri */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const md = (v: number) => ((v % 1) + 1) % 1;
const heart = (s: number) => `M0 ${s * 0.9}C${-s * 1.5} ${-s * 0.1} ${-s * 0.9} ${-s * 1.1} 0 ${-s * 0.4}C${s * 0.9} ${-s * 1.1} ${s * 1.5} ${-s * 0.1} 0 ${s * 0.9}Z`;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
const E = [[1180, 480, 1.5, 0], [760, 300, 0.85, 0.3], [820, 700, 1.0, 0.62], [1560, 250, 0.72, 0.15], [1600, 760, 0.95, 0.8], [1290, 860, 0.62, 0.45], [1060, 170, 0.55, 0.9]] as [number, number, number, number][];

export const C0255WingedEnvelopes: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Svg>
    <defs><Lg id="bg" s={[[0, '#8ec5ef'], [0.5, '#d4e6f7'], [0.8, '#ffe3dc'], [1, '#ffd3c9']]} /></defs><rect width={W} height={H} fill="url(#bg)" /><Gl x={300} y={860} r={760} c="#fff6e0" o={0.85} />
    {[0, 1, 2].map((l) => { const n = 4, P = 2600; return Array.from({length: n}, (_, i) => { const x = md((i + 0.3 * l) / n - t * (l + 1)) * P - 340, y = [260, 620, 960][l] + ((i * 97) % 90), s = [0.7, 1, 1.5][l]; return <g key={`${l}${i}`} transform={`translate(${x} ${y}) scale(${s})`} fill={['#ffffff', '#fff4f0', '#ffffff'][l]} opacity={[0.55, 0.75, 0.95][l]}><ellipse rx={170} ry={34} cy={30} /><circle cx={-80} cy={6} r={48} /><circle cx={0} cy={-22} r={66} /><circle cx={86} cy={4} r={46} /></g>; }); })}
    {[...E].sort((a, b) => a[2] - b[2]).map(([x, y, s, p], i) => { const f = wave(t, 8, p), fy = f * 74, X = x + wave(t, 1, p) * 44, Y = y + wave(t, 2, p) * 24 - wave(t, 8, p + 0.25) * 9; const wing = (k: number) => <g transform={`translate(${k ? 24 : -8} ${k ? -56 : -48})`}>{[0, 1, 2, 3].map((j) => <path key={j} d={`M0 0C${-20 - j * 14} ${-60 - fy * 0.7 + j * 20} ${-80 - j * 12} ${-130 - fy * 1.25 + j * 38} ${-150 + j * 20} ${-150 - fy * 1.9 + j * 46}C${-96 + j * 14} ${-60 - fy * 0.9 + j * 30} ${-50} ${-10 - fy * 0.2 + j * 12} 30 14Z`} fill={mix(k ? '#ffffff' : '#c9d9ee', '#9fbce0', j * 0.13)} stroke="#a9c0de" strokeWidth={2} />)}</g>; return <g key={i} transform={`translate(${X} ${Y}) rotate(${-8 + wave(t, 2, p + 0.2) * 5}) scale(${s})`}>{wing(0)}<path d="M-120 -66H120V74H-120Z" fill="#fff8ea" stroke="#d9b894" strokeWidth={4} strokeLinejoin="round" /><path d="M-120 74L-22 4M120 74L22 4" stroke="#d9b894" strokeWidth={4} /><path d="M-120 -66L0 26L120 -66Z" fill="#fdeacb" stroke="#d9b894" strokeWidth={4} strokeLinejoin="round" /><path d={heart(21)} transform="translate(0 14)" fill="#f0566e" /><path d={heart(9)} transform="translate(-5 9)" fill="#ff9aa8" />{wing(1)}</g>; })}
  </Svg></AbsoluteFill>;
};
