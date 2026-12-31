import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Bilik lembaga kosong: jalur cahaya tingkap menyapu lantai dan meja panjang, kerusi tersusun tanpa sesiapa. */
const F = 900, CX = 960, HY = 430;
const P = (x: number, y: number, z: number) => [CX + (x * F) / z, HY + (y * F) / z];
const poly = (v: number[][]) => 'M' + v.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join('L') + 'Z';
const r = mulberry32(303);
const DUST = Array.from({length: 70}, () => ({x: r() * W, y: r() * 760 + 120, p: r(), k: 1 + Math.floor(r() * 2), s: 1.5 + r() * 3}));
const ZS = [9.2, 7.8, 6.6, 5.6, 4.75, 4.0, 3.4];
const FY = 1.75, TY = 0.78;
const Chair: React.FC<{z: number; s: number}> = ({z, s}) => {
  const [x, y] = P(s * 1.72, FY, z), k = F / z;
  return <g transform={`translate(${x} ${y}) scale(${(s * k) / 100} ${k / 100})`}><ellipse cx={6} cy={0} rx={52} ry={9} fill="#060d1c" opacity={0.6} /><path d="M0 -4V-60M-36 -2L0 -16L38 -2" stroke="#7d8ca8" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M-46 -72C-46 -62 40 -60 46 -70L40 -86H-44Z" fill="#101a30" /><path d="M22 -84C18 -130 22 -186 34 -206C44 -218 62 -214 64 -200C70 -160 62 -110 50 -82Z" fill="#1b2946" /><path d="M24 -88C20 -132 24 -184 35 -203L41 -206C32 -180 28 -130 32 -86Z" fill="#6f86b4" /><path d="M-30 -84V-112H20" stroke="#3a4a6c" strokeWidth={7} fill="none" strokeLinejoin="round" /></g>;
};
export const W303EmptyBoardroom: React.FC = () => {
  const t = useT();
  const band = (z0: number, z1: number, x0: number, x1: number, y: number) => poly([P(x0, y, z0), P(x1, y, z0 - (x1 - x0) * 0.42), P(x1, y, z1 - (x1 - x0) * 0.42), P(x0, y, z1)]);
  const bands = Array.from({length: 9}, (_, i) => 2.6 + (i - t) * 1.35).filter((z) => z > 2);
  return (
    <AbsoluteFill style={{background: '#0c1730'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="f303" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f4470" /><stop offset="1" stopColor="#0a1226" /></linearGradient><linearGradient id="t303" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a06a45" /><stop offset=".5" stopColor="#6d4430" /><stop offset="1" stopColor="#3c2522" /></linearGradient>
        <linearGradient id="g303" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffd98e" stopOpacity=".95" /><stop offset="1" stopColor="#ff9e5e" stopOpacity=".12" /></linearGradient><linearGradient id="w303" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3cf" /><stop offset="1" stopColor="#ffbb74" /></linearGradient>
        <linearGradient id="r303" x1="0" y1="0" x2="1" y2=".6"><stop offset="0" stopColor="#ffe2a4" stopOpacity=".34" /><stop offset="1" stopColor="#ffe2a4" stopOpacity="0" /></linearGradient><clipPath id="fl303"><path d={poly([P(-4, FY, 10.5), P(4, FY, 10.5), P(4, FY, 1.6), P(-4, FY, 1.6)])} /></clipPath><clipPath id="tb303"><path d={poly([P(-1.15, TY, 9.4), P(1.15, TY, 9.4), P(1.15, TY, 2.3), P(-1.15, TY, 2.3)])} /></clipPath>
      </defs>
      <path d={poly([P(-4, -2.2, 10.5), P(4, -2.2, 10.5), P(4, FY, 10.5), P(-4, FY, 10.5)])} fill="#24375f" /><path d={poly([P(-4, -2.2, 10.5), P(4, -2.2, 10.5), P(4, -2.2, 1.5), P(-4, -2.2, 1.5)])} fill="#0f1c3a" /><path d={poly([P(4, -2.2, 10.5), P(4, FY, 10.5), P(4, FY, 1.5), P(4, -2.2, 1.5)])} fill="#152447" /><path d={poly([P(-4, -2.2, 10.5), P(-4, FY, 10.5), P(-4, FY, 1.5), P(-4, -2.2, 1.5)])} fill="#2a3c66" />
      {/* skrin dinding dengan garis menurun, tanpa tulisan */}
      <g><path d={poly([P(-1.5, -1.25, 10.45), P(1.5, -1.25, 10.45), P(1.5, 0.35, 10.45), P(-1.5, 0.35, 10.45)])} fill="#0a1226" stroke="#8094bf" strokeWidth={4} /><path d="M850 344L880 360L905 350L940 392L968 382L1010 432L1066 446" stroke="#ff6b5b" strokeWidth={5} fill="none" strokeLinejoin="round" strokeDasharray="300" strokeDashoffset={0} /><circle cx={1066} cy={446} r={6 + 3 * wave(t, 4)} fill="#ff6b5b" /></g>
      {/* tingkap kiri */}
      {[9.6, 8.1, 6.8, 5.6, 4.5, 3.55, 2.75].map((z, i) => <path key={i} d={poly([P(-3.98, -1.7, z), P(-3.98, -1.7, z - z * 0.125), P(-3.98, 1.0, z - z * 0.125), P(-3.98, 1.0, z)])} fill="url(#w303)" />)}
      <path d={poly([P(-4, FY, 10.5), P(4, FY, 10.5), P(4, FY, 1.6), P(-4, FY, 1.6)])} fill="url(#f303)" />
      <g clipPath="url(#fl303)">{bands.map((z, i) => <path key={i} d={band(z + 0.75, z, -4, 3.2, FY)} fill="url(#g303)" opacity={0.75} />)}</g>
      {ZS.map((z) => <Chair key={`r${z}`} z={z} s={1} />)}{ZS.map((z) => <Chair key={`l${z}`} z={z} s={-1} />)}
      {/* meja */}
      <path d={poly([P(-0.5, TY, 8), P(0.5, TY, 8), P(0.55, FY, 3), P(-0.55, FY, 3)])} fill="#120d16" /><path d={poly([P(-1.15, TY, 2.3), P(1.15, TY, 2.3), P(1.15, TY + 0.1, 2.3), P(-1.15, TY + 0.1, 2.3)])} fill="#1f1214" /><path d={poly([P(-1.15, TY, 9.4), P(1.15, TY, 9.4), P(1.15, TY, 2.3), P(-1.15, TY, 2.3)])} fill="url(#t303)" />
      <g clipPath="url(#tb303)">{bands.map((z, i) => <path key={i} d={band(z + 1.05, z + 0.3, -1.2, 1.2, TY)} fill="#ffe0a0" opacity={0.62} />)}</g>
      {[8.4, 6.9, 5.6, 4.5, 3.6].map((z) => [-1, 1].map((s) => { const [x, y] = P(s * 0.78, TY, z), k = F / z / 100; return <g key={`${z}${s}`} transform={`translate(${x} ${y}) scale(${k})`}><path d="M-22 -4L18 -4L24 10H-26Z" fill="#f3e6d2" opacity={0.9} /><path d={`M${-s * 40 - 8} 2V-20H${-s * 40 + 8}V2Z`} fill="#bcd3ea" opacity={0.75} /></g>; }))}
      {[0, 1, 2].map((i) => <path key={i} d={`M0 ${90 + i * 190}L0 ${190 + i * 210}L1500 ${900 + i * 120}L1300 ${620 + i * 90}Z`} fill="url(#r303)" opacity={0.55 + 0.3 * wave(t, 1, i * 0.33)} />)}
      {DUST.map((d, i) => { const q = (t * d.k + d.p) % 1; return <circle key={i} cx={d.x + q * 90} cy={d.y - q * 80} r={d.s} fill="#ffe9bd" opacity={Math.sin(q * Math.PI) * 0.6} />; })}
    </svg></AbsoluteFill>
  );
};
