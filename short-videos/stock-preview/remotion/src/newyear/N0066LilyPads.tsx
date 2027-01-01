import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, TAU, useT, wave} from '../lib';
import {Svg, clamp, mix, mod, word} from './kit0104';
/** Daun terapung di kolam membentuk 2028; katak melompat dari digit ke digit. */
const G = word({y: 255, h: 480, font: 'round', gap: 44}), r0 = mulberry32(66), P = G.flatMap((g) => { const a = g.pts(72); return (g.ch === '2' ? a : a.slice(0, -1)).map((p) => ({x: p.x + (r0() - 0.5) * 10, y: p.y + (r0() - 0.5) * 10, r: 41 + r0() * 11, a: r0() * 360, c: Math.floor(r0() * 3), f: r0() > 0.84, ph: r0()})); });
const pad = (r: number) => `M0 0L${r * 0.96} ${-r * 0.22}A${r} ${r} 0 1 0 ${r * 0.96} ${r * 0.22}Z`, ST = [G[0].pts(72)[3], G[1].pts(72)[10], G[2].pts(72)[4], G[3].pts(72)[9]].map((p, i) => i === 1 ? G[1].pts(72)[14] : p);
export const N0066LilyPads: React.FC = () => {
  const t = useT(), s = mod(t) * 6, n = Math.floor(s), f = s - n, k = clamp((f - 0.35) / 0.5), seq = [0, 1, 2, 3, 2, 1], A = ST[seq[n % 6]], B = ST[seq[(n + 1) % 6]], fx = mix(A.x, B.x, k), h = Math.sin(k * Math.PI), fy = mix(A.y, B.y, k) - h * 130, dir = B.x > A.x ? 1 : -1, sq = k > 0 && k < 1 ? 1.14 : 1 - 0.1 * Math.sin(clamp((f - 0.15) / 0.2) * Math.PI);
  return (
    <AbsoluteFill style={{background: '#0d4a4f'}}>
      <Svg>
        {Array.from({length: 13}, (_, j) => <path key={j} d={Array.from({length: 33}, (_, i) => `${i ? 'L' : 'M'}${i * 60} ${(j * 92 + 20 * Math.sin(i * 0.42 + j * 1.3 + TAU * t) + 9 * Math.sin(i * 0.9 - TAU * t * 2 + j)).toFixed(1)}`).join('')} fill="none" stroke={j % 2 ? '#176368' : '#0a3d43'} strokeWidth={j % 2 ? 26 : 34} strokeLinecap="round" />)}
        {Array.from({length: 9}, (_, i) => { const q = mod(t + i * 0.137 * 3), x = 140 + ((i * 421) % 1680), y = 90 + ((i * 263) % 900); return [0, 0.25].map((o) => { const u = clamp(q * 1.25 - o); return u > 0 && u < 1 && <ellipse key={`${i}${o}`} cx={x} cy={y} rx={130 * u} ry={120 * u} fill="none" stroke="#6fc1b8" strokeWidth={5 * (1 - u)} opacity={0.6 * (1 - u)} />; }); })}
        {P.map((p, i) => { const dx = 4 * wave(t, 1, p.ph), dy = 4 * wave(t, 1, p.ph + 0.25), ca = ['#4f9e43', '#68b552', '#3d8640'][p.c], cb = ['#7cc661', '#93d676', '#5cab57'][p.c]; return <g key={i} transform={`translate(${p.x + dx} ${p.y + dy}) rotate(${p.a + 5 * wave(t, 1, p.ph + 0.1)})`}><path d={pad(p.r + 4)} fill="#052a30" opacity={0.55} transform={`rotate(${-p.a}) translate(8 12) rotate(${p.a})`} /><path d={pad(p.r)} fill={ca} /><path d={pad(p.r * 0.84)} fill={cb} />{[40, 80, 120, 160, 200, 240, 280, 320].map((a) => <path key={a} d={`M0 0H${p.r * 0.78}`} stroke={ca} strokeWidth={3} transform={`rotate(${a})`} />)}{p.f && <g transform="scale(.92)">{[0, 1].map((L) => [0, 1, 2, 3, 4, 5, 6, 7].map((m) => <path key={`${L}${m}`} d="M0 0C-13 -16 -9 -34 0 -42C9 -34 13 -16 0 0Z" fill={L ? '#ffd9e6' : '#ff8fb4'} stroke="#c9507c" strokeWidth={1.6} transform={`rotate(${m * 45 + L * 22}) scale(${L ? 0.72 : 1})`} />))}<circle r={8} fill="#ffcf3f" /></g>}</g>; })}
        <ellipse cx={fx + 16 * h} cy={mix(A.y, B.y, k) + 18} rx={34 - 9 * h} ry={17 - 5 * h} fill="#052a30" opacity={0.4} />
        <g transform={`translate(${fx} ${fy}) scale(${dir * 1.05} ${1.05 * sq})`}>
          <path d={k > 0 && k < 1 ? 'M-20 10C-60 20 -78 44 -92 46M-20 2C-54 4 -80 20 -94 18' : 'M-22 12C-52 -14 -50 22 -28 24M22 12C40 4 44 22 30 26'} stroke="#2f7a2c" strokeWidth={15} strokeLinecap="round" fill="none" /><ellipse rx={42} ry={30} fill="#7ed348" stroke="#245c22" strokeWidth={5} /><path d="M-22 14Q4 30 34 10" fill="#d9f7a6" /><circle cx={16} cy={-26} r={14} fill="#7ed348" stroke="#245c22" strokeWidth={5} /><circle cx={36} cy={-18} r={12} fill="#7ed348" stroke="#245c22" strokeWidth={5} /><circle cx={19} cy={-27} r={6} fill="#14240f" /><circle cx={39} cy={-19} r={5} fill="#14240f" /><path d="M16 4Q34 10 42 -2" stroke="#245c22" strokeWidth={4} fill="none" strokeLinecap="round" /><circle cx={-16} cy={-8} r={5} fill="#58ab34" /><circle cx={-4} cy={-14} r={4} fill="#58ab34" />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};
