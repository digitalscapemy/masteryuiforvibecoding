import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Grafik Jepun: rangka kayu condong berbaris; helaian melentur bergilir menurut angin. */
const C0 = '#12302a', C1 = '#1f4a3c', C2 = '#3a7358', r = mulberry32(26), SP = R(60, () => [r(), r(), 2 + r() * 5]);
export const G0726NoriFrames: React.FC = () => {
  const t = useT();
  const Rack = (y: number, s: number, j: number) => <g key={j}>{R(Math.ceil(7.4 / s) , (i) => { const x = -120 + i * 330 * s + (j % 2) * 120 * s; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M10 318H316L352 334H46Z" fill="#8a6a4a" opacity={0.3} /><path d="M24 300L-6 330M306 300L336 330" stroke="#8f5f34" strokeWidth={13} strokeLinecap="round" />
    <path d="M0 0H300L330 300H30Z" fill="#f2dfb4" opacity={0.35} />
    {[0, 1].map((a) => [0, 1].map((b) => { const q = (u: number, v: number) => { const ph = TAU * (2 * t - (x + 300 * u * s) / 1300 - j * 0.11), lf = Math.max(0, Math.sin(ph)) ** 1.5, U = (a + 0.06 + u * 0.88) * 150, V = (b + 0.06 + v * 0.88) * 150, fl = 34 * lf * v * v; return [U + V * 0.1 - fl * 0.5 + 5 * Math.sin(ph + v * 4) * v, V - fl * 1.5]; }; const E = [...R(9, (k) => q(k / 8, 0)), ...R(9, (k) => q(1, k / 8)), ...R(9, (k) => q(1 - k / 8, 1)), ...R(9, (k) => q(0, 1 - k / 8))], sh = Math.max(0, Math.sin(TAU * (2 * t - (x + 75 * s) / 1300 - j * 0.11))) ** 1.5; return <g key={`${a}${b}`}><path d={pa(E)} fill="#5a4326" opacity={0.3} transform={`translate(${7 + 15 * sh} ${9 + 19 * sh})`} /><path d={pa(E)} fill={(a + b + i + j) % 2 ? C0 : C1} stroke={C2} strokeWidth={3} strokeLinejoin="round" />{[0.25, 0.5, 0.75].map((v) => <path key={v} d={pa(R(9, (k) => q(0.04 + 0.92 * k / 8, v)), '')} stroke={C2} strokeWidth={3} fill="none" opacity={0.5 + 0.4 * sh} />)}{SP.slice((a * 2 + b) * 15, (a * 2 + b) * 15 + 15).map((p, k) => { const c = q(0.06 + 0.88 * p[0], 0.06 + 0.88 * p[1]); return <circle key={k} cx={c[0]} cy={c[1]} r={p[2]} fill={k % 3 ? '#5f9a72' : '#0a1f1a'} opacity={0.6} />; })}<path d={pa(R(9, (k) => q(0.08 + 0.3 * k / 8, 0.1 + 0.76 * k / 8)), '')} stroke="#a9d3b0" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.16 + 0.5 * sh} /></g>; }))}
    <path d="M0 0H300M15 150H315M30 300H330M0 0L30 300M150 0L180 300M300 0L330 300" stroke="#7a4a26" strokeWidth={15} strokeLinecap="round" /><path d="M0 -3H300M15 147H315M30 297H330M-3 0L27 300M147 0L177 300M297 0L327 300" stroke="#d9a45f" strokeWidth={7} strokeLinecap="round" />{[[8, 0], [150, 0], [292, 0]].map(([a], k) => <path key={k} d={`M${a - 9} -11v24h17v-24z`} fill="#f2dfb4" stroke="#7a4a26" strokeWidth={4} />)}</g>; })}</g>;
  return (
    <Sv bg="#f2e4c4">
      <rect width={W} height={H} fill="#f4e8cc" /><circle cx={1480} cy={200} r={120} fill="#d9442f" />{[[260, 120], [620, 190], [1000, 110], [1680, 300]].map(([x, y], i) => <g key={i} transform={`translate(${x + 30 * wave(t, 1, i * 0.2)} ${y})`}>{[0, 26, 52].map((o) => <rect key={o} x={o * 0.9 - 110} y={o} width={250 - o * 1.4} height={17} rx={9} fill="#fffaf0" />)}</g>)}
      <rect y={330} width={W} height={90} fill="#4f8f9a" />{R(3, (k) => R(20, (i) => <path key={`${k}${i}`} d={`M${i * 110 - 110 + (k % 2) * 55 + fr(t * 1) * 110} ${362 + k * 24}a55 30 0 0 1 110 0`} fill={['#6fa8ae', '#4f8f9a', '#3a7784'][k]} stroke="#f4e8cc" strokeWidth={4} />))}
      <rect y={414} width={W} height={680} fill="#e3c88e" />{R(26, (i) => <path key={i} d={`M${(i * 211) % W} ${440 + ((i * 97) % 620)}q40 -9 84 0`} stroke="#c9a865" strokeWidth={6} fill="none" strokeLinecap="round" />)}
      {Rack(430, 0.56, 0)}{Rack(590, 0.74, 1)}{Rack(800, 0.98, 2)}
      <rect x={18} y={18} width={W - 36} height={H - 36} fill="none" stroke="#fffaf0" strokeWidth={20} />
    </Sv>
  );
};
