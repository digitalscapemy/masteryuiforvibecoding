import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Linocut dua warna: bongkah batu dalam sangkar dawai, arus diukir melalui celah batu. */
const K = '#1f1712', P = '#f3e6cd', O = '#c4622d', r = mulberry32(61);
const RK = R(5, (j) => R(Math.floor(12.3 - j * 1.62), (i) => { const w = 108, x = 420 + j * 54 + i * w + (r() - 0.5) * 12, y = 900 - j * 92 + (r() - 0.5) * 8, n = 9; return {x, y, p: R(n, (k) => { const a = (k / n) * TAU; return [Math.cos(a) * (46 + r() * 12), Math.sin(a) * (38 + r() * 11)]; }), a: r() * 50 - 25, c: r(), l: r()}; })).flat();
export const G0616GabionCheck: React.FC = () => {
  const t = useT();
  return (
    <Sv bg={P}>
      <rect width={W} height={H} fill={P} />
      {R(70, (i) => <path key={i} d={`M${(i * 277) % W} ${40 + ((i * 61) % 380)}q${30 + (i % 5) * 12} ${(i % 3) * 5 - 5} ${60 + (i % 5) * 24} 0`} stroke={O} strokeWidth={3.4} fill="none" opacity={0.28} />)}
      {/* lereng alur */}
      <path d="M-10 420C160 440 260 560 330 700L420 1090H-10Z" fill={K} /><path d="M1930 380C1800 420 1730 520 1690 660L1640 1090H1930Z" fill={K} />
      {R(26, (i) => { const k = i / 26; return <path key={i} d={`M${20 + k * 210} ${500 + k * 120 + (i % 3) * 20}q${34} ${80} ${40 + k * 60} ${300 - k * 90}`} stroke={i % 3 ? P : O} strokeWidth={4 + (i % 3) * 1.5} fill="none" strokeLinecap="round" />; })}{R(18, (i) => { const k = i / 18; return <path key={i} d={`M${1900 - k * 150} ${470 + k * 130}q-20 90 ${-30 - k * 20} ${330 - k * 60}`} stroke={i % 3 ? P : O} strokeWidth={5} fill="none" strokeLinecap="round" />; })}
      {[[70, 430, 1.1], [210, 500, 0.8], [1800, 410, 1], [1890, 390, 1.3]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{[-50, -28, -8, 14, 36, 56].map((a, k) => <path key={k} transform={`rotate(${a + 4 * wave(t, 2, i * 0.2 + k * 0.1)})`} d="M-7 0Q-10 -70 0 -130Q10 -70 7 0Z" fill={k % 2 ? O : K} />)}</g>)}
      {/* kolam mendap belakang (kiri) */}
      <path d={wl(290, 760, 30, (x) => 560 + 5 * Math.sin(TAU * (x / 157 - 2 * t))) + 'L760 950H400Z'} fill={O} />{R(9, (i) => <path key={i} d={wl(310 + i * 13, 720, 24, (x) => 584 + i * 36 + 6 * Math.sin(TAU * (x / 137 - (2 + (i % 2)) * t + i * 0.2)))} stroke={i % 3 === 2 ? K : P} strokeWidth={6} strokeDasharray="70 26" strokeDashoffset={-t * 96 * 4} fill="none" strokeLinecap="round" />)}
      <path d="M340 1090L380 900L900 860L1700 900V1090Z" fill={K} />
      {/* batu */}
      <path d="M368 960L640 486H1190L1740 960Z" fill={K} />
      {RK.map((b, i) => <g key={i} transform={`translate(${b.x + (b.y - 900) * -0.2} ${b.y}) rotate(${b.a})`}><path d={pa(b.p)} fill={b.c > 0.72 ? O : P} stroke={K} strokeWidth={9} strokeLinejoin="round" />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${-26 + k * 15} ${26 - k * 3}q10 -8 ${14} ${-20 - b.l * 10}`} stroke={K} strokeWidth={4.5} fill="none" strokeLinecap="round" />)}</g>)}
      {/* air merembes melalui celah */}
      {R(5, (j) => R(4, (i) => { const y = 530 + j * 92, x0 = 620 - j * 30 + i * 20, L = 640 + j * 90; return i < 2 ? <path key={`${j}${i}`} d={wl(x0, x0 + L, 50, (x) => y + i * 8 + 22 * Math.sin((x + j * 70) / 34) * 0.8 + (x - x0) * 0.08)} stroke={i ? O : P} strokeWidth={i ? 7 : 10} fill="none" strokeDasharray={i ? '40 120' : '64 96'} strokeDashoffset={-t * 160 * (4 + ((i + j) % 3)) - j * 40} strokeLinecap="round" /> : null; }))}
      {/* dawai */}
      <clipPath id="g"><path d="M380 950L650 480H1180L1730 950Z" /></clipPath><g clipPath="url(#g)" stroke={K} strokeWidth={4} fill="none">{R(44, (i) => <path key={i} d={`M${200 + i * 52} 460l300 520M${200 + i * 52 + 300} 460l-300 520`} />)}</g><path d="M380 950L650 480H1180L1730 950Z" fill="none" stroke={K} strokeWidth={13} strokeLinejoin="round" /><path d="M560 640H1366M470 796H1550M900 480V950M1180 480V950" stroke={K} strokeWidth={9} />
      {/* air keluar hilir */}
      {R(13, (i) => { const x = 1230 + i * 36, y = 540 + i * 32; return <path key={i} d={`M${x} ${y}q26 20 30 ${950 - y - 10}`} stroke={i % 3 ? P : O} strokeWidth={9} strokeDasharray="36 24" strokeDashoffset={-t * 60 * (7 + (i % 3))} fill="none" strokeLinecap="round" />; })}
      {R(6, (i) => <path key={i} d={wl(700, 1680, 50, (x) => 972 + i * 20 + 6 * Math.sin(TAU * (x / 196 - 3 * t + i * 0.27)))} stroke={i % 2 ? O : P} strokeWidth={7} strokeDasharray="110 50" strokeDashoffset={-t * 160 * 3 + i * 57} fill="none" strokeLinecap="round" />)}
    </Sv>
  );
};
