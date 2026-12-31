import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Ketuhar bata ladang: roti desa mengembang di hadapan api kayu, bara dan percikan naik. */
const CX = 1180, FY = 850;
const BR = (() => { const r = mulberry32(60); const o: {a: number; w: number; r: number; c: string}[] = []; for (let k = 0; k < 2; k++) for (let i = 0; i < 17; i++) o.push({a: -90 + ((i + 0.5) * 180) / 17, w: 1, r: k, c: ['#a8543a', '#8f4431', '#bd6a48', '#7d3a2c'][Math.floor(r() * 4)]}); return o; })();
const WALL = (() => { const r = mulberry32(61); return Array.from({length: 17 * 14}, (_, i) => ({x: (i % 17) * 128 - 60 + (Math.floor(i / 17) % 2) * 64, y: Math.floor(i / 17) * 62, c: ['#4a2a24', '#56312a', '#40241f', '#5e382d'][Math.floor(r() * 4)]})); })();
const SP = (() => { const r = mulberry32(62); return Array.from({length: 46}, () => ({x: (r() - 0.5) * 620, p: r(), k: 2 + Math.floor(r() * 3), s: 1.4 + r() * 2.6, d: r() * 60 - 30, h: 220 + r() * 260})); })();
const flame = (x: number, w: number, h: number, t: number, p: number, k: number) => {
  const a = wave(t, k, p), b = wave(t, k + 3, p * 2.3), hh = h * (1 + 0.16 * a + 0.09 * b), s = w * (0.35 * b), m = w * 0.3 * a;
  return `M${x - w} ${FY - 40}C${x - w * 1.2} ${FY - 40 - hh * 0.32} ${x - w * 0.3 + m} ${FY - 40 - hh * 0.42} ${x - w * 0.35 + m} ${FY - 40 - hh * 0.66}C${x - w * 0.2 + s} ${FY - 40 - hh * 0.82} ${x + s} ${FY - 40 - hh * 0.9} ${x + s * 1.3} ${FY - 40 - hh}C${x + w * 0.5 + s} ${FY - 40 - hh * 0.74} ${x + w * 0.2 - m} ${FY - 40 - hh * 0.55} ${x + w * 0.6 - m} ${FY - 40 - hh * 0.4}C${x + w * 1.05} ${FY - 40 - hh * 0.25} ${x + w * 1.1} ${FY - 40 - hh * 0.1} ${x + w} ${FY - 40}Z`;
};
const FL = Array.from({length: 13}, (_, i) => ({x: CX - 330 + i * 55, w: 62 + ((i * 17) % 26), h: 190 + ((i * 71) % 130) + (i > 3 && i < 9 ? 60 : 0), p: (i * 0.377) % 1, k: 4 + (i % 4)}));
const Loaf: React.FC<{x: number; y: number; s: number; t: number; ph: number; k: number}> = ({x, y, s, t, ph, k}) => {
  const g = 1 + 0.07 * (0.5 + 0.5 * wave(t, 1, ph)), op = 5 + 7 * (0.5 + 0.5 * wave(t, 1, ph));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={-10} cy={4} rx={176} ry={20} fill="#1a0b06" opacity={0.7} />
      <g transform={`scale(${1 + (g - 1) * 0.4} ${g})`}><path d="M-166 0C-190 -40 -150 -132 0 -138C150 -132 190 -40 166 0C120 14 -120 14 -166 0Z" fill="url(#crust)" /><path d="M-166 0C-190 -40 -150 -132 0 -138C-90 -120 -140 -70 -136 -6Z" fill="#3a1608" opacity={0.35} />
        {k ? <g>{[-84, -28, 28, 84].map((a, i) => <path key={i} d={`M${a - 34} ${-34 - (1 - Math.abs(a) / 110) * 22}Q${a - 6} ${-96 - (1 - Math.abs(a) / 110) * 34} ${a + 40} ${-88 - (1 - Math.abs(a) / 110) * 40}Q${a + 6 + op} ${-70 + op} ${a - 34} ${-34 - (1 - Math.abs(a) / 110) * 22}Z`} fill="#f7dba4" stroke="#8d4617" strokeWidth={4} />)}</g>
          : <g><path d={`M-118 -58C-60 -112 60 -112 118 -58C60 ${-88 + op * 1.6} -60 ${-88 + op * 1.6} -118 -58Z`} fill="#f7dba4" stroke="#8d4617" strokeWidth={4} /><path d={`M-6 -126C${-20 - op} -90 ${-20 - op} -50 -4 -22C${10 + op} -50 ${10 + op} -90 -6 -126Z`} fill="#fbe7bd" stroke="#8d4617" strokeWidth={4} /></g>}
        <path d="M-120 -78C-90 -112 -50 -126 -10 -128M60 -122C100 -112 130 -90 146 -62" stroke="#ffcf86" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.75} />
        {Array.from({length: 14}, (_, i) => <circle key={i} cx={-120 + ((i * 67) % 240)} cy={-24 - ((i * 41) % 76)} r={2 + (i % 3)} fill="#fff3dc" opacity={0.55} />)}</g></g>
  );
};

export const F460BreadOven: React.FC = () => {
  const t = useT(), fl = 1 + 0.05 * wave(t, 7) + 0.04 * wave(t, 11, 0.3);
  const arch = (r: number) => `M${CX - r} ${FY}V${FY - 180}A${r} ${r * 0.94} 0 0 1 ${CX + r} ${FY - 180}V${FY}Z`;
  return (
    <AbsoluteFill style={{background: '#2b1712'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="gl" gradientUnits="userSpaceOnUse" cx={CX} cy={FY - 130} r="980"><stop offset="0" stopColor="#ff9a3c" stopOpacity="0.75" /><stop offset="0.4" stopColor="#e2571e" stopOpacity="0.34" /><stop offset="1" stopColor="#1a0b08" stopOpacity="0" /></radialGradient>
          <radialGradient id="in" gradientUnits="userSpaceOnUse" cx={CX} cy={FY - 110} r="440"><stop offset="0" stopColor="#ffb14a" /><stop offset="0.4" stopColor="#d1501a" /><stop offset="0.8" stopColor="#5e1c0d" /><stop offset="1" stopColor="#2a0d08" /></radialGradient>
          <linearGradient id="crust" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#e9a14d" /><stop offset="0.5" stopColor="#bf6a26" /><stop offset="1" stopColor="#6f3110" /></linearGradient>
          <linearGradient id="dk"><stop offset="0" stopColor="#160a07" stopOpacity="0.9" /><stop offset="0.45" stopColor="#160a07" stopOpacity="0.55" /><stop offset="0.7" stopColor="#160a07" stopOpacity="0" /></linearGradient>
          <linearGradient id="slab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c98a5e" /><stop offset="0.16" stopColor="#7d4a34" /><stop offset="1" stopColor="#33190f" /></linearGradient>
          <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d99c5c" /><stop offset="1" stopColor="#7c4a22" /></linearGradient>
          <clipPath id="mouth"><path d={arch(400)} /></clipPath>
        </defs>
        {WALL.map((b, i) => <g key={i}><rect x={b.x} y={b.y} width={122} height={56} rx={5} fill={b.c} /><path d={`M${b.x + 4} ${b.y + 3}h114`} stroke="#8a5644" strokeWidth={2.5} opacity={0.5} /></g>)}
        <rect width={W} height={H} fill="url(#gl)" opacity={fl} /><rect width={W} height={H} fill="url(#dk)" />
        {/* gerbang bata */}
        {BR.map((b, i) => { const rr = 412 + b.r * 74; return <g key={i} transform={`translate(${CX} ${FY - 180}) scale(1 0.94) rotate(${b.a}) translate(0 ${-rr - 33})`}><path d={`M${-35 - b.r * 6} -33H${35 + b.r * 6}L${32 + b.r * 6} 33H${-32 - b.r * 6}Z`} fill={b.c} /><path d={`M${-32 - b.r * 6} 31H${32 + b.r * 6}`} stroke="#ffb067" strokeWidth={5} opacity={b.r ? 0.2 : 0.75 * fl} /></g>; })}
        {[0, 1, 2].map((i) => [-1, 1].map((d) => [0, 1].map((k) => <rect key={`${i}${d}${k}`} x={CX + d * (446 + k * 74) - 34} y={FY - 176 + i * 60} width={68} height={54} rx={4} fill={['#a8543a', '#8f4431', '#bd6a48'][(i + k) % 3]} />)))}
        <path d={arch(400)} fill="url(#in)" />
        <g clipPath="url(#mouth)">
          {Array.from({length: 6}, (_, i) => <path key={i} d={`M${CX - 420} ${FY - 480 + i * 62}Q${CX} ${FY - 560 + i * 62} ${CX + 420} ${FY - 480 + i * 62}`} stroke="#2a0d08" strokeWidth={4} fill="none" opacity={0.35} />)}
          {FL.map((f, i) => <path key={i} d={flame(f.x, f.w, f.h, t, f.p, f.k)} fill="#e8481a" opacity={0.75} />)}
          {FL.map((f, i) => <path key={i} d={flame(f.x + 8, f.w * 0.72, f.h * 0.74, t, f.p + 0.2, f.k + 1)} fill="#ff9326" opacity={0.85} />)}
          {FL.map((f, i) => <path key={i} d={flame(f.x + 2, f.w * 0.42, f.h * 0.46, t, f.p + 0.5, f.k + 2)} fill="#ffe08a" />)}
          {/* kayu api & bara */}
          {[[-300, -8], [-160, 6], [-20, -6], [130, 5], [270, -7]].map(([x, a], i) => <g key={i} transform={`translate(${CX + x} ${FY - 44}) rotate(${a})`}><rect x={-96} y={-20} width={192} height={36} rx={16} fill="#2d120a" /><path d={`M-80 -14H70`} stroke="#ff7a2a" strokeWidth={6} strokeLinecap="round" strokeDasharray="30 14 12 20" opacity={0.65 + 0.35 * wave(t, 3, i * 0.21)} /></g>)}
          {Array.from({length: 40}, (_, i) => <circle key={i} cx={CX - 380 + i * 19.5} cy={FY - 22 + ((i * 7) % 12)} r={9 + (i % 4) * 2} fill={i % 3 ? '#a82b10' : '#ff8a30'} opacity={0.65 + 0.35 * wave(t, 2 + (i % 3), i * 0.13)} />)}
          <path d={`M${CX - 420} ${FY + 6}V${FY - 14}H${CX + 420}V${FY + 6}Z`} fill="#6b2a14" />
        </g>
        <path d={arch(400)} fill="none" stroke="#1d0a06" strokeWidth={9} opacity={0.75} />
        {SP.map((s, i) => { const p = (s.p + t * s.k) % 1; return <circle key={i} cx={CX + s.x * (1 - p * 0.25) + s.d * wave(t, s.k, s.p)} cy={FY - 60 - p * s.h} r={s.s * Math.sin(Math.PI * p) * 1.3} fill="#ffd27a" />; })}
        {/* meja batu */}
        <path d={`M560 ${FY - 2}H1800L1880 ${FY + 96}H470Z`} fill="url(#slab)" /><path d={`M470 ${FY + 96}H1880V${H}H470Z`} fill="#24110b" /><path d={`M470 ${FY + 96}H1880`} stroke="#e09b62" strokeWidth={5} opacity={0.6} />
        <ellipse cx={CX} cy={FY + 30} rx={500} ry={40} fill="#ff9a3c" opacity={0.32 * fl} />
        <Loaf x={CX - 210} y={FY + 26} s={1.05} t={t} ph={0} k={1} /><Loaf x={CX + 212} y={FY + 28} s={1.02} t={t} ph={0.35} k={1} /><Loaf x={CX - 4} y={FY + 70} s={1.3} t={t} ph={0.65} k={0} />
        {/* penyodok kayu + gandum */}
        <path d={`M0 ${FY + 158}L560 ${FY + 118}C600 ${FY + 96} 690 ${FY + 90} 720 ${FY + 112}C740 ${FY + 132} 690 ${FY + 156} 610 ${FY + 156}L560 ${FY + 146}L0 ${FY + 196}Z`} fill="url(#wood)" /><path d={`M0 ${FY + 164}L570 ${FY + 126}`} stroke="#f7cf98" strokeWidth={4} opacity={0.6} />
      </svg>
    </AbsoluteFill>
  );
};
