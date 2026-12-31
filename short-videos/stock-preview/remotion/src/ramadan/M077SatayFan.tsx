import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cetak blok kayu: satay atas bara, kipas mengkuang mengibas, asap bergulung. */
const INK = '#16264f', PAP = '#f3e3c3', RED = '#c8402a', IND = '#3f6a9c';
const GR = (() => { const r = mulberry32(3); return Array.from({length: 90}, (_, i) => ({y: i * 12 + r() * 6, a: 3 + r() * 6, p: r() * 9, o: 0.04 + r() * 0.07})); })();
const COAL = (() => { const r = mulberry32(13); return Array.from({length: 46}, (_, i) => ({x: 330 + i * 26 + r() * 10, y: 838 + r() * 34, s: 20 + r() * 15, a: r() * 60, ph: r(), k: 2 + Math.floor(r() * 3)})); })();
const SPK = (() => { const r = mulberry32(23); return Array.from({length: 46}, () => ({x: 380 + r() * 1000, ph: r(), k: 1 + Math.floor(r() * 3), s: 3 + r() * 6, d: -80 - r() * 260})); })();
const curl = (s: number) => `M0 0C${-60 * s} ${-10 * s} ${-120 * s} ${-60 * s} ${-90 * s} ${-120 * s}C${-66 * s} ${-166 * s} ${4 * s} ${-160 * s} ${6 * s} ${-108 * s}C${6 * s} ${-72 * s} ${-46 * s} ${-70 * s} ${-44 * s} ${-102 * s}`;

export const M077SatayFan: React.FC = () => {
  const t = useT(), fan = wave(t, 4) * 15, blow = 0.5 + 0.5 * wave(t, 4, -0.1);
  return (
    <AbsoluteFill style={{background: PAP}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a86b0" /><stop offset="0.28" stopColor="#a9c3cc" /><stop offset="0.6" stopColor={PAP} /><stop offset="1" stopColor="#f0b48a" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {/* gunung & rumah jauh */}
        <path d="M0 640C200 560 330 600 470 520C600 590 760 560 900 610C1100 540 1300 600 1500 550C1680 600 1800 570 1920 600V760H0Z" fill="#8fb0b4" stroke={INK} strokeWidth={4} /><path d="M0 710C260 660 420 700 700 672C1000 700 1300 660 1920 700V800H0Z" fill="#5d8a86" stroke={INK} strokeWidth={4} />
        {[[180, 700, 1], [300, 716, 0.8]].map((h, i) => <g key={i} transform={`translate(${h[0]} ${h[1]}) scale(${h[2]})`} stroke={INK} strokeWidth={5} strokeLinejoin="round"><path d="M-44 0V-46H44V0Z" fill={PAP} /><path d="M-66 -42L-20 -100L0 -112L20 -100L66 -42Z" fill={RED} /><path d="M-14 0V-28H14V0Z" fill={INK} /></g>)}
        {/* asap bergulung bergerak ke kiri atas */}
        {Array.from({length: 10}, (_, i) => { const p = (t + i / 10) % 1, x = 1240 - p * 1160 + (i % 3) * 70, y = 760 - Math.pow(p, 0.8) * 430 + wave(t, 1, i * 0.13) * 14, s = 0.5 + p * 1.25, o = Math.min(1, p * 7) * Math.min(1, (1 - p) * 5); return <g key={i} transform={`translate(${x} ${y})`} opacity={o}><path d={`${curl(s)}`} fill="none" stroke={INK} strokeWidth={46 * s + 8} strokeLinecap="round" /><path d={curl(s)} fill="none" stroke="#fdf5e2" strokeWidth={46 * s} strokeLinecap="round" /><path d={curl(s)} fill="none" stroke={IND} strokeWidth={5} strokeLinecap="round" opacity={0.7} /></g>; })}
        {/* pemanggang */}
        <path d="M250 820H1610L1560 960H300Z" fill={INK} /><path d="M268 828H1592L1550 946H310Z" fill="#6b4a3a" />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${390 + i * 98} 886Q${430 + i * 98} 862 ${440 + i * 98} 900Q${436 + i * 98} 926 ${410 + i * 98} 916`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />)}
        <path d="M380 960L340 1080M1480 960L1520 1080" stroke={INK} strokeWidth={26} /><path d="M380 960L340 1080M1480 960L1520 1080" stroke="#6b4a3a" strokeWidth={14} />
        <path d="M250 812H1610V846H250Z" fill={INK} />
        {COAL.map((c, i) => <path key={i} transform={`translate(${c.x} ${c.y - 24}) rotate(${c.a}) scale(${c.s / 20})`} d="M-19 6L-12 -14L8 -17L20 -2L12 15L-8 16Z" fill={0.45 + 0.35 * wave(t, c.k, c.ph) + blow * 0.3 > 0.55 ? '#ff7a2a' : '#a52c1c'} stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />)}
        {Array.from({length: 15}, (_, i) => { const x = 370 + i * 82, h = 44 + blow * 34 + wave(t, 6, i * 0.29) * 14; return <path key={i} d={`M${x - 20} 806C${x - 30} ${806 - h * 0.5} ${x - 12 - blow * 16} ${806 - h * 0.6} ${x - 14 - blow * 26} ${806 - h}C${x + 8} ${806 - h * 0.7} ${x + 28} ${806 - h * 0.4} ${x + 20} 806Z`} fill={i % 2 ? '#ff9a3a' : RED} stroke={INK} strokeWidth={4} strokeLinejoin="round" />; })}
        {/* lidi satay: berpusing bergilir */}
        {Array.from({length: 11}, (_, i) => { const x = 372 + i * 112, p = (((t * 2 - i / 11) % 1) + 1) % 1, tw = p < 0.3 ? Math.cos((p / 0.3) * TAU) : 1, sc = 0.35 + 0.65 * Math.abs(tw); return <g key={i} transform={`translate(${x} 0)`}>
          <path d="M-14 700L34 1010" stroke={INK} strokeWidth={17} strokeLinecap="round" /><path d="M-14 700L34 1010" stroke="#e9c98a" strokeWidth={8} strokeLinecap="round" />
          {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${-7 + k * 7} ${738 + k * 44}) rotate(-9) scale(${sc} 1)`}><path d="M-36 -8C-38 -26 -8 -28 6 -24C30 -26 40 -10 36 6C34 24 8 24 -8 22C-30 24 -38 10 -36 -8Z" fill={tw < 0 ? '#7a2f18' : '#b5582a'} stroke={INK} strokeWidth={5} /><path d="M-24 -10Q-6 -18 10 -12M-20 8Q0 14 20 6" stroke={tw < 0 ? '#e08a4a' : '#f0b070'} strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}</g>; })}
        {SPK.map((s, i) => { const p = (t * s.k + s.ph) % 1; return <path key={i} transform={`translate(${s.x + s.d * p} ${800 - p * 420}) rotate(${45 + p * 180}) scale(${Math.sin(p * Math.PI)})`} d={`M${-s.s} ${-s.s}H${s.s}V${s.s}H${-s.s}Z`} fill={i % 2 ? '#ff7a2a' : '#ffd36a'} stroke={INK} strokeWidth={2.4} />; })}
        {/* kipas mengkuang, tangkai masuk dari kanan */}
        <g transform={`translate(1960 700) rotate(${fan})`}>
          <path d="M40 22L-190 -30L-196 -58L46 -22Z" fill="#c98f4a" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <g transform="translate(-180 -44) rotate(12)"><path d="M0 0C-60 -150 -250 -210 -370 -120C-430 -60 -420 60 -350 110C-230 180 -60 120 0 0Z" fill="#e6bd6a" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
            <clipPath id="kf"><path d="M0 0C-60 -150 -250 -210 -370 -120C-430 -60 -420 60 -350 110C-230 180 -60 120 0 0Z" /></clipPath><g clipPath="url(#kf)">{Array.from({length: 12}, (_, a) => Array.from({length: 9}, (_, b) => <rect key={`${a}${b}`} x={-430 + a * 38} y={-190 + b * 38} width={36} height={36} fill={(a + b) % 2 ? RED : a % 3 ? '#f3d692' : '#e6bd6a'} stroke={INK} strokeWidth={3} transform="rotate(12 -210 0)" />))}<path d="M0 0L-420 -10M0 0L-360 -140M0 0L-350 120" stroke={INK} strokeWidth={6} /></g>
            <path d="M0 0C-60 -150 -250 -210 -370 -120C-430 -60 -420 60 -350 110C-230 180 -60 120 0 0Z" fill="none" stroke={INK} strokeWidth={14} /></g></g>
        {[0, 1, 2].map((i) => <path key={i} d={`M${1440 - i * 20} ${560 + i * 56}Q${1360 - blow * 60} ${570 + i * 54} ${1300 - blow * 90 - i * 20} ${600 + i * 50}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" opacity={blow} />)}
        {GR.map((g, i) => <path key={i} d={`M0 ${g.y}Q480 ${g.y - g.a * 2} 960 ${g.y + Math.sin(g.p) * g.a}T1920 ${g.y}`} stroke={INK} strokeWidth={2.4} fill="none" opacity={g.o} />)}
        <rect x={20} y={20} width={W - 40} height={H - 40} fill="none" stroke={PAP} strokeWidth={40} /><rect x={42} y={42} width={W - 84} height={H - 84} fill="none" stroke={INK} strokeWidth={6} />
      </svg>
    </AbsoluteFill>
  );
};
