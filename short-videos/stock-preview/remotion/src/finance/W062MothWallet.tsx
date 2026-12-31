import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kartun garis tebal: dompet kulit kosong terbuka dan tertutup, rama-rama kelabu serta habuk keluar dari dalamnya. */
const r = mulberry32(162), CX = 640, CY = 760, K = '#2a1a12';
const MO = Array.from({length: 7}, (_, i) => ({p: i / 7, a: (r() - 0.5) * 900, w: 40 + r() * 90, s: 0.7 + r() * 0.6, f: 16 + Math.floor(r() * 8), c: ['#b9b2a6', '#cfc6b4', '#9c958c'][i % 3], q: r()}));
export const W062MothWallet: React.FC = () => {
  const t = useT(), op = 0.62 + 0.38 * wave(t, 2, -0.12), up = -250 - 160 * op, tilt = 16 * wave(t, 2, -0.1) * 0.12;
  return (
    <AbsoluteFill style={{background: '#f4e7cc'}}>
      <svg width={W} height={H}>
        <defs><pattern id="w62d" width={44} height={44} patternUnits="userSpaceOnUse"><circle cx={12} cy={12} r={4} fill="#e2cfa4" /></pattern></defs>
        <rect width={W} height={H} fill="url(#w62d)" /><circle cx={CX} cy={560} r={470} fill="#fbf3e0" /><path d="M0 930Q960 900 1920 930V1080H0Z" fill="#d9b98a" /><path d="M0 930Q960 900 1920 930" fill="none" stroke={K} strokeWidth={9} />
        <ellipse cx={CX + 30} cy={962} rx={470} ry={34} fill={K} opacity={0.2} />
        <g transform={`rotate(${tilt} ${CX} ${CY})`} stroke={K} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round">
          <path d={`M${CX - 400} ${CY - 60}L${CX - 380} ${CY + up + 30}Q${CX - 370} ${CY + up} ${CX - 330} ${CY + up}H${CX + 330}Q${CX + 370} ${CY + up} ${CX + 380} ${CY + up + 30}L${CX + 400} ${CY - 60}Z`} fill="#8a4f2a" />
          <path d={`M${CX - 356} ${CY + up + 56}Q${CX} ${CY + up + 24} ${CX + 356} ${CY + up + 56}L${CX + 366} ${CY - 60}H${CX - 366}Z`} fill="#5a3018" strokeWidth={8} />
          <path d={`M${CX - 300} ${CY + up + 86}H${CX - 40}M${CX + 40} ${CY + up + 86}H${CX + 300}`} stroke="#d9a066" strokeWidth={6} strokeDasharray="20 16" fill="none" />
          <path d={`M${CX - 300} ${CY - 70}L${CX - 290} ${CY + up * 0.55}H${CX - 60}L${CX - 54} ${CY - 70}Z`} fill="#6f3c1e" strokeWidth={8} /><path d={`M${CX + 54} ${CY - 70}L${CX + 60} ${CY + up * 0.4}H${CX + 290}L${CX + 300} ${CY - 70}Z`} fill="#6f3c1e" strokeWidth={8} />
          <g strokeWidth={5}><path d={`M${CX + 250} ${CY + up * 0.4 + 10}l70 -74M${CX + 270} ${CY + up * 0.4 + 40}l54 -60M${CX + 320} ${CY + up * 0.4 - 64}q-30 40 -6 86`} fill="none" stroke="#8d857a" /></g>
          <path d={`M${CX - 420} ${CY - 90}Q${CX} ${CY - 140 + 30 * op} ${CX + 420} ${CY - 90}L${CX + 396} ${CY + 150}Q${CX + 390} ${CY + 184} ${CX + 350} ${CY + 184}H${CX - 350}Q${CX - 390} ${CY + 184} ${CX - 396} ${CY + 150}Z`} fill="#b06a3a" />
          <path d={`M${CX - 380} ${CY - 56}Q${CX} ${CY - 104 + 30 * op} ${CX + 380} ${CY - 56}M${CX - 366} ${CY + 146}H${CX + 366}`} stroke="#f0c48c" strokeWidth={7} strokeDasharray="24 18" fill="none" />
          <path d={`M${CX - 330} ${CY - 10}q-10 60 8 110`} stroke="#dc9a66" strokeWidth={20} fill="none" />
          <path d={`M${CX + 400} ${CY - 20}h-120a44 44 0 0 0 0 88h124Z`} fill="#8a4f2a" /><circle cx={CX + 288} cy={CY + 24} r={20} fill="#e8b84b" strokeWidth={8} />
        </g>
        {Array.from({length: 9}, (_, i) => { const u = (t * 2 + i / 9) % 1; return <circle key={i} cx={CX - 240 + i * 60 + 26 * Math.sin(u * 6 + i)} cy={CY - 150 - u * 240} r={(12 + (i % 3) * 8) * Math.sin(u * Math.PI)} fill="#fff" stroke={K} strokeWidth={6} opacity={0.9} />; })}
        {MO.map((m, i) => {
          const u = (t + m.p) % 1, x = CX + m.a * 0.25 * Math.min(1, u * 4) + (m.a + 260) * u ** 1.3 + m.w * Math.sin(TAU * (u * 2 + m.q)), y = CY - 190 - 760 * u ** 0.9 + 50 * Math.sin(TAU * (u * 3 + m.q)), fl = 0.3 + 0.7 * Math.abs(wave(t, m.f, m.q)), s = m.s * Math.min(1, u * 9) * (y < -60 ? 0 : 1);
          return <g key={i} transform={`translate(${x} ${y}) rotate(${18 * Math.sin(TAU * (u * 2 + m.q)) + m.a * 0.03}) scale(${s})`} stroke={K} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">{[-1, 1].map((d) => <g key={d} transform={`scale(${d * fl} 1)`}><path d="M6 -8C40 -84 116 -78 108 -28C104 6 50 18 6 8Z" fill={m.c} /><path d="M6 6C44 16 84 34 66 66C44 90 12 56 4 22Z" fill={m.c} /><circle cx={72} cy={-34} r={13} fill="#6f675c" strokeWidth={6} /></g>)}<path d="M0 -26C14 -20 14 40 0 58C-14 40 -14 -20 0 -26Z" fill="#6f675c" /><path d="M-4 -26q-10 -34 -34 -36M4 -26q10 -34 34 -36" fill="none" strokeWidth={6} /></g>;
        })}
        {[[1480, 330, 1, 0], [1660, 520, 0.7, 0.4]].map(([x, y, s, p], i) => <path key={i} transform={`translate(${x} ${y + 14 * wave(t, 2, p)}) scale(${s})`} d="M-60 -20Q-20 -60 0 -20T60 -20" stroke="#d9b98a" strokeWidth={14} strokeLinecap="round" fill="none" />)}
      </svg>
    </AbsoluteFill>
  );
};
