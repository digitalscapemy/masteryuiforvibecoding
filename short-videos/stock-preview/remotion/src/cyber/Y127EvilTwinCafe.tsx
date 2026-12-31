import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Flat editorial: dua penghala kembar di meja kafe, bayang satu daripadanya bertanduk. */
const steam = (x: number, y: number, t: number, p: number) => 'M' + Array.from({length: 16}, (_, k) => { const u = k / 15; return `${(x + Math.sin(TAU * (u * 1.3 - t * 2 + p)) * 26 * u).toFixed(1)} ${(y - u * 200).toFixed(1)}`; }).join('L');

const Router: React.FC<{x: number; bad?: boolean; t: number}> = ({x, bad, t}) => (
  <g transform={`translate(${x} 760)`}>
    <path d="M-104 -60V-240M104 -60V-240" stroke="#33302a" strokeWidth={18} strokeLinecap="round" /><circle cx={-104} cy={-246} r={13} fill={bad ? '#c8502f' : '#6b7a3a'} /><circle cx={104} cy={-246} r={13} fill={bad ? '#c8502f' : '#6b7a3a'} />
    <path d="M-160 -84H160L176 0H-176Z" fill="#fdf5e4" /><path d="M-160 -84H160L163 -66H-163Z" fill="#fff" /><path d="M-176 0H176L170 22H-170Z" fill="#33302a" />
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={-110 + i * 44} cy={-32} r={9} fill={bad ? '#c8502f' : '#6b7a3a'} opacity={0.35 + 0.65 * Math.max(0, wave(t, 3 + i, i * 0.27))} />)}<rect x={80} y={-40} width={58} height={15} rx={7} fill="#d9cbb0" />
    {[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1, R = 40 + u * 210; return <path key={i} d={`M${-R * 0.72} ${-150 - R * 0.7}A${R} ${R} 0 0 1 ${R * 0.72} ${-150 - R * 0.7}`} fill="none" stroke={bad ? '#c8502f' : '#6b7a3a'} strokeWidth={20} strokeLinecap="round" opacity={Math.min(1, u * 6) * (1 - u)} />; })}
    <circle cy={-150} r={17} fill={bad ? '#c8502f' : '#6b7a3a'} />
  </g>
);

export const Y127EvilTwinCafe: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#efe0c0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#e9d6ae" />
        {/* tingkap */}
        <rect x={200} y={-20} width={1520} height={640} fill="#a9bfa0" /><path d="M200 620V420C330 360 420 440 540 400C700 340 800 430 960 390C1120 350 1240 440 1400 390C1540 350 1620 400 1720 380V620Z" fill="#7f9a72" />
        {Array.from({length: 8}, (_, i) => { const x = ((i * 260 + t * 1040) % 2080) - 180; return <g key={i} transform={`translate(${x} ${i % 2 ? 588 : 560})`} opacity={x > 90 && x < 1700 ? 1 : 0}><path d="M-70 0V-24C-64 -30 -50 -32 -38 -34L-16 -60H34L58 -32C74 -30 80 -24 80 0Z" fill={['#c8502f', '#e8b04a', '#4c5a34', '#f4ead2'][i % 4]} /><path d="M-24 -36L-10 -52H8V-36ZM16 -36V-52H30L44 -36Z" fill="#dfeadb" /><circle cx={-38} r={14} fill="#33302a" /><circle cx={48} r={14} fill="#33302a" /></g>; })}
        <path d="M-40 -20H200V640H-40ZM1720 -20H1960V640H1720Z" fill="#e9d6ae" /><path d="M200 -20V620H1720V-20M960 -20V620" stroke="#5b4630" strokeWidth={26} fill="none" /><rect x={160} y={606} width={1600} height={34} fill="#5b4630" />
        <path d={'M160 -20H1760V60' + Array.from({length: 16}, () => 'a50 44 0 0 1 -100 0').join('') + 'Z'} fill="#c8502f" />{Array.from({length: 8}, (_, i) => <path key={i} d={`M${160 + i * 200} -20h100V60a50 44 0 0 1 -100 0Z`} fill="#f4ead2" />)}
        {/* pasu */}
        <g transform="translate(110 640)"><path d="M-60 0H60L44 110H-44Z" fill="#c8502f" /><path d="M-66 -10H66V16H-66Z" fill="#a83e22" />{[-64, -34, -8, 20, 48, 72].map((a, i) => <path key={i} transform={`rotate(${a - 4 + wave(t, 1, i * 0.14) * 4})`} d="M0 0C-34 -70 -26 -170 0 -230C26 -170 34 -70 0 0Z" fill={i % 2 ? '#4c5a34' : '#6b7a3a'} />)}</g>
        {/* meja + bayang */}
        <rect y={744} width={W} height={336} fill="#b9764a" /><rect y={744} width={W} height={12} fill="#d9986a" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${i * 460 - 200} ${830 + (i % 3) * 70}h340`} stroke="#9a5c35" strokeWidth={8} strokeLinecap="round" />)}
        <path d="M400 782H760L860 960H470Z" fill="#7c4526" opacity={0.7} /><path d="M480 960L500 1040M850 960L880 1040" stroke="#7c4526" strokeWidth={26} opacity={0.7} strokeLinecap="round" />
        <g transform={`translate(1340 782) skewX(${-18 + wave(t, 1) * 3}) scale(1 ${1 + wave(t, 2) * 0.05})`} fill="#5b1c10" opacity={0.86}><path d="M-176 0H190L170 150H-150Z" /><path d="M-150 140C-170 190 -190 220 -214 262C-150 246 -110 210 -84 150ZM170 140C190 190 210 220 234 262C170 246 130 210 104 150Z" /><path d="M-84 60L-24 92L-74 104ZM104 60L44 92L94 104Z" fill="#ff9a5c" /></g>
        {/* cawan */}
        <g transform="translate(960 800)"><ellipse cx={14} cy={96} rx={190} ry={30} fill="#7c4526" opacity={0.7} /><ellipse cy={80} rx={170} ry={27} fill="#fdf5e4" /><path d="M-104 -60H104C104 20 70 76 0 76C-70 76 -104 20 -104 -60Z" fill="#4c5a34" /><path d="M104 -40C168 -48 168 30 84 28" fill="none" stroke="#4c5a34" strokeWidth={20} /><ellipse cy={-60} rx={104} ry={21} fill="#fdf5e4" /><ellipse cy={-58} rx={90} ry={15} fill="#6b3d1f" /><path d="M-84 -20C-76 20 -56 48 -30 60" stroke="#8a9a5a" strokeWidth={13} fill="none" strokeLinecap="round" />
          {[-44, 0, 44].map((x, i) => <path key={x} d={steam(x, -84, t, i * 0.31)} fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.5} />)}</g>
        <Router x={560} t={t} /><Router x={1340} bad t={t} />
      </svg>
    </AbsoluteFill>
  );
};
