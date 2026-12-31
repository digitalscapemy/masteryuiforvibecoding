import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kolaj kertas: roket kapsul melancar melalui awan; awan dan kad kertas bergerak ke bawah kiri, asap kertas berkepul. */
const r = mulberry32(297);
const torn = (sd: number, n: number, rx: number, ry: number, j: number) => {const q = mulberry32(sd); return Array.from({length: n}, (_, i) => {const a = (i / n) * TAU, k = 1 - j + q() * j * 2; return `${i ? 'L' : 'M'}${(Math.cos(a) * rx * k).toFixed(1)} ${(Math.sin(a) * ry * k).toFixed(1)}`;}).join('') + 'Z';};
const CLD = Array.from({length: 11}, (_, i) => ({x: r() * 2500 - 200, p: (i * 0.618) % 1, s: 0.55 + r() * 0.95, d: i + 1, k: i % 3 === 0 ? 2 : 1, c: ['#ffffff', '#f3ead6', '#dfeaf0'][i % 3]})).sort((a, b) => a.s - b.s);
const STR = Array.from({length: 26}, () => ({x: r() * 2600 - 100, p: r(), k: 1 + Math.floor(r() * 2), s: 10 + r() * 20, c: ['#f6c444', '#e8503a', '#ffffff', '#2a5fa8'][Math.floor(r() * 4)], t: Math.floor(r() * 3), a: r() * 360}));
const SMK = Array.from({length: 34}, (_, i) => ({p: i / 34, o: (r() - 0.5), s: 0.7 + r() * 0.7, d: 40 + (i % 6), c: i % 4}));
const blob = Array.from({length: 6}, (_, i) => torn(40 + i, 30, 100, 92, 0.055)), cl = CLD.map((c) => ['M-190 40', torn(c.d, 26, 120, 86, 0.05), torn(c.d + 20, 22, 86, 66, 0.05), torn(c.d + 30, 22, 90, 60, 0.05)]);
export const D297CapsuleRocket: React.FC = () => {
  const t = useT(), RX = 1240, RY = 430, ang = 38, sh = wave(t, 20) * 2.4, dvx = -0.62, dvy = 0.79; // arah latar
  const P = (d: string, c: string, tf = '', k = 0) => <g key={k} transform={tf}><path d={d} fill="#1b2a3a" opacity={0.24} transform="translate(9 13)" /><path d={d} fill="#fffaf0" transform="scale(1.035)" /><path d={d} fill={c} /></g>;
  return (
    <AbsoluteFill style={{background: '#5fa8d3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#a9d6ec" /><stop offset="0.55" stopColor="#5fa8d3" /><stop offset="1" stopColor="#2a5fa8" /></linearGradient>
          <pattern id="gr" width="11" height="11" patternUnits="userSpaceOnUse"><path d="M1 3h2M7 8h1.6M5 1h1M9 5h1" stroke="#1b2a3a" strokeWidth={1.1} opacity={0.17} /></pattern><pattern id="ln" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 11H22" stroke="#2a5fa8" strokeWidth={3} opacity={0.35} /></pattern><pattern id="dt" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="5" fill="#e8503a" opacity="0.5" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* jalur kertas koyak */}
        <path d={'M900 -40' + Array.from({length: 30}, (_, i) => `L${900 + i * 40 + ((i * 37) % 17)} ${-40 + i * 34 + ((i * 53) % 23)}`).join('') + 'L2000 -40Z'} fill="#fffaf0" opacity={0.95} /><path d={'M930 -50' + Array.from({length: 30}, (_, i) => `L${930 + i * 40 + ((i * 37) % 17)} ${-50 + i * 34 + ((i * 53) % 23)}`).join('') + 'L2000 -50Z'} fill="#f6c444" /><path d={'M930 -50' + Array.from({length: 30}, (_, i) => `L${930 + i * 40 + ((i * 37) % 17)} ${-50 + i * 34 + ((i * 53) % 23)}`).join('') + 'L2000 -50Z'} fill="url(#dt)" />
        {STR.map((s, i) => {const u = (t * s.k + s.p) % 1, y = -80 + u * 1240, x = s.x + (u - 0.5) * 1240 * (dvx / dvy); return P(s.t === 0 ? 'M0 -1L0.3 -0.3L1 0L0.3 0.3L0 1L-0.3 0.3L-1 0L-0.3 -0.3Z' : s.t === 1 ? 'M-0.35 -1H0.35V-0.35H1V0.35H0.35V1H-0.35V0.35H-1V-0.35H-0.35Z' : 'M-1 -0.5A0.5 0.5 0 0 0 -1 0.5H1A0.5 0.5 0 0 0 1 -0.5Z', s.c, `translate(${x} ${y}) rotate(${s.a + u * 120}) scale(${s.s})`, i);})}
        {CLD.filter((c) => c.s < 1).map((c, i) => {const u = (t * c.k + c.p) % 1, y = -220 + u * 1540, x = c.x + (u - 0.5) * 1540 * (dvx / dvy); return <g key={i} transform={`translate(${x} ${y}) scale(${c.s})`}>{P(cl[CLD.indexOf(c)][1], c.c, 'translate(0 -30)', 1)}{P(cl[CLD.indexOf(c)][2], c.c, 'translate(-120 14)', 2)}{P(cl[CLD.indexOf(c)][3], c.c, 'translate(124 18)', 3)}</g>;})}
        {/* asap */}
        {SMK.map((s, i) => {const u = (t * 4 + s.p) % 1, d = 330 + u * 980, sp = 30 + u * 260, x = RX - Math.sin((ang * Math.PI) / 180) * d + Math.cos((ang * Math.PI) / 180) * s.o * sp, y = RY + Math.cos((ang * Math.PI) / 180) * d + Math.sin((ang * Math.PI) / 180) * s.o * sp; return P(blob[i % 6], ['#ffffff', '#f3ead6', '#dfeaf0', '#ffd9c4'][s.c], `translate(${x} ${y}) rotate(${i * 50 + u * 60}) scale(${s.s * (0.28 + u * 1.15) * Math.min(1, u * 6)})`, i);})}
        {/* roket */}
        <g transform={`translate(${RX + sh} ${RY + sh * 0.6 + wave(t, 2) * 12}) rotate(${ang + wave(t, 1) * 1.6})`}>
          {[['#e8503a', 1], ['#f6a03a', 0.72], ['#ffe07a', 0.42]].map(([c, k], i) => {const L = 190 * (k as number) * (1 + 0.16 * wave(t, 15, i * 0.2)), w = 74 * (k as number); return <g key={i}>{P(`M${-w} 0L${-w * 0.8} ${L * 0.55}L${-w * 0.42} ${L * 0.4}L${-w * 0.2} ${L}L${w * 0.16} ${L * 0.62}L${w * 0.44} ${L * 0.9}L${w * 0.78} ${L * 0.42}L${w} 0Z`, c as string, 'translate(0 236)')}</g>;})}
          {[-1, 1].map((s) => <g key={s}>{P(`M${s * 92} 60L${s * 214} 196L${s * 206} 282L${s * 88} 206Z`, '#2a5fa8')}<path d={`M${s * 92} 60L${s * 214} 196L${s * 206} 282L${s * 88} 206Z`} fill="url(#ln)" /></g>)}
          {P('M-66 206H66L84 250H-84Z', '#1f3f6e')}
          {P('M-104 0H104V120C104 180 70 216 0 216S-104 180 -104 120Z', '#fff6e4')}{P('M-104 0V-150C-104 -220 -60 -268 0 -270S104 -220 104 -150V0Z', '#e8503a')}
          <path d="M40 0V-262C80 -246 104 -206 104 -150V0Z" fill="#1b2a3a" opacity={0.14} /><path d="M40 0H104V120C104 176 80 204 40 212Z" fill="#1b2a3a" opacity={0.1} /><path d="M-72 -20V-150C-72 -190 -52 -222 -24 -234" stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none" opacity={0.6} />
          <rect x={-110} y={-13} width={220} height={26} fill="#f6c444" />{P(torn(77, 34, 58, 58, 0.02), '#fffaf0', 'translate(0 -112)')}<circle cy={-112} r={42} fill="#8fd0ea" /><path d="M-24 -122A28 28 0 0 1 -2 -140" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />{P('M-14 -40H14V-14H40V14H14V40H-14V14H-40V-14H-14Z', '#2f9f7d', 'translate(0 100)')}
        </g>
        {CLD.filter((c) => c.s >= 1).map((c, i) => {const u = (t * 2 + c.p) % 1, y = -260 + u * 1620, x = c.x * 0.5 - 100 + (u - 0.5) * 1620 * (dvx / dvy); return <g key={i} transform={`translate(${x} ${y}) scale(${c.s})`}>{P(cl[CLD.indexOf(c)][1], c.c, 'translate(0 -30)', 1)}{P(cl[CLD.indexOf(c)][2], c.c, 'translate(-120 14)', 2)}{P(cl[CLD.indexOf(c)][3], c.c, 'translate(124 18)', 3)}</g>;})}
        <rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
