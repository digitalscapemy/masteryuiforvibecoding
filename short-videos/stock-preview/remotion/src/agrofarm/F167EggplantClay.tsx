import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {H, mulberry32, TAU, W, wave} from '../lib';

/** Stop-motion plastisin (12 gambar sesaat): terung membesar, melantun, daun berayun. */
const lump = (pts: number[][], seed: number, amp: number) => { // tutup licin lalui titik, beralun ikut langkah
  const r = mulberry32(seed), P = pts.map(([x, y]) => [x + (r() - 0.5) * amp, y + (r() - 0.5) * amp]), n = P.length; let d = `M${(P[0][0] + P[n - 1][0]) / 2} ${(P[0][1] + P[n - 1][1]) / 2}`;
  for (let i = 0; i < n; i++) { const q = P[(i + 1) % n]; d += `Q${P[i][0].toFixed(1)} ${P[i][1].toFixed(1)} ${((P[i][0] + q[0]) / 2).toFixed(1)} ${((P[i][1] + q[1]) / 2).toFixed(1)}`; } return d + 'Z';
};
const EGG = [[-34, 0], [34, 0], [58, 60], [70, 130], [98, 210], [104, 290], [70, 350], [0, 372], [-70, 350], [-104, 290], [-98, 210], [-70, 130], [-58, 60]];
const print = (cx: number, cy: number, s: number, a: number, o = 0.2, c = '#fff') => <g transform={`translate(${cx} ${cy}) rotate(${a}) scale(${s})`} fill="none" stroke={c} strokeWidth={2.6} opacity={o}>{[8, 15, 22, 29].map((r) => <path key={r} d={`M${-r} ${r * 0.9}C${-r * 1.1} ${-r * 1.3} ${r * 1.1} ${-r * 1.3} ${r} ${r * 0.9}`} />)}</g>;
const Egg: React.FC<{x: number; y: number; g: number; k: number; b: number; rot: number}> = ({x, y, g, k, b, rot}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path d={`M0 -46C6 -30 4 -14 0 8`} stroke="#3e7a34" strokeWidth={26} strokeLinecap="round" />
    <g transform={`scale(${g * (1 + b * 0.1)} ${g * (1 - b * 0.12)})`}>
      <path d={lump(EGG, k, 7)} fill="#1d0b2c" opacity={0.35} transform="translate(26 24)" />
      <path d={lump(EGG, k, 7)} fill="url(#eg)" />
      <path d="M-66 210C-76 260 -66 310 -34 338" stroke="#e2b8ff" strokeWidth={20} strokeLinecap="round" fill="none" opacity={0.75} /><circle cx={-46} cy={156} r={12} fill="#e2b8ff" opacity={0.75} />
      {print(36, 270, 1.3, 30)}{print(20, 150, 0.9, -20, 0.14)}
      <path d={lump([[-52, -16], [0, -34], [52, -16], [66, 30], [50, 84], [30, 44], [14, 96], [-4, 46], [-26, 92], [-36, 42], [-60, 72], [-66, 24]], k + 5, 5)} fill="url(#cal)" />{print(4, 8, 0.8, 10, 0.25)}
    </g>
  </g>
);
const LF = [[0, 0], [-70, -50], [-98, -130], [-60, -210], [0, -262], [60, -210], [98, -130], [70, -50]];
const Leaf: React.FC<{x: number; y: number; a: number; s: number; k: number}> = ({x, y, a, s, k}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d={lump(LF, k + 3, 6)} fill="#123a1c" opacity={0.3} transform="translate(16 18)" /><path d={lump(LF, k + 3, 6)} fill="url(#lf)" /><path d="M0 -10V-220M0 -70L-54 -120M0 -70L54 -120M0 -130L-44 -176M0 -130L44 -176" stroke="#2b6a30" strokeWidth={9} strokeLinecap="round" fill="none" />{print(34, -80, 0.8, 40, 0.2)}</g>
);
const Star: React.FC<{x: number; y: number; s: number; a: number; k: number}> = ({x, y, s, a, k}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`rotate(${i * 72})`} d={lump([[-14, 0], [-34, -44], [0, -88], [34, -44], [14, 0]], k + i, 5)} fill="url(#fl)" />)}<circle r={19} fill="#f8c832" /><circle cx={-5} cy={-6} r={6} fill="#fff0a8" /></g>
);
const CRUMB = (() => { const r = mulberry32(12); return Array.from({length: 44}, () => ({x: r() * W, y: 965 + r() * 100, s: 8 + r() * 22, c: ['#8a4b2a', '#a45f35', '#6f3a22'][Math.floor(r() * 3)], k: Math.floor(r() * 99)})); })();

export const F167EggplantClay: React.FC = () => {
  const fr = useCurrentFrame(), st = Math.floor((fr + 4) / 5) % 120, t = st / 120, k = (st % 4) * 17 + 1; // 4 set lekuk tangan berulang
  const grow = (p: number) => { const u = (t + p) % 1; const up = Math.min(1, u / 0.42), e = 1 - Math.pow(1 - up, 3) * Math.cos(up * 9); return u < 0.8 ? 0.3 + 0.7 * e : 0.3 + 0.7 * (1 - (u - 0.8) / 0.2) ** 2; };
  const bo = (p: number) => { const u = (t + p) % 1; return u < 0.42 ? Math.sin(u * 34) * (1 - u / 0.42) : 0.12 * Math.sin(TAU * t * 4); };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.35" cy="0.3" r="0.95"><stop offset="0" stopColor="#ffd75e" /><stop offset="0.6" stopColor="#f1b13a" /><stop offset="1" stopColor="#cf8420" /></radialGradient>
          <radialGradient id="eg" gradientUnits="userSpaceOnUse" cx="-34" cy="170" r="260"><stop offset="0" stopColor="#a35ad0" /><stop offset="0.45" stopColor="#6b2a9a" /><stop offset="1" stopColor="#35104f" /></radialGradient>
          <linearGradient id="cal" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stopColor="#9bd15a" /><stop offset="1" stopColor="#3f8a37" /></linearGradient>
          <linearGradient id="lf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8fd062" /><stop offset="0.6" stopColor="#4d9e45" /><stop offset="1" stopColor="#2f7436" /></linearGradient>
          <radialGradient id="fl"><stop offset="0" stopColor="#f6d6ff" /><stop offset="1" stopColor="#b26fe0" /></radialGradient>
          <linearGradient id="so" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8623a" /><stop offset="1" stopColor="#5f301c" /></linearGradient>
          <linearGradient id="tr" x1="0" x2="1"><stop offset="0" stopColor="#7fbf55" /><stop offset="1" stopColor="#2f6e33" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 14}, (_, i) => <g key={i}>{print((i * 397) % W, 90 + ((i * 211) % 760), 2.6 + (i % 3), i * 47, 0.1, '#fff')}</g>)}
        {[[1330, 230, 1], [1660, 380, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.4) * 50} ${y}) scale(${s})`}><path d={lump([[-170, 40], [-150, -20], [-80, -40], [-40, -90], [40, -90], [84, -44], [150, -30], [176, 36], [100, 64], [-100, 66]], k + i, 8)} fill="#b07a1c" opacity={0.3} transform="translate(16 20)" /><path d={lump([[-170, 40], [-150, -20], [-80, -40], [-40, -90], [40, -90], [84, -44], [150, -30], [176, 36], [100, 64], [-100, 66]], k + i, 8)} fill="#fff6e2" />{print(-40, -10, 1.3, 20, 0.35, '#d9b98a')}{print(70, 10, 1, -30, 0.35, '#d9b98a')}</g>)}
        <path d={lump([[-60, 1140], [-60, 960], [200, 915], [520, 940], [860, 905], [1240, 945], [1600, 918], [1980, 950], [1980, 1140]], k, 8)} fill="#5a3208" opacity={0.25} transform="translate(0 -16)" />
        <path d={lump([[-60, 1140], [-60, 960], [200, 915], [520, 940], [860, 905], [1240, 945], [1600, 918], [1980, 950], [1980, 1140]], k, 8)} fill="url(#so)" />
        {CRUMB.map((c, i) => <path key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.k * 9})`} d={lump([[-c.s, 0], [-c.s * 0.4, -c.s * 0.7], [c.s * 0.6, -c.s * 0.6], [c.s, 0.1 * c.s], [0, c.s * 0.6]], c.k + (k % 3), 3)} fill={c.c} />)}
        <path d="M620 960C600 760 660 520 610 210" stroke="#1d3a17" strokeWidth={66} opacity={0.25} fill="none" transform="translate(24 10)" strokeLinecap="round" /><path d="M620 960C600 760 660 520 610 210" stroke="url(#tr)" strokeWidth={62} fill="none" strokeLinecap="round" />
        <path d="M618 520C520 430 420 380 330 400M628 440C760 330 880 330 960 400M612 260C560 200 480 190 430 220M612 250C680 170 760 170 800 210" stroke="#4d9440" strokeWidth={38} fill="none" strokeLinecap="round" />
        <Leaf x={610} y={230} a={-6 + wave(t, 2) * 5} s={0.9} k={k} /><Leaf x={440} y={226} a={-70 + wave(t, 2, 0.2) * 6} s={0.92} k={k + 1} /><Leaf x={796} y={212} a={66 + wave(t, 2, 0.5) * 6} s={0.95} k={k + 2} /><Leaf x={640} y={600} a={104 + wave(t, 2, 0.7) * 6} s={0.95} k={k + 3} /><Leaf x={596} y={690} a={-104 + wave(t, 2, 0.4) * 6} s={0.95} k={k + 4} />
        <Egg x={336} y={440} g={grow(0.45) * 0.98} b={bo(0.45)} k={k + 9} rot={wave(t, 2) * 4} /><Egg x={956} y={440} g={grow(0.62) * 1.04} b={bo(0.62)} k={k + 21} rot={wave(t, 2, 0.3) * 4} /><Egg x={650} y={330} g={grow(0.3) * 0.72} b={bo(0.3)} k={k + 33} rot={wave(t, 2, 0.6) * 5 - 3} />
        <Star x={500} y={236} s={0.9} a={wave(t, 1) * 20} k={k} /><Star x={868} y={318} s={0.8} a={30 + wave(t, 1, 0.3) * 20} k={k + 2} />
      </svg>
    </AbsoluteFill>
  );
};
