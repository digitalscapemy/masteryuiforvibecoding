import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Naif gradient malam: rumah kuarantin di bukit, setiap satu dalam gelembung sabun; hati kecil melayang antara rumah. */
const r = mulberry32(337);
const HS = [[300, 700, 1.05, 0], [660, 610, 0.72, 1], [950, 810, 1.28, 2], [1290, 620, 0.8, 3], [1610, 740, 1.1, 4], [1840, 575, 0.55, 5], [90, 560, 0.5, 6]].sort((a, b) => a[1] - b[1]);
const ST = Array.from({length: 130}, () => [r() * W, r() * 560, 1 + r() * 2.8, r()]);
const TR = Array.from({length: 46}, () => { const x = r() * W; return {x, y: 600 + r() * 440, s: 0.5 + r() * 0.8, c: Math.floor(r() * 3), p: r()}; }).filter((q) => !HS.some((h) => Math.hypot(h[0] - q.x, (h[1] - q.y + 40) * 1.2) < 190 * h[2])).sort((a, b) => a.y - b.y);
const WC = ['#ffcf6b', '#ff9e80', '#f7e3b0', '#a6d8f0', '#ffb3c7', '#d7c4ff', '#ffe39a'], RC = ['#d8527a', '#5a4fc4', '#e07a3f', '#7d3fa8', '#3f7fc4', '#c44f6a', '#4f9f8a'];
const LK = [[0, 2], [2, 4], [1, 3], [3, 4], [0, 1]];

export const D337BubbleHouses: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c1250" /><stop offset="0.5" stopColor="#5a3aa8" /><stop offset="1" stopColor="#c77fd0" /></linearGradient>
        <radialGradient id="bu" cx="0.4" cy="0.35" r="0.68"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.68" stopColor="#bfe4ff" stopOpacity="0.09" /><stop offset="0.88" stopColor="#ff9ee0" stopOpacity="0.32" /><stop offset="1" stopColor="#a8fff0" stopOpacity="0.62" /></radialGradient>
        <radialGradient id="wg"><stop offset="0" stopColor="#ffd873" stopOpacity="0.7" /><stop offset="1" stopColor="#ffd873" stopOpacity="0" /></radialGradient><radialGradient id="mn" cx="0.4" cy="0.4"><stop offset="0" stopColor="#fffbe6" /><stop offset="1" stopColor="#ffe08a" /></radialGradient>
        {['#6a4bb8', '#4f3aa0', '#3a2a84', '#2a1d68'].map((c, i) => <linearGradient key={i} id={`h${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} /><stop offset="1" stopColor="#1c1250" /></linearGradient>)}
      </defs>
      <rect width={W} height={H} fill="url(#a)" />
      {ST.map(([x, y, s, p], i) => <circle key={i} cx={x} cy={y} r={s * (0.75 + 0.35 * wave(t, 2, p))} fill="#fff4d0" opacity={0.55 + 0.4 * wave(t, 2, p)} />)}
      <circle cx={1560} cy={190} r={190} fill="url(#wg)" opacity={0.7} /><circle cx={1560} cy={190} r={86} fill="url(#mn)" /><circle cx={1535} cy={170} r={14} fill="#f2c968" opacity={0.6} /><circle cx={1588} cy={214} r={20} fill="#f2c968" opacity={0.5} />
      <path d={`M0 560Q300 420 620 540T1240 520T${W} 470V${H}H0Z`} fill="url(#h0)" /><path d={`M0 640Q420 520 860 640T${W} 600V${H}H0Z`} fill="url(#h1)" /><path d={`M0 760Q360 660 780 780T1500 750T${W} 740V${H}H0Z`} fill="url(#h2)" /><path d={`M0 920Q520 820 1040 920T${W} 880V${H}H0Z`} fill="url(#h3)" />
      {TR.map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y}) scale(${q.s}) rotate(${2 * wave(t, 1, q.p)})`}><rect x={-5} y={-24} width={10} height={28} fill="#2a1550" /><path d="M0 -120C30 -90 40 -40 26 -20H-26C-40 -40 -30 -90 0 -120Z" fill={['#4f9f8a', '#3f7fa8', '#6a5fd0'][q.c]} /><path d="M0 -120C-20 -90 -30 -44 -20 -22" stroke="#a8f0dc" strokeWidth={4} fill="none" opacity={0.4} /></g>)}
      {HS.map(([x, y, s, k], i) => {
        const br = 1 + 0.035 * wave(t, 2, k * 0.17), on = 0.55 + 0.45 * wave(t, 1, k * 0.23);
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <ellipse cy={6} rx={150} ry={24} fill="#160d42" opacity={0.6} /><circle cy={-50} r={170} fill="url(#wg)" opacity={0.3 * on + 0.15} />
            <path d="M-78 0V-96H78V0Z" fill={WC[k]} /><path d="M30 0V-96H78V0Z" fill="#5a2a7a" opacity={0.18} /><path d="M-98 -90L0 -168L98 -90Z" fill={RC[k]} /><path d="M-98 -90L0 -168L14 -156L-64 -90Z" fill="#fff" opacity={0.2} /><rect x={36} y={-168} width={24} height={46} fill={RC[k]} />
            {[0, 1, 2].map((j) => { const q = (t * 2 + j / 3 + k * 0.1) % 1; return <circle key={j} cx={48 + 16 * q} cy={-176 - 34 * q} r={6 + 10 * q} fill="#fff" opacity={0.5 * Math.sin(Math.PI * q)} />; })}
            <rect x={-60} y={-74} width={42} height={42} rx={6} fill="#ffe99a" opacity={0.4 + 0.6 * on} /><path d="M-39 -74V-32M-60 -53H-18" stroke={RC[k]} strokeWidth={5} /><rect x={20} y={-74} width={42} height={42} rx={6} fill="#ffe99a" opacity={0.4 + 0.6 * (0.5 - 0.5 * wave(t, 1, k * 0.23))} /><path d="M41 -74V-32M20 -53H62" stroke={RC[k]} strokeWidth={5} /><path d="M-15 0V-34A15 15 0 0 1 15 -34V0Z" fill={RC[k]} /><circle cx={8} cy={-16} r={3} fill="#fff" />
            <g transform={`translate(0 -62) scale(${br} ${2 - br})`}><circle r={160} fill="url(#bu)" stroke="#fff" strokeOpacity={0.6} strokeWidth={3} /><path d="M-120 -66A137 137 0 0 1 -40 -131" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.85} /><path d="M112 86A141 141 0 0 1 66 124" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.6} /><path d={`M-140 ${20 + 10 * wave(t, 1)}Q0 ${70 + 16 * wave(t, 1, 0.2)} 146 ${30 - 10 * wave(t, 1)}`} stroke="#ffc0ee" strokeWidth={6} fill="none" opacity={0.25} /></g>
          </g>
        );
      })}
      {LK.map(([a, b], i) => { const A = HS.find((h) => h[3] === a)!, B = HS.find((h) => h[3] === b)!, q = (t * 1 + i * 0.21) % 1, x = A[0] + (B[0] - A[0]) * q, y = A[1] - 230 * A[2] + (B[1] - 230 * B[2] - A[1] + 230 * A[2]) * q - 110 * Math.sin(Math.PI * q); return <g key={i} transform={`translate(${x} ${y}) rotate(${12 * wave(t, 3, i * 0.2)}) scale(${0.5 * Math.sin(Math.PI * q) + 0.12})`} opacity={Math.min(1, Math.sin(Math.PI * q) * 3)}><path d="M0 48C-84 -10 -54 -76 0 -36C54 -76 84 -10 0 48Z" fill="#ff7fa8" /><path d="M-36 -26Q-30 -46 -14 -44" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /></g>; })}
    </svg>
  );
};
void TAU;
