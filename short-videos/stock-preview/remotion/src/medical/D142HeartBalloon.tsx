import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Buku cerita: belon udara panas bentuk hati terapung di lembah pagi, api berdenyut, awan dan bukit bergerak perlahan. */
const R = mulberry32(142);
const HP = 'M0 330C-70 270 -330 120 -330 -90C-330 -230 -230 -300 -140 -300C-70 -300 -20 -262 0 -214C20 -262 70 -300 140 -300C230 -300 330 -230 330 -90C330 120 70 270 0 330Z';
const TREES = Array.from({length: 46}, () => ({x: R() * W, k: R(), s: 0.6 + R() * 0.7, p: R()}));
const Cloud: React.FC<{x: number; y: number; s: number; o: number}> = ({x, y, s, o}) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M-200 30C-230 0 -190 -40 -146 -30C-130 -84 -50 -92 -24 -50C10 -96 96 -80 104 -30C150 -52 206 -20 190 24C180 44 -180 50 -200 30Z" fill="#fff8ee" /><path d="M-200 30C-160 12 -120 26 -80 14C-30 0 20 24 70 12C120 0 160 20 190 24C180 44 -180 50 -200 30Z" fill="#f7cdb8" opacity={0.8} /></g>;
export const D142HeartBalloon: React.FC = () => {
  const t = useT(), fl = Math.max(0, wave(t, 4)) ** 0.6, bx = 1270 + wave(t, 1) * 34, by = 430 + wave(t, 1, 0.25) * 22 - 8 * fl, tilt = wave(t, 1, 0.05) * 2.6, mv = (o: number, k = 1, w = 460) => ((o + t * k) % 1) * (W + w) - w / 2;
  const hill = (y: number, a: number, L: number, ph: number) => { let d = `M-20 ${H + 20}`; for (let x = -20; x <= W + 20; x += 30) d += `L${x} ${(y + a * Math.sin((x / L) * TAU + ph) + a * 0.4 * Math.sin((x / L) * TAU * 2.3 + ph * 2)).toFixed(1)}`; return `${d}L${W + 20} ${H + 20}Z`; }, hy = (x: number, y: number, a: number, L: number, ph: number) => y + a * Math.sin((x / L) * TAU + ph) + a * 0.4 * Math.sin((x / L) * TAU * 2.3 + ph * 2);
  return (
    <AbsoluteFill style={{background: '#ffd9b5'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fc1d8" /><stop offset="0.38" stopColor="#f6dcc6" /><stop offset="0.7" stopColor="#ffc49a" /></linearGradient>
          <radialGradient id="sn"><stop offset="0" stopColor="#fff9e2" /><stop offset="0.16" stopColor="#ffefc0" /><stop offset="0.2" stopColor="#ffe6ae" stopOpacity="0.5" /><stop offset="1" stopColor="#ffe6ae" stopOpacity="0" /></radialGradient>
          <linearGradient id="h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b3b9cb" /><stop offset="1" stopColor="#f0c6b0" /></linearGradient>
          <linearGradient id="h2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fa8a4" /><stop offset="1" stopColor="#c7c79f" /></linearGradient>
          <linearGradient id="h3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5f9379" /><stop offset="1" stopColor="#2f5f57" /></linearGradient>
          <radialGradient id="in" gradientUnits="userSpaceOnUse" cx="0" cy="250" r="520"><stop offset="0" stopColor="#ffe9a0" stopOpacity="0.95" /><stop offset="0.5" stopColor="#ffb45e" stopOpacity="0.4" /><stop offset="1" stopColor="#ffb45e" stopOpacity="0" /></radialGradient>
          <linearGradient id="sd" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.25" /><stop offset="0.45" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#5a0f2c" stopOpacity="0.42" /></linearGradient>
          <clipPath id="hc"><path d={HP} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={430} cy={610} r={560} fill="url(#sn)" />
        {[[0.1, 170, 0.9], [0.6, 260, 0.7]].map(([o, y, s], i) => <Cloud key={i} x={mv(o)} y={y} s={s} o={0.75} />)}
        <path d={hill(690, 90, 1150, 0.4)} fill="url(#h1)" /><path d={hill(780, 62, 860, 2.2)} fill="url(#h2)" />
        {/* kampung kecil */}
        {[[330, 0], [400, 1], [462, 0], [1560, 1], [1626, 0]].map(([x, k], i) => { const y = hy(x, 780, 62, 860, 2.2) + 12; return <g key={i} transform={`translate(${x} ${y})`}><rect x={-22} y={-34} width={44} height={38} fill="#fff1dc" /><path d="M-30 -32L0 -60L30 -32Z" fill={k ? '#c95f52' : '#b34a55'} /><rect x={-7} y={-18} width={13} height={22} fill="#7a4a3c" /><rect x={9} y={-26} width={9} height={9} fill="#ffd77a" /></g>; })}
        <path d={hill(880, 46, 1300, 4.1)} fill="url(#h3)" />
        {TREES.map((q, i) => { const y = hy(q.x, 880, 46, 1300, 4.1) + 16 + q.k * 90; return <g key={i} transform={`translate(${q.x} ${y}) scale(${q.s * (0.8 + q.k * 0.6)}) rotate(${wave(t, 2, q.p) * 2})`}><rect x={-4} y={-14} width={8} height={18} fill="#5a3c32" />{q.p > 0.5 ? <><circle cy={-36} r={26} fill="#2f6b5a" /><circle cx={-7} cy={-42} r={16} fill="#4d8b6d" /></> : <><path d="M0 -84L24 -12H-24Z" fill="#23554d" /><path d="M0 -84L4 -12H-24Z" fill="#3b7763" /></>}</g>; })}
        {/* burung */}
        {[0, 1, 2, 3].map((i) => { const x = mv(0.15 + i * 0.03, 1, 300), y = 380 + i * 26 + wave(t, 2, i * 0.2) * 10, f = wave(t, 14, i * 0.23) * 12; return <path key={i} d={`M${x - 24} ${y - f}Q${x - 10} ${y - 8} ${x} ${y}Q${x + 10} ${y - 8} ${x + 24} ${y - f}`} stroke="#4c5a6b" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />; })}
        {/* belon */}
        <g transform={`translate(${bx} ${by}) rotate(${tilt})`}>
          <g stroke="#6b3a30" strokeWidth={4}><path d="M-46 296L-34 440M46 296L34 440M-14 324L-14 440M14 324L14 440" /></g>
          <path d={`M0 ${372 - 60 * fl - 16}C16 ${360 - 20 * fl} 20 382 0 392C-20 382 -16 ${360 - 20 * fl} 0 ${372 - 60 * fl - 16}Z`} fill="#ffb13d" /><path d={`M0 ${376 - 34 * fl - 6}C9 372 10 386 0 390C-10 386 -9 372 0 ${376 - 34 * fl - 6}Z`} fill="#fff6c8" /><rect x={-15} y={390} width={30} height={14} rx={4} fill="#5a4a4a" />
          <path d={HP} fill="#e2505a" /><g clipPath="url(#hc)">
            <path d="M0 330C-150 200 -220 60 -220 -90C-220 -210 -160 -300 -120 -310L-60 -310C-120 -240 -130 -160 -124 -80C-116 60 -60 220 0 330Z" fill="#fff0dc" /><path d="M0 330C150 200 220 60 220 -90C220 -210 160 -300 120 -310L60 -310C120 -240 130 -160 124 -80C116 60 60 220 0 330Z" fill="#fff0dc" /><path d="M0 330C-24 200 -36 20 -30 -320H30C36 20 24 200 0 330Z" fill="#fff0dc" />
            <path d="M-340 -40Q0 60 340 -40V20Q0 120 -340 20Z" fill="#2f7f86" opacity={0.92} />{Array.from({length: 11}, (_, i) => { const x = -300 + i * 60, y = 40 * (1 - (x / 330) ** 2) + 2; return <path key={i} transform={`translate(${x} ${y})`} d="M0 15C-16 2 -14 -13 -5 -13C-2 -13 0 -9 0 -7C0 -9 2 -13 5 -13C14 -13 16 2 0 15Z" fill="#ffd98a" />; })}
            <rect x={-360} y={-320} width={720} height={680} fill="url(#sd)" /><rect x={-360} y={-320} width={720} height={680} fill="url(#in)" opacity={0.25 + 0.75 * fl} />
          </g><path d={HP} fill="none" stroke="#8c2a3a" strokeWidth={6} /><path d="M-280 -150C-270 -220 -220 -256 -160 -262" stroke="#fff" strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.55} />
          <path d="M-58 436H58L46 512Q0 526 -46 512Z" fill="#b87a48" stroke="#6b3a30" strokeWidth={5} strokeLinejoin="round" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-54 + i * 3} ${452 + i * 16}Q0 ${462 + i * 16} ${54 - i * 3} ${452 + i * 16}`} stroke="#8a5530" strokeWidth={4} fill="none" />)}<rect x={-64} y={428} width={128} height={15} rx={7} fill="#8a5530" />
          {[-52, 52].map((x) => <g key={x} transform={`translate(${x} 470) rotate(${wave(t, 2, x / 100) * 5})`}><path d="M0 -16V0" stroke="#6b3a30" strokeWidth={3} /><path d="M-10 0H10L7 26Q0 32 -7 26Z" fill="#f2d3a4" stroke="#6b3a30" strokeWidth={3} /></g>)}
        </g>
        <Cloud x={mv(0.34, 1, 700)} y={690} s={1.25} o={0.7} />
      </svg>
    </AbsoluteFill>
  );
};
