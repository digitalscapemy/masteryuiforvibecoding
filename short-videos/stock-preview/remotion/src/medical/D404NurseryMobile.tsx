import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bilik bersalin: katil bayi akrilik kosong berselimut, mobile bintang/awan/bulan berputar. Ruang teks kiri. */
const star = (r: number) => Array.from({length: 10}, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, q = i % 2 ? r * 0.55 : r; return `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join('L');
const Toy: React.FC<{k: number}> = ({k}) => k % 3 === 0 ? <g><path d={`M${star(46)}Z`} fill="url(#ys)" stroke="#ffe7a6" strokeWidth={14} strokeLinejoin="round" /><path d={`M${star(46)}Z`} fill="url(#ys)" /><circle cx={-12} cy={2} r={4} fill="#a8743a" /><circle cx={12} cy={2} r={4} fill="#a8743a" /><path d="M-8 12Q0 19 8 12" stroke="#a8743a" strokeWidth={3.4} fill="none" strokeLinecap="round" /></g>
  : k % 3 === 1 ? <g><path d="M-58 26C-80 22 -74 -10 -50 -10C-48 -38 -10 -46 2 -26C22 -42 50 -24 46 -4C74 -4 74 26 50 28Z" fill="url(#cw)" /><path d="M-50 22C-20 34 30 32 52 20C60 26 40 30 -40 30Z" fill="#b7cfee" /></g>
  : <g><path d="M20 -50C-34 -50 -52 -4 -30 28C-8 56 34 50 48 24C16 34 -14 -2 20 -50Z" fill="url(#mn)" /></g>;
export const D404NurseryMobile: React.FC = () => {
  const t = useT(), b = wave(t, 2), items = Array.from({length: 6}, (_, i) => { const a = TAU * (i / 6 + t); return {i, x: Math.cos(a) * 250, z: Math.sin(a), a}; }).sort((p, q) => p.z - q.z);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9df" /><stop offset="0.6" stopColor="#ffd5cd" /><stop offset="1" stopColor="#f3bfc4" /></linearGradient>
        <radialGradient id="ys" cx="0.35" cy="0.3"><stop offset="0" stopColor="#fff3bf" /><stop offset="1" stopColor="#f8c45c" /></radialGradient>
        <radialGradient id="cw" cx="0.35" cy="0.2" r="0.9"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#cfe0f6" /></radialGradient>
        <radialGradient id="mn" cx="0.2" cy="0.3" r="0.9"><stop offset="0" stopColor="#ffd9e0" /><stop offset="1" stopColor="#f08fa4" /></radialGradient>
        <linearGradient id="ac" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="1" stopColor="#bfe2f5" stopOpacity="0.32" /></linearGradient>
        <linearGradient id="bl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe0f7" /><stop offset="1" stopColor="#86b9e2" /></linearGradient>
        <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3cf9f" /><stop offset="1" stopColor="#c98f58" /></linearGradient>
        <linearGradient id="fr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6c8b6" /><stop offset="1" stopColor="#d99b92" /></linearGradient>
        <radialGradient id="sun"><stop offset="0" stopColor="#fffaf0" stopOpacity="0.95" /><stop offset="1" stopColor="#fffaf0" stopOpacity="0" /></radialGradient>
        <clipPath id="wall2"><rect width={W} height={860} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#wall)" />
      <g clipPath="url(#wall2)" opacity={0.5}>{Array.from({length: 70}, (_, i) => <g key={i} transform={`translate(${(i % 10) * 210 + (Math.floor(i / 10) % 2) * 105} ${Math.floor(i / 10) * 130 + 40})`}><path d={i % 2 ? 'M0 8C-14 -4 -8 -16 0 -8C8 -16 14 -4 0 8Z' : 'M-3 -10H3V-3H10V3H3V10H-3V3H-10V-3H-3Z'} fill={i % 2 ? '#f7b3b4' : '#fff'} /></g>)}</g>
      <ellipse cx={520} cy={320} rx={760} ry={560} fill="url(#sun)" opacity={0.8 + 0.1 * wave(t, 1)} />
      <rect y={860} width={W} height={220} fill="url(#fr)" /><rect y={846} width={W} height={16} fill="#fff4ec" />
      <g opacity={0.5 + 0.1 * wave(t, 1)}><path d="M120 1080L420 868H640L420 1080ZM480 1080L700 868H910L780 1080Z" fill="#fff0dc" opacity={0.7} /></g>
      <path d="M1330 0V96" stroke="#d8a78f" strokeWidth={0} />
      <ellipse cx={1330} cy={1000} rx={470} ry={38} fill="#a8635f" opacity={0.35} />
      {/* tiang mobile bersambung ke katil */}
      <path d="M1716 872V230C1716 120 1640 92 1530 92H1330V130" fill="none" stroke="url(#wd)" strokeWidth={24} strokeLinecap="round" /><circle cx={1330} cy={140} r={22} fill="#e9b57f" />
      <ellipse cx={1330} cy={196} rx={250} ry={34} fill="none" stroke="#d29d68" strokeWidth={13} /><path d={`M1330 150L${1330 + Math.cos(TAU * t) * 250} ${196 + Math.sin(TAU * t) * 34}M1330 150L${1330 - Math.cos(TAU * t) * 250} ${196 - Math.sin(TAU * t) * 34}`} stroke="#f0d6ae" strokeWidth={4} />
      {items.map((q) => { const l = [150, 210, 180][q.i % 3], sw = wave(t, 2, q.i / 6) * 4, s = 0.88 + q.z * 0.2, y = 196 + q.z * 34; return <g key={q.i} transform={`translate(${1330 + q.x} ${y}) rotate(${sw})`}><path d={`M0 0V${l - 36}`} stroke="#fff" strokeWidth={3} /><g transform={`translate(0 ${l}) scale(${s})`}><Toy k={q.i} /></g></g>; })}
      {/* troli */}
      <path d="M1010 760V970M1650 760V970M990 880H1722" stroke="#fff" strokeWidth={20} strokeLinecap="round" /><path d="M1016 772V966M1656 772V966" stroke="#d3c2cf" strokeWidth={6} />
      <rect x={1000} y={862} width={660} height={44} rx={14} fill="#fff" /><rect x={1000} y={890} width={660} height={16} rx={8} fill="#dfcdd6" />
      {[0, 1, 2].map((i) => <g key={i}><rect x={1050 + i * 128} y={820 - (i % 2) * 6} width={116} height={42 + (i % 2) * 6} rx={14} fill={['#bfe0f7', '#ffe3a8', '#f7b3b4'][i]} /><path d={`M${1056 + i * 128} 842h104`} stroke="#fff" strokeWidth={5} opacity={0.7} /></g>)}
      <g transform="translate(1530 812)"><ellipse cx={0} cy={22} rx={44} ry={36} fill="#c99772" /><circle cx={0} cy={-26} r={30} fill="#d9aa84" /><circle cx={-24} cy={-48} r={12} fill="#c99772" /><circle cx={24} cy={-48} r={12} fill="#c99772" /><ellipse cx={0} cy={-17} rx={14} ry={10} fill="#f6dcc2" /><circle cx={-10} cy={-31} r={3.4} fill="#4a3226" /><circle cx={10} cy={-31} r={3.4} fill="#4a3226" /><circle cx={0} cy={-20} r={3.6} fill="#4a3226" /></g>
      {[1010, 1650].map((x) => <g key={x}><circle cx={x} cy={982} r={20} fill="#8f7f95" /><circle cx={x} cy={982} r={8} fill="#fff" /></g>)}
      {/* bakul akrilik */}
      <path d="M960 566L1010 756H1650L1700 566Z" fill="url(#ac)" />
      <path d={`M1000 706C1060 ${680 - b * 3} 1600 ${680 - b * 3} 1662 706L1650 752H1012Z`} fill="#fff" />
      <path d="M1010 690C1010 640 1060 616 1130 618C1200 618 1246 640 1246 690C1240 716 1016 716 1010 690Z" fill="#fff" /><path d="M1016 694C1080 716 1190 716 1244 690C1240 716 1016 722 1016 694Z" fill="#dfe6f3" />
      <path d={`M1200 712C1210 ${650 - b * 7} 1290 ${634 - b * 9} 1400 ${640 - b * 9}C1520 ${634 - b * 7} 1640 ${650 - b * 3} 1662 700L1650 756H1206Z`} fill="url(#bl)" />
      <path d={`M1200 712C1210 ${650 - b * 7} 1290 ${634 - b * 9} 1330 ${638 - b * 9}C1300 668 1290 716 1296 756H1206Z`} fill="#fff" />
      {[[1390, 690], [1480, 672], [1570, 694], [1440, 730], [1540, 734]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y - b * 6}) scale(0.34)`} d={`M${star(46)}Z`} fill="#fff" opacity={0.9} />)}
      <path d="M960 566L1010 756H1650L1700 566" fill="none" stroke="#fff" strokeWidth={9} strokeLinejoin="round" opacity={0.95} /><path d="M946 562H1714" stroke="#fff" strokeWidth={16} strokeLinecap="round" /><path d="M990 584L1026 726" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.65} /><path d={`M${1080 + wave(t, 1) * 16} 580L${1110 + wave(t, 1) * 16} 700`} stroke="#fff" strokeWidth={26} opacity={0.2} />
      {Array.from({length: 24}, (_, i) => { const r = mulberry32(i + 3), u = (r() + t) % 1; return <circle key={i} cx={100 + r() * 900 + wave(t, 1, r()) * 20} cy={860 - u * 700} r={2 + r() * 4} fill="#fff" opacity={0.7 * Math.sin(Math.PI * u)} />; })}
    </svg></AbsoluteFill>
  );
};
