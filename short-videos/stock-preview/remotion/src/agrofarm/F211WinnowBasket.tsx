import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papercut: nyiru anyaman menganggul, padi melambung dan jatuh semula, sekam ringan ditiup ke kanan. */
const Sh: React.FC<{d: string; f: string; dx?: number; dy?: number}> = ({d, f, dx = 8, dy = 12}) => <g><path d={d} fill="#4a1d10" opacity={0.2} transform={`translate(${dx * 1.6} ${dy * 1.6})`} /><path d={d} fill="#4a1d10" opacity={0.26} transform={`translate(${dx * 0.7} ${dy * 0.7})`} /><path d={d} fill={f} /></g>;
const BX = 800, BY = 760, RX = 430, RY = 104;
const GR = (() => { const r = mulberry32(21); return Array.from({length: 130}, () => ({x: (r() - 0.5) * 1.5, h: 170 + r() * 400, k: r(), rot: r() * 360, sp: r() > 0.5 ? 2 : -2, dx: (r() - 0.5) * 60, c: Math.floor(r() * 4)})); })();
const CH = (() => { const r = mulberry32(33); return Array.from({length: 90}, () => ({x: (r() - 0.4) * 700, k: r(), n: 1 + Math.floor(r() * 2), y: 260 + r() * 260, s: 0.7 + r() * 0.8, w: 1 + Math.floor(r() * 3), rot: r() * 360, c: Math.floor(r() * 3)})); })();
const leafD = (l: number, w: number) => `M0 0C${l * 0.3} ${-w} ${l * 0.75} ${-w} ${l} 0C${l * 0.75} ${w * 0.5} ${l * 0.3} ${w * 0.5} 0 0Z`;

export const F211WinnowBasket: React.FC = () => {
  const t = useT();
  // 4 lambungan setiap loop
  const c = (t * 4 + 0.5) % 1, tilt = -9 * Math.sin(TAU * c + 0.6), lift = -34 * Math.max(0, Math.sin(TAU * c)) + 16 * Math.max(0, -Math.sin(TAU * c));
  const Rays = Array.from({length: 20}, (_, i) => { const a = i / 20 * TAU + t * TAU / 20, b = a + TAU / 44; return `M1440 330L${1440 + Math.cos(a) * 2200} ${330 + Math.sin(a) * 2200}L${1440 + Math.cos(b) * 2200} ${330 + Math.sin(b) * 2200}Z`; }).join('');
  return (
    <AbsoluteFill style={{background: '#f6b35c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.75" cy="0.3" r="0.95"><stop offset="0" stopColor="#ffe2a0" /><stop offset="0.6" stopColor="#f8b862" /><stop offset="1" stopColor="#e88f45" /></radialGradient>
          <linearGradient id="h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ec9250" /><stop offset="1" stopColor="#d9743d" /></linearGradient>
          <linearGradient id="h2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d06a3a" /><stop offset="1" stopColor="#b9502c" /></linearGradient>
          <linearGradient id="h3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a4452a" /><stop offset="1" stopColor="#7c2e1f" /></linearGradient>
          <linearGradient id="rim" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b97a38" /><stop offset="0.5" stopColor="#e9b868" /><stop offset="1" stopColor="#a5652c" /></linearGradient>
          <pattern id="weave" width="44" height="22" patternUnits="userSpaceOnUse"><rect width="44" height="22" fill="#d9a558" /><rect x={1} y={1} width={20} height={9} rx={2} fill="#f3cf8a" /><rect x={23} y={12} width={20} height={9} rx={2} fill="#f3cf8a" /><rect x={23} y={1} width={20} height={9} rx={2} fill="#c98c42" /><rect x={1} y={12} width={20} height={9} rx={2} fill="#c98c42" /></pattern>
          <radialGradient id="pit"><stop offset="0.5" stopColor="#7a3b17" stopOpacity="0" /><stop offset="1" stopColor="#7a3b17" stopOpacity="0.5" /></radialGradient>
          <pattern id="fib" width="120" height="120" patternUnits="userSpaceOnUse">{Array.from({length: 26}, (_, i) => { const r = mulberry32(i + 9); return <path key={i} d={`M${r() * 120} ${r() * 120}l${(r() - 0.5) * 22} ${(r() - 0.5) * 22}`} stroke="#fff" strokeWidth={1} opacity={0.16} />; })}</pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d={Rays} fill="#fff0c0" opacity={0.26} />
        <Sh d="M1440 168A162 162 0 1 1 1439.9 168Z" f="#fff3cf" /><Sh d="M1440 206A124 124 0 1 1 1439.9 206Z" f="#ffd98a" dx={4} dy={6} />
        <Sh d="M0 640C220 520 400 610 620 560C880 500 1080 640 1340 580C1560 530 1760 600 1920 550V1080H0Z" f="url(#h1)" dx={0} dy={-8} />
        {/* rumah kampung bertiang */}
        <g transform="translate(1560 640)"><Sh d="M-150 0L-120 -70H120L150 0Z" f="#7c2e1f" /><Sh d="M-190 -66L-110 -190H20L60 -230L190 -66Z" f="#8f3b22" /><Sh d="M-104 -62H104V22H-104Z" f="#f7d79a" dx={3} dy={4} /><path d="M-70 -44h44v50h-44ZM26 -44h44v50h-44Z" fill="#8f3b22" /><path d="M-22 -50h36v72h-36Z" fill="#5c2116" />{[-96, -34, 34, 96].map((x) => <path key={x} d={`M${x - 6} 22h12v76h-12Z`} fill="#5c2116" />)}</g>
        <Sh d="M0 760C260 690 520 770 800 730C1100 690 1300 790 1600 720C1740 690 1840 710 1920 700V1080H0Z" f="url(#h2)" dx={0} dy={-8} />
        {/* pokok kelapa kertas */}
        {[[150, 760, 1, 0], [1830, 790, 1.15, 0.4]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x} ${y}) scale(${i ? -s : s} ${s})`}><Sh d="M-14 0C-8 -160 10 -300 60 -420L76 -414C38 -300 22 -160 18 0Z" f="#5c2116" />{[-200, -160, -120, -78, -38, 0, 34].map((a, j) => <g key={j} transform={`translate(66 -418) rotate(${a + wave(t, 1, p + j * 0.08) * 4})`}><Sh d={leafD(210, 40)} f={j % 2 ? '#3f6b4a' : '#4f7f55'} dx={3} dy={4} /><path d="M10 0H196" stroke="#a8c98a" strokeWidth={3} /></g>)}</g>)}
        <Sh d="M0 900C300 860 640 940 960 900C1300 858 1600 930 1920 880V1080H0Z" f="url(#h3)" dx={0} dy={-8} />
        {/* sekam ditiup */}
        {CH.map((q, i) => { const u = (t * q.n + q.k) % 1, x = BX + q.x * (1 - u) * 0.6 + u * u * 1300 + 40, y = BY - 60 - q.y * Math.sin(Math.PI * Math.min(1, u * 0.7 + 0.08)) - u * 60 + wave(u, q.w) * 26, s = q.s * Math.min(1, Math.sin(Math.PI * u) * 3); return <g key={i} transform={`translate(${x} ${y}) rotate(${q.rot + u * 360 * q.w}) scale(${s} ${s * (0.45 + 0.55 * Math.abs(wave(u, q.w + 1)))})`}><path d="M-15 0C-8 -9 8 -9 15 0C8 5 -8 5 -15 0Z" fill="#6b2a16" opacity={0.25} transform="translate(3 5)" /><path d="M-15 0C-8 -9 8 -9 15 0C8 5 -8 5 -15 0Z" fill={['#fff1cb', '#fbdc9a', '#f4c878'][q.c]} /></g>; })}
        {/* nyiru */}
        <g transform={`translate(${BX} ${BY + lift}) rotate(${tilt})`}>
          <path d={`M${-RX} 0A${RX} ${RY} 0 0 0 ${RX} 0C${RX - 60} 118 ${RX - 210} 168 0 170C${-RX + 210} 168 ${-RX + 60} 118 ${-RX} 0Z`} fill="#4a1d10" opacity={0.28} transform="translate(16 30)" />
          <path d={`M${-RX} 0A${RX} ${RY} 0 0 0 ${RX} 0C${RX - 60} 118 ${RX - 210} 168 0 170C${-RX + 210} 168 ${-RX + 60} 118 ${-RX} 0Z`} fill="url(#weave)" /><path d={`M${-RX} 0A${RX} ${RY} 0 0 0 ${RX} 0C${RX - 60} 118 ${RX - 210} 168 0 170C${-RX + 210} 168 ${-RX + 60} 118 ${-RX} 0Z`} fill="#6b2a16" opacity={0.22} />
          <ellipse rx={RX} ry={RY} fill="url(#weave)" /><ellipse rx={RX} ry={RY} fill="url(#pit)" />
          {Array.from({length: 150}, (_, i) => { const r = mulberry32(i + 88), a = r() * TAU, q = Math.sqrt(r()) * 0.82; return <ellipse key={i} cx={Math.cos(a) * q * RX * 0.9} cy={10 + Math.sin(a) * q * RY * 0.8 - (1 - q) * 22} rx={14} ry={6.4} transform={`rotate(${r() * 180} ${Math.cos(a) * q * RX * 0.9} ${10 + Math.sin(a) * q * RY * 0.8 - (1 - q) * 22})`} fill={['#ffe08a', '#f3bb4c', '#e09a35', '#fff0b8'][i % 4]} stroke="#8f5a1c" strokeWidth={1.2} />; })}
          <ellipse rx={RX} ry={RY} fill="none" stroke="#5c2a12" strokeWidth={24} /><ellipse rx={RX} ry={RY} fill="none" stroke="url(#rim)" strokeWidth={17} />
          {Array.from({length: 40}, (_, i) => { const a = i / 40 * TAU; return <path key={i} transform={`translate(${Math.cos(a) * RX} ${Math.sin(a) * RY}) rotate(${Math.atan2(Math.sin(a) * RX, Math.cos(a) * RY) * 57.3})`} d="M-10 -4L10 4" stroke="#7a3b17" strokeWidth={5} strokeLinecap="round" />; })}
        </g>
        {/* padi melambung */}
        {GR.map((g, i) => { const u = (c + 1 - 0.1 - g.k * 0.12) % 1, h = u < 0.8 ? 4 * (u / 0.8) * (1 - u / 0.8) : 0; if (h <= 0.02) return null; const x = BX + g.x * RX * 0.8 + g.dx * u, y = BY - 6 - h * g.h; return <g key={i} transform={`translate(${x} ${y}) rotate(${g.rot + u / 0.8 * 180 * g.sp}) scale(${Math.min(1, h * 6)})`}><ellipse cx={4} cy={6} rx={16} ry={7} fill="#6b2a16" opacity={0.25} /><path d="M-18 0C-10 -10 8 -11 18 -1C10 9 -8 10 -18 0Z" fill={['#ffe08a', '#f3bb4c', '#e8a53c', '#fff0b8'][g.c]} stroke="#9a601e" strokeWidth={1.4} /><path d="M-12 -1C-4 2 6 2 13 -1" stroke="#a9701f" strokeWidth={1.6} fill="none" /></g>; })}
        {/* rumput depan */}
        {Array.from({length: 26}, (_, i) => { const r = mulberry32(i + 140), x = i * 78 + r() * 40 - 20, l = 110 + r() * 130; return <g key={i} transform={`translate(${x} 1096) rotate(${-90 + (r() - 0.5) * 50 + wave(t, 2, r()) * 4})`}><Sh d={leafD(l, 24)} f={['#2f4a35', '#3f6b4a', '#5c2116'][i % 3]} dx={3} dy={-3} /></g>; })}
        <rect width={W} height={H} fill="url(#fib)" />
      </svg>
    </AbsoluteFill>
  );
};
