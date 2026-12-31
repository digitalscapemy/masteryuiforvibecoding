import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Bilik dagangan kosong waktu malam: enam monitor menunjukkan carta jatuh, kerusi kosong, bandar di luar tingkap. */
const r = mulberry32(51);
const CITY = Array.from({length: 26}, (_, i) => ({x: i * 78 - 30, w: 60 + r() * 40, h: 130 + r() * 330, l: Array.from({length: 40}, () => ({o: r(), k: 1 + Math.floor(r() * 3), p: r()}))}));
const MON = [[330, 372], [745, 372], [1160, 372], [330, 632], [745, 632], [1160, 632]];
const ser = (seed: number, n: number) => { const q = mulberry32(seed); let s = 0; const a = Array.from({length: n}, (_, i) => (i % 2 ? 1 : -1) * (0.1 + q() * 0.3)); return a.map((v) => (s += v * 0.3) + v * 0.5); };
const A = ser(4, 20), B = ser(9, 20);
const PW = 370, PH = 216;
const Scr: React.FC<{k: number; t: number}> = ({k, t}) => {
  if (k === 0 || k === 5) { // garisan jatuh menatal
    const S = k ? B : A, st = PW / 14, off = t * 20, D = 7; const p: string[] = [];
    for (let i = Math.floor(off) - 1; i < off + 16; i++) { const m = ((i % 20) + 20) % 20; p.push(`${((i - off) * st).toFixed(1)},${(30 + (i - off) * D * 1.6 + S[m] * 60).toFixed(1)}`); }
    return <g>{[1, 2, 3].map((i) => <path key={i} d={`M0 ${i * 54}H${PW}`} stroke="#ff8a80" strokeOpacity={0.14} strokeWidth={2} />)}<polygon points={`-40,${PH} ${p.join(' ')} ${PW + 60},${PH}`} fill="#ff4a45" opacity={0.2} /><polyline points={p.join(' ')} fill="none" stroke="#ff5a52" strokeWidth={6} strokeLinejoin="round" /></g>;
  }
  if (k === 1) return <g>{Array.from({length: 13}, (_, i) => { const h = 26 + ((i * 37) % 46), y = 22 + i * 9.5 + 10 * wave(t, 3, i * 0.13), g = i % 5 === 2; return <g key={i}><rect x={24 + i * 26} y={y - 12} width={3} height={h + 24} fill={g ? '#35d39a' : '#ff5a52'} /><rect x={17 + i * 26} y={y} width={17} height={h} fill={g ? '#35d39a' : '#ff5a52'} /></g>; })}</g>;
  if (k === 2) return <g>{Array.from({length: 40}, (_, i) => <rect key={i} x={12 + (i % 8) * 44} y={12 + Math.floor(i / 8) * 40} width={40} height={36} rx={3} fill={wave(t, 1 + (i % 3), (i * 0.37) % 1) > 0.65 ? '#2aa67c' : `hsl(4 72% ${30 + ((i * 29) % 26)}%)`} />)}</g>;
  if (k === 3) return <g>{Array.from({length: 7}, (_, i) => { const y = ((i * 36 - t * 36 * 7) % 252 + 252) % 252 - 30; return <g key={i}><rect x={18} y={y} width={70} height={12} rx={6} fill="#7fa3d8" opacity={0.7} /><rect x={110} y={y} width={120 - ((i * 31) % 70)} height={12} rx={6} fill="#5777a8" opacity={0.7} /><path d={`M320 ${y + 14}l-13 -14h26Z`} fill={i % 4 === 1 ? '#35d39a' : '#ff5a52'} transform={i % 4 === 1 ? `rotate(180 320 ${y + 7})` : ''} /></g>; })}</g>;
  return <g>{Array.from({length: 12}, (_, i) => { const h = 178 - i * 12 + 12 * wave(t, 4, i * 0.21); return <rect key={i} x={20 + i * 28} y={PH - 12 - h} width={20} height={h} rx={3} fill={i < 3 ? '#4d7fd0' : '#ff5a52'} opacity={0.9} />; })}</g>;
};
export const W015NightDesk: React.FC = () => {
  const t = useT(), fl = 0.86 + 0.1 * wave(t, 7) * wave(t, 3, 0.2);
  return (
    <AbsoluteFill style={{background: '#070b18'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="w15k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1530" /><stop offset=".7" stopColor="#2a3563" /><stop offset="1" stopColor="#6a4668" /></linearGradient>
          <linearGradient id="w15d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2430" /><stop offset="1" stopColor="#150d17" /></linearGradient>
          <radialGradient id="w15g"><stop offset="0" stopColor="#ff4a45" stopOpacity=".4" /><stop offset="1" stopColor="#ff4a45" stopOpacity="0" /></radialGradient>
          <linearGradient id="w15c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f2335" /><stop offset="1" stopColor="#090b14" /></linearGradient>
          <clipPath id="w15m"><rect width={PW} height={PH} rx={6} /></clipPath>
        </defs>
        <rect width={W} height={760} fill="url(#w15k)" />
        <circle cx={1640} cy={130} r={44} fill="#ffe9c9" opacity={0.9} />
        {CITY.map((b, i) => <g key={i}><rect x={b.x} y={760 - b.h} width={b.w} height={b.h} fill={i % 2 ? '#131b38' : '#0e152d'} />{b.l.map((l, j) => { const y = 775 - b.h + Math.floor(j / 4) * 26; return l.o > 0.45 && y < 740 ? <rect key={j} x={b.x + 9 + (j % 4) * (b.w - 14) / 4} y={y} width={8} height={12} fill="#ffcf8a" opacity={0.35 + 0.35 * (l.o > 0.8 ? wave(t, l.k, l.p) : 1)} /> : null; })}</g>)}
        {[0, 480, 960, 1440, 1920].map((x) => <rect key={x} x={x - 11} width={22} height={770} fill="#060914" />)}<rect y={250} width={W} height={0} fill="#060914" /><rect y={0} width={W} height={26} fill="#060914" />
        <ellipse cx={952} cy={600} rx={1100} ry={560} fill="url(#w15g)" opacity={fl} />
        <path d="M0 905H1920V1080H0Z" fill="url(#w15d)" /><path d="M0 905H1920" stroke="#ff7a70" strokeOpacity={0.35} strokeWidth={4} />
        {[535, 950, 1365].map((x) => <g key={x}><rect x={x - 13} y={560} width={26} height={350} fill="#11141f" /><path d={`M${x - 120} 912h240l-22 -20h-196Z`} fill="#161a28" /></g>)}
        {MON.map(([x, y], k) => <g key={k} transform={`translate(${x} ${y - 20})`}><rect x={-12} y={-12} width={PW + 24} height={PH + 24} rx={12} fill="#05070e" /><rect x={-12} y={-12} width={PW + 24} height={PH + 24} rx={12} fill="none" stroke="#39415e" strokeWidth={3} /><rect width={PW} height={PH} rx={6} fill="#120f1d" /><g clipPath="url(#w15m)"><Scr k={k} t={t} /><path d={`M0 0H150L20 ${PH}H0Z`} fill="#fff" opacity={0.035} /></g></g>)}
        {[535, 950, 1365].map((x, i) => <ellipse key={i} cx={x} cy={948} rx={210} ry={20} fill="#ff5a52" opacity={0.13 * fl} />)}
        <path d="M590 962h390l20 40H566Z" fill="#0c0f1a" />{Array.from({length: 36}, (_, i) => <rect key={i} x={596 + (i % 12) * 32 - Math.floor(i / 12) * 5} y={967 + Math.floor(i / 12) * 11} width={26} height={7} rx={2} fill="#3d2a3b" />)}
        <g transform="translate(250 912)"><path d="M-40 -66H34L26 20H-32Z" fill="#c9cfe0" /><path d="M32 -50q38 4 26 34q-8 18 -30 16" fill="none" stroke="#c9cfe0" strokeWidth={10} /><path d="M-40 -66H34L32 -50H-39Z" fill="#4a2a20" />{[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <path key={i} d={`M${-18 + i * 16} ${-76 - u * 90}q${14 * wave(t, 2, i * 0.3)} -22 0 -44`} stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={Math.sin(u * Math.PI) * 0.28} />; })}</g>
        <g transform={`translate(1290 1120) rotate(${7 * wave(t, 1)})`}><path d="M-150 -30Q-190 -330 -120 -392Q0 -436 120 -392Q190 -330 150 -30Z" fill="url(#w15c)" stroke="#ff6a62" strokeOpacity={0.5} strokeWidth={4} /><path d="M-96 -80Q-122 -300 -84 -340Q0 -366 84 -340Q122 -300 96 -80Z" fill="#05070e" opacity={0.6} /><path d="M-84 -190Q0 -168 84 -190" stroke="#2c3148" strokeWidth={7} fill="none" /><rect x={-214} y={-130} width={76} height={26} rx={13} fill="#1f2335" /><rect x={138} y={-130} width={76} height={26} rx={13} fill="#1f2335" /></g>
      </svg>
    </AbsoluteFill>
  );
};
