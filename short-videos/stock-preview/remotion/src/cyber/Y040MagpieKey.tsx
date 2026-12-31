import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const IN = '#1d2b4f', CR = '#f3e6c9', VM = '#d4452c', IB = '#3f6690', LB = '#9cb8c2';
/** Murai mencuri kunci emas gaya cetakan kayu Jepun: sayap mengepak, kunci terayun di paruh, awan dan dahan bergerak. */
export const Y040MagpieKey: React.FC = () => {
  const t = useT(), f = wave(t, 4), bob = -f * 16, sw = wave(t, 4, -0.2) * 14, g = 0.5 + 0.5 * f;
  const cloud = (x: number, y: number, s: number, c: string) => <g transform={`translate(${x} ${y}) scale(${s})`} fill={c} stroke={IN} strokeWidth={5 / s} strokeLinejoin="round"><path d="M-300 40H280A34 34 0 0 0 280 -28H220A44 44 0 0 0 180 -88H40A48 48 0 0 0 -40 -110H-120A46 46 0 0 0 -150 -48H-270A44 44 0 0 0 -300 40Z" /><path d="M-240 0H60M-100 -48H120M120 0H250" fill="none" strokeWidth={4 / s} strokeLinecap="round" /></g>;
  const feather = (n: number, L: number, w: number, a0: number, a1: number, c1: string, c2: string) => Array.from({length: n}, (_, i) => { const k = i / (n - 1), a = a0 + (a1 - a0) * k, l = L * (0.72 + 0.28 * Math.sin(Math.PI * (0.25 + k * 0.75))); return <g key={i} transform={`rotate(${a})`}><path d={`M0 ${-w}Q${l * 0.6} ${-w * 1.5} ${l} 0Q${l * 0.6} ${w * 1.3} 0 ${w}Z`} fill={i % 2 ? c1 : c2} stroke={CR} strokeWidth={3} /><path d={`M${l * 0.2} 0H${l * 0.88}`} stroke={CR} strokeWidth={2} opacity={0.6} /></g>; });
  return (
    <AbsoluteFill style={{background: CR}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#35597f" /><stop offset="0.16" stopColor="#7fa2b0" /><stop offset="0.42" stopColor={CR} /><stop offset="0.8" stopColor={CR} /><stop offset="1" stopColor="#e9b48f" /></linearGradient>
          <pattern id="wg" width="220" height="14" patternUnits="userSpaceOnUse"><path d="M0 4Q55 1 110 5T220 4M0 11Q70 14 130 10T220 11" stroke="#8a6d45" strokeWidth="1.2" fill="none" opacity="0.22" /></pattern>
          <linearGradient id="mt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={IB} /><stop offset="1" stopColor={LB} stopOpacity="0.4" /></linearGradient>
          <linearGradient id="wn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#16213e" /><stop offset="1" stopColor="#2c5a86" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        <path d="M0 900C240 860 400 720 560 560C620 500 680 500 730 560C880 720 1060 850 1300 900Z" fill="url(#mt)" stroke={IN} strokeWidth={4} /><path d="M560 560C620 500 680 500 730 560L770 604L728 590L700 640L664 588L628 632L596 584L520 602Z" fill={CR} stroke={IN} strokeWidth={4} strokeLinejoin="round" />
        {cloud(1500 - 50 * wave(t, 1), 250, 1.05, CR)}{cloud(1240 + 60 * wave(t, 1, 0.2), 830, 1.3, LB)}{cloud(260 + 50 * wave(t, 1, 0.5), 880, 1.25, CR)}{cloud(1720 + 40 * wave(t, 1, 0.7), 930, 1.1, CR)}
        {/* dahan */}
        <g transform={`rotate(${wave(t, 1, 0.3) * 0.8} 0 200)`}><path d="M-20 120C160 150 300 110 430 170C520 210 600 190 700 230C600 220 520 240 420 206C300 160 160 196 -20 176Z" fill="#5a4636" stroke={IN} strokeWidth={5} strokeLinejoin="round" /><path d="M300 150C360 90 440 90 500 40M420 190C470 240 480 290 540 320M560 206C610 170 660 170 720 150" fill="none" stroke={IN} strokeWidth={11} strokeLinecap="round" />
          {[[320, 128, 1], [420, 90, 1.1], [500, 40, 0.9], [470, 246, 1], [540, 320, 1.1], [640, 178, 0.9], [720, 150, 1], [180, 120, 1.1], [90, 176, 1], [260, 176, 0.8], [600, 224, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${i * 25 + wave(t, 2, i * 0.13) * 6})`}>{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M0 0C-20 -14 -16 -36 0 -34C16 -36 20 -14 0 0Z" fill={i % 3 ? '#f7ded2' : VM} stroke={IN} strokeWidth={3} transform={`rotate(${a})`} />)}<circle r={5} fill={VM} /></g>)}</g>
        {/* burung */}
        <g transform={`translate(960 ${520 + bob}) rotate(-6)`} strokeLinejoin="round">
          {/* sayap jauh */}
          <g transform={`translate(60 -40) scale(1 ${-(0.35 + 0.65 * f) || 0.02})`} opacity={0.95}><g transform="rotate(18)">{feather(8, 330, 24, 38, 118, IB, '#2c4a70')}</g></g>
          {/* ekor */}
          <g transform={`rotate(${-f * 4})`}>{[[-10, 560], [0, 640], [9, 570], [-18, 440], [17, 460]].map(([a, l], i) => <path key={i} d={`M-120 0Q${-l * 0.6} ${-26} ${-l} -4Q${-l * 0.6} 24 -120 26Z`} fill={i % 2 ? '#2c5a86' : '#16213e'} stroke={CR} strokeWidth={3} transform={`rotate(${a} -100 10)`} />)}</g>
          <path d="M-170 0C-120 -90 40 -120 150 -92C190 -140 280 -140 306 -84C316 -56 300 -34 270 -24C230 60 60 120 -60 70C-110 50 -150 30 -170 0Z" fill="#16213e" stroke={IN} strokeWidth={5} /><path d="M-90 40C-20 20 120 20 200 -10C190 60 60 112 -50 70C-70 62 -84 52 -90 40Z" fill={CR} stroke={IN} strokeWidth={4} /><path d="M-60 -60C0 -96 90 -98 140 -80C90 -40 0 -30 -60 -60Z" fill={CR} stroke={IN} strokeWidth={4} />
          <path d="M296 -98L372 -66L300 -54Z" fill="#2b2a2e" stroke={IN} strokeWidth={4} /><circle cx={262} cy={-92} r={13} fill={VM} /><circle cx={264} cy={-93} r={7} fill="#0d1226" /><circle cx={267} cy={-96} r={2.6} fill="#fff" />
          <path d="M-20 96L-40 136M20 100L6 142" stroke={IN} strokeWidth={9} strokeLinecap="round" />
          {/* kunci */}
          <g transform={`translate(352 -62) rotate(${sw})`}><path d="M0 0V24" stroke={IN} strokeWidth={5} /><path d="M0 18A42 42 0 1 1 -0.1 18ZM0 40A20 20 0 1 0 0.1 40Z" fillRule="evenodd" fill="#e8b23a" stroke={IN} strokeWidth={5} /><path d="M-10 100H10V236H52V214H38V200H52V178H10Z" fill="#e8b23a" stroke={IN} strokeWidth={5} /><path d="M-10 100H10V236L-10 244Z" fill="#e8b23a" stroke={IN} strokeWidth={5} /><path d="M-4 108V230" stroke="#fff4cf" strokeWidth={4} /></g>
          {/* sayap dekat */}
          <g transform={`translate(30 -50) scale(1 ${Math.abs(f) < 0.06 ? 0.06 : -f})`}><g transform="rotate(20)">{feather(10, 430, 30, 40, 128, '#16213e', '#2c5a86')}</g><path d="M-90 10C-60 120 60 170 110 110C130 60 90 10 40 -14Z" fill={CR} stroke={IN} strokeWidth={4} /></g>
        </g>
        {Array.from({length: 14}, (_, i) => { const u = (i * 0.0733 + t) % 1; return <path key={i} transform={`translate(${2000 - u * 2150} ${120 + ((i * 167) % 760) + 40 * Math.sin(TAU * (u * 2 + i * 0.2))}) rotate(${u * 720})`} d="M0 -14C12 -12 12 8 0 14C-8 6 -8 -8 0 -14Z" fill={i % 2 ? '#f7ded2' : VM} stroke={IN} strokeWidth={2.5} opacity={0.75 + 0.25 * g} />; })}
        <rect width={W} height={H} fill="url(#wg)" /><rect x={22} y={22} width={W - 44} height={H - 44} fill="none" stroke={IN} strokeWidth={7} />
      </svg>
    </AbsoluteFill>
  );
};
