import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan rentas kilang: syiling di atas sawat jatuh ke relau, dilebur dan mengalir keluar sebagai logam cair; asap keluar cerobong. */
const r = mulberry32(164), BY = 420, PIT = 120;
const FL = Array.from({length: 26}, (_, i) => ({x: 1010 + i * 21, h: 90 + r() * 150, p: r(), n: 3 + Math.floor(r() * 4), w: 30 + r() * 30}));
const BR = Array.from({length: 24}, (_, j) => Array.from({length: 27}, (_, i) => ({x: i * 76 - (j % 2) * 38, y: j * 46, l: r()}))).flat();
const Coin: React.FC<{x: number; y: number; a: number; g?: number}> = ({x, y, a, g = 0}) => <g transform={`translate(${x} ${y}) rotate(${a})`}><circle r={41} fill={g > 0.5 ? '#ff9a3a' : '#a9691a'} /><circle cx={-2} cy={-2} r={37} fill={g > 0.5 ? '#ffd27a' : '#f0b840'} /><circle r={26} fill="none" stroke={g > 0.5 ? '#ff9a3a' : '#a9691a'} strokeWidth={5} /><path d="M-10 -10H10V10H-10Z" fill={g > 0.5 ? '#fff0b8' : '#c98a24'} /></g>;
export const W064FurnaceBelt: React.FC = () => {
  const t = useT(), n = 12, off = t * PIT * n;
  return (
    <AbsoluteFill style={{background: '#3a3f4a'}}>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="w64g"><stop offset="0" stopColor="#ffb347" stopOpacity=".75" /><stop offset=".5" stopColor="#ff5a1f" stopOpacity=".28" /><stop offset="1" stopColor="#ff5a1f" stopOpacity="0" /></radialGradient>
          <linearGradient id="w64f" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ff4a14" /><stop offset=".55" stopColor="#ff9a2a" /><stop offset="1" stopColor="#ffe07a" /></linearGradient>
          <linearGradient id="w64m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3b0" /><stop offset=".3" stopColor="#ffb52e" /><stop offset="1" stopColor="#f0561a" /></linearGradient>
          <linearGradient id="w64s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7d8696" /><stop offset="1" stopColor="#4a515e" /></linearGradient>
          <linearGradient id="w64i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a0f0a" /><stop offset="1" stopColor="#7a2410" /></linearGradient>
          <clipPath id="w64c"><path d="M960 470H1610V830a40 40 0 0 1 -40 40H1000a40 40 0 0 1 -40 -40Z" /></clipPath>
        </defs>
        {BR.map((b, i) => <rect key={i} x={b.x + 2} y={b.y + 2} width={72} height={42} rx={4} fill={`hsl(220 11% ${19 + b.l * 5}%)`} />)}
        <circle cx={1290} cy={640} r={900} fill="url(#w64g)" opacity={0.85 + 0.1 * wave(t, 5) + 0.05 * wave(t, 11)} />
        <path d="M1400 -10V360H1560V-10Z" fill="#565e6c" /><path d="M1420 -10V360H1446V-10Z" fill="#8a94a5" />{[60, 200].map((y) => <rect key={y} x={1386} y={y} width={188} height={26} rx={6} fill="#444b57" />)}
        <path d="M900 330H1670a26 26 0 0 1 26 26V890a50 50 0 0 1 -50 50H924a50 50 0 0 1 -50 -50V560H960V830a40 40 0 0 0 40 40H1570a40 40 0 0 0 40 -40V416H874V356a26 26 0 0 1 26 -26Z" fill="url(#w64s)" />{Array.from({length: 9}, (_, i) => <circle key={i} cx={920 + i * 92} cy={362} r={9} fill="#343a45" />)}{Array.from({length: 7}, (_, i) => <circle key={i} cx={1654} cy={440 + i * 66} r={9} fill="#343a45" />)}
        <path d="M960 416H1610V830a40 40 0 0 1 -40 40H1000a40 40 0 0 1 -40 -40Z" fill="url(#w64i)" />
        <g clipPath="url(#w64c)">
          {FL.map((f, i) => { const h = f.h * (0.75 + 0.35 * wave(t, f.n, f.p)), sx = 16 * wave(t, f.n + 1, f.p); return <path key={i} d={`M${f.x - f.w} 790C${f.x - f.w} ${790 - h * 0.5} ${f.x - 8 + sx} ${790 - h * 0.6} ${f.x + sx} ${780 - h}C${f.x + 12 + sx} ${790 - h * 0.6} ${f.x + f.w} ${790 - h * 0.5} ${f.x + f.w} 790Z`} fill="url(#w64f)" opacity={0.75} />; })}
        </g>
        {Array.from({length: 4}, (_, i) => { const u = (i + (off % PIT) / PIT) / 4, T = u * 1.0; if (T > 0.98) return null; const x = 985 + 260 * T, y = BY - 52 + 340 * T * T + 60 * T; return <g key={i}><Coin x={x} y={y} a={T * 260} g={T > 0.62 ? 1 : 0} />{T > 0.5 && <circle cx={x} cy={y} r={70} fill="url(#w64g)" opacity={(T - 0.5) * 2} />}</g>; })}
        <g clipPath="url(#w64c)"><path d={'M950 ' + (776 + 7 * wave(t, 3)) + Array.from({length: 34}, (_, i) => `L${950 + i * 20} ${(778 + 8 * Math.sin(TAU * (i / 9 - t * 3)) + 5 * Math.sin(TAU * (i / 5 + t * 4))).toFixed(1)}`).join('') + 'V880H950Z'} fill="url(#w64m)" />{[0, 1, 2, 3, 4].map((i) => { const u = (t * 4 + i / 5) % 1; return <circle key={i} cx={1040 + i * 118} cy={800 - 8 * u} r={18 * u} fill="none" stroke="#fff6c9" strokeWidth={6 * (1 - u)} />; })}</g>
        <path d="M1590 800H1720a30 30 0 0 1 30 30V880" fill="none" stroke="#4a515e" strokeWidth={62} /><path d="M1590 802H1718a32 32 0 0 1 32 32V1000" fill="none" stroke="url(#w64m)" strokeWidth={26} /><path d="M1590 802H1718a32 32 0 0 1 32 32V1000" fill="none" stroke="#fff6c9" strokeWidth={8} strokeDasharray="40 60" strokeDashoffset={-t * 100 * 12} strokeLinecap="round" />
        <path d="M1640 960H1860L1836 1050H1664Z" fill="#6d7686" /><path d={`M1654 978Q1750 ${970 + 5 * wave(t, 6)} 1846 978L1840 1000H1660Z`} fill="#ffb52e" />
        <rect x={-20} y={BY - 10} width={985} height={24} fill="#20242c" /><rect x={-20} y={BY + 74} width={985} height={20} fill="#20242c" /><path d={`M930 ${BY - 10}a52 52 0 0 1 0 104`} fill="#20242c" />
        {Array.from({length: 27}, (_, i) => { const x = i * 40 - 60 + (off % 40); return x < 930 ? <path key={i} d={`M${x} ${BY - 8}v9M${x + 20} ${BY + 94}v-9`} stroke="#6d7686" strokeWidth={8} /> : null; })}
        {[60, 280, 500, 720, 924].map((x) => <g key={x} transform={`translate(${x} ${BY + 42}) rotate(${t * 360 * 6})`}><circle r={34} fill="#8a94a5" /><circle r={24} fill="#4a515e" /><path d="M-28 0H28M0 -28V28" stroke="#8a94a5" strokeWidth={8} /><circle r={9} fill="#8a94a5" /></g>)}
        {[170, 610].map((x) => <path key={x} d={`M${x - 26} ${BY + 94}h52l24 560h-100Z`} fill="#4a515e" />)}<path d={`M170 ${BY + 380}L610 ${BY + 200}M170 ${BY + 200}L610 ${BY + 380}`} stroke="#4a515e" strokeWidth={18} />
        {Array.from({length: 9}, (_, i) => { const x = i * PIT - 90 + (off % PIT); return x < 986 ? <Coin key={i} x={x} y={BY - 52} a={0} /> : null; })}
        <rect y={1048} width={W} height={40} fill="#20242c" />
        {[0, 1, 2, 3, 4].map((i) => { const u = (t * 2 + i / 5) % 1; return <circle key={i} cx={1480 + 60 * wave(t, 1, i * 0.2) * u + 120 * u} cy={40 - u * 60} r={50 + 60 * u} fill="#9aa3b2" opacity={0.35 * Math.sin(u * Math.PI)} />; })}
        {Array.from({length: 26}, (_, i) => { const u = (t * (2 + (i % 3)) + i * 0.173) % 1; return <circle key={i} cx={1000 + (i * 71) % 580 + 30 * wave(t, 3, i * 0.1)} cy={760 - u * 330} r={5 * (1 - u) + 1} fill="#ffe08a" opacity={1 - u} />; })}
      </svg>
    </AbsoluteFill>
  );
};
