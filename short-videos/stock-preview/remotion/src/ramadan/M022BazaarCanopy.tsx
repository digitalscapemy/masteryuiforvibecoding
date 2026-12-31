import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mendongak dari lorong pasar: jalur kain lut cahaya beralun antara dua bangunan, langit di celah tengah. */
const VX = 1010, VY = 500;
type C = {y: number; h: number; c: string; d: string; l: string; z: number; ph: number; sl: number; s: number};
const CL: C[] = [
  {y: 60, h: 120, c: '#d9573a', d: '#8e2a1c', l: '#ff9a6b', z: 0.62, ph: 0.1, sl: -30, s: 1}, {y: 236, h: 92, c: '#1fa3a0', d: '#0c5c60', l: '#7fe3d2', z: 0.6, ph: 0.45, sl: 26, s: 0},
  {y: 740, h: 104, c: '#f0b440', d: '#a86c12', l: '#ffe39a', z: 0.62, ph: 0.7, sl: -22, s: 1}, {y: 905, h: 130, c: '#c23c5c', d: '#701a34', l: '#ff8fa2', z: 0.64, ph: 0.25, sl: 34, s: 0},
  {y: -40, h: 190, c: '#f3e2c0', d: '#b18f5e', l: '#fffaf0', z: 1, ph: 0.6, sl: 60, s: 0}, {y: 930, h: 230, c: '#1b7f8c', d: '#0a454f', l: '#5cc9c8', z: 1, ph: 0.05, sl: -74, s: 1},
];
const TASS = Array.from({length: 13}, (_, i) => i / 12);

const Cloth: React.FC<{k: C; i: number; t: number}> = ({k, i, t}) => {
  const xl = VX - 960 * k.z - (k.z === 1 ? 160 : 0), xr = VX + 960 * k.z + (k.z === 1 ? 60 : 0), n = 26, sag = k.h * 0.34;
  const e = (u: number, v: number) => { const x = xl + (xr - xl) * u, b = Math.sin(Math.PI * u), am = k.h * 0.13 * (0.35 + b); return [x + 8 * b * wave(t, 1, k.ph + v * 0.3), k.y + k.sl * (u - 0.5) * 2 + sag * b * (v * 1.2 - 0.1) + k.h * v + am * Math.sin(TAU * (u * 2.4 - t * 2 + k.ph + v * 0.22)) + am * 0.4 * Math.sin(TAU * (u * 5 - t * 3 + k.ph))]; };
  const line = (v: number, u0 = 0, u1 = 1) => Array.from({length: n + 1}, (_, q) => e(u0 + (u1 - u0) * (q / n), v).map((z) => z.toFixed(1)).join(' '));
  const shape = `M${line(0).join('L')}L${line(1).reverse().join('L')}Z`;
  return (
    <g>
      <path d={shape} fill={`url(#c${i})`} opacity={0.93} />
      {k.s === 1 && [0.18, 0.5, 0.82].map((v) => <path key={v} d={`M${line(v - 0.05).join('L')}L${line(v + 0.05).reverse().join('L')}Z`} fill={k.l} opacity={0.55} />)}
      {k.s === 0 && Array.from({length: 22}, (_, q) => { const p = e((q + 0.5) / 22, 0.5), s = k.h * 0.13; return <path key={q} d={`M${p[0]} ${p[1] - s}L${p[0] + s} ${p[1]}L${p[0]} ${p[1] + s}L${p[0] - s} ${p[1]}Z`} fill={k.l} opacity={0.6} />; })}
      {/* lipatan melintang: terang/gelap ikut gelombang */}
      {Array.from({length: 34}, (_, q) => { const u = (q + 0.5) / 34, s = Math.cos(TAU * (u * 2.4 - t * 2 + k.ph + 0.1)) * 0.6 + 0.4 * Math.cos(TAU * (u * 5 - t * 3 + k.ph)), a = e(u - 0.017, 0), b = e(u + 0.017, 0), c = e(u + 0.017, 1), d = e(u - 0.017, 1); return <path key={q} d={`M${a}L${b}L${c}L${d}Z`} fill={s > 0 ? '#fff6dc' : k.d} opacity={Math.abs(s) * (s > 0 ? 0.36 : 0.44)} />; })}
      <path d={`M${line(1).join('L')}`} stroke={k.d} strokeWidth={4 * k.z} fill="none" /><path d={`M${line(0).join('L')}`} stroke={k.l} strokeWidth={4 * k.z} fill="none" />
      {TASS.map((u) => { const p = e(u, 1), sw = 5 * wave(t, 2, k.ph - u * 1.2); return <g key={u} transform={`translate(${p[0]} ${p[1]}) scale(${k.z}) rotate(${sw * 2})`}><path d="M0 0V9" stroke={k.l} strokeWidth={4} /><path d="M-6 9H6L9 34H-9Z" fill={k.l} /><path d="M-6 9H6V15H-6Z" fill={k.d} /></g>; })}
      {/* tali ke dinding */}
      {[0, 1].map((v) => <g key={v}><path d={`M${e(0, v)}L${xl - 60 * k.z} ${k.y - k.sl + k.h * v - 10}`} stroke="#5b3a22" strokeWidth={5 * k.z} /><path d={`M${e(1, v)}L${xr + 60 * k.z} ${k.y + k.sl + k.h * v - 10}`} stroke="#5b3a22" strokeWidth={5 * k.z} /></g>)}
    </g>
  );
};
const BRK = (() => { const r = mulberry32(8), o: {s: number; a: number; z: number; c: number}[] = []; for (const s of [-1, 1]) for (let i = 0; i < 130; i++) o.push({s, a: r(), z: r(), c: r()}); return o; })();
// dinding: titik pada (sisi, y 0..1, kedalaman z 0 dekat .. 1 atas bangunan)
const wall = (s: number, y: number, z: number) => { const k = 1.06 - 0.56 * z; return [VX + s * 960 * k * (s < 0 ? 1.02 : 0.96), VY + (y - 0.5) * 1500 * k]; };

export const M022BazaarCanopy: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#7cc4ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="sky" gradientUnits="userSpaceOnUse" cx="760" cy="420" r="900"><stop offset="0" stopColor="#f4fbff" /><stop offset="0.25" stopColor="#b9e2f7" /><stop offset="1" stopColor="#4a9fd6" /></radialGradient>
          {CL.map((k, i) => <linearGradient key={i} id={`c${i}`} x1="0" y1="0" x2="1" y2="0.2"><stop offset="0" stopColor={k.d} /><stop offset="0.35" stopColor={k.c} /><stop offset="0.55" stopColor={k.l} /><stop offset="0.75" stopColor={k.c} /><stop offset="1" stopColor={k.d} /></linearGradient>)}
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6e3b24" /><stop offset="1" stopColor="#d78a58" /></linearGradient><linearGradient id="wr" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#4e2a20" /><stop offset="1" stopColor="#b5683f" /></linearGradient>
          <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6d2" stopOpacity="0.62" /><stop offset="1" stopColor="#fff6d2" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sky)" />
        {[[760, 470, 1], [1180, 590, 0.8], [1330, 400, 0.6]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + 24 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`} d="M-150 20C-170 -4 -130 -20 -104 -14C-90 -44 -40 -48 -20 -24C6 -50 60 -40 66 -10C104 -20 140 0 126 20C60 30 -90 30 -150 20Z" fill="#fff" opacity={0.75} />)}
        {/* merpati melintas */}
        {[0, 1, 2].map((i) => { const u = (t + i * 0.045) % 1, x = 380 + u * 1300, y = 560 - u * 140 + i * 34, f = Math.sin(TAU * (t * 16 + i * 0.3)); return <g key={i} transform={`translate(${x} ${y}) rotate(-8)`} fill="#fff" stroke="#6c8ca3" strokeWidth={1.5}><path d="M-22 0C-8 -6 10 -6 24 0C10 6 -8 6 -22 0ZM-22 0L-38 -7L-34 7Z" /><path d={`M-4 0C-8 ${-20 * Math.abs(f) - 6} -16 ${-34 * Math.abs(f) - 6} -22 ${-40 * Math.abs(f) - 6}C0 ${-32 * Math.abs(f)} 10 ${-14} 10 0Z`} /><path d={`M-4 0C-8 ${20 * Math.abs(f) + 6} -16 ${34 * Math.abs(f) + 6} -22 ${40 * Math.abs(f) + 6}C0 ${32 * Math.abs(f)} 10 14 10 0Z`} /></g>; })}
        {/* kain jauh dahulu */}
        {CL.slice(0, 4).map((k, i) => <Cloth key={i} k={k} i={i} t={t} />)}
        {/* dinding dua sisi */}
        {[-1, 1].map((s) => <g key={s}>
          <path d={`M${wall(s, 0, 1)}L${wall(s, 1, 1)}L${wall(s, 1.2, -0.5)}L${wall(s, -0.2, -0.5)}Z`} fill={s < 0 ? 'url(#wl)' : 'url(#wr)'} />
          {BRK.filter((b) => b.s === s).map((b, i) => { const w = 0.03 + b.c * 0.03; return <path key={i} d={`M${wall(s, b.a, b.z)}L${wall(s, b.a + w, b.z)}L${wall(s, b.a + w, b.z - 0.07)}L${wall(s, b.a, b.z - 0.07)}Z`} fill={b.c > 0.5 ? '#f2b586' : '#5b2c1c'} opacity={0.26} />; })}
          {[0.12, 0.36, 0.6, 0.84].map((y, i) => <g key={y}><path d={`M${wall(s, y - 0.06, 0.28)}L${wall(s, y + 0.06, 0.28)}L${wall(s, y + 0.06, 0.66)}L${wall(s, y, 0.78)}L${wall(s, y - 0.06, 0.66)}Z`} fill="#2f7480" stroke="#f3cf9a" strokeWidth={6} strokeLinejoin="round" />{[-0.03, 0, 0.03].map((q) => <path key={q} d={`M${wall(s, y + q, 0.28)}L${wall(s, y + q, 0.68)}`} stroke="#143d46" strokeWidth={4} />)}{[0.4, 0.54].map((q) => <path key={q} d={`M${wall(s, y - 0.06, q)}L${wall(s, y + 0.06, q)}`} stroke="#143d46" strokeWidth={4} />)}<path d={`M${wall(s, y - 0.075, 0.24)}L${wall(s, y + 0.075, 0.24)}`} stroke="#f3cf9a" strokeWidth={13} opacity={0.6 + 0.4 * (i % 2)} /></g>)}
          <path d={`M${wall(s, -0.1, 1)}L${wall(s, 1.1, 1)}`} stroke="#ffe0b4" strokeWidth={9} /><path d={`M${wall(s, -0.1, 0.9)}L${wall(s, 1.1, 0.9)}`} stroke="#5b2c1c" strokeWidth={5} opacity={0.6} />
        </g>)}
        {CL.slice(4).map((k, i) => <Cloth key={i} k={k} i={i + 4} t={t} />)}
        {/* pancaran cahaya menyapu */}
        <g transform={`translate(700 -60) rotate(${10 * wave(t, 1)})`} style={{mixBlendMode: 'soft-light'}}>{[-44, -22, 2, 24, 46].map((a, i) => <path key={a} transform={`rotate(${a})`} d={`M-14 0H14L${90 + i * 8} 1400H${-90}Z`} fill="url(#ray)" opacity={0.75 + 0.25 * wave(t, 2, i * 0.2)} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
