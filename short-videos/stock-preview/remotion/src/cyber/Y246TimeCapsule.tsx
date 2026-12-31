import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Soft 3D: kapsul masa sandaran terbuka, kiub data bercahaya turun tersusun ke dalam, kemudian ditutup. */
const ss = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
const R = mulberry32(246), X = 1270;
const CB = [['#ff9ec7', '#ffd0e3', '#e0709f'], ['#ffc46b', '#ffe3b0', '#e29a35'], ['#7fdcc9', '#c4f5ea', '#43ad98'], ['#a99bff', '#d6cfff', '#7463d9']];
const Cube: React.FC<{c: number; s: number; g?: number}> = ({c, s, g = 0}) => <g><circle r={s * 1.5} fill="url(#gl)" opacity={0.35 + g} /><path d={`M0 ${-s}L${s * 0.88} ${-s * 0.5}L0 0L${-s * 0.88} ${-s * 0.5}Z`} fill={CB[c][1]} stroke={CB[c][1]} strokeWidth={s * 0.24} strokeLinejoin="round" /><path d={`M${-s * 0.88} ${-s * 0.5}L0 0V${s}L${-s * 0.88} ${s * 0.5}Z`} fill={CB[c][0]} stroke={CB[c][0]} strokeWidth={s * 0.24} strokeLinejoin="round" /><path d={`M${s * 0.88} ${-s * 0.5}L0 0V${s}L${s * 0.88} ${s * 0.5}Z`} fill={CB[c][2]} stroke={CB[c][2]} strokeWidth={s * 0.24} strokeLinejoin="round" /><ellipse cx={-s * 0.2} cy={-s * 0.62} rx={s * 0.3} ry={s * 0.11} fill="#fff" opacity={0.7} /></g>;
const SLOT = Array.from({length: 9}, (_, i) => ({x: ((i % 3) - 1) * 84 + (Math.floor(i / 3) % 2 ? 10 : -6), y: 806 - Math.floor(i / 3) * 84, c: (i * 3 + Math.floor(i / 3)) % 4}));
const BALL = Array.from({length: 9}, () => ({x: R() * W, y: R() * 720, r: 24 + R() * 90, p: R()}));

export const Y246TimeCapsule: React.FC = () => {
  const t = (useT() + 0.62) % 1;
  const open = ss(t / 0.12) - ss((t - 0.76) / 0.12), gone = ss((t - 0.9) / 0.08), pulse2 = Math.exp(-(((t - 0.885) / 0.03) ** 2));
  const ly = 470 - 235 * open, tilt = 14 * open;
  return (
    <AbsoluteFill style={{background: '#d9c9ff'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#f6ecff" /><stop offset="0.5" stopColor="#ddcbff" /><stop offset="1" stopColor="#ffc3b4" /></linearGradient>
          <linearGradient id="fl" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ecd9ff" /><stop offset="1" stopColor="#c7a6ef" /></linearGradient>
          <linearGradient id="mt" x1="0" x2="1"><stop offset="0" stopColor="#8f74c9" /><stop offset="0.2" stopColor="#e9dcff" /><stop offset="0.38" stopColor="#ffffff" /><stop offset="0.7" stopColor="#c3aaf0" /><stop offset="1" stopColor="#7a5fb8" /></linearGradient>
          <linearGradient id="gs" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.7" /><stop offset="0.18" stopColor="#fff" stopOpacity="0.16" /><stop offset="0.75" stopColor="#fff" stopOpacity="0.06" /><stop offset="1" stopColor="#b08cf0" stopOpacity="0.55" /></linearGradient>
          <linearGradient id="gd" x1="0" x2="1"><stop offset="0" stopColor="#d98a3a" /><stop offset="0.3" stopColor="#ffe6a8" /><stop offset="0.6" stopColor="#ffbe5c" /><stop offset="1" stopColor="#c0702a" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#5a3a9a" stopOpacity="0.5" /><stop offset="1" stopColor="#5a3a9a" stopOpacity="0" /></radialGradient>
          <radialGradient id="bb" cx="0.35" cy="0.3"><stop offset="0" stopColor="#fff" /><stop offset="0.6" stopColor="#e6d4ff" /><stop offset="1" stopColor="#c0a0ee" /></radialGradient>
          <linearGradient id="bm" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.8" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {BALL.map((b, i) => <circle key={i} cx={b.x + 20 * wave(t, 1, b.p)} cy={b.y + 26 * wave(t, 1, b.p + 0.3)} r={b.r} fill="url(#bb)" opacity={0.42} />)}
        <path d="M0 850Q960 800 1920 850V1080H0Z" fill="url(#fl)" /><path d="M0 852Q960 802 1920 852" stroke="#fff" strokeWidth={6} fill="none" opacity={0.7} />
        <ellipse cx={X + 20} cy={940} rx={400} ry={66} fill="url(#sh)" />
        {[0, 1, 2].map((i) => { const u = (t * 1 + i / 3) % 1; return <ellipse key={i} cx={X} cy={920} rx={210 + 330 * u} ry={(210 + 330 * u) * 0.19} fill="none" stroke="#fff" strokeWidth={6 * (1 - u)} opacity={(1 - u) * 0.8} />; })}
        {/* alur cahaya */}
        <path d={`M${X - 150} 480L${X - 300} 40H${X + 300}L${X + 150} 480Z`} fill="url(#bm)" opacity={0.65 * open} />
        {/* bahagian belakang badan */}
        <ellipse cx={X} cy={484} rx={182} ry={40} fill="#6a4fb0" /><path d={`M${X - 182} 484V850Q${X} 930 ${X + 182} 850V484Q${X} 560 ${X - 182} 484Z`} fill="#efe4ff" opacity={0.75} /><ellipse cx={X} cy={850} rx={176} ry={40} fill="#b89ae6" />
        {/* kiub */}
        {SLOT.map((s, i) => { const st = 0.12 + i * 0.062, u = Math.min(1, Math.max(0, (t - st) / 0.13)), b = u < 1 ? u * u : 1 - 0.06 * Math.exp(-(t - st - 0.13) * 40) * Math.abs(Math.sin((t - st - 0.13) * 120)), y = -140 + (s.y + 140) * b, k = 1 - gone; return t > st && k > 0.01 ? <g key={i} transform={`translate(${X + s.x * (0.3 + 0.7 * Math.min(1, u * 1.2))} ${y}) rotate(${(1 - u) * 90 * (i % 2 ? 1 : -1)}) scale(${k})`}><Cube c={s.c} s={44} g={0.25 * wave(t, 3, i * 0.13) + pulse2 * 0.6} /></g> : null; })}
        <circle cx={X} cy={680} r={260} fill="url(#gl)" opacity={0.22 + 0.7 * pulse2} />
        {/* kaca depan */}
        <path d={`M${X - 182} 484V850Q${X} 930 ${X + 182} 850V484Q${X} 560 ${X - 182} 484Z`} fill="url(#gs)" /><path d={`M${X - 148} 540V826`} stroke="#fff" strokeWidth={20} opacity={0.75} strokeLinecap="round" /><path d={`M${X - 112} 570V700`} stroke="#fff" strokeWidth={8} opacity={0.6} strokeLinecap="round" />
        <path d={`M${X - 194} 470V506Q${X} 590 ${X + 194} 506V470Q${X} 554 ${X - 194} 470Z`} fill="url(#gd)" /><path d={`M${X - 194} 640V664Q${X} 746 ${X + 194} 664V640Q${X} 722 ${X - 194} 640Z`} fill="url(#gd)" opacity={0.9} />
        <path d={`M${X - 206} 836V900Q${X - 206} 950 ${X} 960Q${X + 206} 950 ${X + 206} 900V836Q${X} 922 ${X - 206} 836Z`} fill="url(#mt)" /><path d={`M${X - 206} 836V856Q${X} 942 ${X + 206} 856V836Q${X} 922 ${X - 206} 836Z`} fill="url(#gd)" />{[-130, -50, 50, 130].map((d, i) => <circle key={d} cx={X + d} cy={924 - Math.abs(d) * 0.1} r={9} fill={((t * 8) | 0) % 4 === i ? '#fff' : '#8f74c9'} />)}
        {/* penutup kubah */}
        <g transform={`translate(${X + 60 * open} ${ly}) rotate(${tilt})`}><path d="M-194 0C-194 -150 -110 -218 0 -222C110 -218 194 -150 194 0Q0 84 -194 0Z" fill="url(#mt)" /><path d="M-194 -6V26Q0 110 194 26V-6Q0 78 -194 -6Z" fill="url(#gd)" /><path d="M-140 -60C-130 -130 -90 -170 -40 -184" stroke="#fff" strokeWidth={20} fill="none" opacity={0.85} strokeLinecap="round" /><circle cy={-86} r={48} fill="url(#gd)" /><circle cy={-86} r={34} fill="#6a4fb0" /><path d="M0 -106V-86L14 -76" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cy={-86} r={34} fill="#fff" opacity={pulse2 * 0.8} /><rect x={-18} y={-246} width={36} height={32} rx={12} fill="url(#gd)" /></g>
        {Array.from({length: 18}, (_, i) => { const u = (t * 2 + i / 18) % 1; return <circle key={i} cx={X + ((i * 73) % 300) - 150 + 14 * wave(t, 2, i * 0.1)} cy={480 - u * 380} r={(3 + (i % 4) * 2) * Math.sin(Math.PI * u)} fill="#fff" opacity={open * 0.9} />; })}
        <circle r={0} cx={TAU} />
      </svg>
    </AbsoluteFill>
  );
};
