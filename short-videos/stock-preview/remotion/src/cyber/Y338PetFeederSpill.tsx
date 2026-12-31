import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** Tanah liat: pemberi makan haiwan pintar menuang biskut tanpa henti; mangkuk melimpah, kucing mengintai. */
const KC = ['#e58a3c', '#c96a2a', '#f0a95a', '#b5552a'];
const kib = (k: number, r: number) => (k % 3 === 0 ? `M0 ${-r}C${r} ${-r * 1.5} ${r * 1.7} 0 0 ${r}C${-r * 1.7} 0 ${-r} ${-r * 1.5} 0 ${-r}Z` : k % 3 === 1 ? `M${-r} ${-r * 0.4}a${r * 0.5} ${r * 0.5} 0 0 1 ${r * 0.9} ${-r * 0.2}h${r * 0.2}a${r * 0.5} ${r * 0.5} 0 0 1 ${r * 0.9} ${r * 0.2}q${r * 0.2} ${r * 0.5} 0 ${r * 0.8}a${r * 0.5} ${r * 0.5} 0 0 1 ${-r * 0.9} ${r * 0.1}h${-r * 0.2}a${r * 0.5} ${r * 0.5} 0 0 1 ${-r * 0.9} ${-r * 0.1}q${-r * 0.2} ${-r * 0.4} 0 ${-r * 0.8}Z` : `M${-r} 0A${r} ${r * 0.85} 0 1 1 ${r} 0A${r} ${r * 0.85} 0 1 1 ${-r} 0Z`);
const Kib: React.FC<{x: number; y: number; r: number; a: number; k: number; s?: number}> = ({x, y, r, a, k, s = 1}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d={kib(k, r)} fill="#5a2410" opacity={0.3} transform="translate(2 6)" /><path d={kib(k, r)} fill={KC[k % 4]} /><path d={kib(k, r * 0.55)} fill="#fff" opacity={0.22} transform={`translate(${-r * 0.18} ${-r * 0.25})`} /></g>;
const PILE = (() => { const r = mulberry32(21); return Array.from({length: 170}, (_, i) => { const u = (r() - 0.5) * 2, v = r(); return {x: 1190 + u * 215, y: 762 - (1 - u * u) * 120 * v, r: 17 + r() * 7, a: r() * 360, k: i}; }).sort((a, b) => a.y - b.y); })();
const FLOOR = (() => { const r = mulberry32(33); return Array.from({length: 46}, (_, i) => ({x: 1190 + (r() - 0.5) * 1050, y: 930 + r() * 100, r: 17 + r() * 6, a: r() * 360, k: i})).sort((a, b) => a.y - b.y); })();
const FALL = (() => { const r = mulberry32(45); return Array.from({length: 34}, (_, i) => ({p: r(), dx: (r() - 0.5) * 70, r: 17 + r() * 6, k: i, q: r()})); })();
const TUM = (() => { const r = mulberry32(57); return Array.from({length: 20}, (_, i) => ({p: r(), s: i % 2 ? 1 : -1, v: 90 + r() * 250, r: 17 + r() * 5, k: i})); })();
const DENT = (() => { const r = mulberry32(2); return Array.from({length: 40}, () => [r(), r(), 14 + r() * 30, r() * 180]); })();

export const Y338PetFeederSpill: React.FC = () => {
  const t = useT(), sh = wave(t, 16) * 2.5, blink = pulse(t, 0.3, 0.015) + pulse(t, 0.72, 0.015), tail = wave(t, 2) * 16, look = wave(t, 3) * 5;
  return (
    <AbsoluteFill style={{background: '#4fc4bd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="w" cx="0.35" cy="0.3" r="0.9"><stop offset="0" stopColor="#8fe3d8" /><stop offset="0.6" stopColor="#4fc4bd" /><stop offset="1" stopColor="#2b949a" /></radialGradient><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9c9" /><stop offset="1" stopColor="#e3b98a" /></linearGradient>
          <linearGradient id="wh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffdf7" /><stop offset="0.6" stopColor="#f3e8da" /><stop offset="1" stopColor="#cbb7a4" /></linearGradient><linearGradient id="or" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffb066" /><stop offset="0.6" stopColor="#f58432" /><stop offset="1" stopColor="#c9591c" /></linearGradient>
          <linearGradient id="ct" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8a8fa8" /><stop offset="1" stopColor="#4b4f6a" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#5a2f1c" stopOpacity="0.5" /><stop offset="1" stopColor="#5a2f1c" stopOpacity="0" /></radialGradient><clipPath id="hp"><path d="M1040 210H1340L1300 400H1080Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#w)" />{DENT.map(([x, y, s, a], i) => <ellipse key={i} cx={x * W} cy={y * 850} rx={s * 3.4} ry={s} transform={`rotate(${a} ${x * W} ${y * 850})`} fill={i % 2 ? '#fff' : '#14686f'} opacity={0.07} />)}
        <path d="M0 850Q960 836 1920 850V1080H0Z" fill="url(#f)" /><path d="M0 852Q960 838 1920 852" stroke="#fff6e4" strokeWidth={9} fill="none" />
        {/* kucing di kiri belakang */}
        <g transform="translate(640 0)"><ellipse cx={0} cy={910} rx={190} ry={24} fill="url(#sh)" /><path d={`M-110 880C-250 880 -270 ${760 + tail} ${-226 + tail} ${700 + tail * 0.5}`} stroke="url(#ct)" strokeWidth={42} strokeLinecap="round" fill="none" /><path d="M-130 906C-170 780 -110 640 0 640S170 780 130 906Z" fill="url(#ct)" /><path d="M-60 906C-76 820 -40 740 0 740S76 820 60 906Z" fill="#e9e6ef" opacity={0.85} /><ellipse cx={-50} cy={900} rx={42} ry={24} fill="#e9e6ef" /><ellipse cx={50} cy={900} rx={42} ry={24} fill="#e9e6ef" />
          <g transform={`rotate(${3 * wave(t, 1)} 0 640)`}><path d="M-112 520L-120 408Q-114 396 -100 404L-30 462ZM112 520L120 408Q114 396 100 404L30 462Z" fill="url(#ct)" /><path d="M-94 484L-98 432L-58 466ZM94 484L98 432L58 466Z" fill="#f2a9a4" /><ellipse cy={560} rx={134} ry={112} fill="url(#ct)" /><path d="M-10 452h20l-3 44h-14ZM-46 458h14l4 36h-12ZM32 458h14l-6 36h-12Z" fill="#33364e" /><ellipse cy={602} rx={56} ry={40} fill="#e9e6ef" />
            {[-52, 52].map((x) => <g key={x} transform={`translate(${x} 552) scale(1 ${1 - 0.92 * Math.min(1, blink)})`}><ellipse rx={30} ry={33} fill="#fff" /><ellipse cx={11 + look} cy={3} rx={17} ry={23} fill="#1d1f30" /><circle cx={6 + look} cy={-7} r={6} fill="#fff" /></g>)}<path d="M-13 584H13L0 599Z" fill="#e8757a" /><path d="M0 599V610M0 610Q-16 624 -28 612M0 610Q16 624 28 612" stroke="#33364e" strokeWidth={5.5} fill="none" strokeLinecap="round" /><path d="M-70 600L-140 588M-70 612L-138 622M70 600L140 588M70 612L138 622" stroke="#fff" strokeWidth={4} strokeLinecap="round" /></g></g>
        {/* mesin */}
        <ellipse cx={1210} cy={926} rx={360} ry={34} fill="url(#sh)" />
        <g transform={`translate(${sh} 0)`}>
          <path d="M1060 400H1320Q1360 400 1364 440L1396 880Q1396 910 1366 910H1014Q984 910 984 880L1016 440Q1020 400 1060 400Z" fill="#8f3c14" opacity={0.3} transform="translate(12 14)" /><path d="M1060 400H1320Q1360 400 1364 440L1396 880Q1396 910 1366 910H1014Q984 910 984 880L1016 440Q1020 400 1060 400Z" fill="url(#or)" /><path d="M1044 430L1012 860" stroke="#ffd7ab" strokeWidth={18} strokeLinecap="round" opacity={0.7} />
          <path d="M1040 210H1340L1300 400H1080Z" fill="#d7f3f5" opacity={0.65} /><g clipPath="url(#hp)">{Array.from({length: 66}, (_, i) => <Kib key={i} x={1060 + (i % 11) * 27 + (Math.floor(i / 11) % 2) * 13} y={258 + Math.floor(i / 11) * 27 + 5 * wave(t, 6, i * 0.17)} r={18} a={i * 47 + 8 * wave(t, 4, i * 0.1)} k={i * 5 + 1} />)}</g><path d="M1040 210H1340L1300 400H1080Z" fill="none" stroke="#fff" strokeWidth={9} opacity={0.8} strokeLinejoin="round" /><path d="M1066 226L1090 380" stroke="#fff" strokeWidth={12} opacity={0.7} strokeLinecap="round" />
          <g transform={`rotate(${1.6 * wave(t, 8)} 1190 200)`}><rect x={1016} y={160} width={348} height={56} rx={26} fill="url(#wh)" /><rect x={1150} y={130} width={80} height={40} rx={20} fill="url(#wh)" /></g>
          {/* panel */}
          <rect x={1080} y={436} width={220} height={92} rx={24} fill="#3a2a3c" /><path d={`M1100 482${Array.from({length: 15}, (_, i) => `L${1100 + (i + 1) * 7} ${482 + 22 * wave(t, 8, i * 0.21)}`).join('')}`} stroke="#ff6a5a" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx={1254} cy={482} r={24} fill={wave(t, 6) > 0 ? '#ff4d42' : '#a32a2c'} /><ellipse cx={1247} cy={473} rx={8} ry={6} fill="#fff" opacity={0.7} />
          <path d="M1090 566H1290Q1306 566 1300 584L1270 640H1110L1080 584Q1074 566 1090 566Z" fill="#6b2d12" />
        </g>
        {/* biskut jatuh */}
        {FALL.map((f, i) => { const k = (t * 5 + f.p) % 1; return <Kib key={i} x={1190 + f.dx * (0.6 + k)} y={610 + k * k * 90 + k * 40} r={f.r} a={f.q * 360 + k * 220} k={f.k} s={Math.min(1, k * 6)} />; })}
        {/* mangkuk belakang, timbunan, mangkuk depan */}
        <ellipse cx={1190} cy={766} rx={248} ry={46} fill="#b7a390" />{PILE.map((q, i) => <Kib key={i} {...q} y={q.y + 3 * wave(t, 5, i * 0.13)} />)}
        <path d="M942 766A248 46 0 0 0 1438 766L1392 900Q1386 922 1360 924H1020Q994 922 988 900Z" fill="url(#wh)" /><path d="M942 766A248 46 0 0 0 1438 766" fill="none" stroke="#fff" strokeWidth={12} /><path d="M1190 842c-16 -10 -46 0 -40 24q6 24 40 24t40 -24c6 -24 -24 -34 -40 -24Z" fill="#4fc4bd" />{[-48, -17, 17, 48].map((x, i) => <ellipse key={x} cx={1190 + x} cy={i % 3 ? 822 : 838} rx={13} ry={17} fill="#4fc4bd" />)}
        {FLOOR.map((q, i) => <Kib key={i} {...q} />)}
        {/* biskut tergolek keluar */}
        {TUM.map((q, i) => { const k = (t * 3 + q.p) % 1, x = 1190 + q.s * (205 + k * (60 + q.v)), y = 756 + (k < 0.45 ? (k / 0.45) ** 2 * 206 : 206 - Math.sin(((k - 0.45) / 0.55) * Math.PI) * 26); return <Kib key={i} x={x} y={y} r={q.r} a={k * 520 * q.s} k={q.k} s={Math.min(1, k * 8) * Math.min(1, (1 - k) * 7)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
