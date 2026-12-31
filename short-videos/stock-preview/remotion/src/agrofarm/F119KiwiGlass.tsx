import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tingkap kaca berwarna berbentuk keratan kiwi; cahaya beredar mengelilingi panel. Ruang teks panel kiri. */
const CX = 1270, CY = 540, LEAD = '#1b1d1a', N = 24;
const q = (r: number, a: number) => `${(CX + Math.cos(a) * r).toFixed(1)} ${(CY + Math.sin(a) * r).toFixed(1)}`;
type Pn = {d: string; h: number; s: number; l: number; a: number; r: number};
const PANES: Pn[] = (() => {
  const r = mulberry32(6), o: Pn[] = [];
  const ring = (r0: number, r1: number, n: number, off: number, h: number, s: number, l: number, j: number, wav = 0) => { for (let i = 0; i < n; i++) { const a = ((i + off) / n) * TAU, b = ((i + 1 + off) / n) * TAU, m = (a + b) / 2; o.push({d: `M${q(r0, a)}L${q(r1, a)}Q${q(r1 * (1 + wav), m)} ${q(r1, b)}L${q(r0, b)}A${r0} ${r0} 0 0 0 ${q(r0, a)}Z`, h: h + (r() - 0.5) * 12, s: s + (r() - 0.5) * 14, l: l + (r() - 0.5) * j, a: m, r: r1}); } };
  ring(438, 500, 30, 0.2, 34, 52, 36, 9); ring(404, 438, 48, 0, 74, 58, 48, 12); ring(270, 404, N, 0, 88, 66, 46, 12, 0.02); ring(118, 270, N, 0.5, 78, 68, 57, 10, 0.05);
  return o;
})();
const BG: Pn[] = (() => { // jalur tegak tak sekata bersilang
  const r = mulberry32(19), o: Pn[] = [], xs = [0, 150, 330, 560, 760, 1000, 1270, 1540, 1760, 1920], nx = xs.length;
  const Y = [0, 210, 420, 660, 880, 1080], j = xs.map((_, i) => Y.map((y, k) => [xs[i] + (i && i < nx - 1 ? (r() - 0.5) * 70 : 0), y + (k && k < 5 ? (r() - 0.5) * 90 : 0)]));
  for (let i = 0; i < nx - 1; i++) for (let k = 0; k < 5; k++) { const a = j[i][k], b = j[i + 1][k], c = j[i + 1][k + 1], d = j[i][k + 1], cx = (a[0] + c[0]) / 2, cy = (a[1] + c[1]) / 2; o.push({d: `M${a}L${b}L${c}L${d}Z`, h: 46 + r() * 16, s: 60 + r() * 20, l: 80 + r() * 9, a: Math.atan2(cy - CY, cx - CX), r: Math.hypot(cx - CX, cy - CY)}); }
  return o;
})();
const LEAVES = [[-150, 640, 0.9], [-196, 700, 1.1], [172, 690, 1], [128, 640, 0.8], [38, 655, 1], [-34, 650, 0.9], [-100, 610, 0.7], [82, 620, 0.7]];

export const F119KiwiGlass: React.FC = () => {
  const t = useT();
  const lit = (a: number, r: number) => { const d = Math.cos(a - t * TAU), e = Math.cos(a * 2 + t * TAU * 2 + r / 160); return 11 * Math.pow(Math.max(0, d), 3) + 3.4 * e; };
  return (
    <AbsoluteFill style={{background: LEAD}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="gw"><stop offset="0" stopColor="#fffbd0" stopOpacity="0.75" /><stop offset="0.4" stopColor="#fff6a8" stopOpacity="0.28" /><stop offset="1" stopColor="#fff6a8" stopOpacity="0" /></radialGradient>
          <linearGradient id="ld" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#59605a" /><stop offset="1" stopColor="#171916" /></linearGradient>
          <pattern id="tx" width="130" height="110" patternUnits="userSpaceOnUse"><path d="M6 20q22 -13 44 0t44 0M50 60q26 14 50 -2t26 0M10 92q16 -10 36 0" stroke="#fff" strokeWidth="3" fill="none" opacity="0.16" strokeLinecap="round" /><path d="M10 26q22 -13 44 0t44 0M54 66q26 14 50 -2" stroke="#2b4a10" strokeWidth="3" fill="none" opacity="0.1" strokeLinecap="round" /><circle cx="112" cy="20" r="4" fill="#fff" opacity="0.28" /><circle cx="22" cy="66" r="3" fill="#fff" opacity="0.24" /></pattern>
          <radialGradient id="vg" cx="0.55" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#0c1406" stopOpacity="0" /><stop offset="1" stopColor="#0c1406" stopOpacity="0.55" /></radialGradient>
        </defs>
        {BG.map((p, i) => <path key={i} d={p.d} fill={`hsl(${p.h} ${p.s}% ${p.l + lit(p.a, p.r) * 0.55}%)`} stroke={LEAD} strokeWidth={10} strokeLinejoin="round" />)}
        {LEAVES.map(([a, r, s], i) => { const x = CX + Math.cos((a / 180) * Math.PI) * r, y = CY + Math.sin((a / 180) * Math.PI) * r * 0.86, l = lit((a / 180) * Math.PI, r); return <g key={i} transform={`translate(${x} ${y}) rotate(${a + 90}) scale(${s})`} stroke={LEAD} strokeWidth={9} strokeLinejoin="round"><path d="M0 150C-70 120 -110 40 -70 -30C-50 -66 -20 -70 0 -96Z" fill={`hsl(140 48% ${32 + l}%)`} /><path d="M0 150C70 120 110 40 70 -30C50 -66 20 -70 0 -96Z" fill={`hsl(118 44% ${42 + l}%)`} /></g>; })}
        <circle cx={CX} cy={CY} r={506} fill={LEAD} />
        {PANES.map((p, i) => <path key={i} d={p.d} fill={`hsl(${p.h} ${p.s}% ${p.l + lit(p.a, p.r) * 1.15}%)`} stroke={LEAD} strokeWidth={7} strokeLinejoin="round" />)}
        {/* biji */}
        {Array.from({length: N * 2}, (_, i) => { const a = ((i + 0.5) / (N * 2)) * TAU, r = i % 2 ? 176 : 222, l = lit(a, r), k = 1 + 0.12 * Math.max(0, Math.cos(a - t * TAU)); return <g key={i} transform={`translate(${CX + Math.cos(a) * r} ${CY + Math.sin(a) * r}) rotate(${(a * 180) / Math.PI + 90}) scale(${k})`}><path d="M0 -25C13 -9 12 13 0 21C-12 13 -13 -9 0 -25Z" fill={`hsl(24 36% ${13 + l * 0.8}%)`} stroke={LEAD} strokeWidth={5} /><path d="M-3 -9C-5 0 -4 6 -2 11" stroke="#ffe9a8" strokeWidth={2.6} strokeLinecap="round" fill="none" opacity={0.35 + l * 0.04} /></g>; })}
        <g stroke={LEAD} strokeWidth={7}>{Array.from({length: 8}, (_, i) => { const a = (i / 8) * TAU, b = ((i + 1) / 8) * TAU; return <path key={i} d={`M${CX} ${CY}L${q(118, a)}A118 100 0 0 1 ${q(118, b)}Z`} fill={`hsl(${54 + (i % 2) * 6} 72% ${82 + lit(a, 80) * 0.5}%)`} />; })}</g>
        <rect width={W} height={H} fill="url(#tx)" />
        <g transform={`translate(${CX + Math.cos(t * TAU) * 330} ${CY + Math.sin(t * TAU) * 330})`}><circle r={430} fill="url(#gw)" /></g>
        <circle cx={CX} cy={CY} r={506} fill="none" stroke="url(#ld)" strokeWidth={20} /><circle cx={CX} cy={CY} r={504} fill="none" stroke="#8d958a" strokeWidth={3} opacity={0.7} />
        {Array.from({length: 24}, (_, i) => { const a = (i / 24) * TAU; return <circle key={i} cx={CX + Math.cos(a) * 270} cy={CY + Math.sin(a) * 270} r={7} fill="#4c524b" />; })}
        <rect width={W} height={H} fill="url(#vg)" opacity={0.9 + 0.1 * wave(t, 1)} /><rect x={7} y={7} width={W - 14} height={H - 14} fill="none" stroke="url(#ld)" strokeWidth={26} />
      </svg>
    </AbsoluteFill>
  );
};
