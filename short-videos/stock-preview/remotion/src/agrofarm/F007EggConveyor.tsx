import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Mesin gred telur, grafik rata: 3 warna telur diimbas, jatuh ke corong warnanya, kotak telur keluar di tali sawat bawah. */
const COL = [['#f7e3c4', '#e4c497', '#fff6e4'], ['#c98352', '#a5623a', '#e3a878'], ['#8fcac0', '#66a69d', '#bfe6de']];
const GAP = 170, Y = 408, DROP = [1130, 1400, 1670];
const EGG = 'M0 -58C30 -58 46 -18 46 8C46 38 26 54 0 54C-26 54 -46 38 -46 8C-46 -18 -30 -58 0 -58Z';
const mod = (a: number, b: number) => ((a % b) + b) % b;
const Egg: React.FC<{c: number; s?: number}> = ({c, s = 1}) => (
  <g transform={`scale(${s})`}><path d={EGG} fill={COL[c][0]} /><path d="M14 -52C34 -36 46 -10 46 8C46 38 26 54 0 54C-10 54 -20 51 -28 46C10 46 34 10 14 -52Z" fill={COL[c][1]} /><ellipse cx={-18} cy={-18} rx={8} ry={15} fill={COL[c][2]} transform="rotate(18 -18 -18)" /></g>
);
const Belt: React.FC<{y: number; x0: number; x1: number; ph: number; c: string}> = ({y, x0, x1, ph, c}) => (
  <g>
    <rect x={x0} y={y} width={x1 - x0} height={74} rx={37} fill="#1f3a4d" /><rect x={x0} y={y} width={x1 - x0} height={16} rx={8} fill={c} />
    {Array.from({length: Math.floor((x1 - x0) / 85)}, (_, i) => <g key={i} transform={`translate(${x0 + 42 + i * 85} ${y + 43}) rotate(${ph * 360})`}><circle r={23} fill="#5c8191" /><circle r={15} fill="#e6eef0" /><path d="M-15 0H15M0 -15V15" stroke="#5c8191" strokeWidth={5} /></g>)}
  </g>
);

export const F007EggConveyor: React.FC = () => {
  const t = useT(), shift = 6 * GAP * t;
  const eggs = Array.from({length: 18}, (_, i) => { const x = mod(i * GAP + shift, 18 * GAP) - 260; return {x, c: i % 3, i}; });
  const belt = mod(4 * t, 1);
  return (
    <AbsoluteFill style={{background: '#f7d9c9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="f7dot" width={48} height={48} patternUnits="userSpaceOnUse"><circle cx={12} cy={12} r={4} fill="#eebfa9" /><circle cx={36} cy={36} r={4} fill="#eebfa9" /></pattern>
          <clipPath id="f7win"><rect x={536} y={210} width={328} height={196} rx={26} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#f7dot)" /><rect y={930} width={W} height={150} fill="#e89f7e" /><rect y={930} width={W} height={12} fill="#d5835f" />
        {/* tingkap kilang */}
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${1010 + i * 292} 22)`}><rect width={230} height={150} rx={16} fill="#fff4ea" /><rect x={12} y={12} width={206} height={126} rx={8} fill="#a9dcd6" /><path d={`M12 138V96C50 70 84 104 120 84C160 62 190 88 218 76V138Z`} fill="#6fb5a4" /><circle cx={60 + i * 44} cy={48} r={17} fill="#ffe28a" /><path d="M115 12V138" stroke="#fff4ea" strokeWidth={9} /></g>)}
        {/* bayang keras */}
        <path d="M-20 520H1960V930H-20Z" fill="#efb79d" opacity={0.55} />
        {/* kaki */}
        {[90, 350, 1000, 1265, 1535, 1810].map((x) => <g key={x}><rect x={x - 13} y={470} width={26} height={250} fill="#4c7484" /><rect x={x - 13} y={470} width={9} height={250} fill="#87aab5" /></g>)}
        <Belt y={Y + 52} x0={-60} x1={1980} ph={belt} c="#f2b441" />
        {/* cawan pada tali */}
        {eggs.map((e) => <path key={e.i} d={`M${e.x - 50} ${Y + 44}Q${e.x} ${Y + 84} ${e.x + 50} ${Y + 44}V${Y + 62}H${e.x - 50}Z`} fill="#d68f24" />)}
        {/* corong + paip */}
        {DROP.map((x, c) => <g key={c}><path d={`M${x - 80} 548H${x + 80}L${x + 38} 626V742H${x - 38}V626Z`} fill={COL[c][1]} /><path d={`M${x - 80} 548H${x - 20}L${x - 12} 626V742H${x - 38}V626Z`} fill={COL[c][0]} opacity={0.7} /><rect x={x - 92} y={534} width={184} height={24} rx={12} fill="#1f3a4d" />
          <rect x={x - 21} y={650} width={42} height={66} rx={16} fill="#fff7ee" />{[0, 1].map((k) => { const u = mod(2 * t * 1 + k * 0.5 - (x - 700) / GAP / 6 + c / 6, 1); return u < 0.12 ? <g key={k} transform={`translate(${x} ${640 + u * 700})`} opacity={Math.sin(Math.PI * u / 0.12)}><Egg c={c} s={0.36} /></g> : null; })}</g>)}
        {/* telur */}
        {eggs.map((e) => {
          const dx = e.x - DROP[e.c];
          if (dx > 130) return null;
          const q = Math.max(0, dx / 130), y = Y + (dx > 0 ? 250 * q * q - 70 * q * (1 - q) * 2 : 0);
          return <g key={e.i} transform={`translate(${dx > 0 ? DROP[e.c] + 26 * Math.sin(q * Math.PI) : e.x} ${y}) rotate(${dx > 0 ? 210 * q : 7 * Math.sin(TAU * (e.x / GAP) * 0.5)}) scale(${1 - 0.55 * q * q})`} opacity={q > 0.86 ? (1 - q) / 0.14 : 1}><Egg c={e.c} /></g>;
        })}
        {/* pintu tolak */}
        {DROP.map((x, c) => { const near = eggs.reduce((m, e) => e.c === c ? Math.max(m, Math.exp(-(((e.x - x - 14) / 46) ** 2))) : m, 0); return <g key={c}><rect x={x - 12} y={214} width={24} height={86} fill="#4c7484" /><rect x={x - 38} y={190} width={76} height={44} rx={12} fill="#1f3a4d" /><circle cx={x} cy={212} r={11} fill={near > 0.3 ? '#ffe07a' : COL[c][0]} /><rect x={x - 32} y={288 + near * 34} width={64} height={24} rx={12} fill={COL[c][1]} /><rect x={x - 8} y={250} width={16} height={46 + near * 34} fill="#87aab5" /></g>; })}
        {/* mesin imbas */}
        <g>
          <path d="M474 150H926Q960 150 960 184V560Q960 590 926 590H474Q440 590 440 560V184Q440 150 474 150Z" fill="#2f6b74" /><path d="M474 150H620L520 590H474Q440 590 440 560V184Q440 150 474 150Z" fill="#3d8088" />
          <rect x={520} y={194} width={360} height={228} rx={36} fill="#1c454f" /><rect x={536} y={210} width={328} height={196} rx={26} fill="#fdf1dd" />
          <g clipPath="url(#f7win)">
            {eggs.map((e) => <g key={e.i} transform={`translate(${e.x} ${Y - 66})`}><Egg c={e.c} /></g>)}
            <rect x={690 + 130 * wave(t, 3) - 26} y={200} width={52} height={220} fill="#ff7d5c" opacity={0.34} /><rect x={690 + 130 * wave(t, 3) - 4} y={200} width={8} height={220} fill="#ff5a3c" />
          </g>
          {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={560 + i * 56} cy={468} r={15} fill={Math.floor(mod(6 * t, 6)) === i ? '#ffe07a' : ['#e07a55', '#8fcac0', '#f7e3c4'][i % 3]} />)}
          <rect x={545} y={506} width={310} height={48} rx={14} fill="#1c454f" />{Array.from({length: 14}, (_, i) => { const h = 8 + 24 * Math.abs(wave(t, 2 + (i % 3), i * 0.13)); return <rect key={i} x={560 + i * 21} y={546 - h} width={12} height={h} rx={3} fill="#8fcac0" />; })}
          <rect x={660} y={96} width={80} height={56} fill="#4c7484" /><ellipse cx={700} cy={96} rx={52} ry={16} fill="#87aab5" />
          {[0, 1, 2].map((k) => { const u = mod(3 * t + k / 3, 1); return <circle key={k} cx={700 + 14 * Math.sin(u * 7 + k)} cy={84 - 90 * u} r={12 + 22 * u} fill="#fff7ee" opacity={0.8 * Math.sin(Math.PI * u)} />; })}
        </g>
        {/* tali bawah + kotak telur */}
        <Belt y={858} x0={-60} x1={1980} ph={-belt} c="#7cc0b5" />
        {Array.from({length: 7}, (_, i) => { const x = 2080 - mod(i * 360 + 720 * t, 2520), c = i % 3; void c; return (
          <g key={i} transform={`translate(${x} 858)`}>{[0, 1, 2, 3, 4].map((k) => <g key={k} transform={`translate(${-116 + k * 58} -66)`}><Egg c={k % 3} s={0.6} /></g>)}
            <path d="M-154 -52Q-126 -22 -116 -52Q-88 -22 -58 -52Q-30 -22 0 -52Q30 -22 58 -52Q88 -22 116 -52Q126 -22 154 -52L138 0H-138Z" fill="#6d7f9e" /><path d="M-154 -52L-138 0H-20L-40 -34Q-52 -40 -58 -52Q-88 -22 -116 -52Q-126 -22 -154 -52Z" fill="#8d9fbd" /></g>); })}
      </svg>
    </AbsoluteFill>
  );
};
