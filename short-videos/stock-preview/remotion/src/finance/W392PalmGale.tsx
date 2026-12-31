import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Siluet duotone: pokok palma melentur kuat dalam taufan, pelepah berkibar ke satu arah, hujan mendatar dan ombak melanggar tembok. */
const N = '#0b1a4a', L = '#c8f53c', M = '#6fae3f', D = '#2c5a5a', r = mulberry32(392);
const RAIN = Array.from({length: 130}, () => ({x: r() * W, y: r() * H, p: r(), k: 3 + Math.floor(r() * 3), l: 90 + r() * 210, w: 2 + r() * 4}));
const DEB = Array.from({length: 18}, () => ({y: 160 + r() * 640, p: r(), k: 2 + Math.floor(r() * 2), s: 10 + r() * 17, j: r()}));
const PT: [number, number, number, number, string][] = [[520, 900, 0.62, 0.3, D], [880, 890, 0.7, 0.62, D], [1260, 896, 0.58, 0.1, D], [330, 960, 1.05, 0, N], [760, 990, 1.3, 0.44, N]];
const Palm: React.FC<{x: number; y: number; s: number; p: number; c: string; t: number}> = ({x, y, s, p, c, t}) => {
  const g = 0.72 + 0.2 * wave(t, 2, p) + 0.09 * wave(t, 5, p * 2), n = 15; let px = 0, py = 0; const pts = [[0, 0]]; for (let i = 1; i <= n; i++) { const a = (i / n) ** 1.3 * g * 1.22; px += Math.sin(a) * 36; py -= Math.cos(a) * 36; pts.push([px, py]); }
  return <g transform={`translate(${x} ${y}) scale(${s})`} stroke={c} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M-54 10C-20 -10 24 -10 60 10Z" fill={c} />{pts.slice(1).map(([a, b], i) => <path key={i} d={`M${pts[i][0]} ${pts[i][1]}L${a} ${b}`} strokeWidth={31 - i * 1.15} />)}
    <g transform={`translate(${px} ${py})`}><circle cx={6} cy={10} r={13} fill={c} /><circle cx={24} cy={16} r={12} fill={c} />{Array.from({length: 11}, (_, i) => { const base = -64 + i * 13.5, fl = 8 * wave(t, 6, i * 0.13 + p) + 5 * wave(t, 11, i * 0.21), a = base * 0.62 + 14 + fl, Ln = 215 - Math.abs(i - 5) * 9, dr = 34 + 14 * wave(t, 7, i * 0.17 + p); return <g key={i} transform={`rotate(${a})`}><path d={`M0 0Q${Ln * 0.5} ${-26} ${Ln} ${dr}`} strokeWidth={8} />{Array.from({length: 13}, (_, k) => { const u = 0.14 + k * 0.066, X = Ln * u * (1 + 0 * u), Y = 2 * u * (1 - u) * -26 + u * u * dr, q = 58 * Math.sin(Math.min(1, u * 1.25) * Math.PI) + 14, w = 7 * wave(t, 9, k * 0.09 + i * 0.2); return <path key={k} d={`M${X} ${Y}q${q * 0.6} ${10 + w * 0.5} ${q} ${26 + w}`} strokeWidth={6} />; })}</g>; })}</g></g>;
};
export const W392PalmGale: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: L}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="b392" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fbf3a" /><stop offset=".55" stopColor={L} /><stop offset="1" stopColor="#e6ff8a" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#b392)" />
      {/* jalur awan ditiup */}{Array.from({length: 13}, (_, i) => { const x = ((t * (1 + (i % 2)) + i * 0.29) % 1) * (W + 1700) - 850, y = 30 + i * 42; return <path key={i} d={`M${x - 700} ${y}C${x - 300} ${y - 40} ${x + 200} ${y - 24} ${x + 700} ${y + 12}C${x + 240} ${y + 24} ${x - 260} ${y + 26} ${x - 700} ${y}Z`} fill={i < 4 ? N : M} opacity={i < 4 ? 0.62 - i * 0.1 : 0.36} />; })}
      {/* bangunan jauh */}{[[1330, 250, 90], [1440, 330, 80], [1540, 210, 110], [1670, 380, 84], [1770, 290, 100], [1130, 180, 90]].map(([x, h, w], i) => <g key={i}><rect x={x} y={860 - h} width={w} height={h + 40} fill={M} />{[0, 1, 2, 3].map((k) => <rect key={k} x={x + 14} y={884 - h + k * 42} width={w - 28} height={13} fill={L} opacity={k * 42 < h - 60 ? 0.6 : 0} />)}</g>)}
      {/* laut bergelora */}{[0, 1].map((k) => <path key={k} d={`M-200 1100L${Array.from({length: 57}, (_, i) => { const x = -200 + i * 41; return `${x} ${(836 + k * 40 - 30 * Math.abs(Math.sin(((x / 330 - t * (k ? 2 : 1) * 1) * TAU) / 2 + k)) ** 0.7).toFixed(1)}`; }).join('L')}L2100 1100Z`} fill={k ? D : M} />)}
      {/* percikan pada tembok */}{[0, 1, 2].map((j) => { const q = (t * 3 + j / 3) % 1; return <g key={j}>{Array.from({length: 13}, (_, i) => { const a = -1.9 + i * 0.12; return <circle key={i} cx={1420 + j * 190 + Math.cos(a) * -240 * q + q * 170} cy={880 + Math.sin(a) * 270 * q + 260 * q * q} r={(15 - (i % 4) * 2.6) * (1 - q)} fill="#f4ffc9" opacity={1 - q} />; })}</g>; })}
      <path d="M1180 900H1940V960H1180Z" fill={N} />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${1200 + i * 62} 900V872H${1230 + i * 62}V900Z`} fill={N} />)}
      {PT.slice(0, 3).map(([x, y, s, p, c], i) => <Palm key={i} x={x} y={y} s={s} p={p} c={c} t={t} />)}
      <path d="M-20 920C240 890 460 920 700 936S1080 970 1200 950S1700 950 1940 944V1100H-20Z" fill={N} />
      {PT.slice(3).map(([x, y, s, p, c], i) => <Palm key={i} x={x} y={y} s={s} p={p} c={c} t={t} />)}
      <path d="M-20 1010C300 980 700 1000 1000 1020S1600 1000 1940 1010V1100H-20Z" fill="#060f30" />
      {/* papan tanda kosong bergegar */}<g transform={`translate(1500 1000) rotate(${9 + 4 * wave(t, 9)})`}><path d="M-9 0V-150H9V0Z" fill="#060f30" /><path d="M-74 -230H74L92 -190L74 -150H-74Z" fill="#060f30" /><path d="M-56 -200H50M-56 -180H20" stroke={L} strokeWidth={9} strokeLinecap="round" /></g>
      {Array.from({length: 48}, (_, i) => { const x = i * 41, h = 36 + ((i * 47) % 50), b = 40 + 13 * wave(t, 7, i * 0.09); return <path key={i} d={`M${x - 7} 1090Q${x + b * 0.3} ${1060 - h * 0.4} ${x + b} ${1058 - h}Q${x + b * 0.5 + 6} ${1062 - h * 0.3} ${x + 7} 1090Z`} fill="#060f30" />; })}
      {DEB.map((d, i) => { const q = (t * d.k + d.p) % 1; return <path key={i} transform={`translate(${-80 + q * (W + 160)} ${d.y + 60 * Math.sin(TAU * q * 2 + d.j * 6)}) rotate(${q * 1080})`} d={i % 3 ? `M${-d.s} 0Q0 ${-d.s} ${d.s} 0Q0 ${d.s * 0.7} ${-d.s} 0Z` : `M${-d.s} ${-d.s * 0.7}H${d.s}V${d.s * 0.7}H${-d.s}Z`} fill={i % 2 ? N : '#f4ffc9'} />; })}
      {RAIN.map((d, i) => { const q = (t * d.k * 2 + d.p) % 1, x = -300 + q * (W + 600), y = d.y + q * 260 - 130; return <path key={i} d={`M${x} ${y}l${d.l} ${d.l * 0.115}`} stroke={i % 4 ? '#f4ffc9' : N} strokeWidth={d.w} strokeLinecap="round" opacity={0.42} />; })}
    </svg></AbsoluteFill>
  );
};
