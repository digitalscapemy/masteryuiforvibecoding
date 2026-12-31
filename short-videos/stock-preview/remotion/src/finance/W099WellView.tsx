import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dari dasar perigi batu memandang ke atas: bulatan langit kecil, dinding batu perspektif silinder, syiling jatuh membesar ke arah penonton. */
const r = mulberry32(199), CX = 960, CY = 500, RG = 15, SG = 22, K = 1.23, R0 = 150;
const RAD = (k: number) => R0 * K ** k;
const ST = Array.from({length: RG}, (_, k) => Array.from({length: SG}, (_, i) => ({k, i, l: r(), g: r() > 0.8, a0: ((i + (k % 2) * 0.5) / SG) * TAU + 0.012, a1: ((i + 1 + (k % 2) * 0.5) / SG) * TAU - 0.012}))).flat();
const CO = Array.from({length: 38}, (_, i) => ({p: i / 38, a: r() * TAU, d: 0.15 + r() * 0.62, sp: 1 + Math.floor(r() * 3), ax: r() * 180, s: 0.8 + r() * 0.5}));
const FERN = Array.from({length: 13}, () => ({a: r() * TAU, k: 1 + Math.floor(r() * 4), l: 0.22 + r() * 0.3, p: r()}));
const DR = Array.from({length: 22}, () => ({p: r(), a: r() * TAU, d: 0.5 + r() * 0.5}));
export const W099WellView: React.FC = () => {
  const t = useT(), sx = 26 * wave(t, 1), sy = 16 * wave(t, 1, 0.25);
  const c = (k: number) => [CX + sx * Math.max(0, 1 - k / RG), CY + sy * Math.max(0, 1 - k / RG)];
  return (
    <AbsoluteFill style={{background: '#0a141f'}}>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="w99k"><stop offset="0" stopColor="#f4fbff" /><stop offset=".6" stopColor="#9fd4f2" /><stop offset="1" stopColor="#5fa9d9" /></radialGradient>
          <radialGradient id="w99g" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={760}><stop offset=".15" stopColor="#bfe6ff" stopOpacity=".5" /><stop offset=".5" stopColor="#6fb4de" stopOpacity=".12" /><stop offset="1" stopColor="#050b14" stopOpacity=".72" /></radialGradient>
          <linearGradient id="w99c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2b4" /><stop offset=".45" stopColor="#f2bb40" /><stop offset="1" stopColor="#8f5a12" /></linearGradient>
          <clipPath id="w99p"><circle cx={CX + sx} cy={CY + sy} r={R0} /></clipPath>
        </defs>
        {ST.map((s) => { const A = RAD(s.k), B = RAD(s.k + 1) * 0.978, [x, y] = c(s.k), [x2, y2] = c(s.k + 1), P = (R: number, a: number, o: number[]) => `${(o[0] + R * Math.cos(a)).toFixed(1)} ${(o[1] + R * Math.sin(a)).toFixed(1)}`, d = s.k / RG, L = 52 - 40 * d + s.l * 9 * (1 - d * 0.5); if (A > 1250) return null; return <path key={`${s.k}-${s.i}`} d={`M${P(A * 1.008, s.a0, [x, y])}L${P(B, s.a0, [x2, y2])}A${B} ${B} 0 0 1 ${P(B, s.a1, [x2, y2])}L${P(A * 1.008, s.a1, [x, y])}A${A} ${A} 0 0 0 ${P(A * 1.008, s.a0, [x, y])}Z`} fill={s.g ? `hsl(128 24% ${L * 0.72}%)` : `hsl(${206 + s.l * 14} 20% ${L * 0.86}%)`} stroke="#0a141f" strokeWidth={2 + 5 * d} strokeLinejoin="round" />; })}
        <rect width={W} height={H} fill="url(#w99g)" />
        <g clipPath="url(#w99p)"><circle cx={CX + sx} cy={CY + sy} r={R0} fill="url(#w99k)" />{[0, 1, 2].map((i) => { const x = ((i * 190 + t * 570) % 570) - 160; return <path key={i} transform={`translate(${CX + sx - R0 + x} ${CY + sy - 60 + i * 52}) scale(.7)`} d="M0 30a26 26 0 0 1 10 -50a42 42 0 0 1 78 -10a34 34 0 0 1 58 60Z" fill="#fff" />; })}</g>
        <circle cx={CX + sx} cy={CY + sy} r={R0 + 3} fill="none" stroke="#dff2ff" strokeWidth={7} opacity={0.8} />
        <g><path d={`M${CX + sx - R0 - 6} ${CY + sy - 24}H${CX + sx + R0 + 6}`} stroke="#3a2a1c" strokeWidth={17} /><path d={`M${CX + sx + 46} ${CY + sy - 24}L${CX + 230 + 40 * wave(t, 1)} ${1100}`} stroke="#6d5232" strokeWidth={10} /><path d={`M${CX + sx + 46} ${CY + sy - 24}L${CX + 230 + 40 * wave(t, 1)} ${1100}`} stroke="#c9a06a" strokeWidth={5} strokeDasharray="13 9" strokeDashoffset={-t * 22 * 6} /></g>
        {FERN.map((f, i) => { const R = RAD(f.k), [x, y] = c(f.k), a = f.a + 0.05 * wave(t, 2, f.p), L = R * f.l; return <g key={i} transform={`translate(${x + R * Math.cos(f.a)} ${y + R * Math.sin(f.a)}) rotate(${(a * 180) / Math.PI + 180 + 24 * Math.sin(i)})`}>{[-0.5, -0.15, 0.2, 0.55].map((q, j) => <path key={j} transform={`rotate(${q * 60})`} d={`M0 0Q${L * 0.5} ${-L * 0.16} ${L} ${L * 0.1}Q${L * 0.5} ${L * 0.13} 0 0Z`} fill={j % 2 ? '#3f7a4a' : '#2f5f3c'} />)}</g>; })}
        {DR.map((d, i) => { const u = (t * 4 + d.p) % 1, z = u ** 2.6, R = R0 * 0.8 * d.d + z * 1150, x = CX + R * Math.cos(d.a), y = CY + R * Math.sin(d.a), R2 = R * (0.93 - 0.05 * u); return <path key={i} d={`M${CX + R2 * Math.cos(d.a)} ${CY + R2 * Math.sin(d.a)}L${x} ${y}`} stroke="#cfeaff" strokeWidth={1 + 5 * z} strokeLinecap="round" opacity={0.65 * Math.min(1, u * 4)} />; })}
        {CO.map((q, i) => { const u = (t * 2 + q.p) % 1, z = u ** 2.4, s = q.s * (0.1 + 2.7 * z), R = R0 * q.d * 0.8 + z * (1350 + 300 * q.d), x = CX + sx * (1 - u) + R * Math.cos(q.a), y = CY + sy * (1 - u) + R * Math.sin(q.a), c1 = Math.cos(TAU * q.sp * u * 1.5 + q.a), sn = Math.sin(TAU * q.sp * u * 1.5 + q.a); return {i, u, z, s, x, y, c1, sn, ax: q.ax}; }).sort((a, b) => a.u - b.u).map((q) => { const ry = 60 * Math.max(0.12, Math.abs(q.c1)), th = 11 * q.sn * (q.c1 > 0 ? 1 : -1); return <g key={q.i} transform={`translate(${q.x} ${q.y}) rotate(${q.ax}) scale(${q.s})`} opacity={Math.min(1, q.u * 8)}><ellipse cy={th} rx={60} ry={ry} fill="#7a4a0e" /><path d={`M-60 0V${th}M60 0V${th}`} stroke="#7a4a0e" strokeWidth={2} /><ellipse rx={60} ry={ry} fill="url(#w99c)" /><ellipse rx={43} ry={ry * 0.72} fill="none" stroke="#9a6014" strokeWidth={5} /><path d={`M0 ${-ry * 0.42}L24 0L0 ${ry * 0.42}L-24 0Z`} fill="#c98a24" /><path d={`M-48 ${-ry * 0.28}A52 ${ry * 0.86} 0 0 1 -14 ${-ry * 0.82}`} stroke="#fffbe2" strokeWidth={5} strokeLinecap="round" fill="none" /><ellipse rx={60} ry={ry} fill="#06101c" opacity={0.3 * (1 - q.z)} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
