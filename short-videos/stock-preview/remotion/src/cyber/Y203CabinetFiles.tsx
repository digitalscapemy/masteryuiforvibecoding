import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kabinet fail mustard: laci menggelongsor, kertas terbang keluar dalam lingkaran. Vektor rata. */
const R = mulberry32(31);
const SH = Array.from({length: 40}, (_, i) => ({p: i / 40, rad: 0.75 + R() * 0.5, r: R() * 360, v: 1 + Math.floor(R() * 2), k: R()}));
const NAVY = '#16264d';

const Sheet: React.FC<{k: number; f: number}> = ({k, f}) => (
  <g transform={`scale(${Math.max(0.16, Math.abs(f))} 1)`}>
    <path d="M-46 -60H26L46 -40V60H-46Z" fill={f > 0 ? '#fffdf4' : '#d5dcea'} /><path d="M26 -60V-40H46Z" fill="#b8c3da" />
    {k > 0.35 ? <><rect x={-32} y={-34} width={44} height={8} fill="#ef6a4b" /><path d="M-32 -12H32M-32 6H32M-32 24H14" stroke="#8fa0c4" strokeWidth={6} /></>
      : <><circle cx={-12} cy={-18} r={17} fill="#3aa6a0" /><path d="M-12 -18V-35A17 17 0 0 1 5 -18Z" fill="#f4b73b" /><path d="M-32 18H32M-32 36H20" stroke="#8fa0c4" strokeWidth={6} /></>}
  </g>
);

export const Y203CabinetFiles: React.FC = () => {
  const t = useT();
  const dr = [0.5 + 0.5 * wave(t, 1), 0.62 + 0.3 * wave(t, 1, 0.33), 0.35 + 0.35 * wave(t, 1, 0.66)];
  const papers = SH.map((s) => {
    const u = (s.p + t) % 1, a = TAU * (u * 1.6 + 0.42), rr = (90 + 620 * u) * s.rad;
    return {...s, u, x: 640 + u * 700 + Math.cos(a) * rr * 0.62, y: 400 - u * 60 + Math.sin(a) * rr * 0.46, z: Math.min(1, u * 6) * Math.min(1, (1 - u) * 7) * (0.7 + 0.75 * u)};
  });
  return (
    <AbsoluteFill style={{background: '#1f3a6e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#27508c" />
        {/* cahaya tingkap di dinding */}
        <g transform={`translate(${wave(t, 1) * 12} 0)`}><path d="M1010 0H1560L1330 830H700Z" fill="#3468a8" /><path d="M1276 0h26L1040 830h-26zM920 330H1475v22H913z" fill="#27508c" /></g>
        <rect y={830} width={W} height={250} fill="#1b3565" /><rect y={818} width={W} height={18} fill="#3f77b8" />
        <ellipse cx={500} cy={966} rx={400} ry={40} fill={NAVY} opacity={0.65} />
        {/* pasu */}
        <g transform="translate(1690 870)"><path d="M-62 -70H62L44 70H-44Z" fill="#ef6a4b" /><path d="M-62 -70H62L57 -34H-57Z" fill="#c94c36" />{[-58, -34, -10, 14, 38, 62].map((a, i) => <path key={a} d="M0 -66C-34 -150 -22 -240 0 -290C22 -240 34 -150 0 -66Z" transform={`rotate(${a + wave(t, 1, i * 0.17) * 4} 0 -66)`} fill={i % 2 ? '#2b8f83' : '#3aa6a0'} />)}</g>
        {/* kabinet */}
        <path d="M250 170H700V950H250Z" fill="#f2b233" /><path d="M250 170L190 210V965L250 950Z" fill="#b87a1b" /><path d="M250 170L190 210H640L700 170Z" fill="#ffd169" />
        <path d="M270 950h50v26h-50zM630 950h50v26h-50z" fill={NAVY} />
        {[0, 1, 2].map((i) => {
          const y = 205 + i * 245, o = dr[i] * 175, ex = o * 0.75, ey = o * 0.3;
          return (
            <g key={i}>
              <rect x={275} y={y} width={400} height={215} fill="#6e430f" />
              <path d={`M275 ${y}L${275 + ex} ${y + ey}V${y + 215 + ey}L275 ${y + 215}Z`} fill="#b87a1b" />
              <path d={`M275 ${y + 12}L${275 + ex} ${y + ey}H${675 + ex}L675 ${y + 12}Z`} fill="#4a2c0a" />
              {[0.12, 0.3, 0.48, 0.66, 0.84].map((q, j) => <path key={j} d={`M${290 + ex * q} ${y + ey * q + 60}V${y + ey * q - 24 - (j % 2) * 12}h${110 + (j % 3) * 30}l16 20H${655 + ex * q}V${y + ey * q + 60}Z`} fill={['#fff3cf', '#f7d58a', '#ef8a5b', '#fff3cf', '#7fc9c2'][j]} opacity={o > 14 ? 1 : 0} />)}
              <rect x={275 + ex} y={y + ey} width={400} height={215} fill="#ffc64b" /><path d={`M${275 + ex} ${y + ey}h400v14h-400z`} fill="#ffe09a" /><path d={`M${275 + ex} ${y + ey + 203}h400v12h-400z`} fill="#d1912a" />
              <rect x={405 + ex} y={y + ey + 46} width={140} height={46} rx={6} fill="#fff8e2" stroke="#b87a1b" strokeWidth={6} /><path d={`M${430 + ex} ${y + ey + 69}h90`} stroke="#9db0d0" strokeWidth={8} />
              <rect x={400 + ex} y={y + ey + 128} width={150} height={24} rx={12} fill={NAVY} /><rect x={408 + ex} y={y + ey + 130} width={134} height={7} rx={4} fill="#5a75aa" />
            </g>
          );
        })}
        {papers.sort((a, b) => a.z - b.z).map((s, i) => (
          <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.r + 360 * t * (s.v === 1 ? 1 : -1)}) scale(${s.z})`}><Sheet k={s.k} f={Math.cos(TAU * (t * s.v + s.k))} /></g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
