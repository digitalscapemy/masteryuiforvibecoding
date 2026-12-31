import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Vektor berani: gunung berapi pulau memuntahkan syiling polos dan lahar; asap bergulung, syiling jatuh ke laut dengan percikan. */
const r = mulberry32(363), N = '#151a3f', M = '#d81e5b', G = '#ffc02e', O = '#ff6a2c', C = '#fff1d0', P = '#6a1454';
const CO = Array.from({length: 46}, () => ({p: r(), k: 2 + Math.floor(r() * 2), vx: (r() - 0.5) * 900, vy: 620 + r() * 420, s: 18 + r() * 20, f: 1 + Math.floor(r() * 3), g: r()}));
const SMK = Array.from({length: 22}, (_, i) => ({p: i / 22, x: (r() - 0.5) * 160, s: 0.8 + r() * 0.5, c: i % 3}));
const flow = (x0: number, x1: number, w: number) => { const p = Array.from({length: 13}, (_, i) => { const u = i / 12; return [x0 + (x1 - x0) * u + Math.sin(u * 11 + x1) * 16 * u, 432 + u * 480]; }); return `M${p.map(([x, y], i) => `${x - w * (0.5 + i * 0.045)} ${y}`).join('L')}L${[...p].reverse().map(([x, y], i) => `${x + w * (0.5 + (12 - i) * 0.045)} ${y}`).join('L')}Z`; };
export const W363CoinVolcano: React.FC = () => {
  const t = useT(), VX = 1280, qk = 2.4 * wave(t, 36) * (0.6 + 0.4 * wave(t, 2));
  return (
    <AbsoluteFill style={{background: N}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill={M} />{Array.from({length: 26}, (_, i) => <path key={i} transform={`rotate(${(i * 360) / 26 + t * (360 / 26) * 2} ${VX} 430)`} d={`M${VX} 430L${VX - 95} -1500H${VX + 95}Z`} fill={i % 2 ? '#e8325f' : '#c4124f'} />)}
      <circle cx={VX} cy={430} r={370 + 12 * wave(t, 2)} fill={O} opacity={0.75} /><circle cx={VX} cy={430} r={250 + 12 * wave(t, 2, 0.2)} fill={G} opacity={0.85} />
      {SMK.map((s, i) => { const q = (t * 1 + s.p) % 1, y = 410 - q * 560, R = (50 + q * 190) * s.s; return <circle key={i} cx={VX + s.x * (0.4 + q * 2.6) + 40 * Math.sin(q * 6 + i)} cy={y} r={R * Math.min(1, q * 7)} fill={[N, P, '#2a2a5e'][s.c]} opacity={Math.min(1, (1 - q) * 3)} />; })}
      {/* syiling di belakang bibir */}
      <g transform={`translate(${qk} 0)`}>
        <path d={`M560 930C820 860 1010 640 1130 440L1180 420H1380L1440 446C1560 640 1720 850 1980 930Z`} fill={P} /><path d="M1330 420H1380L1440 446C1560 640 1720 850 1980 930H1440C1420 740 1390 560 1330 420Z" fill={N} opacity={0.6} /><path d="M1130 440L1180 420H1240C1180 620 980 850 760 930H560C820 860 1010 640 1130 440Z" fill="#8f1d62" />
        <path d={flow(1200, 1010, 34)} fill={O} /><path d={flow(1270, 1240, 54)} fill={O} /><path d={flow(1350, 1520, 38)} fill={O} />{[[1200, 1010], [1270, 1240], [1350, 1520]].map(([a, b], i) => <path key={i} d={`M${Array.from({length: 13}, (_, k) => { const u = k / 12; return `${a + (b - a) * u + Math.sin(u * 11 + b) * 16 * u} ${432 + u * 470}`; }).join('L')}`} fill="none" stroke={G} strokeWidth={15 + (i === 1 ? 8 : 0)} strokeDasharray="60 34" strokeDashoffset={-t * 94 * 5} strokeLinecap="round" />)}
        <ellipse cx={VX} cy={430} rx={156} ry={26} fill={N} /><ellipse cx={VX} cy={434} rx={132} ry={18} fill={G} /></g>
      {/* pancutan */}<path d={`M${VX - 74} 436C${VX - 60 + 8 * wave(t, 6)} 330 ${VX - 40} 260 ${VX - 14} ${190 + 24 * wave(t, 5)}C${VX} ${240 + 18 * wave(t, 7)} ${VX + 10} 220 ${VX + 26} ${160 + 24 * wave(t, 6, 0.3)}C${VX + 40} 270 ${VX + 62 + 8 * wave(t, 6)} 340 ${VX + 78} 436Z`} fill={O} /><path d={`M${VX - 40} 438C${VX - 30} 370 ${VX - 14} 320 ${VX + 4} ${280 + 18 * wave(t, 6)}C${VX + 24} 340 ${VX + 36} 390 ${VX + 42} 438Z`} fill={G} />
      {CO.map((c, i) => { const q = (t * c.k + c.p) % 1, T = q * 1.72, x = VX + c.vx * T * 0.62, y = 420 - c.vy * T + 640 * T * T, sq = Math.abs(Math.cos(TAU * q * c.f + c.g * 6)) * 0.86 + 0.14; if (y > 960) return null; return <g key={i} transform={`translate(${x} ${y}) rotate(${q * 200 * (c.vx > 0 ? 1 : -1)}) scale(${sq * Math.min(1, q * 9)} ${Math.min(1, q * 9)})`}><circle r={c.s} fill="#b8691a" cx={5} cy={3} /><circle r={c.s} fill={G} /><circle r={c.s * 0.66} fill="none" stroke="#d98a14" strokeWidth={4.5} /><path d={`M${-c.s * 0.45} ${-c.s * 0.5}a${c.s * 0.7} ${c.s * 0.7} 0 0 1 ${c.s * 0.6} ${-c.s * 0.18}`} stroke={C} strokeWidth={4.5} strokeLinecap="round" fill="none" /></g>; })}
      {/* laut */}
      {[0, 1, 2].map((i) => { const p = Array.from({length: 27}, (_, k) => `Q${k * 80 - 80 + ((t * (i % 2 ? -1 : 1) * 160 + i * 50) % 160)} ${916 + i * 54 + (k % 2 ? 24 : -24)} ${k * 80 - 40 + ((t * (i % 2 ? -1 : 1) * 160 + i * 50) % 160)} ${916 + i * 54}`).join(''); return <path key={i} d={`M-260 ${916 + i * 54}${p}V1100H-260Z`} fill={['#2c3f8f', '#20306f', N][i]} />; })}
      {[[760, 0], [1010, 0.3], [1560, 0.55], [1760, 0.8], [600, 0.65]].map(([x, p], i) => { const q = (t * 4 + p) % 1; return <g key={i} opacity={Math.max(0, 1 - q * 1.3)}>{[-1, 0, 1].map((k) => <circle key={k} cx={x + k * q * 60} cy={930 - Math.sin(Math.min(1, q * 1.2) * Math.PI) * (80 - Math.abs(k) * 30)} r={9 - q * 4} fill={C} />)}<ellipse cx={x} cy={936} rx={q * 70} ry={q * 12} fill="none" stroke={C} strokeWidth={5} /></g>; })}
      {/* palma siluet kiri */}{[[250, 930, 1, 0], [360, 950, 0.72, 0.3]].map(([x, y, s, p]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`} fill={N}><path d="M-60 24C-20 -10 40 -10 90 24Z" /><path d="M-8 10C-2 -100 20 -190 60 -260L74 -254C40 -180 22 -100 22 10Z" />{[-170, -130, -80, -40, 0, 40].map((a, i) => <path key={a} transform={`translate(68 -258) rotate(${a + 40 + 4 * wave(t, 2, p + i * 0.1)})`} d="M0 0C50 -34 110 -30 150 14C110 -2 60 4 0 0Z" />)}</g>)}
    </svg></AbsoluteFill>
  );
};
