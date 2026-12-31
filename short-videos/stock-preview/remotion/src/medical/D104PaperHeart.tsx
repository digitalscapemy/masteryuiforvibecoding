import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Terowong kertas: lubang bentuk jantung anatomi bertindih makin dalam, setiap helai berdegup lewat sedikit. */
const HEART = 'M-60 -330C-70 -390 0 -400 0 -345L8 -270C30 -290 40 -350 70 -395C100 -430 170 -400 160 -355C150 -320 120 -300 118 -262C160 -290 210 -300 262 -300C300 -296 300 -240 262 -236C230 -236 210 -226 196 -210C300 -190 350 -80 330 50C310 200 210 330 90 395C40 420 0 410 -40 380C-190 280 -300 140 -300 -20C-300 -130 -250 -200 -170 -215C-190 -250 -200 -300 -195 -360C-190 -405 -120 -405 -118 -360C-116 -320 -110 -280 -92 -250C-70 -260 -56 -290 -60 -330Z';
const COL = ['#fbf1e4', '#ffc9b5', '#ff9f8c', '#f0716c', '#cf4a56', '#9d2c49', '#5f1b3d', '#33122e'];
const BIG = 'M-3000 -3000H3000V3000H-3000Z';
const R = mulberry32(9);
const SPECK = Array.from({length: 240}, () => [R() * W, R() * H, 1 + R() * 1.6, R()]);
const beat = (x: number) => { const u = ((x % 1) + 1) % 1; return Math.exp(-(((u - 0.25) / 0.1) ** 2)) + 0.55 * Math.exp(-(((u - 0.5) / 0.1) ** 2)); };

export const D104PaperHeart: React.FC = () => {
  const t = useT();
  const S = (i: number) => (1.12 - i * 0.135) * (1 + 0.055 * beat(t * 6 - i * 0.07));
  const T = (i: number) => `translate(${1290 + wave(t, 1, i * 0.05) * i * 2.2} ${548 + wave(t, 1, 0.25 + i * 0.05) * i * 1.6}) rotate(${(i % 2 ? 1 : -1) * i * 0.9}) scale(${S(i)})`;
  const vein = (d: string, c: string, k: number) => <g key={d} fill="none" strokeLinecap="round"><path d={d} transform="translate(5 8)" stroke="#1a0719" strokeOpacity={0.45} strokeWidth={k} /><path d={d} stroke={c} strokeWidth={k} /></g>;
  return (
    <AbsoluteFill style={{background: COL[0]}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#f3dfca" /></linearGradient>
          {COL.slice(1).map((_, i) => <clipPath key={i} id={`c${i}`}><path d={HEART} transform={T(i)} /></clipPath>)}
        </defs>
        <rect width={W} height={H} fill="url(#p)" />
        {SPECK.map((s, i) => <circle key={i} cx={s[0]} cy={s[1]} r={s[2]} fill={s[3] > 0.5 ? '#d9bfa3' : '#fff'} opacity={0.5} />)}
        {COL.slice(1).map((c, i) => (
          <g key={i}>
            <path d={HEART} transform={T(i)} fill={c} />
            <g clipPath={`url(#c${i})`}>
              {[26, 18, 11, 5].map((o, k) => <g key={k} transform={`translate(${o} ${o * 1.35})`}><path fillRule="evenodd" d={BIG + HEART} transform={T(i)} fill="#2a0a1c" opacity={0.13} /></g>)}
              {i === 6 && <g transform={T(6)}>
                {vein('M-20 -300C-10 -120 -120 -60 -150 90', '#3fb0a8', 26)}{vein('M20 -300C10 -80 120 40 60 280', '#ff8d78', 28)}{vein('M36 -60C120 -60 180 -20 200 70', '#ff8d78', 18)}{vein('M-70 -90C-20 0 -60 100 -30 220', '#3fb0a8', 17)}
                {[0, 1, 2, 3, 4, 5].map((k) => { const u = (k / 6 + t * 3) % 1; return <circle key={k} cx={20 + 60 * u + 60 * Math.sin(Math.PI * u)} cy={-280 + 560 * u} r={15 * Math.sin(Math.PI * u) ** 0.5} fill="#ffe3c9" />; })}
              </g>}
            </g>
            <path d={HEART} transform={T(i)} fill="none" stroke="#fff6ea" strokeWidth={3.4} opacity={0.55} />
          </g>
        ))}
        {/* hati kertas kecil terapung di ruang kosong bawah kiri */}
        {[[170, 900, 0.9, 0], [300, 965, 0.6, 0.3], [430, 905, 0.74, 0.6]].map(([x, y, s, p], i) => {
          const f = Math.abs(Math.cos(TAU * (t + p))) * 0.5 + 0.5, L = `scale(${s * f} ${s})`, d = 'M0 34C-60 -6 -44 -52 -18 -46C-6 -44 0 -34 0 -28';
          return <g key={i} transform={`translate(${x} ${y + wave(t, 1, p) * 16}) rotate(${wave(t, 1, p) * 12})`}><path d={`${d}C0 -34 6 -44 18 -46C44 -52 60 -6 0 34Z`} transform={`translate(9 14) ${L}`} fill="#8a5a44" opacity={0.2} /><path d={`${d}C0 -34 6 -44 18 -46C44 -52 60 -6 0 34Z`} transform={L} fill={COL[2 + i]} /><path d={`${d}Z`} transform={L} fill="#fff" opacity={0.18} /></g>;
        })}
      </svg>
    </AbsoluteFill>
  );
};
