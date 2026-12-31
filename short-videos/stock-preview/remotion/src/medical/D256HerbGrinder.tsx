import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: roda besi pengisar ubat bergolek ulang-alik dalam palung perahu, menghancurkan akar dan daun kering. */
const r = mulberry32(256);
const WASH = Array.from({length: 26}, () => ({x: r() * W, y: r() * H, a: 90 + r() * 260, b: 60 + r() * 160, c: ['#e9d3a8', '#cfe0b8', '#f0c9a0', '#dcd8b4'][Math.floor(r() * 4)], q: r() * 180}));
const BIT = Array.from({length: 70}, (_, i) => ({x: (r() - 0.5) * 700, y: r() * 30, s: 5 + r() * 9, c: ['#8a5a30', '#6d8b3a', '#b58545', '#4f6d2c'][i % 4], a: r() * 360, p: r()}));
const blob = (sd: number, n: number, R: number, j: number) => {const q = mulberry32(sd); const P = Array.from({length: n}, (_, i) => {const a = (i / n) * TAU, d = R * (1 - j + q() * j * 2); return [Math.cos(a) * d, Math.sin(a) * d];}); return P.map((p, i) => {const b = P[(i + 1) % n], m = [(p[0] + b[0]) / 2, (p[1] + b[1]) / 2]; return i ? `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}` : `M${m[0].toFixed(1)} ${m[1].toFixed(1)}`;}).join('') + 'Z';};
const LEAF = 'M0 0C26 -34 76 -40 116 -6C78 26 26 26 0 0Z';
export const D256HerbGrinder: React.FC = () => {
  const t = useT(), u = wave(t, 3, 0.12), v = Math.cos(TAU * (3 * t + 0.12)), wx = u * 235, R = 196, cy = -R + 16 - (wx / 430) ** 2 * 88, rot = (wx / R) * 57.3;
  const wc = (d: string, c: string, o = 1, k = 0) => <g key={k}><path d={d} fill={c} opacity={0.5 * o} transform="scale(1.03)" /><path d={d} fill={c} opacity={0.65 * o} /><path d={d} fill="none" stroke={c} strokeWidth={4} opacity={0.8 * o} /></g>;
  return (
    <AbsoluteFill style={{background: '#fbf6ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="pp" width="11" height="11" patternUnits="userSpaceOnUse"><path d="M1 3h2M7 8h1.6M5 1h1" stroke="#a08a5c" strokeWidth={1.2} opacity={0.25} /></pattern>
          {['#e9d3a8', '#cfe0b8', '#f0c9a0', '#dcd8b4'].map((c, i) => <radialGradient key={c} id={`w${i}`}><stop offset="0" stopColor={c} stopOpacity="0.55" /><stop offset="0.75" stopColor={c} stopOpacity="0.4" /><stop offset="0.92" stopColor={c} stopOpacity="0.6" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}
          <radialGradient id="ir" cx="0.35" cy="0.3" r="0.85"><stop offset="0" stopColor="#aab4b2" /><stop offset="0.5" stopColor="#6c7b7c" /><stop offset="0.9" stopColor="#3b494d" /><stop offset="1" stopColor="#2c383c" /></radialGradient>
          <linearGradient id="tr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8b9794" /><stop offset="0.5" stopColor="#5b6a6b" /><stop offset="1" stopColor="#36444a" /></linearGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c99a62" /><stop offset="1" stopColor="#8a5a30" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#fbf6ea" />
        {WASH.map((w, i) => <ellipse key={i} cx={w.x} cy={w.y} rx={w.a} ry={w.b} fill={`url(#w${i % 4})`} opacity={0.5} transform={`rotate(${w.q} ${w.x} ${w.y})`} />)}
        <path d="M-20 868C300 846 700 884 1000 862S1600 850 1940 874V1100H-20Z" fill="#d9b27c" opacity={0.75} /><path d="M-20 868C300 846 700 884 1000 862S1600 850 1940 874" stroke="#9c6b38" strokeWidth={5} fill="none" opacity={0.6} />{[930, 990, 1040].map((y, i) => <path key={y} d={`M${60 + i * 80} ${y}C500 ${y - 12} 1100 ${y + 14} ${1800 - i * 60} ${y}`} stroke="#9c6b38" strokeWidth={3} fill="none" opacity={0.4} />)}
        <ellipse cx={960} cy={902} rx={640} ry={34} fill="#6d4a26" opacity={0.35} />
        {/* herba tepi */}
        {[[270, 872, -20, 1.2], [330, 886, 14, 1.05], [230, 892, -48, 0.95], [1620, 876, 196, 1.15], [1690, 890, 160, 1.1], [1560, 896, 214, 0.9]].map(([x, y, a, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, i * 0.2) * 3}) scale(${s})`}><path d={LEAF} fill={i % 2 ? '#7fa04a' : '#5d8438'} opacity={0.8} /><path d="M4 0C40 -8 80 -8 112 -6M36 -4l18 -18M36 -4l18 14M66 -6l16 -14M66 -6l16 10" stroke="#3f5f26" strokeWidth={3} fill="none" opacity={0.7} /></g>)}
        {[[430, 880, 0.9], [1480, 884, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{wc('M-70 0C-40 -34 20 -40 70 -12C84 4 60 20 20 16C-20 26 -60 22 -70 0Z', '#c98f4c')}<path d="M-50 -4Q0 -20 56 -6M-30 8Q10 0 40 6" stroke="#8a5a30" strokeWidth={3} fill="none" opacity={0.6} /></g>)}
        <g transform="translate(960 780)">
          {/* tapak kayu */}
          {[-300, 300].map((x) => <path key={x} d={`M${x - 70} 116L${x - 44} 22H${x + 44}L${x + 70} 116Z`} fill="url(#wd)" stroke="#6d4522" strokeWidth={4} opacity={0.95} />)}
          {/* palung belakang */}
          <path d="M-560 -128C-420 -30 -210 6 0 8S420 -30 560 -128C480 -66 240 -34 0 -34S-480 -66 -560 -128Z" fill="#33424a" />
          {BIT.map((b, i) => {const near = Math.exp(-(((b.x - wx) / 90) ** 2)), y = -2 - ((b.x / 560) ** 2) * 66 - b.y * 0.55; return <g key={i} transform={`translate(${b.x + near * v * 16} ${y - near * 14 * Math.abs(v)}) rotate(${b.a + near * 60 * v})`}><path d="M-1 -0.4L0.4 -0.9L1 0.3L-0.2 0.9Z" transform={`scale(${b.s})`} fill={b.c} opacity={0.9} /></g>;})}
          {/* roda */}
          <g transform={`translate(${wx} ${cy})`}>
            <circle r={R} fill="url(#ir)" opacity={0.96} /><circle r={R} fill="none" stroke="#26323a" strokeWidth={5} opacity={0.7} /><circle r={R - 26} fill="none" stroke="#c9d1cd" strokeWidth={4} opacity={0.5} />
            <g transform={`rotate(${rot})`}>{Array.from({length: 8}, (_, i) => <path key={i} d="M0 -66C14 -96 12 -130 0 -156C-12 -130 -14 -96 0 -66Z" transform={`rotate(${i * 45})`} fill="#dfe4dd" opacity={0.42} />)}{Array.from({length: 30}, (_, i) => <path key={i} d={`M0 ${-R + 6}V${-R + 17}`} transform={`rotate(${i * 12})`} stroke="#dfe4dd" strokeWidth={3} opacity={0.5} />)}</g>
            <path d="M-120 -112A164 164 0 0 1 20 -163" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.4} />
            {/* pemegang */}
            <g transform={`rotate(${u * 5})`}><ellipse rx={54} ry={54} fill="#9c6b38" /><path d="M-20 -30C60 -48 170 -46 206 -26C220 -6 210 22 190 28C140 40 40 40 -20 30Z" fill="url(#wd)" stroke="#6d4522" strokeWidth={4} /><path d="M10 -20C80 -32 150 -30 190 -14" stroke="#f0d3a4" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} /><circle r={24} fill="#6d4522" /><circle r={11} fill="#d9b27c" /></g>
          </g>
          {/* serbuk */}
          {Array.from({length: 24}, (_, i) => {const p = (t * 6 + i / 24) % 1, s = i % 2 ? 1 : -1; return <circle key={i} cx={wx + s * (30 + p * 120)} cy={-20 - p * 90 * (0.4 + (i % 5) / 5) + p * p * 80} r={(3 + (i % 4) * 2) * Math.sin(p * Math.PI) * Math.abs(v)} fill={i % 3 ? '#c79a55' : '#7f9a4a'} opacity={0.8} />;})}
          {/* palung depan */}
          <path d="M-590 -132C-560 -140 -540 -120 -520 -104C-400 -14 -200 26 0 28S400 -14 520 -104C540 -120 560 -140 590 -132C560 -40 420 78 0 82S-560 -40 -590 -132Z" fill="url(#tr)" stroke="#26323a" strokeWidth={5} /><path d="M-520 -92C-400 -4 -200 40 0 42S400 -4 520 -92" stroke="#d5dcd6" strokeWidth={6} fill="none" opacity={0.55} />
          {Array.from({length: 9}, (_, i) => {const x = -360 + i * 90; return <path key={i} d="M-22 0Q0 -20 22 0Q0 20 -22 0" transform={`translate(${x} ${54 - (x / 440) ** 2 * 52}) rotate(${(-x / 440) * -14})`} fill="none" stroke="#c9d1cd" strokeWidth={4} opacity={0.5} />;})}
        </g>
        {[[520, 600, 3], [1420, 640, 8], [700, 940, 5], [1240, 960, 9]].map(([x, y, s], i) => <path key={i} d={blob(s, 9, 16 + i * 5, 0.3)} transform={`translate(${x} ${y})`} fill={['#cfe0b8', '#f0c9a0', '#b58545', '#7fa04a'][i]} opacity={0.35} />)}
        <rect width={W} height={H} fill="url(#pp)" />
      </svg>
    </AbsoluteFill>
  );
};
