import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Panel art nouveau: articok condong dalam lingkaran emas, braktea terbuka dan mahkota ungu mekar; sulur melentik ke kiri. */
const INK = '#2e2a1a', GO = '#c79a3e', CR = '#f6ecd2';
const BR = 'M0 0C-46 -14 -66 -58 -56 -102C-46 -140 -16 -164 0 -196C16 -164 46 -140 56 -102C66 -58 46 -14 0 0Z';
const Bract: React.FC<{a: number; y: number; s: number; f: string; g: string}> = ({a, y, s, f, g}) => <g transform={`translate(0 ${y}) rotate(${a}) scale(${s})`}><path d={BR} fill={f} stroke={INK} strokeWidth={6 / s} strokeLinejoin="round" /><path d="M0 -14C20 -20 48 -60 46 -100C42 -132 14 -158 0 -186Z" fill={g} opacity={0.6} /><path d="M0 -160C-10 -120 -10 -70 -4 -24M-26 -128C-36 -90 -30 -54 -18 -30" stroke="#f2f0c0" strokeWidth={3.6} fill="none" opacity={0.7} strokeLinecap="round" /><path d="M-13 -168L0 -198L13 -168Z" fill="#7a3f86" /></g>;
const ROW = [{n: 7, s: 1.34, y: 40, sp: 60, op: 46}, {n: 6, s: 1.24, y: 62, sp: 48, op: 38}, {n: 7, s: 1.12, y: 86, sp: 42, op: 30}, {n: 6, s: 1.0, y: 112, sp: 34, op: 23}, {n: 5, s: 0.88, y: 136, sp: 28, op: 16}, {n: 4, s: 0.72, y: 156, sp: 22, op: 9}];
const C = [['#7f9a4a', '#56702f'], ['#98ad58', '#6d8638'], ['#6f8c44', '#4b642c'], ['#a8ba68', '#7c9242']];
const Leaf: React.FC<{d: string; v: string; f: string; r: number; x: number; y: number}> = ({d, v, f, r, x, y}) => <g transform={`rotate(${r} ${x} ${y})`}><path d={d} fill={f} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d={v} stroke="#eef0c4" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} /></g>;
const saw = (x0: number, y0: number, a: number, L: number, w: number) => { const c = Math.cos(a), s = Math.sin(a), P: string[] = [], pt = (u: number, v: number) => `${(x0 + c * u * L - s * v + Math.sin(u * 2.6) * 60 * s).toFixed(1)} ${(y0 + s * u * L + c * v - Math.sin(u * 2.6) * 60 * c).toFixed(1)}`; const N = 7; for (const d of [-1, 1]) for (let i = 0; i < N; i++) { const k = d < 0 ? i : N - 1 - i, u0 = k / N, u1 = (k + 1) / N, e = (u: number) => w * Math.sin(Math.PI * Math.pow(u, 0.8) * 0.96 + 0.05); if (d < 0) P.push(`Q${pt((u0 + u1) / 2 + 0.05, -e(u0 + 0.08) * 1.25)} ${pt(u1 + 0.03, -e(u1) * 1.05)}L${pt(u1 - 0.03, -e(u1) * 0.55)}`); else P.push(`L${pt(u1 + 0.03, e(u1) * 1.05)}Q${pt((u0 + u1) / 2 + 0.05, e(u0 + 0.08) * 1.25)} ${pt(u0, e(u0) * 0.55)}`); } return {d: `M${pt(0, 0)}${P.join('')}Z`, v: `M${pt(0, 0)}L${pt(0.2, 0)}L${pt(0.4, 0)}L${pt(0.6, 0)}L${pt(0.8, 0)}L${pt(0.96, 0)}` + [0.2, 0.38, 0.56, 0.74].map((u) => `M${pt(u, 0)}L${pt(u + 0.1, -w * 0.6)}M${pt(u, 0)}L${pt(u + 0.1, w * 0.6)}`).join('')}; };
const LV = [saw(1330, 860, -2.75, 520, 86), saw(1330, 880, -0.36, 480, 84), saw(1310, 960, 2.95, 560, 80), saw(1340, 960, 0.12, 470, 74)];
const WHIP = ['M1300 1010C1000 1080 700 1010 560 860S420 520 250 520S70 700 170 770S330 720 280 650', 'M1240 1030C900 1130 520 1090 330 950S60 860 40 1000', 'M1180 990C960 960 820 860 800 720S640 520 560 610S640 740 690 690'];

export const F190ArtichokeNouveau: React.FC = () => {
  const t = useT(), c = 0.5 + 0.5 * Math.cos(TAU * t), o = c * c * (3 - 2 * c);
  return (
    <AbsoluteFill style={{background: CR}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#faf2dc" /><stop offset="1" stopColor="#ecd9ae" /></linearGradient><radialGradient id="ds"><stop offset="0" stopColor="#f7dca0" /><stop offset="0.7" stopColor="#e2a765" /><stop offset="1" stopColor="#c67a4e" /></radialGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3d98c" /><stop offset="0.5" stopColor="#c79a3e" /><stop offset="1" stopColor="#8b6420" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <circle cx={1320} cy={500} r={462} fill={INK} /><circle cx={1320} cy={500} r={454} fill="url(#gd)" /><circle cx={1320} cy={500} r={408} fill={INK} /><circle cx={1320} cy={500} r={402} fill="url(#ds)" />
        <g transform={`translate(1320 500) rotate(${t * 30})`}>{Array.from({length: 24}, (_, i) => <g key={i} transform={`rotate(${i * 15})`}><path d="M0 -416C-22 -424 -22 -444 0 -450C22 -444 22 -424 0 -416Z" fill={i % 2 ? '#6b3a78' : '#7f9a4a'} stroke={INK} strokeWidth={3} /></g>)}</g>
        <g transform={`translate(1320 500) rotate(${-t * 20})`}>{Array.from({length: 18}, (_, i) => <path key={i} transform={`rotate(${i * 20})`} d="M0 -90C-30 -200 26 -290 -6 -392" stroke="#fbe9bd" strokeWidth={7} fill="none" opacity={0.6} />)}</g>
        {WHIP.map((d, i) => <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={25 - i * 5} /><path d={d} stroke={i === 2 ? GO : '#8fa552'} strokeWidth={14 - i * 4} /><path d={d} stroke="#f3f0c8" strokeWidth={4} strokeDasharray="60 340" strokeDashoffset={-t * 400 * (i + 1)} /></g>)}
        {[[560, 610, 0.8, 0.2], [250, 520, 0.7, 0.6], [40, 1000, 0.66, 0.9]].map(([x, y, s, p], i) => { const q = 0.5 + 0.5 * wave(t, 1, p); return <g key={i} transform={`translate(${x} ${y}) rotate(${[-20, 10, 30][i] + wave(t, 1, p) * 6}) scale(${s})`}>{[-1, 1, 0].map((k) => <path key={k} transform={`rotate(${k * (22 + 26 * q)})`} d="M0 6C-26 -14 -30 -56 0 -92C30 -56 26 -14 0 6Z" fill={k ? '#8a4f98' : '#b57bc2'} stroke={INK} strokeWidth={5} />)}<circle r={13} fill={GO} stroke={INK} strokeWidth={4} /></g>; })}
        {LV.map((l, i) => <Leaf key={i} {...l} f={i % 2 ? '#7f9a4a' : '#9bb05c'} r={wave(t, 1, i * 0.23) * 2.6} x={1330} y={900} />)}
        <path d="M1296 1100C1290 960 1300 860 1312 760H1352C1346 860 1356 960 1376 1100Z" fill="#7f9a4a" stroke={INK} strokeWidth={7} /><path d="M1316 1090C1312 960 1320 860 1328 770" stroke="#eef0c4" strokeWidth={6} fill="none" opacity={0.8} />
        <g transform={`translate(1332 640) rotate(${wave(t, 1, 0.25) * 2.2}) scale(1.06)`}>
          {/* mahkota ungu */}
          <g transform={`translate(0 ${-30 + 40 * (1 - o)})`}>{[0, 1, 2].map((r) => Array.from({length: 23 - r * 4}, (_, i) => { const n = 22 - r * 4, k = (i / n - 0.5) * 2, a = k * (20 + 44 * o) * (1 - r * 0.13), l = (150 + 190 * o) * (1 - r * 0.15) * (1 - Math.abs(k) * 0.12), sw = wave(t, 3, i * 0.07 + r * 0.3) * 1.6 * o; return <g key={`${r}${i}`} transform={`rotate(${a + sw})`}><path d={`M-5 0C-8 ${-l * 0.5} -7 ${-l * 0.8} 0 ${-l}C7 ${-l * 0.8} 8 ${-l * 0.5} 5 0Z`} fill={['#6b2f86', '#9350b2', '#c58add'][r]} stroke={INK} strokeWidth={2.4} />{r === 2 && <circle cy={-l} r={6} fill="#f1d8ff" stroke={INK} strokeWidth={2} />}</g>; }))}</g>
          {/* braktea dari belakang ke depan */}
          {ROW.map((q, r) => { const idx = Array.from({length: q.n}, (_, i) => i).sort((a, b) => Math.abs(b - (q.n - 1) / 2) - Math.abs(a - (q.n - 1) / 2)); return <g key={r}>{idx.map((i) => { const k = q.n > 1 ? (i / (q.n - 1) - 0.5) * 2 : 0; return <Bract key={i} a={k * (q.sp + q.op * o) + wave(t, 1, r * 0.1 + i * 0.05) * 1.4} y={q.y} s={q.s} f={C[(r + i) % 4][0]} g={C[(r + i) % 4][1]} />; })}</g>; })}
          <path d="M-46 146C-40 176 40 176 46 146C30 158 -30 158 -46 146Z" fill="#6f8c44" stroke={INK} strokeWidth={6} />
        </g>
        <g fill="none" stroke={INK}><path d="M30 30H1890V1050H30Z" strokeWidth={7} /><path d="M48 48H1872V1032H48Z" strokeWidth={2.4} /></g>
      </svg>
    </AbsoluteFill>
  );
};
