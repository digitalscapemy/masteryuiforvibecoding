import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];

/** Piring terbang comel mengangkat digit 2028 dari ladang dengan pancaran cahaya. */
export const N0795SaucerBeam: React.FC = () => {
  const t = useT();
  const T = md(t + 0.2), up = ss(0.02, 0.26, T) * (1 - ss(0.66, 0.9, T)), bm = 0.72 + 0.28 * up, sy = 168 + wave(t, 2) * 14, tl = wave(t, 1) * 3;
  const C = ['#ff8fc0', '#ffd34a', '#7fe8ff', '#ff9f5a'];
  return (
    <AbsoluteFill style={{background: '#2a1a5e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d6ff6a" stopOpacity="0.95" /><stop offset="1" stopColor="#b4f23c" stopOpacity="0.3" /></linearGradient></defs><rect width={W} height={H} fill="#2a1a5e" /><path d="M0 0H1920V360Q960 560 0 360Z" fill="#351f74" />{Array.from({length: 54}, (_, i) => <path key={i} d="M0 -9L2.6 -2.6L9 0L2.6 2.6L0 9L-2.6 2.6L-9 0L-2.6 -2.6Z" fill="#fff2b8" transform={`translate(${(i * 373) % 1920} ${(i * 197) % 640}) scale(${(0.7 + (i % 4) * 0.25) * (1 + 0.3 * wave(t, 3, i * 0.21))})`} />)}<circle cx={220} cy={190} r={96} fill="#fff2b8" /><circle cx={258} cy={166} r={84} fill="#351f74" />
<path d="M0 780Q480 690 960 770T1920 740V1080H0Z" fill="#4a2f8f" /><path d="M0 850Q480 800 960 850T1920 830V1080H0Z" fill="#3a8a4a" />{Array.from({length: 17}, (_, i) => <path key={i} d={`M960 820L${(i - 8) * 290 + 890} 1090h130Z`} fill="#4fa85a" opacity={0.75} />)}
<path d={`M790 ${sy + 70}L${960 - 940 * bm} 940Q960 1010 ${960 + 940 * bm} 940L1130 ${sy + 70}Z`} fill="url(#b)" opacity={0.5 + 0.35 * up + 0.05 * wave(t, 10)} />{[0, 1, 2, 3, 4].map((i) => { const u = md(1 - t * 3 + i * 0.2), y = sy + 80 + u * (860 - sy), w = 170 + u * (940 * bm - 170); return <path key={i} d={`M${960 - w} ${y}Q960 ${y + 20 + u * 46} ${960 + w} ${y}`} stroke="#f2ffc0" strokeWidth={7} fill="none" opacity={Math.sin(Math.PI * u) * 0.65} />; })}
{YR.map((d, n) => { const k = ss(0, 1, cl(up * 1.3 - n * 0.1)), y = 690 - k * 250 + k * wave(t, 3, n * 0.25) * 12, x = 308 + n * 344; return <g key={n}><ellipse cx={x + 136} cy={964} rx={130 - k * 40} ry={15} fill="#1c4a2a" opacity={0.5 - k * 0.25} /><g transform={`translate(${x + 136} ${y + 130}) rotate(${k * wave(t, 2, n * 0.3) * 6}) translate(-136 -130) scale(2.7 1.65)`} fillRule="evenodd"><path d={BF[d]} fill="#1a1040" transform="translate(4 6)" /><path d={BF[d]} fill={C[n]} /><path d="M10 26Q12 12 30 10H66" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.75} /></g></g>; })}
<g transform={`translate(960 ${sy}) rotate(${tl})`}><path d="M-150 10Q-150 -128 0 -132T150 10Z" fill="#9ff0ff" opacity={0.85} /><path d="M-108 -30Q-96 -92 -40 -104" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" /><circle cy={-26} r={46} fill="#8ee04a" /><circle cx={-16} cy={-32} r={11} fill="#1a1040" /><circle cx={18} cy={-32} r={11} fill="#1a1040" /><circle cx={-13} cy={-36} r={4} fill="#fff" /><circle cx={21} cy={-36} r={4} fill="#fff" /><path d="M-13 -10Q0 2 13 -10" stroke="#1a1040" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M-20 -68Q-34 -96 -28 -104M20 -68Q34 -96 28 -104" stroke="#8ee04a" strokeWidth={6} fill="none" /><path d="M-330 32Q-250 -28 0 -28T330 32Q240 86 0 88T-330 32Z" fill="#c9b8ff" /><path d="M-330 32Q0 66 330 32Q240 86 0 88T-330 32Z" fill="#8a72d8" /><ellipse cy={80} rx={150} ry={20} fill="#eaffae" />{[-3, -2, -1, 0, 1, 2, 3].map((i) => <circle key={i} cx={i * 84} cy={26 - Math.abs(i) * 4 + 12} r={15} fill={wave(t, 5, i / 7) > 0 ? '#ffe34a' : '#ff6fa8'} />)}</g>
{Array.from({length: 44}, (_, i) => <path key={i} d={`M${i * 46 - 10} 1090q${wave(t, 2, i * 0.13) * 8} -50 ${-16 + wave(t, 2, i * 0.13) * 18} -84M${i * 46 - 10} 1090q${6 + wave(t, 2, i * 0.13) * 8} -60 ${14 + wave(t, 2, i * 0.13) * 20} -100`} stroke={i % 2 ? '#2a6e3a' : '#65c46a'} strokeWidth={9} strokeLinecap="round" fill="none" />)}
      </svg>
    </AbsoluteFill>
  );
};
