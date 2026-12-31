import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kawaii tanah liat: barisan gigi comel digosok berus turquoise yang bergerak kiri kanan, buih naik, gigi melompat bila bersih. */
const r = mulberry32(20);
const FOAM = Array.from({length: 34}, () => ({x: (r() - 0.5) * 400, y: (r() - 0.5) * 70, s: 18 + r() * 38, p: r()}));
const BUB = Array.from({length: 26}, () => ({p: r(), x: (r() - 0.5) * 360, s: 10 + r() * 24, d: r()}));
const X = [250, 536, 822, 1108, 1394, 1680];
export const D250ToothBrushing: React.FC = () => {
  const t = useT();
  const pos = (q: number) => 965 - Math.cos(TAU * q) * 640, bx = pos(t), sc = wave(t, 16) * 26, by = 560 + wave(t, 32) * 5;
  const tooth = (x: number, i: number) => {
    const d = (bx - x) / 210, near = Math.exp(-d * d), hop = Math.abs(wave(t, 6, i * 0.13)) * (1 - near) * 20, sq = 1 + near * 0.05 * wave(t, 16) - hop * 0.001, bl = near > 0.45 || Math.abs(((t * 2 + i * 0.17) % 1) - 0.5) < 0.025;
    return (
      <g key={i} transform={`translate(${x + near * wave(t, 16) * 7} ${770 - hop}) scale(${1 / sq} ${sq})`}>
        <ellipse cy={186 + hop} rx={116 - hop} ry={16} fill="#b84c6c" opacity={0.3} />
        <path d="M-122 -96C-104 -146 -44 -130 0 -116C44 -130 104 -146 122 -96C142 -40 120 40 108 96C98 150 84 186 60 184C34 182 38 112 0 112C-38 112 -34 182 -60 184C-84 186 -98 150 -108 96C-120 40 -142 -40 -122 -96Z" fill="url(#to)" />
        <path d="M-104 -84C-116 -40 -108 14 -98 56" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" />
        {bl ? <path d="M-54 0Q-38 -16 -22 0M22 0Q38 -16 54 0" stroke="#4a3150" strokeWidth={8} fill="none" strokeLinecap="round" /> : <><ellipse cx={-38} cy={-2} rx={11} ry={14} fill="#4a3150" /><ellipse cx={38} cy={-2} rx={11} ry={14} fill="#4a3150" /><circle cx={-34} cy={-8} r={4.5} fill="#fff" /><circle cx={42} cy={-8} r={4.5} fill="#fff" /></>}
        <path d={`M-15 20Q0 ${36 + near * 12} 15 20Z`} fill="#e5577a" stroke="#4a3150" strokeWidth={6} strokeLinejoin="round" /><ellipse cx={-66} cy={22} rx={17} ry={10} fill="#ffa3b6" opacity={0.75} /><ellipse cx={66} cy={22} rx={17} ry={10} fill="#ffa3b6" opacity={0.75} />
        {near < 0.2 && <path d="M0 -30C3 -8 8 -3 30 0C8 3 3 8 0 30C-3 8 -8 3 -30 0C-8 -3 -3 -8 0 -30Z" transform={`translate(96 -96) scale(${Math.max(0, wave(t, 3, i * 0.21))})`} fill="#fff" />}
      </g>
    );
  };
  return (
    <AbsoluteFill style={{background: '#7fdcd6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a5ebe4" /><stop offset="1" stopColor="#5cc9c6" /></linearGradient>
          <radialGradient id="to" cx="0.35" cy="0.25" r="0.9"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#f3f8fb" /><stop offset="1" stopColor="#c3d8e4" /></radialGradient>
          <radialGradient id="fo" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.65" stopColor="#f0fbfd" /><stop offset="1" stopColor="#bfe3ec" /></radialGradient>
          <linearGradient id="gu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9fb3" /><stop offset="1" stopColor="#ec6b8c" /></linearGradient>
          <linearGradient id="ha" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd98a" /><stop offset="0.5" stopColor="#ffb13d" /><stop offset="1" stopColor="#e08a1c" /></linearGradient>
          <linearGradient id="br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff7f9f" /><stop offset="1" stopColor="#ffd1dc" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 40}, (_, i) => {const x = (i % 10) * 200 + 10, y = Math.floor(i / 10) * 200 + 10; return <rect key={i} x={x} y={y} width={180} height={180} rx={24} fill={(i + Math.floor(i / 10)) % 2 ? '#b8f0ea' : '#96e3dc'} opacity={0.55} />;})}
        <path d="M-20 850C200 812 400 850 536 836S900 812 1108 838S1600 812 1940 846V1100H-20Z" fill="#c94f73" opacity={0.3} transform="translate(0 -10)" />
        {X.map(tooth)}
        <path d="M-20 890C120 840 160 960 250 930S430 850 536 926S720 850 822 928S1010 852 1108 926S1290 852 1394 928S1590 850 1680 926S1820 850 1940 890V1100H-20Z" fill="url(#gu)" /><path d="M40 990H1880" stroke="#ffc6d3" strokeWidth={17} strokeLinecap="round" opacity={0.7} strokeDasharray="240 60" />
        {/* berus */}
        <g transform={`translate(${bx + sc} ${by})`}>
          <path d="M-190 -40H190V18H-190Z" fill="#8a3f56" opacity={0.2} transform="translate(12 60)" />
          {Array.from({length: 15}, (_, i) => {const bend = -wave(t, 16, 0.25) * 16; return <path key={i} d={`M${-178 + i * 25.4} -30Q${-178 + i * 25.4} 30 ${-178 + i * 25.4 + bend} ${68 + (i % 2) * 6}`} stroke={i % 3 === 1 ? '#fff' : 'url(#br)'} strokeWidth={24} strokeLinecap="round" fill="none" />;})}
          {Array.from({length: 15}, (_, i) => (i % 3 === 1 ? null : <path key={i} d={`M${-178 + i * 25.4} -30Q${-178 + i * 25.4} 30 ${-178 + i * 25.4 - wave(t, 16, 0.25) * 16} ${68 + (i % 2) * 6}`} stroke={i % 3 ? '#ff9ab3' : '#ff7f9f'} strokeWidth={24} strokeLinecap="round" fill="none" />))}
          <path d="M-206 -76C-216 -110 -190 -124 -160 -124H170C240 -124 280 -150 400 -190C640 -262 1100 -396 1900 -630L1930 -540C1130 -306 640 -160 440 -96C330 -60 280 -18 170 -18H-160C-196 -18 -214 -40 -206 -76Z" fill="url(#ha)" /><path d="M-170 -98H170C250 -98 290 -124 410 -164C650 -236 1080 -360 1880 -596" stroke="#fff0c9" strokeWidth={14} fill="none" strokeLinecap="round" />
          {FOAM.map((f, i) => <circle key={i} cx={f.x + wave(t, 16, f.p) * 9} cy={70 + f.y} r={f.s * (0.85 + 0.2 * wave(t, 6, f.p))} fill="url(#fo)" />)}
        </g>
        {BUB.map((b, i) => {const u = (t * 3 + b.p) % 1, q = t - u / 3, x = pos(q) + b.x + wave(t, 2, b.d) * 24, y = 600 - u * 560; return <g key={i} transform={`translate(${x} ${y}) scale(${Math.min(1, u * 5, (1 - u) * 5)})`}><circle r={b.s} fill="#eafffd" opacity={0.5} /><circle r={b.s} fill="none" stroke="#fff" strokeWidth={3} /><circle cx={-b.s * 0.32} cy={-b.s * 0.34} r={b.s * 0.24} fill="#fff" /></g>;})}
      </svg>
    </AbsoluteFill>
  );
};
