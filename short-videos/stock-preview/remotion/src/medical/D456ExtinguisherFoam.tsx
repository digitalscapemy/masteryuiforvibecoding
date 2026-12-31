import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Grafik rata tebal: alat pemadam api menyembur, api dalam tong mengecil sampai padam, kemudian menyala semula perlahan. Ruang teks atas. */
const S = (a: number, b: number, t: number) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
const R = '#e5322d', RD = '#b01f22', K = '#231a2e', Y = '#ffc72e';
const PF = (() => { const r = mulberry32(5); return Array.from({length: 64}, () => ({p: r(), y: r() - 0.5, s: r(), k: 5 + Math.floor(r() * 3)})); })();
const flame = (w: number, h: number, a: number, b: number) => `M${-w} 0C${-w * 1.25} ${-h * 0.32} ${-w * 0.66} ${-h * 0.42} ${-w * 0.62 + a * 0.6} ${-h * 0.72}C${-w * 0.3} ${-h * 0.62} ${-w * 0.26} ${-h * 0.76} ${a} ${-h}C${w * 0.34} ${-h * 0.74} ${w * 0.24} ${-h * 0.56} ${w * 0.6 + b * 0.6} ${-h * 0.78}C${w * 0.62} ${-h * 0.42} ${w * 1.28} ${-h * 0.34} ${w} 0Z`;
export const D456ExtinguisherFoam: React.FC = () => {
  const t = (useT() + 0.1) % 1, sp = S(0.18, 0.22, t) * (1 - S(0.62, 0.66, t)), f = 1 - S(0.26, 0.58, t) + S(0.72, 0.98, t), fm = S(0.3, 0.56, t) * (1 - S(0.7, 0.92, t)), sq = S(0.15, 0.18, t) * (1 - S(0.64, 0.68, t)), jit = sp * wave(t, 40) * 2.4, a = wave(t, 5) * 26, b = wave(t, 7, 0.3) * 22;
  return (
    <AbsoluteFill style={{background: Y}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <path d="M0 0H900L560 1080H0Z" fill="#ffd45c" /><circle cx={1420} cy={600} r={(300 + 26 * wave(t, 3)) * (0.35 + 0.65 * f)} fill="#ffae1f" /><circle cx={1420} cy={620} r={(210 + 20 * wave(t, 3, 0.2)) * (0.3 + 0.7 * f)} fill="#ff941f" />
      <rect y={900} width={W} height={180} fill={K} /><rect y={900} width={W} height={18} fill="#fff" />
      {/* asap */}
      {Array.from({length: 9}, (_, i) => { const u = (t * 3 + i / 9) % 1; return <circle key={i} cx={1420 + wave(t, 1, i / 9) * 60 + u * 60} cy={560 - u * 560} r={(36 + u * 74) * (0.35 + 0.65 * (fm * 0.7 + f * 0.5))} fill={i % 2 ? '#8a7a86' : '#6b5c6b'} opacity={0.6 * Math.sin(Math.PI * u)} />; })}
      {/* api */}
      {f > 0.02 && <g transform={`translate(1420 690) scale(${0.3 + 0.7 * f} ${f})`}><path d={flame(172, 430, a, b)} fill={R} /><path d={flame(124, 306, a * 0.7, b * 0.7)} fill="#ff7a1f" /><path d={flame(76, 184, a * 0.5, b * 0.4)} fill="#ffe27a" /></g>}
      {/* tong */}
      <path d="M1240 670H1600L1566 906H1274Z" fill="#4d5a78" /><path d="M1500 670H1600L1566 906H1490Z" fill="#38435e" /><path d="M1262 734H1580M1270 800H1572" stroke="#38435e" strokeWidth={13} /><rect x={1222} y={654} width={396} height={34} rx={17} fill="#7383a8" />
      {/* buih atas tong */}
      {fm > 0.02 && <g transform={`translate(1420 664) scale(${0.5 + 0.5 * fm} ${fm})`}>{[[-150, 0, 48], [-86, -30, 60], [-10, -50, 74], [70, -34, 62], [140, -4, 50], [-120, 24, 40], [110, 22, 44], [0, 0, 80]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r + wave(t, 4, i / 8) * 3} fill={i % 3 === 1 ? '#e6ecf5' : '#fff'} />)}</g>}
      {/* semburan */}
      {sp > 0.01 && <g>{PF.map((p, i) => { const u = (p.p + t * p.k) % 1, x = 806 + u * 620, w = 14 + u * 190; return <circle key={i} cx={x} cy={474 + u * u * 160 + p.y * w} r={(9 + p.s * 14 + u * 36) * sp * Math.min(1, u * 8, (1 - u) * 5)} fill={p.s > 0.6 ? '#e6ecf5' : '#fff'} />; })}</g>}
      {/* pemadam */}
      <g transform={`translate(${460 + jit} 0) rotate(${-3 * sq} 0 900)`}>
        <ellipse cx={20} cy={912} rx={190} ry={16} fill="#120c1a" />
        <path d={`M34 330C180 270 250 330 232 430C224 476 260 480 300 476`} stroke={K} strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M296 446L356 456V494L296 504Z" fill={K} /><rect x={272} y={440} width={34} height={70} rx={9} fill="#7383a8" />
        <path d="M-136 480C-136 410 -80 372 0 372C80 372 136 410 136 480V876Q136 904 108 904H-108Q-136 904 -136 876Z" fill={R} /><path d="M56 382C108 398 136 430 136 480V876Q136 904 108 904H56Z" fill={RD} /><path d="M-104 500C-104 456 -84 428 -56 416" stroke="#ff8f80" strokeWidth={22} fill="none" strokeLinecap="round" /><path d="M-104 540V600" stroke="#ff8f80" strokeWidth={22} strokeLinecap="round" />
        <rect x={-136} y={560} width={272} height={210} fill="#fff" /><rect x={56} y={560} width={80} height={210} fill="#dfe4ee" /><g transform="translate(-30 664)"><path d="M0 70C-52 70 -64 16 -34 -18C-30 6 -14 6 -14 -16C-14 -44 8 -56 14 -78C20 -46 58 -24 52 24C48 56 28 70 0 70Z" fill={R} /><path d="M2 66C-22 66 -26 36 -4 14C6 30 24 32 20 48C18 60 12 66 2 66Z" fill={Y} /></g><path d="M-120 846H120" stroke={K} strokeWidth={15} opacity={0.35} />
        <rect x={-46} y={316} width={92} height={66} rx={12} fill={K} /><circle cx={-4} cy={348} r={27} fill="#fff" stroke="#7383a8" strokeWidth={8} /><path d="M-4 348L-4 330" stroke={R} strokeWidth={6} strokeLinecap="round" transform={`rotate(${40 - 70 * S(0.18, 0.62, t) * (1 - S(0.75, 0.97, t))} -4 348)`} />
        <path d="M-40 316H40V292H-40Z" fill="#7383a8" /><path d="M-34 300C-120 290 -180 270 -200 236" stroke={K} strokeWidth={24} fill="none" strokeLinecap="round" /><g transform={`rotate(${16 * sq - 22} 20 296)`}><path d="M26 288C-60 262 -150 226 -212 170" stroke={RD} strokeWidth={26} fill="none" strokeLinecap="round" /></g><circle cx={8} cy={296} r={12} fill="#fff" />
      </g>
      <path d={`M0 ${TAU}`} />
    </svg></AbsoluteFill>
  );
};
