import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Geometri minimal: cermin isyarat di puncak gunung memantul cahaya matahari, pancar menyapu lembah dan berkelip. Ruang teks langit kanan. */
export const D463SignalMirror: React.FC = () => {
  const t = useT(), MX = 640, MY = 470, a = 0.3 + 0.24 * wave(t, 1), fl = 0.35 + 0.65 * Math.min(1, pulse((t * 3) % 1, 0.2, 0.09) + pulse((t * 3) % 1, 0.45, 0.09) + pulse((t * 3) % 1, 0.7, 0.09)), LG = 1800, sp = 0.075, ex = MX + Math.cos(a) * LG, ey = MY + Math.sin(a) * LG;
  const ray = (w: number) => `M${MX} ${MY}L${MX + Math.cos(a - w) * LG} ${MY + Math.sin(a - w) * LG}L${MX + Math.cos(a + w) * LG} ${MY + Math.sin(a + w) * LG}Z`;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="sk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffb56b" /><stop offset="0.35" stopColor="#e86f7a" /><stop offset="0.7" stopColor="#7a4aa0" /><stop offset="1" stopColor="#3d2a78" /></linearGradient><linearGradient id="bm" gradientUnits="userSpaceOnUse" x1={MX} y1={MY} x2={ex} y2={ey}><stop offset="0" stopColor="#fff6cf" stopOpacity="0.95" /><stop offset="0.6" stopColor="#ffe08a" stopOpacity="0.4" /><stop offset="1" stopColor="#ffe08a" stopOpacity="0" /></linearGradient><linearGradient id="in" gradientUnits="userSpaceOnUse" x1={210} y1={210} x2={MX} y2={MY}><stop offset="0" stopColor="#fff6cf" stopOpacity="0.8" /><stop offset="1" stopColor="#fff6cf" stopOpacity="0.35" /></linearGradient><radialGradient id="gl"><stop offset="0" stopColor="#fff" /><stop offset="0.2" stopColor="#fff3b8" stopOpacity="0.8" /><stop offset="1" stopColor="#ffe08a" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      {[300, 226, 160].map((r, i) => <circle key={r} cx={210} cy={210} r={r + wave(t, 1, i * 0.2) * 9} fill="#fff1b8" opacity={0.13 + i * 0.06} />)}<circle cx={210} cy={210} r={104} fill="#fff6cf" />
      {[[0.2, 150, 330], [0.65, 250, 240]].map(([p, y, w], i) => <g key={i} transform={`translate(${((p + t) % 1) * (W + 600) - 300} ${y})`} opacity={0.35}><rect x={-w / 2} width={w} height={22} rx={11} fill="#fff" /><rect x={-w / 4} y={-26} width={w * 0.6} height={22} rx={11} fill="#fff" /></g>)}
      {/* banjaran jauh ke dekat */}
      <path d="M0 720L240 560L420 660L760 480L1000 640L1260 500L1500 640L1720 540L1920 640V1080H0Z" fill="#8f5aa8" /><path d="M760 480L1000 640L820 700ZM1260 500L1500 640L1330 690ZM240 560L420 660L290 700ZM1720 540L1920 640V760L1800 690Z" fill="#7a4896" />
      <path d="M0 860L300 740L700 830L1050 690L1360 800L1640 660L1920 780V1080H0Z" fill="#5f3d92" /><path d="M1050 690L1360 800L1150 880ZM1640 660L1920 780V900L1760 850ZM300 740L700 830L420 900Z" fill="#4f3180" />
      <path d={ray(sp * 1.8)} fill="url(#bm)" opacity={0.35 * fl} /><path d={ray(sp)} fill="url(#bm)" opacity={0.75 * fl} /><path d={ray(sp * 0.3)} fill="url(#bm)" opacity={fl} />
      {/* sungai lembah */}
      <path d="M1250 1080C1290 990 1420 960 1380 900C1350 860 1440 830 1480 806L1500 812C1470 846 1410 866 1444 900C1500 970 1420 1000 1460 1080Z" fill="#ffc07f" opacity={0.75} /><path d="M1000 1080L1180 930L1300 1010L1220 1080ZM1500 1080L1640 960L1920 1060V1080Z" fill="#43286f" />
      {/* puncak depan */}
      <path d="M0 1080V930L180 800L330 700L470 560L560 520L700 512L800 590L900 740L1010 850L1180 1080Z" fill="#2f1d5c" /><path d="M700 512L800 590L900 740L1010 850L1180 1080H760L700 860L740 700Z" fill="#23154a" /><path d="M180 800L330 700L470 560L560 520L500 660L380 780L300 940L120 1080H0V930Z" fill="#3e2874" /><path d="M560 520L700 512L740 560L640 590L590 570L540 620L500 610Z" fill="#fff1d8" /><path d="M700 512L800 590L770 610L740 560Z" fill="#d9b8d8" />
      <path d="M210 210L640 470" stroke="url(#in)" strokeWidth={20} opacity={0.6} /><path d="M210 210L640 470" stroke="#fff" strokeWidth={5} opacity={0.6} strokeDasharray="60 40" strokeDashoffset={-t * 100 * 8} />
      {/* tripod + cermin */}
      <path d={`M${MX} ${MY + 6}L${MX - 34} 536M${MX} ${MY + 6}L${MX + 38} 534M${MX} ${MY + 6}V542`} stroke="#1a0f3a" strokeWidth={9} strokeLinecap="round" /><g transform={`translate(${MX} ${MY}) rotate(${(a * 180) / Math.PI * 0.5 + 32})`}><rect x={-13} y={-52} width={26} height={104} rx={9} fill="#1a0f3a" /><rect x={-7} y={-45} width={14} height={90} rx={6} fill="#fff6cf" /></g>
      <g transform={`translate(${MX} ${MY})`}><circle r={150 * (0.5 + 0.6 * fl)} fill="url(#gl)" opacity={0.9} />{[0, 45, 90, 135].map((q, i) => <path key={q} transform={`rotate(${q + t * 90})`} d={`M0 ${-(i % 2 ? 90 : 170) * fl}L6 0L0 ${(i % 2 ? 90 : 170) * fl}L-6 0Z`} fill="#fff" />)}</g>
      {[[300, 940, 1], [420, 1000, 1.3], [130, 1010, 1.2], [900, 1010, 1.1], [1000, 1050, 1.3]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -110L34 0H-34Z" fill="#1a0f3a" /><path d="M0 -110L34 0H6Z" fill="#120a2a" /></g>)}
      <path d={`M0 ${TAU}`} />
    </svg></AbsoluteFill>
  );
};
