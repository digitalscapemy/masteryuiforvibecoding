import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pandangan dalam kanta teleskop: hilal nipis hanyut perlahan dalam reticle, udara senja beralun, burung melintas. */
const CX = 1180, CY = 540, RR = 470;
const R = mulberry32(23);
const CRAT = Array.from({length: 46}, () => { const a = R() * TAU, q = Math.sqrt(R()) * 0.93; return {x: q * Math.cos(a), y: q * Math.sin(a), s: 0.03 + R() * 0.09}; });
const BAND = Array.from({length: 9}, (_, i) => ({y: 560 + i * 52, p: R(), k: 1 + (i % 2), h: 20 + R() * 44, o: 0.1 + R() * 0.16}));

export const M264EyepieceHilal: React.FC = () => {
  const t = useT();
  const mx = CX + wave(t, 1) * 46, my = CY - 60 + wave(t, 1, 0.25) * 26, r = 148, foc = wave(t, 1, 0.6);
  // sabit nipis: tepi luar bulatan, tepi dalam elips
  const cres = (k: number, w: number) => `M0 ${-r * k}A${r * k} ${r * k} 0 0 1 0 ${r * k}A${r * k * w} ${r * k} 0 0 0 0 ${-r * k}Z`;
  const birds = [0, 1, 2, 3, 4].map((i) => ({x: (((t + i * 0.022) % 1) * 1500) - 750, y: -140 + (i % 2 ? 1 : -1) * i * 22 - 90 * (t + i * 0.022), f: wave(t, 10, i * 0.23)}));
  return (
    <AbsoluteFill style={{background: '#07070b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <clipPath id="eye"><circle cx={CX} cy={CY} r={RR} /></clipPath>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#28336e" /><stop offset="0.38" stopColor="#7d548c" /><stop offset="0.66" stopColor="#e07a5f" /><stop offset="0.86" stopColor="#ffb866" /><stop offset="1" stopColor="#ffe0a0" /></linearGradient>
          <radialGradient id="vg"><stop offset="0.7" stopColor="#000" stopOpacity="0" /><stop offset="0.93" stopColor="#050308" stopOpacity="0.5" /><stop offset="1" stopColor="#000" stopOpacity="0.95" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#fff2d0" stopOpacity="0.45" /><stop offset="1" stopColor="#fff2d0" stopOpacity="0" /></radialGradient>
          <linearGradient id="cr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffd9a8" /><stop offset="1" stopColor="#fffdf2" /></linearGradient>
          <linearGradient id="mt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8a6a3a" /><stop offset="0.3" stopColor="#2c2015" /><stop offset="0.6" stopColor="#0f0b09" /><stop offset="1" stopColor="#6d4f28" /></linearGradient>
          <radialGradient id="room" cx="0.6" cy="0.5" r="0.7"><stop offset="0" stopColor="#2a1a1c" /><stop offset="1" stopColor="#050508" /></radialGradient>
          <clipPath id="disc"><circle r={r} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#room)" />
        {/* gelang badan kanta */}
        <circle cx={CX} cy={CY} r={RR + 220} fill="none" stroke="#0c090a" strokeWidth={170} /><circle cx={CX} cy={CY} r={RR + 112} fill="none" stroke="url(#mt)" strokeWidth={54} />
        <g transform={`rotate(${foc * 16} ${CX} ${CY})`}>{Array.from({length: 90}, (_, i) => <rect key={i} x={CX - 7} y={CY - RR - 176} width={14} height={36} rx={4} fill="#3b2c1c" stroke="#8a6a3a" strokeWidth={1.4} transform={`rotate(${i * 4} ${CX} ${CY})`} />)}<path d={`M${CX - 12} ${CY - RR - 130}h24l-12 22Z`} fill="#e07a5f" transform={`rotate(-58 ${CX} ${CY})`} /></g>
        <circle cx={CX} cy={CY} r={RR + 80} fill="none" stroke="#d6aa63" strokeWidth={3} opacity={0.7} /><circle cx={CX} cy={CY} r={RR + 42} fill="none" stroke="#151012" strokeWidth={86} />
        <g clipPath="url(#eye)">
          <rect width={W} height={H} fill="url(#sk)" />
          {BAND.map((b, i) => { let d = ''; for (let x = CX - 500; x <= CX + 500; x += 25) d += `${d ? 'L' : 'M'}${x} ${(b.y + 9 * Math.sin(TAU * (x / 500 + b.k * t + b.p)) + 4 * Math.sin(TAU * (x / 200 - b.k * t))).toFixed(1)}`; return <path key={i} d={d} stroke={i % 2 ? '#fff0c4' : '#b4506a'} strokeWidth={b.h} opacity={b.o} fill="none" />; })}
          <g transform={`translate(${mx} ${my}) rotate(58)`}>
            <circle r={330} fill="url(#gl)" opacity={0.8} />
            <circle r={r} fill="#d5a0b0" opacity={0.17} /><g clipPath="url(#disc)" opacity={0.12}>{CRAT.map((c, i) => <circle key={i} cx={c.x * r} cy={c.y * r} r={c.s * r} fill="#3a2350" />)}</g>
            <g transform={`skewY(${wave(t, 5) * 0.5}) scale(${1 + wave(t, 7, 0.2) * 0.004} 1)`}><path d={cres(1.012, 0.86)} fill="#ffb27a" opacity={0.5} /><path d={cres(1, 0.885)} fill="url(#cr)" />
              {Array.from({length: 17}, (_, i) => { const a = (-64 + i * 8) * Math.PI / 180, w = 0.955 - 0.02 * (i % 3); return <ellipse key={i} cx={r * w * Math.cos(a)} cy={r * w * Math.sin(a)} rx={2.4} ry={4 + (i % 4)} fill="#c98f74" opacity={0.6} />; })}</g>
          </g>
          {birds.map((b, i) => <path key={i} transform={`translate(${CX + b.x} ${CY + 210 + b.y})`} d={`M-22 ${-9 * b.f - 3}Q-9 ${-8 - 3 * b.f} 0 0Q9 ${-8 - 3 * b.f} 22 ${-9 * b.f - 3}Q9 ${-3} 0 5Q-9 -3 -22 ${-9 * b.f - 3}Z`} fill="#3a1a3c" />)}
          {/* ufuk: laut dan perahu kecil */}
          <path d={`M600 ${CY + 372}H1760V1080H600Z`} fill="#7a3a55" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${CX - 220 + i * 18 + wave(t, 2, i * 0.2) * 20} ${CY + 384 + i * 14}h${440 - i * 50}`} stroke="#ffc98a" strokeWidth={4} strokeDasharray={`${50 - i * 4} ${24 + i * 6}`} opacity={0.7} />)}
          <g transform={`translate(${CX - 200} ${CY + 372 + wave(t, 2) * 2}) scale(0.7)`} fill="#3a1a3c"><path d="M-60 -8C-20 6 40 4 76 -16L56 12H-44Z" /><path d="M-40 -14C0 -50 20 -90 28 -130C44 -80 40 -40 26 -14Z" /></g>
          {/* reticle berputar perlahan */}
          <g transform={`translate(${CX} ${CY}) rotate(${t * 90})`} stroke="#2a0f1c" strokeWidth={2.4} fill="none" opacity={0.75}><circle r={210} /><circle r={330} strokeWidth={1.6} />{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 -40V-460" />{Array.from({length: 14}, (_, i) => <path key={i} d={`M${i % 5 ? -7 : -14} ${-66 - i * 26}H${i % 5 ? 7 : 14}`} />)}</g>)}</g>
          <circle cx={CX} cy={CY} r={RR} fill="url(#vg)" />
          <path d={`M${CX - 390} ${CY - 160 + foc * 8}A424 424 0 0 1 ${CX - 130} ${CY - 402}C${CX - 240} ${CY - 330} ${CX - 330} ${CY - 240} ${CX - 390} ${CY - 160 + foc * 8}Z`} fill="#fff" opacity={0.1} />
        </g>
        <circle cx={CX} cy={CY} r={RR} fill="none" stroke="#c79a55" strokeWidth={3} opacity={0.6} />
      </svg>
    </AbsoluteFill>
  );
};
