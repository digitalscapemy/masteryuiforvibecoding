import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Permainan tiga cawan: sampul disorok, cawan bertukar tempat dengan pantas. */
const X = [470, 960, 1450];
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
// [mula, tamat, slot a, slot b]
const SW = [[0.3, 0.38, 1, 2], [0.39, 0.47, 0, 1], [0.48, 0.56, 1, 2], [0.57, 0.65, 0, 2], [0.66, 0.74, 0, 1], [0.75, 0.83, 1, 2]] as const;

export const Y122ShellGame: React.FC = () => {
  const t = useT();
  const slot = [0, 1, 2], pos = X.map((x) => ({x, z: 0}));
  for (const [a, b, i, j] of SW) {
    const ci = slot.indexOf(i), cj = slot.indexOf(j);
    if (t >= b) { slot[ci] = j; slot[cj] = i; } else if (t >= a) { const u = ss(a, b, t), c = (X[i] + X[j]) / 2, r = (X[j] - X[i]) / 2, an = Math.PI * u; pos[ci] = {x: c - Math.cos(an) * r, z: Math.sin(an)}; pos[cj] = {x: c + Math.cos(an) * r, z: -Math.sin(an)}; slot[ci] = -1 - ci; slot[cj] = -4 - cj; break; }
  }
  slot.forEach((s, k) => { if (s >= 0) pos[k] = {x: X[s], z: 0}; });
  const lift = ss(0.02, 0.09, t) - ss(0.19, 0.27, t), empty = ss(0.86, 0.9, t) - ss(0.95, 0.99, t);
  const cup = (k: number) => {
    const p = pos[k], s = 1 + p.z * 0.13, y = 800 + p.z * 62, up = k === 1 ? lift * 300 : 0, midUp = Math.abs(p.x - X[1]) < 2 && t > 0.85 ? empty * 210 : 0, L = up + midUp;
    return (
      <g key={k}>
        <ellipse cx={p.x + 20} cy={y + 8} rx={(210 - L * 0.1) * s} ry={44 * s} fill="url(#sh)" opacity={1 - L / 700} />
        <g transform={`translate(${p.x} ${y - L}) scale(${s}) rotate(${(k === 1 ? lift : 0) * -14 + midUp * 0.06})`}>
          <path d="M-168 0C-164 32 164 32 168 0L112 -360C108 -392 -108 -392 -112 -360Z" fill="url(#cu)" /><path d="M-134 -10L-92 -350C-90 -372 -60 -378 -48 -380L-70 14C-100 12 -130 6 -134 -10Z" fill="#fff" opacity={0.28} />
          <ellipse cy={-366} rx={110} ry={26} fill="#ff8a6e" /><ellipse cy={-366} rx={86} ry={18} fill="#c42a30" /><path d="M-158 -66C-120 -40 120 -40 158 -66L152 -104C116 -78 -116 -78 -152 -104Z" fill="url(#gd)" /><path d="M-128 -268C-100 -248 100 -248 128 -268L125 -290C98 -270 -98 -270 -125 -290Z" fill="url(#gd)" />
          <path d="M-170 0C-166 40 166 40 170 0C166 18 -166 18 -170 0Z" fill="url(#gd)" />
          {L > 60 && <ellipse cy={4} rx={0} ry={0} />}
        </g>
      </g>
    );
  };
  const order = [0, 1, 2].sort((a, b) => pos[a].z - pos[b].z), hidden = t > 0.29;
  return (
    <AbsoluteFill style={{background: '#0d3b2c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".5" cy=".5" r=".75"><stop offset="0" stopColor="#1f6a4e" /><stop offset=".6" stopColor="#0f3f30" /><stop offset="1" stopColor="#051a14" /></radialGradient>
          <radialGradient id="tb" cx=".5" cy=".25" r=".7"><stop offset="0" stopColor="#3aa876" /><stop offset=".6" stopColor="#1f7350" /><stop offset="1" stopColor="#0c3a29" /></radialGradient>
          <linearGradient id="cu" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7d0f22" /><stop offset=".28" stopColor="#f0503f" /><stop offset=".5" stopColor="#d3303a" /><stop offset="1" stopColor="#56081a" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a5a10" /><stop offset=".28" stopColor="#fff0a8" /><stop offset=".55" stopColor="#e0a52c" /><stop offset="1" stopColor="#6b430a" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#03130d" stopOpacity=".75" /><stop offset=".7" stopColor="#03130d" stopOpacity=".4" /><stop offset="1" stopColor="#03130d" stopOpacity="0" /></radialGradient>
          <linearGradient id="co" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffeeb8" stopOpacity=".3" /><stop offset="1" stopColor="#ffeeb8" stopOpacity="0" /></linearGradient>
          <pattern id="fz" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M1 1L3 3M5 4L6 6" stroke="#fff" strokeWidth="1" opacity=".14" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 60}, (_, i) => <path key={i} transform={`translate(${(i % 15) * 140 + (Math.floor(i / 15) % 2) * 70} ${Math.floor(i / 15) * 150 + 40})`} d="M0 -40C22 -14 22 14 0 40C-22 14 -22 -14 0 -40Z" fill="#2b7a5c" opacity={0.22} />)}
        <path d={`M${860 + wave(t, 1) * 16} -20L300 900H1620L${1060 + wave(t, 1) * 16} -20Z`} fill="url(#co)" />
        <path d="M-40 640H1960V1080H-40Z" fill="url(#tb)" /><path d="M-40 640H1960V1080H-40Z" fill="url(#fz)" /><path d="M0 640H1920" stroke="#8fe0b4" strokeWidth={4} opacity={0.4} /><path d="M0 1010H1920V1080H0Z" fill="#5a3216" /><path d="M0 1010H1920" stroke="#f0c070" strokeWidth={6} />
        {!hidden && <g transform={`translate(960 800) scale(${1 + 0.04 * wave(t, 8) * lift})`}><ellipse cy={14} rx={130} ry={24} fill="url(#sh)" /><rect x={-112} y={-140} width={224} height={150} rx={9} fill="#fff6de" /><path d="M-108 4L-16 -66M108 4L16 -66" stroke="#d3ab6a" strokeWidth={5} /><path d="M-111 -136L-12 -54Q0 -46 12 -54L111 -136Z" fill="#fffdf2" stroke="#d3ab6a" strokeWidth={5} strokeLinejoin="round" /><circle cy={-50} r={22} fill="#d3303a" /></g>}
        {order.map(cup)}
        {SW.map(([a, b, i, j], k) => { const u = (t - a) / (b - a); return u > 0 && u < 1 ? <path key={k} d={`M${X[i]} 890Q${(X[i] + X[j]) / 2} 990 ${X[j]} 890`} fill="none" stroke="#ffe9a8" strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray=".35 2" strokeDashoffset={-(u * 1.35 - 0.35)} opacity={0.65 * Math.sin(Math.PI * u)} /> : null; })}
      </svg>
    </AbsoluteFill>
  );
};
