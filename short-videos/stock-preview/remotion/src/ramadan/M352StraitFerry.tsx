import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Feri kota merentas selat waktu iftar: gouache berlapis, ombak bergerak, camar mengiringi. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r0 = mulberry32(52);
const STROKES = N(150, () => ({x: r0() * W, y: r0() * 520, w: 120 + r0() * 380, h: 5 + r0() * 16, c: Math.floor(r0() * 4), o: 0.12 + r0() * 0.2, p: r0()}));
const TOWN = N(46, (i) => ({x: i * 43 + r0() * 14, w: 34 + r0() * 34, h: 26 + r0() * 74, c: ['#6d4a72', '#7d5578', '#8b5f78', '#5c4069'][i % 4], win: r0(), roof: r0() > 0.4}));
const DABS = N(230, () => { const d = r0(); return {x: r0(), y: 690 + d * d * 390, w: 30 + d * 120, h: 3 + d * 9, c: Math.floor(r0() * 5), k: r0(), d}; });
const swell = (x: number, t: number, L: number, k: number, a: number) => Math.sin(TAU * (x / L + k * t)) * a;
const sea = (y: number, t: number, L: number, k: number, a: number) => `M0 ${H}` + N(41, (i) => `L${i * 48} ${(y + swell(i * 48, t, L, k, a) + swell(i * 48, t, L / 2.3, k + 1, a * 0.35)).toFixed(1)}`).join('') + `V${H}Z`;

const Gull: React.FC<{x: number; y: number; s: number; f: number; tilt: number}> = ({x, y, s, f, tilt}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt})`}>
    <path d={`M4 -4C-16 ${-24 - f * 30} -44 ${-30 - f * 52} -92 ${-8 - f * 62}C-58 ${-8 - f * 30} -26 ${4 - f * 8} -6 8Z`} fill="#c9bccb" />
    <path d="M-52 6C-20 -14 24 -14 50 -2L66 2L50 6C26 16 -14 18 -40 12L-66 18Z" fill="#fff6ea" />
    <path d={`M-10 -2C2 ${-26 - f * 34} 30 ${-36 - f * 60} 92 ${-14 - f * 72}C66 ${-8 - f * 34} 36 ${4 - f * 10} 22 6Z`} fill="#fdf1e4" /><path d={`M62 ${-22 - f * 60}L92 ${-14 - f * 72}L70 ${-10 - f * 46}Z`} fill="#4a3f55" />
    <circle cx={46} cy={-2} r={2.6} fill="#2c2236" /><path d="M56 -1L74 4L56 6Z" fill="#f0a03c" />
  </g>
);
export const M352StraitFerry: React.FC = () => {
  const t = useT(), heave = wave(t, 2) * 7, roll = wave(t, 2, 0.2) * 1.1;
  const SKY = ['#f3a37a', '#c9708a', '#ffd0a0', '#8a5b9a'];
  return (
    <AbsoluteFill style={{background: '#7a5b93'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4b4a86" /><stop offset="0.45" stopColor="#a5678f" /><stop offset="0.8" stopColor="#f29a78" /><stop offset="1" stopColor="#ffd6a0" /></linearGradient>
          <linearGradient id="se" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d98a86" /><stop offset="0.25" stopColor="#6d5c94" /><stop offset="1" stopColor="#243060" /></linearGradient>
          <linearGradient id="hull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4e2" /><stop offset="1" stopColor="#d9b9b4" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffe3a6" stopOpacity="0.8" /><stop offset="1" stopColor="#ffd08a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={690} fill="url(#sk)" />
        {STROKES.map((s, i) => <path key={i} d={`M${s.x - s.w / 2} ${s.y}q${s.w / 2} ${-s.h} ${s.w} 0q${-s.w / 2} ${s.h * 1.2} ${-s.w} 0Z`} transform={`translate(${wave(t, 1, s.p) * 14} 0)`} fill={SKY[Math.min(3, Math.max(0, Math.floor((520 - s.y) / 150) + (s.c % 2)))]} opacity={s.o} />)}
        <path transform="translate(330 170) rotate(-28) scale(0.78)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#fff0cf" />
        {/* tebing jauh */}
        <path d="M0 620C200 560 380 590 560 602C820 560 1040 530 1250 566C1500 540 1720 580 1920 556V700H0Z" fill="#7c5580" />
        {TOWN.map((b, i) => { const y = 640 - Math.sin((b.x / W) * Math.PI) * 40; return <g key={i}><rect x={b.x} y={y - b.h} width={b.w} height={b.h + 60} fill={b.c} />{b.roof && <path d={`M${b.x - 4} ${y - b.h}L${b.x + b.w / 2} ${y - b.h - 16}L${b.x + b.w + 4} ${y - b.h}Z`} fill="#a4605f" />}{N(3, (k) => <rect key={k} x={b.x + 7 + k * 10} y={y - b.h + 10 + (k % 2) * 14} width={5} height={8} fill="#ffd58c" opacity={0.4 + 0.5 * wave(t, 1 + (i % 2), b.win + k * 0.2)} />)}</g>; })}
        <g fill="#54386a">{[[1290, 1.0], [560, 0.62]].map(([x, s], q) => <g key={q} transform={`translate(${x} 600) scale(${s})`}>
          <path d="M-150 60V-20H-120C-120 -60 -92 -78 -70 -84C-56 -140 -28 -158 0 -172C28 -158 56 -140 70 -84C92 -78 120 -60 120 -20H150V60Z" /><path d="M-3 -172h6v-26h-6z" /><path transform="translate(0 -210) scale(0.13) rotate(-90)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" />
          {[-190, -140, 140, 190].map((m, i) => <path key={m} d={`M${m - 8} 60V${i % 3 ? -170 : -140}h-5v-10h5L${m} ${i % 3 ? -240 : -210}L${m + 8} ${i % 3 ? -180 : -150}h5v10h-5V60Z`} />)}{N(9, (i) => <path key={i} d={`M${-100 + i * 25} 40v-26a7 7 0 0 1 14 0v26z`} fill="#ffcf86" opacity={0.85} />)}</g>)}</g>
        <rect y={660} width={W} height={420} fill="url(#se)" />
        <path d={sea(690, t, 640, 1, 4)} fill="#b8788f" opacity={0.5} /><path d={sea(740, t, 960, -1, 8)} fill="#7a6299" opacity={0.7} />
        {DABS.filter((d) => d.y < 860).map((d, i) => <path key={i} transform={`translate(${((d.x + (d.k > 0.5 ? t : -t) + 1) % 1) * (W + 300) - 150} ${d.y + wave(t, 2, d.k) * 4})`} d={`M${-d.w} 0Q0 ${-d.h * 2} ${d.w} 0Q0 ${d.h} ${-d.w} 0Z`} fill={['#ffc79a', '#f29b8a', '#8f77ab', '#55518d', '#ffe0b0'][d.c]} opacity={0.5} />)}
        {/* feri */}
        <g transform={`translate(1130 ${806 + heave}) rotate(${roll})`}>
          <ellipse cx={0} cy={-120} rx={640} ry={260} fill="url(#gl)" opacity={0.5} />
          <path d="M-560 -60L-500 60H480L590 -76Q560 -84 540 -70L-540 -70Q-556 -70 -560 -60Z" fill="url(#hull)" /><path d="M-522 16L-500 60H480L516 16Z" fill="#b5423f" /><path d="M-546 -34H556" stroke="#2f4a7a" strokeWidth={9} />
          <path d="M-460 -70V-160H450L480 -70Z" fill="#fff1dc" /><path d="M-470 -160H468V-172H-470Z" fill="#d6a58f" />
          {N(17, (i) => <g key={i}><rect x={-436 + i * 51} y={-144} width={36} height={46} rx={7} fill="#5a3d5f" /><rect x={-433 + i * 51} y={-141} width={30} height={40} rx={5} fill="#ffcc74" opacity={0.72 + 0.28 * wave(t, 1 + (i % 3), i * 0.23)} /></g>)}
          <path d="M-360 -172V-246H330L352 -172Z" fill="#fae6d2" /><path d="M-380 -246H350V-258H-380Z" fill="#c98f86" />{N(12, (i) => <rect key={i} x={-336 + i * 54} y={-232} width={38} height={36} rx={5} fill="#ffd98f" stroke="#5a3d5f" strokeWidth={4} />)}
          <path d="M150 -258V-316H270L290 -258Z" fill="#fff1dc" /><path d="M168 -304h30v30h-30zM206 -304h30v30h-30zM244 -304h20l8 30h-28z" fill="#4d4a7c" />
          <path d="M-80 -258L-70 -372H20L30 -258Z" fill="#e8a13d" /><path d="M-72 -352H22L20 -372H-70Z" fill="#2c2746" /><g transform="translate(-24 -304) scale(0.24) rotate(-20)"><path d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#fff4dc" /></g>
          {N(9, (i) => { const u = (t * 2 + i / 9) % 1; return <ellipse key={i} cx={-26 - u * 330} cy={-388 - u * 70 + Math.sin(u * 9 + i) * 10} rx={18 + u * 66} ry={12 + u * 34} fill="#e9c1bd" opacity={0.5 * Math.sin(u * Math.PI)} />; })}
          <path d="M-520 -74V-300M-520 -300L-380 -258M350 -258L540 -78M-520 -300L-70 -372" stroke="#5a4668" strokeWidth={3} />
          {N(24, (i) => { const u = i / 23, x = u < 0.5 ? -520 + u * 2 * 450 : -70 + (u - 0.5) * 2 * 610, y = (u < 0.5 ? -300 - u * 2 * 72 : -372 + (u - 0.5) * 2 * 294) + Math.sin((u * 2 % 1) * Math.PI) * 26; return <g key={i}><circle cx={x} cy={y} r={12} fill="#ffe2a0" opacity={0.3} /><circle cx={x} cy={y} r={5} fill={i % 2 ? '#fff5d0' : '#ff9d6b'} opacity={0.6 + 0.4 * wave(t, 3, -i / 6)} /></g>; })}
          <path d="M-540 -70v-22h1090M-500 -92v22M-480 -92v22M500 -92v22M530 -92v22" stroke="#fff4e2" strokeWidth={4} fill="none" />
          {[-300, -120, 120, 300].map((x) => <g key={x} transform={`translate(${x} -44)`}><circle r={17} fill="none" stroke="#f26d4f" strokeWidth={9} /><path d="M-17 0h7M10 0h7M0 -17v7M0 10v7" stroke="#fff" strokeWidth={8} /></g>)}
        </g>
        <path d={sea(858, t, 960, -2, 13)} fill="#4f4c8a" /><path d={sea(866, t, 960, -2, 13)} fill="#474683" />
        {N(26, (i) => { const u = (t * 3 + i / 26) % 1; return <ellipse key={i} cx={1650 - u * 1250} cy={858 + Math.sin(i * 2.3) * 10 + u * 12} rx={14 + u * 44} ry={7 - u * 2} fill="#fff1e0" opacity={0.7 * (1 - u) * Math.min(1, u * 10)} />; })}
        <path d={sea(930, t, 1920, 2, 16)} fill="#37397a" /><path d={sea(1000, t, 960, -1, 15)} fill="#272d64" />
        {DABS.filter((d) => d.y >= 860).map((d, i) => <path key={i} transform={`translate(${((d.x + (d.k > 0.5 ? t : -t) + 1) % 1) * (W + 400) - 200} ${d.y + wave(t, 2, d.k) * 9})`} d={`M${-d.w} 0Q0 ${-d.h * 2} ${d.w} 0Q0 ${d.h * 0.6} ${-d.w} 0Z`} fill={['#e89a90', '#6f6aa8', '#8f77ab', '#4a4a8c', '#f6b99a'][d.c]} opacity={0.42} />)}
        {[[420, 470, 0.95, 5, 0.1], [650, 560, 0.62, 6, 0.5], [250, 640, 0.55, 5, 0.75], [800, 400, 0.5, 6, 0.3], [1560, 330, 0.6, 5, 0.9]].map(([x, y, s, k, p], i) => <Gull key={i} x={x + wave(t, 1, p) * 46} y={y + wave(t, 2, p) * 18} s={s} f={0.35 + 0.65 * wave(t, k, p)} tilt={wave(t, 1, p + 0.2) * 7} />)}
      </svg>
    </AbsoluteFill>
  );
};
