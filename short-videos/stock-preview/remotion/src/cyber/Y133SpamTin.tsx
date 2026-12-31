import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Pop art: tin makanan terbuka dan sampul melantun keluar seperti spring. */
const K = '#15131c', r0 = mulberry32(133), N = 12;
const E = Array.from({length: N}, (_, i) => ({p: i / N, dx: ((i * 0.618) % 1 - 0.5) * 920, h: 380 + r0() * 170, r: (r0() - 0.5) * 700, c: ['#fff', '#ffe14d', '#ff4f5e', '#35b6ff'][i % 4]}));
const burst = (n: number, a: number, b: number) => Array.from({length: n * 2}, (_, i) => { const q = (i / (n * 2)) * Math.PI * 2, R = i % 2 ? a : b * (0.86 + ((i * 37) % 9) / 32); return `${Math.cos(q) * R * 1.25},${Math.sin(q) * R}`; }).join(' ');

export const Y133SpamTin: React.FC = () => {
  const t = useT();
  const X = 1270, Y = 640, b = 1 + 0.03 * wave(t, N), es = E.map((e, i) => { const u = (t + e.p) % 1; return {...e, i, u, x: X + e.dx * u, y: Y - e.h * (4.3 * u - 5.4 * u * u)}; });
  const draw = (e: (typeof es)[number]) => <g key={e.i} transform={`translate(${e.x} ${e.y}) rotate(${e.r * e.u}) scale(${Math.min(1, 0.5 + e.u * 4)})`}><rect x={-86} y={-56} width={172} height={112} fill={K} transform="translate(13 14)" /><rect x={-86} y={-56} width={172} height={112} fill={e.c} stroke={K} strokeWidth={9} /><path d="M-86 -56H86L0 22Z" fill="url(#h2)" opacity={0.6} /><path d="M-86 -56L0 22L86 -56M-86 56L-18 6M86 56L18 6" stroke={K} strokeWidth={8} fill="none" strokeLinejoin="round" /></g>;
  return (
    <AbsoluteFill style={{background: '#ffd400'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="h1" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="15" cy="15" r="7" fill="#ff9a00" /></pattern><pattern id="h2" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="8" cy="8" r="4.2" fill="#ff4f5e" /></pattern><pattern id="h3" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="9" cy="9" r="5" fill="#0d6fc0" /></pattern>
          <linearGradient id="mk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#000" /><stop offset=".5" stopColor="#fff" stopOpacity=".2" /><stop offset="1" stopColor="#fff" /></linearGradient><mask id="m1"><rect width={W} height={H} fill="url(#mk)" /></mask>
        </defs>
        <rect width={W} height={H} fill="#ffd400" /><rect width={W} height={H} fill="url(#h1)" mask="url(#m1)" />
        <g transform={`translate(${X} 470)`}>{Array.from({length: 20}, (_, i) => <path key={i} transform={`rotate(${i * 18 + t * 18})`} d="M0 0L-70 -1500H70Z" fill="#fff" opacity={0.28} />)}
          <g transform={`rotate(${wave(t, 1) * 4}) scale(${1 + 0.03 * wave(t, 6)})`}><polygon points={burst(15, 300, 460)} fill={K} transform="translate(16 18)" /><polygon points={burst(15, 300, 460)} fill="#ff4f5e" stroke={K} strokeWidth={13} strokeLinejoin="round" /><polygon points={burst(15, 220, 345)} fill="#fff" stroke={K} strokeWidth={9} strokeLinejoin="round" /></g></g>
        {/* tin: belakang */}
        <ellipse cx={X} cy={Y} rx={250} ry={62} fill={K} /><ellipse cx={X} cy={Y} rx={222} ry={48} fill="#8fa3b5" />
        <g transform={`translate(${X + 232} ${Y - 14}) rotate(${wave(t, 2) * 5})`}><path d="M-10 10C60 -20 60 -210 20 -330C-20 -420 -130 -430 -150 -350C-160 -290 -80 -270 -70 -330" fill="none" stroke={K} strokeWidth={92} strokeLinejoin="round" /><path d="M-10 10C60 -20 60 -210 20 -330C-20 -420 -130 -430 -150 -350C-160 -290 -80 -270 -70 -330" fill="none" stroke="#c6d5e2" strokeWidth={72} strokeLinejoin="round" /><path d="M8 -10C56 -60 50 -210 14 -320C-20 -396 -110 -400 -128 -350" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" /></g>
        {es.filter((e) => e.u < 0.6).sort((a, c) => a.u - c.u).map(draw)}
        <g transform={`translate(${X} 1010) scale(${2 - b} ${b}) translate(${-X} -1010)`}>
          <path d={`M${X - 250} ${Y}C${X - 250} ${Y + 84} ${X + 250} ${Y + 84} ${X + 250} ${Y}V970C${X + 250} 1050 ${X - 250} 1050 ${X - 250} 970Z`} fill="#c6d5e2" stroke={K} strokeWidth={13} />
          <path d={`M${X - 250} ${Y + 66}C${X - 250} ${Y + 150} ${X + 250} ${Y + 150} ${X + 250} ${Y + 66}V930C${X + 250} 1010 ${X - 250} 1010 ${X - 250} 930Z`} fill="#35b6ff" stroke={K} strokeWidth={10} /><path d={`M${X + 90} ${Y + 118}C${X + 180} ${Y + 108} ${X + 246} ${Y + 90} ${X + 246} ${Y + 66}V930C${X + 246} 960 ${X + 180} 980 ${X + 90} 988Z`} fill="url(#h3)" />
          <path d={`M${X - 222} ${Y + 110}V930`} stroke="#fff" strokeWidth={22} strokeLinecap="round" strokeDasharray="150 34 600" />
          <g transform={`translate(${X - 10} 866)`}><ellipse rx={150} ry={88} fill="#fff" stroke={K} strokeWidth={10} /><path d="M-74 -40H74V44H-74Z" fill="#ffe14d" stroke={K} strokeWidth={9} /><path d="M-74 -40L0 16L74 -40" stroke={K} strokeWidth={9} fill="none" /></g>
        </g>
        {es.filter((e) => e.u >= 0.6).map(draw)}
        {[[200, 230, 0], [330, 820, 0.4], [700, 180, 0.7]].map(([x, y, p], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 1, p) * 10}) scale(${1 + 0.18 * wave(t, 3, p)})`}><path d="M0 -70L16 -18L70 0L16 18L0 70L-16 18L-70 0L-16 -18Z" fill="#fff" stroke={K} strokeWidth={9} strokeLinejoin="round" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
