import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Dinding peti simpanan bank: laci loyang keluar masuk beralun dan kosong. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const C = 12, R = 7, CW = 160, CH = 156;
const V = many(4, C * R, (r) => ({p: r() * 0.12, s: r(), k: r()}));

export const W206DepositDrawers: React.FC = () => {
  const t = useT();
  const lift = (i: number, j: number) => { const d = Math.hypot(i - 5.5, (j - 3) * 1.2) / 7; return ss(0.35, 0.9, wave(t, 1, -d * 0.75 + V[j * C + i].p)); };
  return (
    <AbsoluteFill style={{background: '#2a2416'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('f', 2, '#d9b56a', '#a97f3a .5', '#6d4c1e')}{L('ed', 1, '#f6dd9d', '#8a6528')}{L('in', 1, '#0d0a05', '#3a2c14')}
          {L('sh', 1, '#000000 0 .55', '#000000 1 0')}{G('lt', '#fff0c4 0 .5', '#fff0c4 1 0')}{G('vg', '#120d04 .5 0', '#120d04 1 .75')}{L('sd', 0, '#5d4119', '#8a6528')}
        </defs>
        <rect width={W} height={H} fill="#33280f" />
        {seq(R).map((j) => seq(C).map((i) => { const x = i * CW, y = j * CH - 6, o = lift(i, j), v = V[j * C + i], z = 1 + o * 0.16, dy = o * 54;
          return <g key={`${i}-${j}`}>
            <rect x={x + 5} y={y + 5} width={CW - 10} height={CH - 10} rx={5} fill="url(#in)" /><rect x={x + 5} y={y + 5} width={CW - 10} height={26} fill="#000" opacity={0.5} />
          </g>; }))}
        {seq(R).map((j) => seq(C).map((i) => { const x = i * CW, y = j * CH - 6, o = lift(i, j), v = V[j * C + i], dy = o * 62, e = o * 9;
          return <g key={`${i}-${j}`}>
            {o > 0.01 && <><path d={`M${x + 12} ${y + 12}H${x + CW - 12}L${x + CW - 9 + e} ${y + 9 + dy}H${x + 9 - e}Z`} fill="#151007" /><path d={`M${x + 12} ${y + 12}L${x + 9 - e} ${y + 9 + dy}h13L${x + 24} ${y + 12}ZM${x + CW - 12} ${y + 12}L${x + CW - 9 + e} ${y + 9 + dy}h-13L${x + CW - 24} ${y + 12}Z`} fill="url(#sd)" />
              <rect x={x + 4 - e} y={y + CH - 10 + dy * 0.5} width={CW - 8 + e * 2} height={30 + dy * 0.7} fill="url(#sh)" /></>}
            <g transform={`translate(${x + CW / 2} ${y + CH / 2 + dy}) scale(${1 + o * 0.12})`}>
              <rect x={-CW / 2 + 8} y={-CH / 2 + 8} width={CW - 16} height={CH - 16} rx={6} fill="url(#f)" stroke="url(#ed)" strokeWidth={4} />
              <rect x={-CW / 2 + 20} y={-CH / 2 + 20} width={CW - 40} height={CH - 40} rx={4} fill="none" stroke="#5d4119" strokeWidth={2.5} opacity={0.7} />
              <rect x={-30} y={-46} width={60} height={24} rx={3} fill="#f4e6c4" stroke="#6d4c1e" strokeWidth={3} />
              <circle cx={2} cy={13} r={24} fill="#4b3413" /><circle cy={10} r={22} fill="#6d4c1e" /><circle cx={-1} cy={9} r={18} fill="#f0cf85" /><path d="M-1 3a5 5 0 0 1 3 9l2 9h-10l2 -9a5 5 0 0 1 3 -9Z" fill="#2a1c0a" />
      <rect x={-40} y={47} width={80} height={11} rx={5} fill="#4b3413" /><rect x={-40} y={43} width={80} height={9} rx={4} fill="#ffe9b3" /><rect x={-42} y={40} width={9} height={16} rx={3} fill="#a97f3a" /><rect x={33} y={40} width={9} height={16} rx={3} fill="#a97f3a" />
      <rect x={-CW / 2 + 8} y={-CH / 2 + 8} width={CW - 16} height={CH - 16} rx={6} fill={v.k > 0.5 ? '#fff' : '#201505'} opacity={v.s * 0.13} />
            </g>
          </g>; }))}
        <ellipse cx={960 + wave(t, 1) * 420} cy={400} rx={900} ry={560} fill="url(#lt)" opacity={0.55} />
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
