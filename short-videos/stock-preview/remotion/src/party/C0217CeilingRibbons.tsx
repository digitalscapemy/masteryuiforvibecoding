import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** belon helium memenuhi siling | berlanggar lembut, tali bergulung menjuntai | bilik senja | bawah | ilustrasi atmosfera | lavender, rose | bawah */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
/** Belon getah: asal di tengah, simpul di bawah. */
const Bal: React.FC<{x: number; y: number; r: number; c: string; a?: number; o?: number; sx?: number}> = ({x, y, r, c, a = 0, o = 1, sx = 1}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(r * sx) / 100} ${r / 100})`}><radialGradient id={'bl' + c.slice(1)} cx={0.36} cy={0.28} r={0.8}><stop offset="0" stopColor={mix(c, '#ffffff', 0.5)} /><stop offset="0.3" stopColor={mix(c, '#ffffff', 0.12)} /><stop offset="0.68" stopColor={c} /><stop offset="1" stopColor={mix(c, '#1a0526', 0.42)} /></radialGradient><path d="M-9 128L9 128L4 113L-4 113Z" fill={mix(c, '#1a0526', 0.3)} /><path d="M0 -106C62 -106 98 -58 96 -4C94 54 40 100 0 117C-40 100 -94 54 -96 -4C-98 -58 -62 -106 0 -106Z" fill={`url(#bl${c.slice(1)})`} fillOpacity={o} /><path d="M-66 -18C-68 -56 -46 -80 -20 -86C-44 -68 -54 -46 -54 -18Q-60 -8 -66 -18Z" fill="#fff" opacity={0.62} /><path d="M78 24C70 54 44 78 18 92C46 68 62 46 70 22Z" fill="#fff" opacity={0.16} /></g>;
const C = ['#b79af0', '#f2a7c8', '#8d78d8', '#f7d3e4', '#cdb8ff', '#e884ae'];
const B = many(42, 21, (r, i) => ({x: ((i * 0.618) % 1) * 2040 - 60, y: -10 + Math.pow(r(), 1.3) * 170, r: 82 + r() * 40, c: C[Math.floor(r() * 6)], p: r(), l: 300 + r() * 390, n: 4 + Math.floor(r() * 4), z: r()})).sort((a, b) => a.y - b.y);

export const C0217CeilingRibbons: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Svg>
    <defs><Lg id="bg" s={[[0, '#6a55a8'], [0.5, '#a884c4'], [1, '#f0c3cf']]} /><Lg id="rb" s={[[0, '#ffffff', 0.9], [1, '#ffffff', 0.45]]} /></defs><rect width={W} height={H} fill="url(#bg)" /><Gl x={1560} y={860} r={900} c="#ffe3c8" o={0.8} /><Gl x={260} y={760} r={600} c="#ffc4dc" o={0.4} />
    {many(20, 2, (r) => [r() * W, 380 + r() * 660, 16 + r() * 50, r()]).map((b, i) => <circle key={i} cx={b[0] + wave(t, 1, b[3]) * 24} cy={b[1]} r={b[2]} fill="#fff3e0" opacity={0.1 + 0.09 * (1 + wave(t, 2, b[3]))} />)}
    {B.map((b, i) => { const X = b.x + wave(t, 1, b.p) * 26, y0 = b.y + b.r * 1.2; const A = 16 + b.z * 14; const pts = Array.from({length: 40}, (_, j) => { const u = j / 39; return [X + Math.sin(u * b.n * TAU + TAU * 2 * t * (i % 2 ? 1 : -1)) * A * (0.3 + u) + wave(t, 2, b.p - u * 0.4) * 30 * u, y0 + u * b.l + Math.cos(u * b.n * TAU + TAU * 2 * t * (i % 2 ? 1 : -1)) * 8]; }); return <path key={i} d={pl(pts, false)} stroke={i % 3 ? mix(b.c, '#ffffff', 0.55) : '#ffe2b0'} strokeWidth={4 + b.z * 2} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />; })}
    {B.map((b, i) => <Bal key={i} x={b.x + wave(t, 1, b.p) * 26} y={b.y + Math.abs(wave(t, 2, b.p)) * 9} r={b.r} c={b.c} a={wave(t, 1, b.p + 0.2) * 5} />)}
  </Svg></AbsoluteFill>;
};
