import React from 'react';
import {useT, wave} from '../lib';
import {arr, mod, S, sh, sm} from './kit1720';

/** Papan jadual: jubin ikon jenis peringkat terbalik berombak antara dua wajah (gunung, pecut, batu, masa). */
const PA = ['#ffb7a6', '#ffe08a', '#a9e3c4', '#a9d3f5', '#cdb8f2', '#ffc4dc'], K = '#2b2f45';
const ic = (k: number, t: number): React.ReactNode => { const s = {stroke: K, strokeWidth: 9, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const}; switch (k % 10) {
  case 0: return <g><path d="M-78 54L-22 -52L6 -4L26 -34L78 54Z" {...s} fill="#fff" /><path d="M-40 -18L-22 -52L-3 -18L-14 -10L-24 -20L-32 -8Z" fill={K} /></g>;
  case 1: return <g><path d="M-10 -66L-48 8H-8L-22 66L46 -14H6L22 -66Z" {...s} fill="#fff" /></g>;
  case 2: return <g>{arr(3, (j) => arr(4, (i) => <rect key={j + '-' + i} x={-76 + i * 40 - (j % 2) * 12} y={-48 + j * 36} width={33} height={29} rx={10} {...s} strokeWidth={7} fill="#fff" />))}</g>;
  case 3: return <g><circle cy={10} r={52} {...s} fill="#fff" /><path d="M-13 -62H13M0 -60V-44" {...s} /><path d="M0 10V-26" {...s} transform={`rotate(${t * 720} 0 10)`} /></g>;
  case 4: return <g><path d="M-80 30Q-50 -40 -20 10T40 0T80 -20" {...s} /><path d="M-80 58H80" {...s} /><circle cx={-20} cy={8} r={11} fill={K} /></g>;
  case 5: return <g><circle cx={-42} cy={22} r={32} {...s} fill="#fff" /><circle cx={42} cy={22} r={32} {...s} fill="#fff" /><path d="M-42 22L-18 -24H28L0 22ZM-22 -36L0 22M24 -40L42 22M-34 -38H-10M24 -40H42" {...s} strokeWidth={7} /></g>;
  case 6: return <g><path d="M-54 66V-62" {...s} /><path d="M-50 -58H62V18H-50Z" {...s} fill="#fff" />{arr(8, (i) => (i + Math.floor(i / 4)) % 2 ? null : <rect key={i} x={-50 + (i % 4) * 28} y={-58 + Math.floor(i / 4) * 38} width={28} height={38} fill={K} />)}</g>;
  case 7: return <g><path d="M-44 -54H44Q42 22 0 26Q-42 22 -44 -54ZM-44 -38Q-80 -36 -70 -8Q-62 8 -36 2M44 -38Q80 -36 70 -8Q62 8 36 2M0 26V50M-32 58H32" {...s} fill="#fff" /></g>;
  case 8: return <g><path d="M-22 -62H22V-42L32 -24V54Q32 66 20 66H-20Q-32 66 -32 54V-24L-22 -42Z" {...s} fill="#fff" /><path d={`M-28 ${8 + 5 * wave(t, 2)}Q0 ${-6 - 5 * wave(t, 2)} 28 ${8 + 5 * wave(t, 2)}V54Q28 62 20 62H-20Q-28 62 -28 54Z`} fill="#6fc3f0" /></g>;
  default: return <g><path d="M0 -66Q50 -60 46 -16Q40 26 0 66Q-40 26 -46 -16Q-50 -60 0 -66Z" {...s} fill="#fff" /><circle cy={-18} r={18} fill={K} /></g>; } };
export const P0969StageTiles: React.FC = () => {
  const t = useT(), C0 = 7, R0 = 4, TW = 240, TH = 230;
  return <S bg="#eef0f7">
    <rect x={40} y={34} width={1840} height={1012} rx={36} fill="#dfe3ef" />
    {arr(R0, (j) => arr(C0, (i) => { const id = j * C0 + i, x = 960 + (i - 3) * (TW + 16), y = 540 + (j - 1.5) * (TH + 14), d = ((i + j * 1.3) / 11) * 0.3, u = mod(t + 0.05 - d), th = sm(0.12, 0.24, u) * 180 + sm(0.6, 0.72, u) * 180, c = Math.cos((th * Math.PI) / 180), face = c >= 0 ? 0 : 1, sy = Math.max(0.015, Math.abs(c)), k = face ? id * 7 + j * 3 + 5 : id * 3 + Math.floor(id / 7) * 2, col = PA[(id + j + face * 3) % 6], lift = 1 - Math.abs(c); return <g key={id} transform={`translate(${x} ${y})`}><rect x={-TW / 2 + 5} y={-TH / 2 * sy + 11 + lift * 16} width={TW - 10} height={TH * sy} rx={26} fill="#9aa3bd" opacity={0.35} /><g transform={`scale(${1 + 0.06 * lift} ${sy * (1 + 0.06 * lift)})`}><rect x={-TW / 2} y={-TH / 2} width={TW} height={TH} rx={26} fill={sh(col, -0.14 * lift)} /><rect x={-TW / 2 + 9} y={-TH / 2 + 9} width={TW - 18} height={TH - 18} rx={19} fill="none" stroke="#fff" strokeWidth={4} opacity={0.6} />{ic(k, t)}</g></g>; }))}
  </S>;
};
