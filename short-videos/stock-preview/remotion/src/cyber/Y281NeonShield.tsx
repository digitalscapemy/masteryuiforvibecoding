import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Neon: perisai hijau dengan riak nadi ungu di dinding konkrit basah, pantulan bergetar di lantai basah. */
const X = 660, Y = 470, R = mulberry32(281);
const SH = 'M0 -270C74 -226 148 -214 222 -220C238 -58 194 146 0 286C-194 146 -238 -58 -222 -220C-148 -214 -74 -226 0 -270Z';
const PAN = Array.from({length: 18}, (_, i) => ({x: (i % 6) * 330 - 20, y: Math.floor(i / 6) * 290 - 20, k: R()}));
const STN = Array.from({length: 34}, () => ({x: R() * W, w: 8 + R() * 34, h: 160 + R() * 460, o: 0.05 + R() * 0.13}));
const RAIN = Array.from({length: 110}, () => ({x: R() * (W + 200) - 100, p: R(), k: 9 + Math.floor(R() * 5), l: 40 + R() * 70, o: 0.1 + R() * 0.24}));
const RIP = Array.from({length: 26}, () => ({x: R() * W, y: 900 + R() * 170, p: R(), k: 5 + Math.floor(R() * 4)}));
const Tube: React.FC<{d: string; c: string; o: number; w?: number}> = ({d, c, o, w = 14}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#050608" strokeWidth={w + 5} opacity={0.5} transform="translate(8 13)" /><path d={d} stroke="#3d434c" strokeWidth={w} />{o > 0.02 ? <><path d={d} stroke={c} strokeWidth={w * 5.6} opacity={0.075 * o} /><path d={d} stroke={c} strokeWidth={w * 3} opacity={0.14 * o} /><path d={d} stroke={c} strokeWidth={w * 1.5} opacity={0.62 * o} /><path d={d} stroke={c} strokeWidth={w} opacity={o} /><path d={d} stroke="#fff" strokeWidth={w * 0.42} opacity={0.9 * o} /></> : null}</g>;

export const Y281NeonShield: React.FC = () => {
  const t = useT(), g = 0.92 + 0.05 * wave(t, 23) * wave(t, 4) - 0.4 * Math.exp(-(((t - 0.71) / 0.005) ** 2)) - 0.3 * Math.exp(-(((t - 0.735) / 0.004) ** 2));
  const p = (i: number) => { const u = (t * 5 - i * 0.18 + 5) % 1; return 0.12 + 0.88 * Math.exp(-u * 3.2) * Math.min(1, u * 14); };
  const pm = (p(0) + p(1) + p(2)) / 3;
  const refl = Array.from({length: 26}, (_, i) => { const y = 892 + i * 7.4, u = i / 25, hw = (1 - Math.abs(u * 1.5 - 0.65)) * 230; return {y, hw: Math.max(30, hw), dx: (5 + 15 * u) * wave(t, 3, i * 0.17) + 6 * wave(t, 7, i * 0.31), o: (1 - u) * 0.62}; });
  return (
    <AbsoluteFill style={{background: '#14171c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="gr" gradientUnits="userSpaceOnUse" cx={X} cy={Y} r="720"><stop offset="0" stopColor="#2dffa0" stopOpacity="0.5" /><stop offset="0.5" stopColor="#12a066" stopOpacity="0.2" /><stop offset="1" stopColor="#12a066" stopOpacity="0" /></radialGradient>
          <radialGradient id="pu" gradientUnits="userSpaceOnUse" cx={X} cy={Y} r="1050"><stop offset="0.25" stopColor="#a04bff" stopOpacity="0" /><stop offset="0.45" stopColor="#a04bff" stopOpacity="0.4" /><stop offset="1" stopColor="#a04bff" stopOpacity="0" /></radialGradient>
          <linearGradient id="fl" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0c0f13" /><stop offset="1" stopColor="#06080a" /></linearGradient><linearGradient id="rt" x1="0" x2="1"><stop offset="0.55" stopColor="#07090c" stopOpacity="0" /><stop offset="1" stopColor="#07090c" stopOpacity="0.7" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#1d2127" />
        {PAN.map((q, i) => <g key={i}><rect x={q.x + 3} y={q.y + 3} width={324} height={284} fill={`rgb(${44 + q.k * 12},${49 + q.k * 12},${57 + q.k * 12})`} /><path d={`M${q.x + 6} ${q.y + 6}h318`} stroke="#8b95a3" strokeWidth={3} opacity={0.28} />{[[44, 44], [280, 44], [44, 244], [280, 244]].map(([a, b], j) => <circle key={j} cx={q.x + a} cy={q.y + b} r={8} fill="#191c21" />)}</g>)}
        {STN.map((s, i) => <path key={i} d={`M${s.x} 0h${s.w}l${-s.w * 0.3} ${s.h}h${-s.w * 0.4}z`} fill="#0a0c0f" opacity={s.o * 1.6} />)}
        <rect width={W} height={H} fill="url(#gr)" opacity={g} /><rect width={W} height={H} fill="url(#pu)" opacity={0.25 + 0.75 * pm} />
        {/* kotak pengubah + wayar */}
        <path d="M660 750V860M1060 0V120Q1060 200 990 210M1360 0V868" stroke="#07090b" strokeWidth={13} fill="none" /><rect x={1308} y={590} width={104} height={150} rx={8} fill="#2c323a" stroke="#0a0c0f" strokeWidth={6} /><circle cx={1384} cy={616} r={6} fill="#2dffa0" opacity={g} /><path d="M1330 650h60M1330 676h60M1330 702h60" stroke="#0a0c0f" strokeWidth={8} />
        <g transform={`translate(${X} ${Y})`}>
          {[2, 1, 0].map((i) => <g key={i}>{[-1, 1].map((s) => <Tube key={s} d={`M${s * (270 + i * 62)} ${-150 - i * 26}C${s * (318 + i * 68)} -60 ${s * (308 + i * 68)} 70 ${s * (240 + i * 60)} ${166 + i * 26}`} c="#b05cff" o={p(i)} w={13} />)}</g>)}
          <Tube d={SH} c="#2dffa0" o={g} w={17} /><g transform="scale(0.8)"><Tube d={SH} c="#2dffa0" o={g * 0.55} w={9} /></g>
          <Tube d="M-92 4L-26 74L104 -70" c="#eafff5" o={g} w={20} />
        </g>
        {[[X, 200], [X, 756], [X - 222, 300], [X + 222, 300]].map(([x, y], i) => <rect key={i} x={x - 13} y={y - 8} width={26} height={16} rx={4} fill="#aab4bf" opacity={0.7} />)}
        {/* lantai basah + pantulan */}
        <path d="M0 884H1920V1080H0Z" fill="url(#fl)" /><path d="M0 885H1920" stroke="#7df5c0" strokeWidth={3} opacity={0.3 * g} />
        {refl.map((r, i) => <g key={i}><path d={`M${X + r.dx - r.hw} ${r.y}h${r.hw * 0.34}M${X + r.dx + r.hw * 0.66} ${r.y}h${r.hw * 0.34}`} stroke="#2dffa0" strokeWidth={5.4} opacity={r.o * g} strokeLinecap="round" /><path d={`M${X + r.dx * 1.3 - r.hw - 90} ${r.y}h46M${X + r.dx * 1.3 + r.hw + 44} ${r.y}h46`} stroke="#b05cff" strokeWidth={5} opacity={r.o * pm * 1.2} strokeLinecap="round" /></g>)}
        {RIP.map((r, i) => { const u = (t * r.k + r.p) % 1, near = Math.exp(-(((r.x - X) / 520) ** 2)); return <ellipse key={i} cx={r.x} cy={r.y} rx={4 + 38 * u} ry={1 + 9 * u} fill="none" stroke={near > 0.4 ? '#9dffd2' : '#a9b8c8'} strokeWidth={3 * (1 - u)} opacity={(1 - u) * (0.3 + 0.5 * near)} />; })}
        {RAIN.map((r, i) => { const u = (r.p + t * r.k) % 1, y = -120 + u * 1240, near = Math.exp(-(((r.x - X) / 460) ** 2)); return <path key={i} d={`M${r.x - u * 60} ${y}l${-r.l * 0.05} ${r.l}`} stroke={near > 0.35 ? '#b5ffdc' : '#c3d2e2'} strokeWidth={2.4} opacity={r.o * (0.6 + near)} />; })}
        <rect width={W} height={H} fill="url(#rt)" />
      </svg>
    </AbsoluteFill>
  );
};
