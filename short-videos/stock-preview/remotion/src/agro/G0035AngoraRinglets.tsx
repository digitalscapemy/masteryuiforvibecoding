import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Garis pilin: kambing Angora, ringlet mohair melantun seperti spring. */
const K = '#4a5a74';
const RL = R(6, 190, (r, i) => { const row = Math.floor(i / 19), c = i % 19; return [-400 + c * 44 + (row % 2) * 22 + r() * 14, 300 + row * 50 + r() * 16, r(), 0.85 + r() * 0.4]; }).filter(([x, y]) => { const u = x / 420, v = (y - 560) / 330; return u * u + v * v < 1; }).sort((a, b) => a[1] - b[1]);
const HR = R(9, 46, (r) => [-150 + r() * 300, 190 + r() * 60, r(), 0.5 + r() * 0.35]);
export const G0035AngoraRinglets: React.FC = () => {
  const t = useT(), nd = wave(t, 1) * 2.4, bl = Math.max(0, 1 - Math.abs(((t * 3) % 1) - 0.5) / 0.03), ch = wave(t, 8) * 5;
  const ring = (x: number, y: number, q: number, s: number, L: number, key: number) => { const st = 1 + 0.22 * wave(t, 2, -x / 1400 + q * 0.15) + 0.08 * wave(t, 6, q), sw = wave(t, 2, -x / 1400 + 0.2) * 20, n = 26; let d = ''; for (let i = 0; i <= n; i++) { const u = i / n, a = u * TAU * 3.2 + q * 6, r0 = 15 * s * (1 - u * 0.45); d += `${i ? 'L' : 'M'}${(x + sw * u * u + Math.cos(a) * r0).toFixed(1)} ${(y + u * L * s * st + Math.sin(a) * r0 * 0.45).toFixed(1)}`; } return <g key={key} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={K} strokeWidth={17 * s} opacity={0.55} /><path d={d} stroke={q > 0.6 ? '#fffdf6' : q > 0.25 ? '#f6eedd' : '#e6dcc8'} strokeWidth={13 * s} /><path d={d} stroke="#fff" strokeWidth={3.5 * s} transform="translate(-3 -2)" opacity={0.9} /></g>; };
  return (
    <AbsoluteFill style={{background: '#b9cbe2'}}><Svg>
      <defs>{rg('b', [[0, '#dfe9f5'], [1, '#9fb5d2']], 0.35, 0.45, 0.8)}{rg('fl', [[0, '#5f7596', 0.5], [1, '#5f7596', 0]])}</defs>
      <rect width={W} height={H} fill="url(#b)" />{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={690} cy={560} r={430 + i * 110 + wave(t, 1) * 20} fill="none" stroke="#fff" strokeWidth={3} opacity={0.3 - i * 0.04} strokeDasharray="4 22" strokeLinecap="round" transform={`rotate(${(i % 2 ? 1 : -1) * t * 30 * 0 + 0} 690 560)`} />)}
      <ellipse cx={690} cy={990} rx={520} ry={56} fill="url(#fl)" />
      {[-190, -90, 90, 190].map((x, i) => <g key={i}><path d={tube([690 + x, 760, 690 + x, 900, 690 + x, 980], [44, 36, 30])} fill="#e6dcc8" stroke={K} strokeWidth={5} /><path d={`M${690 + x - 34} 996l6 -34h56l6 34z`} fill={K} /></g>)}
      <ellipse cx={690} cy={590} rx={400} ry={300} fill="#efe6d4" stroke={K} strokeWidth={5} />
      <g transform="translate(690 0)">{RL.map(([x, y, q, s], i) => ring(x, y - 30, q, s, 92, i))}</g>
      <g transform={`translate(690 90) rotate(${nd} 0 480)`}>
        {[-1, 1].map((s) => <g key={s}><path d={tube([s * 76, 160, s * 140, 96, s * 230, 90, s * 290, 150, s * 272, 206], [30, 30, 25, 16, 4])} fill="#cdb48c" stroke={K} strokeWidth={6} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${s * (106 + i * 32)} ${92 - Math.sin(i * 0.8) * 20 + (i > 3 ? 14 : 0)}q${s * 12} 26 ${-s * 2} 54`} stroke={K} strokeWidth={4} fill="none" opacity={0.6} />)}<path d={sm([s * 110, 260, s * 200, 270 + wave(t, 2, 0.1) * 8, s * 262, 350 + wave(t, 2) * 12, s * 236, 430 + wave(t, 2) * 14, s * 160, 380, s * 106, 320])} fill="#f3d9cc" stroke={K} strokeWidth={6} /></g>)}
        <path d={sym([0, 170, 92, 184, 128, 270, 112, 380, 82, 460, 58, 520, 0, 536])} fill="#fdf8ec" stroke={K} strokeWidth={6} />
        {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 66} 340)`}><ellipse rx={24} ry={20} fill="#d9a441" stroke={K} strokeWidth={6} /><rect x={-15} y={-6} width={30} height={11} rx={5} fill="#26303f" /><circle cx={-7} cy={-9} r={4} fill="#fff" />{bl > 0.05 && <ellipse rx={25} ry={22 * bl} fill="#fdf8ec" stroke={K} strokeWidth={4} />}</g>)}
        <g transform={`translate(${ch} 0)`}><path d={sym([0, 462, 50, 468, 54, 506, 0, 534])} fill="#f0b9a8" stroke={K} strokeWidth={5} /><path d="M-24 482l12 10M24 482l-12 10M0 496v20M-26 520q26 14 52 0" stroke={K} strokeWidth={5} fill="none" strokeLinecap="round" /></g>
        {HR.map(([x, y, q, s], i) => ring(x, y - 40, q, s * 1.15, 92, 500 + i))}
      </g>
      {R(14, 12, (r, i) => { const u = (t + r()) % 1, x = 1250 + r() * 560, y = 1000 - u * 900; return <g key={i} opacity={Math.sin(u * Math.PI) * 0.8}>{ring(x + wave(t, 1, r()) * 40, y, r(), 0.6, 30, i)}</g>; })}
    </Svg></AbsoluteFill>
  );
};
