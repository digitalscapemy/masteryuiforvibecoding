import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kilang bata yang sudah tutup waktu senja: asap terakhir putus dari cerobong, pagar berkunci dan lalang tinggi di depan. */
const r = mulberry32(301);
const PUFF = Array.from({length: 26}, (_, i) => ({p: (i / 26) * 0.42, dx: r() * 30 - 15, s: 0.75 + r() * 0.5, d: r()}));
const GRASS = Array.from({length: 210}, (_, i) => ({x: (i / 210) * (W + 80) - 40 + r() * 10, h: 70 + r() * 130 + (r() > 0.9 ? 80 : 0), l: r() * 40 - 20, w: 5 + r() * 6, c: ['#2a1238', '#35174a', '#1f0d2c', '#47205a'][Math.floor(r() * 4)], hd: r() > 0.86}));
const CLOUD = Array.from({length: 7}, (_, i) => ({x: i / 7, y: 120 + r() * 300, w: 180 + r() * 260, h: 12 + r() * 14}));
const PANE = Array.from({length: 90}, () => r());
const Chimney: React.FC<{x: number; h: number; w: number}> = ({x, h, w}) => (
  <g transform={`translate(${x} 760)`}><path d={`M${-w * 0.62} 0L${-w * 0.42} ${-h}H${w * 0.42}L${w * 0.62} 0Z`} fill="url(#br301)" /><path d={`M${w * 0.1} 0L${w * 0.07} ${-h}H${w * 0.42}L${w * 0.62} 0Z`} fill="#3b1440" opacity={0.45} />
    {[0.05, 0.13].map((q) => <rect key={q} x={-w * 0.5} y={-h * (1 - q)} width={w} height={h * 0.035} fill="#ffd2a0" opacity={0.75} />)}<rect x={-w * 0.52} y={-h - 12} width={w * 1.04} height={20} rx={3} fill="#4d1a45" />
    {Array.from({length: 11}, (_, i) => <path key={i} d={`M${-w * 0.4 + (i % 2) * 14} ${-60 - i * h * 0.075}h16m10 14h14`} stroke="#53193f" strokeWidth={4} opacity={0.5} />)}</g>
);
export const W301ShutFactory: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#2b1450'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="sk301" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a1d6e" /><stop offset=".4" stopColor="#a1408a" /><stop offset=".62" stopColor="#f2745f" /><stop offset=".76" stopColor="#ffc06b" /></linearGradient>
        <linearGradient id="br301" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e0645a" /><stop offset=".3" stopColor="#a83a58" /><stop offset="1" stopColor="#5b1f4e" /></linearGradient>
        <linearGradient id="wl301" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c24c5a" /><stop offset="1" stopColor="#6a2350" /></linearGradient>
        <radialGradient id="sn301"><stop offset="0" stopColor="#fff2c4" /><stop offset=".22" stopColor="#ffdc92" /><stop offset=".24" stopColor="#ffc777" stopOpacity=".5" /><stop offset="1" stopColor="#ff9d62" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#sk301)" /><circle cx={420} cy={680} r={440} fill="url(#sn301)" />
      {CLOUD.map((c, i) => { const x = ((c.x + t) % 1) * (W + 900) - 450; return <g key={i} fill="#ffd0a6" opacity={0.32}><rect x={x} y={c.y} width={c.w} height={c.h} rx={c.h / 2} /><rect x={x + c.w * 0.25} y={c.y - c.h * 0.9} width={c.w * 0.5} height={c.h} rx={c.h / 2} /></g>; })}
      <path d="M0 700C260 610 480 690 760 640S1300 590 1920 680V900H0Z" fill="#8f3a78" opacity={0.7} /><path d="M0 760C300 700 640 760 980 716S1600 700 1920 750V900H0Z" fill="#5f2566" />
      {PUFF.map((p, i) => { const a = ((t - p.p + 1) % 1), o = Math.min(1, a * 9) * Math.max(0, 1 - a * 1.35); return o > 0 ? <circle key={i} cx={1290 + a * a * 560 + p.dx * (1 + a * 3) + 14 * wave(t, 2, p.d)} cy={258 - a * 330} r={(26 + a * 150) * p.s * Math.min(1, a * 9)} fill={i % 3 ? '#6b3a7d' : '#8c4a86'} opacity={o * 0.62} /> : null; })}
      <Chimney x={1290} h={500} w={86} /><Chimney x={1450} h={400} w={74} /><Chimney x={1590} h={450} w={80} />
      {/* badan kilang bumbung gigi gergaji */}
      <path d={`M880 860V640${[0, 1, 2, 3, 4].map((i) => `L${880 + i * 150} 560L${1030 + i * 150} 640`).join('')}V860Z`} fill="url(#wl301)" />
      {[0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M${880 + i * 150} 560V640H${886 + i * 150}Z`} fill="#ffb27c" /><path d={`M${880 + i * 150} 560L${1030 + i * 150} 640H${1012 + i * 150}L${880 + i * 150} 574Z`} fill="#3a153e" /><path d={`M${888 + i * 150} 588V634H${968 + i * 150}Z`} fill="#4b1c55" /></g>)}
      <rect x={1630} y={600} width={230} height={260} fill="#551d4c" /><rect x={1618} y={588} width={254} height={20} fill="#34123a" />
      {Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${904 + i * 80} 690)`}><rect width={50} height={78} rx={2} fill="#2a0f36" />{[0, 1, 2, 3, 4, 5].map((k) => { const q = PANE[i * 6 + k]; return <rect key={k} x={4 + (k % 2) * 22} y={4 + Math.floor(k / 2) * 24} width={20} height={21} fill={q > 0.8 ? '#ff9f78' : '#5a2a68'} opacity={q > 0.8 ? 0.55 + 0.35 * wave(t, 1, i * 0.1) : q > 0.3 ? 1 : 0} />; })}<rect x={-5} y={78} width={60} height={6} fill="#e98a6e" /></g>)}
      <rect x={1684} y={690} width={122} height={170} fill="#27103a" />{Array.from({length: 11}, (_, i) => <path key={i} d={`M1684 ${698 + i * 15}H1806`} stroke="#6d3165" strokeWidth={4} />)}<path d="M1670 726L1820 806M1820 726L1670 806" stroke="#b5604e" strokeWidth={17} />
      <path d="M0 850C500 828 1200 846 1920 838V1080H0Z" fill="#3d194c" />
      {/* pagar dan rantai mangga */}
      <g stroke="#1c0b28" fill="none"><path d="M0 838H1920M0 960H1920" strokeWidth={8} />{Array.from({length: 49}, (_, i) => <path key={i} d={`M${i * 40} 838L${i * 40 + 80} 960M${i * 40 + 80} 838L${i * 40} 960`} strokeWidth={2.4} opacity={0.75} />)}{[70, 390, 710, 1010, 1330, 1650, 1900].map((x) => <path key={x} d={`M${x} 806V1000`} strokeWidth={14} strokeLinecap="round" />)}</g>
      <g transform={`rotate(${5 * wave(t, 2)} 860 884)`}><path d="M838 900V880a22 22 0 0 1 44 0V900" stroke="#e8c27a" strokeWidth={9} fill="none" /><rect x={824} y={896} width={72} height={56} rx={9} fill="#f0a950" /><path d="M824 936H896V943a9 9 0 0 1 -9 9H833a9 9 0 0 1 -9 -9Z" fill="#b56a3a" /><circle cx={860} cy={918} r={8} fill="#4b1c3c" /><path d="M860 920V936" stroke="#4b1c3c" strokeWidth={6} /></g>
      {GRASS.map((g, i) => { const s = (wave(t, 2, -g.x / 1300) * 24 + wave(t, 5, -g.x / 600) * 7) * (g.h / 120) + g.l; return <g key={i}><path d={`M${g.x - g.w} 1092Q${g.x + s * 0.2} ${1090 - g.h * 0.6} ${g.x + s} ${1090 - g.h}Q${g.x + g.w + s * 0.3} ${1090 - g.h * 0.5} ${g.x + g.w} 1092Z`} fill={g.c} />{g.hd && <ellipse cx={g.x + s} cy={1086 - g.h} rx={6} ry={22} transform={`rotate(${s * 0.5} ${g.x + s} ${1086 - g.h})`} fill="#e07a63" />}</g>; })}
    </svg></AbsoluteFill>
  );
};
