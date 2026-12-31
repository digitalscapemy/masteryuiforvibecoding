import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Fiksyen sains: tiga robot nano merayap di dinding arteri, laser dan sedutan membersih plak kuning, lampu sian menyala. */
const R = mulberry32(149);
const RB = Array.from({length: 12}, (_, i) => ({o: (i + R() * 0.5) / 12, y: 330 + R() * 260, s: 32 + R() * 26, k: 1 + (i % 2), p: R()}));
const PLQ = Array.from({length: 40}, (_, i) => ({x: 40 + i * 48 + R() * 20, h: 26 + R() * 40, w: 40 + R() * 26, p: R()}));
const Bot: React.FC<{t: number; ph: number; c: string}> = ({t, ph, c}) => { const e = 0.5 + 0.5 * wave(t, 6, ph); return (
  <g strokeLinejoin="round">
    {[-1, 1].map((s) => [0, 1, 2].map((i) => { const q = wave(t, 10, ph + i / 3 + (s > 0 ? 0.5 : 0)), fx = s * (74 + i * 34) + q * 13, fy = 92 - Math.max(0, wave(t, 10, ph + i / 3 + (s > 0 ? 0.75 : 0.25))) * 16; return <g key={`${s}${i}`} fill="none" strokeLinecap="round"><path d={`M${s * (34 + i * 12)} 22Q${s * (86 + i * 30)} ${-8 + i * 8} ${fx} ${fy}`} stroke="#0c2233" strokeWidth={15} /><path d={`M${s * (34 + i * 12)} 22Q${s * (86 + i * 30)} ${-8 + i * 8} ${fx} ${fy}`} stroke="#9fb7c8" strokeWidth={8} /><circle cx={fx} cy={fy} r={7} fill={c} stroke="#0c2233" strokeWidth={4} /></g>; }))}
    <path d="M-86 24C-86 -44 -46 -74 0 -74C46 -74 86 -44 86 24C86 46 58 56 0 56C-58 56 -86 46 -86 24Z" fill="url(#bd)" stroke="#0c2233" strokeWidth={7} /><path d="M-64 -10C-58 -40 -36 -58 -8 -60" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.85} />
    <ellipse cy={-10} rx={44} ry={30} fill="#0a1d2b" stroke="#5d7a8f" strokeWidth={5} /><circle cx={wave(t, 2, ph) * 12} cy={-10} r={15 + 2 * e} fill={c} /><circle cx={wave(t, 2, ph) * 12 - 5} cy={-15} r={5} fill="#fff" />
    <path d={`M0 -74V-104`} stroke="#0c2233" strokeWidth={7} /><circle cy={-110} r={11} fill={c} stroke="#0c2233" strokeWidth={5} opacity={0.5 + 0.5 * e} /><path d="M-66 36H66" stroke="#5d7a8f" strokeWidth={6} strokeDasharray="12 9" />
  </g>); };
export const D149NanoCleaners: React.FC = () => {
  const t = useT(), WW = 1920;
  const fy = (x: number) => 800 + 22 * Math.sin((x / WW) * TAU * 2), ang = (x: number) => (Math.atan(22 * 2 * (TAU / WW) * Math.cos((x / WW) * TAU * 2)) * 180) / Math.PI;
  const X = (i: number) => (((i / 3 + t / 3) % 1) * (WW + 480)) - 240;
  const clean = (x: number) => { let m = 1; for (let i = 0; i < 3; i++) { const d = (((X(i) + 150 - x) % ((WW + 480) / 1)) + WW + 480) % (WW + 480), seg = (WW + 480) / 3; if (d < seg) m = Math.min(1, Math.max(0, (d - 90) / (seg - 170))); } return m; };
  const wall = (dy: number) => { let d = ''; for (let x = -20; x <= W + 20; x += 24) d += `${x < 0 ? 'M' : 'L'}${x} ${(fy(x) + dy).toFixed(1)}`; return d; };
  return (
    <AbsoluteFill style={{background: '#3a0717'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4d0a1f" /><stop offset="0.35" stopColor="#a11f3a" /><stop offset="0.62" stopColor="#7c142f" /><stop offset="1" stopColor="#350615" /></linearGradient>
          <linearGradient id="wl" x1="0" y1="760" x2="0" y2="1080" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#f08a8a" /><stop offset="0.2" stopColor="#c94a5c" /><stop offset="1" stopColor="#5d1029" /></linearGradient>
          <linearGradient id="bd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4fbff" /><stop offset="0.5" stopColor="#a9c1d1" /><stop offset="1" stopColor="#4e6a7e" /></linearGradient>
          <radialGradient id="gw"><stop offset="0" stopColor="#4df0ff" stopOpacity="0.6" /><stop offset="1" stopColor="#4df0ff" stopOpacity="0" /></radialGradient>
          <radialGradient id="rb" cx="0.4" cy="0.32"><stop offset="0" stopColor="#ff8d7e" /><stop offset="0.6" stopColor="#dd3346" /><stop offset="1" stopColor="#8e1230" /></radialGradient>
          <radialGradient id="pq" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff0ac" /><stop offset="0.6" stopColor="#f0c04f" /><stop offset="1" stopColor="#b97e22" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-20 ${260 + i * 100}Q480 ${230 + i * 100 + 26 * wave(t, 1, i * 0.2)} 960 ${262 + i * 100}T1940 ${255 + i * 100}`} stroke="#ff9a90" strokeWidth={3} strokeDasharray="60 130" strokeDashoffset={-190 * (8 + i) * t} opacity={0.28} fill="none" />)}
        <path d={`M-20 -20V120${Array.from({length: 82}, (_, i) => `L${-20 + i * 24} ${(118 - 20 * Math.sin(((-20 + i * 24) / WW) * TAU * 2)).toFixed(1)}`).join('')}V-20Z`} fill="#8c2239" stroke="#e57480" strokeWidth={8} />
        {RB.map((c, i) => { const x = ((c.o + t * c.k) % 1) * (W + 200) - 100; return <g key={i} transform={`translate(${x} ${c.y + wave(t, 1, c.p) * 18}) rotate(${c.p * 90 + 360 * t})`}><ellipse rx={c.s} ry={c.s * 0.66} fill="url(#rb)" /><ellipse rx={c.s * 0.48} ry={c.s * 0.26} fill="#8e1230" opacity={0.7} /></g>; })}
        <path d={`${wall(-4)}V1100H-20Z`} fill="url(#wl)" /><path d={wall(-4)} stroke="#ffc0b6" strokeWidth={9} fill="none" />
        {Array.from({length: 20}, (_, i) => { const x = 48 + i * 96, y = fy(x) + 46; return <g key={i} transform={`translate(${x} ${y}) rotate(${ang(x)})`}><path d="M-42 -30Q0 -38 42 -30L38 22Q0 30 -38 22Z" fill="#df6c78" opacity={0.7} /><ellipse cy={-4} rx={14} ry={8} fill="#96283f" /></g>; })}
        {/* plak: hilang di belakang robot, tumbuh semula perlahan */}
        {PLQ.map((p, i) => { const m = clean(p.x), h = p.h * m; return m < 0.03 ? null : <g key={i} transform={`translate(${p.x} ${fy(p.x) - 2}) scale(${0.6 + 0.4 * m} ${m})`}><path d={`M${-p.w} 6C${-p.w} ${-p.h * 0.9} ${-p.w * 0.4} ${-p.h * 1.25} 0 ${-p.h * 1.1}C${p.w * 0.5} ${-p.h * 1.3} ${p.w} ${-p.h * 0.7} ${p.w} 6Z`} fill="url(#pq)" stroke="#94601a" strokeWidth={3} /><circle cx={-p.w * 0.3} cy={-p.h * 0.55} r={5} fill="#fff6cf" opacity={h > 0 ? 0.8 : 0} /></g>; })}
        {[0, 1, 2].map((i) => { const x = X(i), y = fy(x) - 92, L = x + 178, ly = fy(L) - 24, f = 0.65 + 0.35 * wave(t, 24); return <g key={i}>
          <circle cx={x} cy={y} r={210} fill="url(#gw)" opacity={0.42} /><path d={`M${x + 66} ${y - 6}L${L - 12} ${ly - 22}L${L + 34} ${ly + 20}Z`} fill="#4df0ff" opacity={0.2 * f} /><path d={`M${x + 70} ${y - 4}L${L + 10} ${ly}`} stroke="#dffcff" strokeWidth={5} opacity={f} /><circle cx={L + 10} cy={ly} r={32 * f} fill="url(#gw)" /><circle cx={L + 10} cy={ly} r={9} fill="#fff" />
          {Array.from({length: 7}, (_, k) => { const u = (k / 7 + t * 12) % 1, sx = L + 10 + (x + 60 - L - 10) * u, sy = ly - Math.sin(Math.PI * u) * (56 + (k % 3) * 18) + (y - 10 - ly) * u; return <circle key={k} cx={sx} cy={sy} r={8 * (1 - u) + 2} fill="#ffd968" />; })}
          <g transform={`translate(${x} ${y + 4 + 3 * wave(t, 10)}) rotate(${ang(x)})`}><path d="M58 -20L92 -14L92 6L62 8Z" fill="#5d7a8f" stroke="#0c2233" strokeWidth={6} /><Bot t={t} ph={0} c="#4df0ff" /></g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
