import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kaca berwarna: sel T biru mencengkam sel dijangkiti merah; sinaps di tengah berdenyut, kaca berkelip ikut gelombang. */
const r = mulberry32(326), LEAD = '#14121c';
const hsl = (h: number, s: number, l: number) => `hsl(${h} ${s}% ${l}%)`;
type Pn = {d: string; h: number; s: number; l: number; p: number};
// latar: sinar jubin dari titik sinaps
const SX = 985, SY = 540, BG: Pn[] = [];
const ANG = Array.from({length: 26}, (_, i) => (i / 26) * TAU + (r() - 0.5) * 0.12), RAD = [0, 170, 330, 510, 720, 960, 1300];
const pt = (a: number, d: number) => `${(SX + Math.cos(a) * d * 1.12).toFixed(1)} ${(SY + Math.sin(a) * d * 0.92).toFixed(1)}`;
for (let j = 1; j < 6; j++) for (let i = 0; i < 26; i++) { const a = ANG[i], b = ANG[(i + 1) % 26] + (i === 25 ? TAU : 0), o = (j % 2) * 0.05; BG.push({d: `M${pt(a + o, RAD[j])}L${pt(b + o, RAD[j])}L${pt(b - o, RAD[j + 1])}L${pt((a + b) / 2, RAD[j + 1] + 24)}L${pt(a - o, RAD[j + 1])}Z`, h: 38 + r() * 14 + j * 4, s: 78, l: 74 - j * 7 + r() * 8, p: j / 6 + r() * 0.05}); }
const cell = (cx: number, cy: number, R: number, hue: number, seed: number, mouth: number) => {
  const q = mulberry32(seed), n = 18, ring = (k: number, m: number) => Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, da = Math.atan2(Math.sin(a - mouth), Math.cos(a - mouth)), d = R * k * (1 + 0.07 * Math.sin(i * 2.3 + seed)) * (1 - m * 0.26 * Math.exp(-((da / 0.7) ** 2))); return [cx + Math.cos(a) * d, cy + Math.sin(a) * d]; });
  const A = ring(1, 1), B = ring(0.76, 0.7), C = ring(0.46, 0), out: Pn[] = [], p = (z: number[]) => `${z[0].toFixed(1)} ${z[1].toFixed(1)}`;
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; out.push({d: `M${p(A[i])}L${p(A[j])}L${p(B[j])}L${p(B[i])}Z`, h: hue + q() * 16, s: 74, l: 34 + q() * 16, p: i / n}); if (i % 2 === 0) { const k = (i + 2) % n; out.push({d: `M${p(B[i])}L${p(B[j])}L${p(B[k])}L${p(C[k])}L${p(C[i])}Z`, h: hue + 8 + q() * 20, s: 80, l: 52 + q() * 14, p: i / n}); } if (i % 3 === 0) { const k = (i + 3) % n; out.push({d: `M${cx} ${cy}L${p(C[i])}L${p(C[(i + 1) % n])}L${p(C[(i + 2) % n])}L${p(C[k])}Z`, h: hue + 30 + q() * 22, s: 72, l: 40 + q() * 16, p: 0.5 + i / n}); } }
  return out;
};
const TC = cell(655, 540, 330, 206, 5, 0), IC = cell(1365, 540, 370, 346, 9, Math.PI);
const SPK = Array.from({length: 14}, (_, i) => (i / 14) * TAU);

export const D326TcellGlass: React.FC = () => {
  const t = useT();
  const glass = (A: Pn[], sh: number, k: number) => A.map((g, i) => <path key={i} d={g.d} fill={hsl(g.h, g.s, g.l + 11 * wave(t, k, -g.p * sh + 0.1))} stroke={LEAD} strokeWidth={8} strokeLinejoin="round" />);
  const push = 9 * wave(t, 2);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="v" cx="0.51" cy="0.5" r="0.75"><stop offset="0.35" stopColor="#0b0712" stopOpacity="0" /><stop offset="1" stopColor="#0b0712" stopOpacity="0.72" /></radialGradient><radialGradient id="g"><stop offset="0" stopColor="#fffbe0" stopOpacity="0.95" /><stop offset="0.35" stopColor="#ffd86b" stopOpacity="0.55" /><stop offset="1" stopColor="#ffd86b" stopOpacity="0" /></radialGradient>
        <linearGradient id="sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.22" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /></linearGradient></defs>
      <rect width={W} height={H} fill="#e2b34d" />{glass(BG, 1, 2)}
      <g transform={`translate(${push} 0)`}>
        {SPK.map((a, i) => (Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < 0.6 ? null : <g key={i} transform={`translate(655 540) rotate(${(a * 180) / Math.PI})`}><path d="M320 -13L392 -9V9L320 13Z" fill="#7fd4e8" stroke={LEAD} strokeWidth={7} /><circle cx={398} r={17} fill="#d9f5ff" stroke={LEAD} strokeWidth={7} /></g>))}
        {glass(TC, 1, 1)}</g>
      <g transform={`translate(${-push} 0)`}>{glass(IC, 1, 1)}
        {[[1310, 380, 34], [1480, 430, 40], [1500, 640, 30], [1330, 700, 42], [1420, 545, 26]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${10 * wave(t, 1, i * 0.2)}) scale(${1 + 0.08 * wave(t, 2, i * 0.2)})`}><path d={Array.from({length: 16}, (_, k) => { const a = (k / 16) * TAU, R = s * (k % 2 ? 0.72 : 1.35); return `${k ? 'L' : 'M'}${(Math.cos(a) * R).toFixed(1)} ${(Math.sin(a) * R).toFixed(1)}`; }).join('') + 'Z'} fill="#3fae5f" stroke={LEAD} strokeWidth={7} strokeLinejoin="round" /><circle r={s * 0.42} fill="#c4f26d" stroke={LEAD} strokeWidth={6} /></g>)}</g>
      {/* reseptor sinaps */}
      {[-150, -90, -30, 30, 90, 150].map((y, i) => { const q = (t * 3 + i * 0.17) % 1; return <g key={i} transform={`translate(${SX} ${SY + y})`}><path d={`M${-58 + push} -15H-6L10 0L-6 15H${-58 + push}Z`} fill="#8fe3f2" stroke={LEAD} strokeWidth={7} strokeLinejoin="round" /><path d={`M${62 - push} -18H-2L14 0L-2 18H${62 - push}Z`} fill="#ff7d8c" stroke={LEAD} strokeWidth={7} strokeLinejoin="round" /><circle cx={-50 + 110 * q} r={12 * Math.sin(Math.PI * q)} fill="#fff3a8" /></g>; })}
      <circle cx={SX} cy={SY} r={330 + 50 * wave(t, 2)} fill="url(#g)" opacity={0.42 + 0.2 * wave(t, 2)} />
      <rect width={W} height={H} fill="url(#v)" /><rect width={W} height={H} fill="url(#sh)" />
      <rect x={12} y={12} width={W - 24} height={H - 24} fill="none" stroke={LEAD} strokeWidth={36} /><rect x={36} y={36} width={W - 72} height={H - 72} fill="none" stroke="#5a5568" strokeWidth={4} />
    </svg>
  );
};
