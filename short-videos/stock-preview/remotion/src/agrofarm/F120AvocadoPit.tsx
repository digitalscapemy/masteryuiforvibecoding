import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Biji avokado melantun keluar dari rongga, berputar di udara dan mendarat semula; gaya 3D lembut. Ruang teks kanan. */
const OUT = 'M0 -330C76 -330 112 -262 134 -170C158 -76 232 -20 232 116C232 254 132 336 0 336C-132 336 -232 254 -232 116C-232 -20 -158 -76 -134 -170C-112 -262 -76 -330 0 -330Z';
const Half: React.FC<{sq: number; children?: React.ReactNode}> = ({sq, children}) => (
  <g transform={`scale(${1 + sq * 0.05} ${1 - sq * 0.05})`}>
    <g transform="translate(22 16)"><path d={OUT} fill="url(#sk)" /></g><path d={OUT} fill="#2f5a2c" />
    <g transform="scale(.965)"><path d={OUT} fill="url(#rm)" /></g><g transform="translate(-1 1) scale(.9)"><path d={OUT} fill="url(#fl)" /></g>
    <path d="M-104 -152C-88 -236 -58 -286 -8 -290" stroke="#fffde0" strokeWidth={17} strokeLinecap="round" fill="none" opacity={0.75} />
    <ellipse cy={118} rx={126} ry={128} fill="url(#cv)" /><path d="M-116 160A124 126 0 0 0 116 160" stroke="#fffbd2" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.85} />{children}
  </g>
);
const Pit: React.FC<{r: number; s?: number}> = ({r, s = 1}) => (
  <g transform={`scale(${s})`}><circle r={112} fill="url(#pt)" /><g transform={`rotate(${r})`} opacity={0.5}><path d="M-70 -66C-20 -40 34 -46 84 -22M-96 -10C-44 16 30 6 98 34M-72 54C-24 70 24 66 66 74M-20 -104C-6 -60 10 -30 4 6" stroke="#5a2a12" strokeWidth={4.5} fill="none" strokeLinecap="round" /></g><ellipse cx={-42} cy={-50} rx={29} ry={17} transform="rotate(-42 -42 -50)" fill="#ffe7c8" opacity={0.75} /><path d="M34 92A98 98 0 0 0 96 16" stroke="#f0b27c" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.6} /></g>
);
/** lompatan: dua kali setiap loop. h 0..1, sq picit semasa mendarat */
const hop = (t: number) => { const u = (t * 2) % 1, a = 0.16, b = 0.84; if (u > a && u < b) { const v = (u - a) / (b - a); return {h: 4 * v * (1 - v), v, sq: -0.35 * (1 - 4 * v * (1 - v))}; } const w = u <= a ? u + 1 - b : u - b, L = a + 1 - b, z = w / L; return {h: 0, v: 0, sq: Math.sin(Math.PI * z) * (z < 0.5 ? 1 : 0.75) * 1 - 0.35 * Math.abs(2 * z - 1) ** 6}; };

export const F120AvocadoPit: React.FC = () => {
  const t = useT(), p = hop(t), sq = Math.max(0, p.sq), n = Math.floor(t * 2) % 2, r = mulberry32(2), dir = n ? -1 : 1, bx = Math.sin(Math.PI * p.v) * 46 * dir;
  return (
    <AbsoluteFill style={{background: '#f6d8c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fdebdc" /><stop offset="1" stopColor="#f3c6ae" /></linearGradient><linearGradient id="fr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7cdb4" /><stop offset="1" stopColor="#e9a98c" /></linearGradient>
          <linearGradient id="sk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4c7a38" /><stop offset="1" stopColor="#183a22" /></linearGradient>
          <linearGradient id="rm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b7d862" /><stop offset="1" stopColor="#7faa3c" /></linearGradient>
          <radialGradient id="fl" cx="0.4" cy="0.42" r="0.7"><stop offset="0" stopColor="#fbf7b8" /><stop offset="0.6" stopColor="#ecee98" /><stop offset="1" stopColor="#c4db70" /></radialGradient>
          <radialGradient id="cv" cx="0.58" cy="0.68" r="0.62"><stop offset="0" stopColor="#f3f0a4" /><stop offset="0.6" stopColor="#d3d273" /><stop offset="1" stopColor="#9da648" /></radialGradient>
          <radialGradient id="pt" cx="0.34" cy="0.28" r="0.85"><stop offset="0" stopColor="#dd9355" /><stop offset="0.5" stopColor="#a35a2c" /><stop offset="1" stopColor="#562711" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#8a3f22" stopOpacity="0.5" /><stop offset="1" stopColor="#8a3f22" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <circle cx={600} cy={470} r={410 + wave(t, 1) * 8} fill="#fff4e6" opacity={0.75} /><path d={`M0 850C400 800 1400 800 ${W} 850V${H}H0Z`} fill="url(#fr)" />
        {/* avokado utuh di belakang */}
        <ellipse cx={1010} cy={932} rx={210} ry={34} fill="url(#sh)" /><g transform={`translate(985 740) rotate(${22 + wave(t, 2, 0.5) * 1.6}) scale(.62)`}><path d={OUT} fill="url(#sk)" />{Array.from({length: 60}, (_, i) => { const x = (r() - 0.5) * 380, y = -260 + r() * 560; return Math.abs(x) < 95 + (y + 280) * 0.24 ? <circle key={i} cx={x} cy={y} r={3 + r() * 6} fill={r() > 0.5 ? '#7fa552' : '#12301b'} opacity={0.6} /> : null; })}<path d="M-96 -150C-84 -220 -60 -270 -20 -286M-176 30C-190 70 -194 100 -190 140" stroke="#b9d98a" strokeWidth={20} strokeLinecap="round" fill="none" opacity={0.55} /><path d="M-16 -330C-20 -350 -14 -366 -4 -376L18 -370C10 -356 12 -344 16 -330Z" fill="#7a5a34" /></g>
        <ellipse cx={600} cy={978} rx={320 + sq * 16} ry={46} fill="url(#sh)" />
        <g transform={`translate(590 ${640 + sq * 15}) rotate(${wave(t, 1) * 1.4} 0 330)`}>
          <Half sq={sq}>
            <ellipse cx={bx * 0.6 + 12 + p.h * 40} cy={132 + p.h * 40} rx={112 - p.h * 34} ry={106 - p.h * 38} fill="#4d3b0c" opacity={0.36 - p.h * 0.24} />
          </Half>
          <g transform={`translate(${bx} ${116 - p.h * 560 + sq * 8}) scale(${1 + sq * 0.09 - Math.max(0, -p.sq) * 0.12 + p.h * 0.06} ${1 - sq * 0.09 + Math.max(0, -p.sq) * 0.12 + p.h * 0.06})`}><Pit r={dir * 360 * (p.v * p.v * (3 - 2 * p.v))} /></g>
          {/* percikan kecil semasa keluar */}
          {p.v > 0 && Array.from({length: 9}, (_, i) => { const a = -Math.PI * (0.12 + (i / 8) * 0.76), k = Math.min(1, p.v * 2.4), s = Math.sin(Math.PI * k); return <ellipse key={i} cx={Math.cos(a) * (120 + k * 130)} cy={110 + Math.sin(a) * (110 + k * 120) + k * k * 60} rx={11 * s} ry={8 * s} fill={i % 2 ? '#dbe58a' : '#f4f2ae'} />; })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
