import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kaleidoskop kacang botol: baji 30 darjah dicermin 12 kali; keratan bintang, lenggai berombak dan bunga ungu berputar masuk keluar. */
const HALF = Math.PI / 12, RAD = 1160;
/** Keratan rentas kacang botol: empat sayap berombak. */
const star = (r: number, b: number, n = 4) => { let d = ''; for (let i = 0; i <= 96; i++) { const a = i / 96 * TAU, k = Math.abs(Math.cos(a * n / 2)) ** 5, q = r * (0.42 + 0.58 * k) + Math.sin(a * 24) * b * k; d += `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; } return d + 'Z'; };
const S1 = star(100, 3), S2 = star(84, 2);
const Slice: React.FC<{x: number; y: number; s: number; r: number}> = ({x, y, s, r}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d={S1} fill="#0f4a2c" /><path d={S1} fill="#4fae46" transform="scale(0.96)" /><path d={S2} fill="#c9ef8a" /><circle r={34} fill="#f4fbd8" /><circle r={34} fill="none" stroke="#7cc24a" strokeWidth={3} />
    {[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M36 0H82" stroke="#6fb83f" strokeWidth={3} strokeLinecap="round" /><path d="M50 0l10 -7M50 0l10 7M64 0l9 -6M64 0l9 6" stroke="#6fb83f" strokeWidth={2} /></g>)}
    <ellipse cx={-8} rx={15} ry={20} fill="#8a4f2a" /><ellipse cx={-11} cy={-6} rx={5} ry={7} fill="#d9a06a" /><ellipse cx={14} cy={2} rx={11} ry={17} fill="#a8653a" /><ellipse cx={11} cy={-4} rx={4} ry={6} fill="#e9bd8c" />
  </g>
);
const PodL: React.FC<{x: number; y: number; r: number; s: number; w: number; c: string; d: string}> = ({x, y, r, s, w, c, d}) => { const fr = (sd: number, h: number) => { let q = ''; for (let i = 0; i <= 60; i++) { const u = i / 60, e = Math.sin(Math.PI * u) ** 0.45; q += `L${(u * 420).toFixed(1)} ${(sd * (h * e + Math.sin(u * 40 + w) * 5 * e)).toFixed(1)}`; } return `M0 0${q}Z`; }; return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d={fr(-1, 52)} fill={d} /><path d={fr(1, 52)} fill={d} /><path d={fr(-1, 40)} fill={c} /><path d={fr(1, 40)} fill={c} /><path d={fr(-1, 15)} fill="#d8f59a" /><path d={fr(1, 13)} fill="#8fd05a" /><path d="M-26 0H10" stroke="#0f4a2c" strokeWidth={9} strokeLinecap="round" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${50 + i * 38} -14v-20M${50 + i * 38} 12v20`} stroke="#0f4a2c" strokeWidth={2.4} opacity={0.5} />)}</g>; };
const Bloom: React.FC<{x: number; y: number; r: number; s: number}> = ({x, y, r, s}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 6C-66 -4 -84 -72 -40 -98C-22 -108 -8 -104 0 -94C8 -104 22 -108 40 -98C84 -72 66 -4 0 6Z" fill="#6a4fd0" /><path d="M0 2C-48 -8 -60 -62 -32 -82C-16 -90 -6 -84 0 -76C6 -84 16 -90 32 -82C60 -62 48 -8 0 2Z" fill="#a48cf4" /><path d="M0 8C-28 0 -32 -40 0 -50C32 -40 28 0 0 8Z" fill="#f6f0ff" /><path d="M0 4C-10 -8 -10 -28 0 -36C10 -28 10 -8 0 4Z" fill="#ffd45c" /></g>;
const Leaf: React.FC<{x: number; y: number; r: number; s: number; c: string}> = ({x, y, r, s, c}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 0C30 -70 130 -70 210 0C130 70 30 70 0 0Z" fill={c} /><path d="M0 0C30 70 130 70 210 0Z" fill="#06301f" opacity={0.35} /><path d="M6 0H200M50 0l34 -34M50 0l34 34M92 0l34 -34M92 0l34 34M134 0l28 -26M134 0l28 26" stroke="#c9ef8a" strokeWidth={3} opacity={0.7} /></g>;

export const F246WingedKaleido: React.FC = () => {
  const t = useT(), w = (k: number, p = 0) => wave(t, k, p);
  const tip = (a: number, r: number) => `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`;
  return (
    <AbsoluteFill style={{background: '#06301f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <clipPath id="wd"><path d={`M0 0L${tip(-0.004, RAD)}L${tip(HALF * 2 + 0.004, RAD)}Z`} /></clipPath>
          <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx={0} cy={0} r={RAD}><stop offset="0" stopColor="#f4fbd8" /><stop offset="0.16" stopColor="#7cc24a" /><stop offset="0.36" stopColor="#1f7a4a" /><stop offset="0.6" stopColor="#3a2a86" /><stop offset="0.8" stopColor="#0f5a44" /><stop offset="1" stopColor="#06231a" /></radialGradient>
          <radialGradient id="cen"><stop offset="0" stopColor="#1f8a50" /><stop offset="1" stopColor="#06301f" /></radialGradient>
          <radialGradient id="vg" cx="0.5" cy="0.5" r="0.62"><stop offset="0.55" stopColor="#021a10" stopOpacity="0" /><stop offset="1" stopColor="#021a10" stopOpacity="0.62" /></radialGradient>
          <g id="wedge" clipPath="url(#wd)">
            <rect x={0} y={-60} width={RAD} height={RAD * 0.7} fill="url(#bg)" />
            {[250, 470, 700, 940].map((r, i) => <circle key={r} r={r + w(1, i * 0.2) * 22} fill="none" stroke={['#ffd45c', '#a48cf4', '#c9ef8a', '#ffd45c'][i]} strokeWidth={6} opacity={0.6} strokeDasharray={i % 2 ? '4 16' : undefined} strokeLinecap="round" />)}
            <Leaf x={560 + w(1, 0.1) * 40} y={60} r={70 + w(1, 0.3) * 24} s={1.1} c="#1f8a50" /><Leaf x={860} y={300 + w(1, 0.6) * 30} r={-130 + w(1) * 26} s={1.35} c="#2aa060" /><Leaf x={330} y={40 + w(1, 0.4) * 18} r={24 + w(1, 0.8) * 30} s={0.66} c="#2aa060" />
            <PodL x={380 + w(1, 0.25) * 56} y={20 + w(1, 0) * 26} r={16 + w(1, 0.5) * 12} s={0.9} w={t * TAU * 3} c="#5fbf4a" d="#16603a" /><PodL x={760 + w(1, 0.7) * 46} y={-20 + w(1, 0.2) * 40} r={44 + w(1, 0.9) * 13} s={1.1} w={-t * TAU * 3} c="#7ad05a" d="#1f7a4a" />
            <Bloom x={290 + w(1, 0.5) * 26} y={96 + w(1, 0.75) * 20} r={60 + w(1, 0.2) * 40} s={0.62} /><Bloom x={640 + w(1, 0.15) * 34} y={230 + w(1, 0.4) * 34} r={-40 + w(1, 0.6) * 46} s={1.05} /><Bloom x={980 + w(1, 0.85) * 26} y={160 + w(1, 0.1) * 40} r={100 + w(1, 0.35) * 40} s={1.2} />
            <Slice x={500 + w(1, 0.6) * 30} y={128 + w(1, 0.85) * 26} s={0.72} r={t * 360} /><Slice x={238 + w(1, 0.3) * 10} y={8 + w(1, 0.05) * 10} s={0.46} r={-t * 360} /><Slice x={860 + w(1, 0.45) * 36} y={40 + w(1, 0.7) * 30} s={1} r={-t * 360} /><Slice x={1060} y={420 + w(1, 0.2) * 40} s={1.3} r={t * 360} />
            {Array.from({length: 7}, (_, i) => <circle key={i} cx={150 + i * 140 + w(1, i * 0.17) * 20} cy={(150 + i * 140) * 0.27 + w(2, i * 0.13) * 12} r={8 + (i % 3) * 4} fill={i % 2 ? '#ffd45c' : '#fff'} />)}
          </g>
        </defs>
        <g transform={`translate(960 540) rotate(${t * 60})`}>
          {Array.from({length: 6}, (_, i) => <g key={i} transform={`rotate(${i * 60})`}><use href="#wedge" /><g transform="scale(1 -1)"><use href="#wedge" /></g></g>)}
          {/* pusat: keratan besar */}
          <circle r={172} fill="#000" opacity={0.3} /><circle r={166} fill="#0b4a30" /><circle r={166} fill="url(#cen)" /><circle r={166} fill="none" stroke="#ffd45c" strokeWidth={7} />{Array.from({length: 24}, (_, i) => <circle key={i} cx={Math.cos(i / 24 * TAU) * 184} cy={Math.sin(i / 24 * TAU) * 184} r={i % 2 ? 5 : 8} fill={i % 2 ? '#fff' : '#a48cf4'} />)}
        </g>
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
