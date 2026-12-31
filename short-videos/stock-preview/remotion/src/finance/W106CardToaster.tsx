import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kad kredit melantun dari pembakar roti: tuil turun, menunggu berpijar, lompat tinggi berpusing, jatuh semula ke slot. */
const CW = 400, CH = 256, X = 1260, SLOT = 560;
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const Face: React.FC<{c: string[]}> = ({c}) => (
  <g transform={`translate(${-CW / 2} ${-CH / 2})`}><rect x={6} y={10} width={CW} height={CH} rx={24} fill={c[1]} /><rect width={CW} height={CH} rx={24} fill={c[0]} /><path d={`M0 ${CH * 0.7}C120 ${CH * 0.42} 260 ${CH} ${CW} ${CH * 0.5}V${CH - 24}Q${CW} ${CH} ${CW - 24} ${CH}H24Q0 ${CH} 0 ${CH - 24}Z`} fill={c[1]} />
    <rect x={34} y={74} width={66} height={50} rx={9} fill="#f8d77a" /><path d="M34 99H100M56 74V124M78 74V124" stroke="#b48a2c" strokeWidth={4} />
    <circle cx={312} cy={64} r={30} fill={c[2]} /><circle cx={346} cy={64} r={30} fill="#fff" opacity={0.7} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={34 + i * 74} y={160} width={56} height={13} rx={6} fill="#fff" opacity={0.85} />)}<rect x={34} y={204} width={130} height={11} rx={5} fill="#fff" opacity={0.5} />
    {[70, 160, 250, 340].map((x) => <path key={x} d={`M${x} 14V${CH - 14}`} stroke="#5a2408" strokeWidth={13} opacity={0.17} strokeLinecap="round" />)}</g>
);

export const W106CardToaster: React.FC = () => {
  const t = useT();
  // dua kad, selang separuh fasa udara
  const fly = (p: number) => { const u = (t - p + 1) % 1; if (u < 0.42) { const q = u / 0.42; return {h: 4 * q * (1 - q) * 560, a: q * 360, on: true, u}; } return {h: 0, a: 0, on: false, u}; };
  const press = ss(0.5, 0.58, t) * (1 - ss(0.985, 1, t)), glow = ss(0.55, 0.72, t) * (1 - ss(0.94, 1, t));
  const A = fly(0), B = fly(0.05), squash = Math.exp(-(((t - 0.03) / 0.012) ** 2)) - 0.5 * Math.exp(-(((t - 0.055) / 0.012) ** 2)) + Math.exp(-(((t - 0.44) * 60) ** 2)) * 0.6;
  const lev = 640 + press * 170;
  const card = (f: {h: number; a: number}, dx: number, c: string[], tilt: number) => <g transform={`translate(${X + dx} ${SLOT + 10 + press * 90 - f.h}) rotate(${f.a + tilt})`}><Face c={c} /></g>;
  return (
    <AbsoluteFill style={{background: '#13797a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#25979a" /><stop offset="1" stopColor="#0c595f" /></linearGradient>
          <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf0d8" /><stop offset=".7" stopColor="#edd3a5" /><stop offset="1" stopColor="#cfa96d" /></linearGradient>
          <linearGradient id="ct" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e0a35d" /><stop offset="1" stopColor="#b8742f" /></linearGradient>
          <radialGradient id="gw"><stop offset="0" stopColor="#ffb347" stopOpacity=".9" /><stop offset="1" stopColor="#ff7a1a" stopOpacity="0" /></radialGradient>
          <pattern id="tile" width="150" height="150" patternUnits="userSpaceOnUse"><rect width="142" height="142" rx="8" fill="#fff" opacity=".055" /></pattern>
          <clipPath id="up"><rect x={0} y={-900} width={W} height={SLOT + 900} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={930} fill="url(#tile)" />
        <path d="M0 0H760L420 930H0Z" fill="#fff" opacity={0.04} />
        <rect y={930} width={W} height={150} fill="url(#ct)" /><rect y={930} width={W} height={12} fill="#f3c384" />
        {[300, 820, 1560].map((x) => <path key={x} d={`M${x} 985h240M${x + 90} 1030h330`} stroke="#8e5519" strokeWidth={6} opacity={0.35} strokeLinecap="round" />)}
        <ellipse cx={X + 10} cy={960} rx={430} ry={26} fill="#5c330d" opacity={0.45} />
        <ellipse cx={X} cy={SLOT} rx={420} ry={190} fill="url(#gw)" opacity={glow * 0.75} />
        {[0, 1, 2, 3, 4, 5].map((i) => { const u = (t * 2 + i / 6) % 1; return <path key={i} d={`M${X - 180 + i * 72} ${SLOT - 40 - u * 330}c-34 -40 34 -70 0 -${110}s34 -70 0 -110`} stroke="#eafaf6" strokeWidth={15 * Math.sin(Math.PI * u)} strokeLinecap="round" fill="none" opacity={0.3 * Math.sin(Math.PI * u) * (0.35 + glow)} />; })}
        <g transform={`translate(${X} 940) scale(${1 + squash * 0.05} ${1 - squash * 0.06}) translate(${-X} -940)`}>
          <rect x={X - 250} y={SLOT - 24} width={500} height={60} rx={22} fill="#2a2f33" />
          <g clipPath="url(#up)">{!B.on && card(B, -12, ['#f08150', '#c4562a', '#ffd9a8'], 0)}</g>
          <g clipPath="url(#up)">{!A.on && card(A, 12, ['#7a59b8', '#543a8c', '#d2c0fa'], 0)}</g>
        </g>
        {B.on && <g clipPath="url(#up)">{card({h: B.h * 0.74, a: -B.a}, -12 - 170 * Math.sin(Math.PI * (B.u / 0.42)), ['#f08150', '#c4562a', '#ffd9a8'], 0)}</g>}
        {A.on && <g clipPath="url(#up)">{card(A, 12 + 150 * Math.sin(Math.PI * (A.u / 0.42)), ['#7a59b8', '#543a8c', '#d2c0fa'], 0)}</g>}
        <g transform={`translate(${X} 940) scale(${1 + squash * 0.05} ${1 - squash * 0.06}) translate(${-X} -940)`}>
          <rect x={X - 280} y={905} width={90} height={40} rx={12} fill="#2a2f33" /><rect x={X + 190} y={905} width={90} height={40} rx={12} fill="#2a2f33" />
          <path d={`M${X - 330} 920V${SLOT + 70}Q${X - 330} ${SLOT} ${X - 250} ${SLOT}H${X + 250}Q${X + 330} ${SLOT} ${X + 330} ${SLOT + 70}V920Z`} fill="url(#bd)" />
          <path d={`M${X - 330} 860H${X + 330}V920H${X - 330}Z`} fill="#c08c4a" /><path d={`M${X - 296} 830V${SLOT + 82}Q${X - 296} ${SLOT + 34} ${X - 240} ${SLOT + 34}`} stroke="#fff" strokeWidth={16} fill="none" opacity={0.8} strokeLinecap="round" />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={X - 190 + i * 64} y={660} width={30} height={140} rx={15} fill={`rgb(${70 + glow * 185},${50 + glow * 80},${42 + glow * 4})`} />)}
          <rect x={X + 226} y={640} width={26} height={200} rx={13} fill="#8a6232" /><rect x={X + 196} y={lev - 20} width={86} height={44} rx={16} fill="#e2603a" /><rect x={X + 196} y={lev - 20} width={86} height={18} rx={9} fill="#ff936c" />
          <g transform={`translate(${X + 170} 728)`}><circle r={26} fill="#2a2f33" /><path d="M0 0V-20" stroke="#ffd9a8" strokeWidth={7} strokeLinecap="round" transform={`rotate(${-110 + 220 * (t < 0.3 ? 1 - ss(0, 0.12, t) : ss(0.5, 0.98, t))})`} /></g>
        </g>
        <path d={`M${X + 330} 860C1720 860 1700 900 1740 900S1880 880 1960 890`} stroke="#2a2f33" strokeWidth={14} fill="none" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const u = Math.min(1, t * 5), a = -Math.PI * (0.1 + i * 0.115); return u < 1 ? <path key={i} d={`M${X + Math.cos(a) * (250 + u * 130)} ${SLOT + Math.sin(a) * (90 + u * 130)}l${Math.cos(a) * 50 * (1 - u)} ${Math.sin(a) * 50 * (1 - u)}`} stroke="#ffd77e" strokeWidth={13 * (1 - u) * Math.min(1, u * 5)} strokeLinecap="round" /> : null; })}
        <g transform={`translate(330 ${930})`} opacity={0.9}><path d="M-74 0L-88 -120H88L74 0Z" fill="#d9683f" /><rect x={-98} y={-140} width={196} height={34} rx={10} fill="#ee8257" />{[-50, -22, 0, 26, 52].map((a, i) => <path key={i} d="M0 -130C-34 -190 -26 -260 0 -300C26 -260 34 -190 0 -130Z" fill={i % 2 ? '#4fb286' : '#2f8d68'} transform={`rotate(${a + wave(t, 1, i * 0.2) * 3} 0 -130)`} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
