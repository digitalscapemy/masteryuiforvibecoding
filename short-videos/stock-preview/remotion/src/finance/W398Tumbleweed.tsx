import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Barat retro berjalur 70-an: rumput bergolek melantun sepanjang lebuh raya kosong, tiang elektrik dan mesa meluncur lalu. */
const A = '#b8431f', B = '#e0752c', Y = '#f2b441', C = '#f8e6bd', T = '#2f8f8c', TD = '#175a5e', K = '#3a1a12', r = mulberry32(398);
const TW = Array.from({length: 26}, (_, i) => { const a0 = r() * TAU, R = 60 + r() * 74, n = 9; return 'M' + Array.from({length: n}, (_, k) => { const a = a0 + (k / n) * (3.6 + r() * 0.5), q = R * (0.68 + 0.36 * Math.sin(k * 1.7 + i)); return `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join('L'); });
const TIP = Array.from({length: 34}, (_, i) => { const a = (i / 34) * TAU + r() * 0.1, q = 106 + r() * 22; return `M${Math.cos(a) * q * 0.8} ${Math.sin(a) * q * 0.8}L${Math.cos(a + 0.09) * q * 1.17} ${Math.sin(a + 0.09) * q * 1.17}`; });
export const W398Tumbleweed: React.FC = () => {
  const t = useT(), P = 960, NP = 3, off = -t * P * NP, hopN = 6, h = (t * hopN) % 1, hp = Math.sin(h * Math.PI), sq = h < 0.1 ? 1 - 0.13 * Math.cos((h / 0.1) * Math.PI * 0.5) : h > 0.92 ? 1 - 0.13 * ((h - 0.92) / 0.08) : 1, big = Math.floor(t * hopN) % 2, X = 830 + 70 * wave(t, 1), Yy = 846 - hp * (big ? 150 : 88);
  const mesa = (k: number, sp: number, y: number, f: string, g: string) => <g transform={`translate(${-((t * sp) % 1) * 1920} 0)`}>{[0, 1].map((j) => <g key={j} transform={`translate(${j * 1920} 0)`}><path d={k ? `M0 ${y}V${y - 60}L160 ${y - 70}L210 ${y - 180}H470L520 ${y - 70}L800 ${y - 50}L980 ${y - 76}L1060 ${y - 220}H1180L1210 ${y - 270}H1330L1380 ${y - 120}L1660 ${y - 60}L1920 ${y - 60}V${y}Z` : `M0 ${y}V${y - 46}C200 ${y - 90} 420 ${y - 30} 640 ${y - 60}S1100 ${y - 110} 1300 ${y - 56}S1700 ${y - 20} 1920 ${y - 46}V${y}Z`} fill={f} />{k ? <path d={`M210 ${y - 180}H470L478 ${y - 160}H202ZM1060 ${y - 220}H1180L1210 ${y - 270}H1330L1336 ${y - 250}H1222L1192 ${y - 200}H1052Z`} fill={g} /> : null}</g>)}</g>;
  return (
    <AbsoluteFill style={{background: C}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill={C} />
      <circle cx={1380} cy={470} r={330} fill={Y} />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={1380} cy={470} r={330 - i * 54 + 4 * wave(t, 1, i * 0.14)} fill={[Y, B, A, TD, C][i]} />)}
      {[0, 1, 2, 3].map((i) => { const x = ((i * 0.29 + 1 - t) % 1) * (W + 900) - 450; return <g key={i} fill="none" strokeLinecap="round" strokeWidth={17} transform={`translate(${x} ${120 + (i % 3) * 84})`}>{[T, Y, B].map((c, k) => <path key={c} d={`M${-190 + k * 30} ${k * 20}H${150 - k * 34}`} stroke={c} />)}</g>; })}
      {mesa(1, 1, 700, B, A)}<g transform="translate(0 40)">{mesa(0, 2, 700, A, '')}</g>
      <rect y={736} width={W} height={344} fill={Y} />{[0, 1, 2].map((i) => <rect key={i} y={744 + i * 16} width={W} height={8} fill={[B, A, B][i]} />)}
      {/* jalan */}<rect y={810} width={W} height={150} fill={TD} /><rect y={810} width={W} height={11} fill={C} /><rect y={949} width={W} height={11} fill={C} />{Array.from({length: 14}, (_, i) => <rect key={i} x={-240 + i * 240 + (off % 240)} y={874} width={130} height={15} rx={7} fill={Y} />)}
      {/* tiang elektrik */}
      <g transform={`translate(${off % P} 0)`}>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${i * P - 60} 0)`} stroke={K} fill="none" strokeLinecap="round"><path d="M0 806V250" strokeWidth={20} /><path d="M-96 306H96M-70 366H70" strokeWidth={15} />{[-86, 86, -60, 60].map((x, k) => <path key={k} d={`M${x} ${k < 2 ? 300 : 360}v-17`} stroke={T} strokeWidth={15} />)}{[[-86, 280], [86, 280], [60, 342]].map(([x, y]) => <path key={x} d={`M${x} ${y}Q${x + P / 2} ${y + 118} ${x + P} ${y}`} strokeWidth={4} />)}</g>)}</g>
      {/* tanah hadapan + batu, kaktus */}
      <rect y={960} width={W} height={120} fill={B} /><rect y={960} width={W} height={15} fill={A} />
      <g transform={`translate(${-t * 1920 * 2} 0)`}>{[0, 1, 2].map((j) => <g key={j} transform={`translate(${j * 1920} 0)`}>{[[120, 1.0], [700, 0.7], [1290, 1.2], [1720, 0.8]].map(([x, s], i) => i % 2 ? <g key={x} transform={`translate(${x} 1052) scale(${s})`}><path d="M-80 20L-60 -30L-10 -56L46 -40L84 20Z" fill={A} /><path d="M-60 -30L-10 -56L46 -40L0 -24Z" fill={Y} /></g> : <g key={x} transform={`translate(${x} 1060) scale(${s})`} stroke={TD} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M0 40V-170" strokeWidth={42} /><path d="M0 -50H-60V-116M0 -80H58V-140" strokeWidth={28} /><path d="M-7 30V-164M8 30V-164" stroke={T} strokeWidth={5} /></g>)}</g>)}</g>
      {/* rumput bergolek */}
      <ellipse cx={X} cy={950} rx={104 - hp * 34} ry={13 - hp * 4} fill={K} opacity={0.5 - hp * 0.2} /><g transform={`translate(${X} ${Yy + (1 - sq) * 100}) scale(${1 + (1 - sq) * 0.7} ${sq})`}><g transform={`rotate(${t * 360 * 4})`}><circle r={96} fill="#5e2f18" opacity={0.75} /><g fill="none" strokeLinejoin="round" strokeLinecap="round">{TW.map((d, i) => <path key={i} d={d} stroke={[K, '#7d3f1c', '#a8652c', Y][i % 4]} strokeWidth={6 - (i % 3)} />)}{TIP.map((d, i) => <path key={i} d={d} stroke={i % 2 ? K : '#7d3f1c'} strokeWidth={5} />)}</g></g></g>
      {/* debu lantunan */}{[0, 1].map((k) => { const q = (h + k * 0) % 1; return k ? null : <g key={k} opacity={Math.max(0, 1 - q * 1.6)}>{[-1, 0, 1, 2].map((i) => <circle key={i} cx={X - 60 - i * 36 - q * 150} cy={938 - q * (26 + (i + 1) * 14)} r={(15 - i * 2) * (0.5 + q)} fill={C} />)}</g>; })}
      {Array.from({length: 11}, (_, i) => { const q = (t * (3 + (i % 3)) + i * 0.381) % 1; return <path key={i} d={`M${W + 200 - q * (W + 600)} ${780 + ((i * 67) % 260)}h${90 + (i % 4) * 50}`} stroke={C} strokeWidth={5} strokeLinecap="round" opacity={0.6} />; })}
    </svg></AbsoluteFill>
  );
};
