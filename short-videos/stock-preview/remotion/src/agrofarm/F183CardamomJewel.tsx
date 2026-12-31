import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Buah pelaga seperti jed atas batu hitam: tiga kelopak pod merekah, biji mengorbit keluar dan balik. */
const Pod: React.FC<{a?: number}> = ({a = 1}) => (
  <g opacity={a}><path d="M0 -250C34 -226 46 -206 74 -168C132 -90 136 70 92 160C70 206 36 234 0 246C-36 234 -70 206 -92 160C-136 70 -132 -90 -74 -168C-46 -206 -34 -226 0 -250Z" fill="url(#jd)" />
    {[-0.86, -0.6, -0.3, 0, 0.3, 0.6, 0.86].map((k, i) => <g key={i}><path d={`M${k * 6} -236C${k * 118} -130 ${k * 128} 80 ${k * 14} 238`} stroke="#0b3a22" strokeWidth={6} opacity={0.42} fill="none" /><path d={`M${k * 6 - 4} -230C${k * 118 - 8} -130 ${k * 128 - 8} 80 ${k * 14 - 4} 232`} stroke="#e6ffcf" strokeWidth={3} opacity={i < 4 ? 0.55 : 0.2} fill="none" /></g>)}
    <path d="M-66 -120C-98 -40 -96 60 -66 128" stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.6} fill="none" /><circle cx={-58} cy={-152} r={10} fill="#fff" opacity={0.6} />
    <path d="M-10 -250C-8 -272 -4 -286 4 -300L14 -294C8 -280 10 -266 10 -248Z" fill="#b99b5e" /></g>
);
const Shell: React.FC<{side: number; o: number}> = ({side, o}) => (
  <g transform={`rotate(${side * 40 * o} 0 238)`}><g transform={`scale(${side} 1)`}>
    <path d="M0 -250C34 -226 46 -206 74 -168C132 -90 136 70 92 160C70 206 36 234 0 246C-28 130 -30 -120 0 -250Z" fill="url(#jd)" />
    <path d="M0 -250C22 -200 40 -140 46 -60C52 60 34 170 0 246C-28 130 -30 -120 0 -250Z" fill="#dff0b4" opacity={0.96} /><path d="M2 -214C18 -160 28 -100 30 -40C34 60 22 140 4 204C-14 110 -16 -110 2 -214Z" fill="#8fa765" />
    {[0.4, 0.62, 0.84].map((k, i) => <path key={i} d={`M${k * 40} -206C${30 + k * 96} -110 ${30 + k * 98} 70 ${k * 40} 206`} stroke="#0b3a22" strokeWidth={6} opacity={0.4} fill="none" />)}<path d="M94 -96C112 -20 108 60 84 124" stroke="#f3ffe2" strokeWidth={11} strokeLinecap="round" opacity={side < 0 ? 0.65 : 0.25} fill="none" /></g></g>
);
const Seed: React.FC<{s: number; r: number}> = ({s, r}) => <g transform={`rotate(${r}) scale(${s})`}><path d="M-24 -8L-12 -24L12 -23L25 -5L18 19L-8 25L-25 10Z" fill="url(#sd)" stroke="#1a0c06" strokeWidth={2} strokeLinejoin="round" /><path d="M-24 -8L-2 -5L12 -23M-2 -5L4 12L25 -5M4 12L-8 25M4 12L-25 10" stroke="#e0a06a" strokeWidth={2} opacity={0.6} fill="none" /><path d="M-17 -10L-9 -19L6 -18L-3 -9Z" fill="#ffe2bd" opacity={0.75} /></g>;
const SD = (() => { const r = mulberry32(10); return Array.from({length: 26}, (_, i) => ({a: (i / 26) * TAU, R: 250 + (i % 3) * 78 + r() * 26, s: 0.85 + r() * 0.6, p: r(), y: -140 + (i / 26) * 300, x: (r() - 0.5) * 44, k: r() > 0.5 ? 1 : -1})); })();
const stone = (() => { const r = mulberry32(66); return Array.from({length: 420}, () => ({x: r() * W, y: r() * H, r: 0.6 + r() ** 3 * 5, o: 0.05 + r() * 0.22, c: r() > 0.86})); })();

export const F183CardamomJewel: React.FC = () => {
  const t = useT(), c = 0.5 + 0.5 * Math.cos(TAU * t), o = c * c * (3 - 2 * c);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.36" cy="0.42" r="0.85"><stop offset="0" stopColor="#3b4a47" /><stop offset="0.4" stopColor="#1b2423" /><stop offset="1" stopColor="#070a0a" /></radialGradient>
          <linearGradient id="jd" x1="0" y1="0" x2="1" y2="0.5"><stop offset="0" stopColor="#d3f5a0" /><stop offset="0.3" stopColor="#7cc36a" /><stop offset="0.65" stopColor="#2e8a56" /><stop offset="1" stopColor="#0d4531" /></linearGradient>
          <radialGradient id="sd" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#b5713f" /><stop offset="0.5" stopColor="#5e2d14" /><stop offset="1" stopColor="#241007" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#000" stopOpacity="0.85" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#a9f08a" stopOpacity="0.4" /><stop offset="1" stopColor="#a9f08a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{stone.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={s.c ? '#d9b26a' : '#b9cbc6'} opacity={s.o} />)}
        <path d="M-20 260C300 300 420 180 760 236S1300 420 1940 330M-20 900C260 850 500 960 820 900S1500 780 1940 860M1240 -20C1180 260 1330 520 1260 1100" stroke="#c9a65c" strokeWidth={2.6} fill="none" opacity={0.28} />
        {[[180, 190, 62, 0.55], [1090, 940, 118, 0.62], [150, 930, -38, 0.66], [1190, 150, 24, 0.44]].map(([x, y, a, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, i * 0.23) * 5}) scale(${s})`}><ellipse cx={24} cy={26} rx={150} ry={262} fill="url(#sh)" /><Pod /></g>)}
        <g transform="translate(660 540)">
          <circle r={460} fill="url(#gl)" opacity={0.3 + 0.6 * o} /><ellipse cx={34} cy={44} rx={210 + 170 * o} ry={320} fill="url(#sh)" />
          {SD.map((s, i) => { const u = Math.max(0, Math.min(1, o * 1.5 - (i % 5) * 0.12)), a = s.a + TAU * t * 1, X = s.x * (1 - u) + Math.cos(a) * s.R * 1.06 * u, Y = s.y * (1 - u) + Math.sin(a) * s.R * 0.86 * u; return u > 0.02 ? <g key={i} transform={`translate(${X} ${Y})`}><ellipse cx={12} cy={16} rx={28 * s.s} ry={24 * s.s} fill="#000" opacity={0.45} /><Seed s={s.s * (0.75 + 0.35 * u)} r={360 * t * s.k + s.p * 360} /></g> : null; })}
          <g transform={`rotate(${wave(t, 1, 0.25) * 4}) scale(1.12)`}>
            {o > 0.03 && <path d="M0 -246C40 -180 56 -40 40 120C32 180 16 220 0 240C-16 220 -32 180 -40 120C-56 -40 -40 -180 0 -246Z" fill="#4f7a3f" />}
            {o > 0.03 && SD.slice(0, 14).map((s, i) => <g key={i} transform={`translate(${(i % 2 ? 15 : -15) + s.x * 0.15} ${-150 + i * 24})`}><Seed s={0.74} r={s.p * 360} /></g>)}
            <Shell side={-1} o={o} /><Shell side={1} o={o} />{o < 0.12 && <Pod a={1 - o / 0.12} />}
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
