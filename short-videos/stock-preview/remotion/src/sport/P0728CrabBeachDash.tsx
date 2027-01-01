import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, lerp, seq, sm, Sv} from './P0601StartCorral';

const R = '#f4483a', T = '#14a5a3', C = '#fff4dc', r = mulberry32(791), GR = seq(900, () => [r() * W, r() * H, r()]), SD = seq(160, () => [r() * 1280, 560 + r() * 520, r()]);
/** Ketam berlari mengiring di pantai; riso dua dakwat. */
export const P0728CrabBeachDash: React.FC = () => {
  const t = useT();
  const Crab = ({x, y, s, p, o}: {x: number; y: number; s: number; p: number; o: string}) => { const a = TAU * (12 * t + p), hop = -9 * Math.abs(Math.sin(a)), lg = (d: number, i: number) => { const q = a + i * 1.9 + (d > 0 ? 1 : 0), u = Math.max(0, Math.cos(q)), x0 = d * (74 + i * 5), y0 = 20 + i * 9, kx = x0 + d * (58 - i * 5) + 9 * Math.sin(q), ky = y0 - 34 + i * 15 - 15 * u, fx = kx + d * (28 - i * 4) + 17 * Math.sin(q), fy = 82 + i * 9 - 24 * u; return <path key={`${d}${i}`} d={`M${x0} ${y0}L${kx} ${ky}L${fx} ${fy}`} stroke={o} strokeWidth={15 - i} fill="none" strokeLinecap="round" strokeLinejoin="round" />; }, claw = (d: number) => { const q = 0.22 + 0.2 * Math.sin(a * 0.5 + d), up = 9 * Math.sin(a * 0.5 + d * 1.5); return <g key={d} transform={`translate(${d * 96} ${-26 + up}) rotate(${d * (-24 + up)})`}><path d={`M${-d * 22} 22Q${d * 22} 10 ${d * 30} -28`} stroke={o} strokeWidth={22} fill="none" strokeLinecap="round" /><g transform={`translate(${d * 34} -46)`}><path d={`M${-d * 18} 22C${-d * 44} -12 ${-d * 22} -66 ${d * 10} -72C${d * 2} -44 ${d * 4} -26 ${d * 12} -14Z`} fill={o} transform={`rotate(${-d * q * 40})`} /><path d={`M${-d * 14} 24C${d * 30} 24 ${d * 52} -14 ${d * 38} -56C${d * 24} -36 ${d * 10} -26 ${-d * 4} -14Z`} fill={o} transform={`rotate(${d * q * 40})`} /><circle r={15} fill="url(#h1)" cx={d * 6} cy={4} /></g></g>; }; return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={104} rx={186} ry={13} fill={T} opacity={0.55} />
      <g transform={`translate(0 ${hop}) rotate(${4 * Math.sin(a)})`}>{[3, 2, 1].map((i) => [lg(-1, i), lg(1, i)])}{claw(-1)}{claw(1)}
        <path d="M-104 8C-108 -44 -58 -72 0 -72S108 -44 104 8C96 54 50 66 0 66S-96 54 -104 8Z" fill={o} /><path d="M-104 8C-96 54 -50 66 0 66S96 54 104 8C70 34 -70 34 -104 8Z" fill="url(#h1)" /><g transform="translate(-5 -4)">{[[-46, -30, 11], [-10, -46, 8], [34, -36, 13], [62, -12, 8], [-68, -4, 7]].map(([X, Y, q], i) => <circle key={i} cx={X} cy={Y} r={q} fill={C} opacity={0.7} />)}</g>
        {[-1, 1].map((d) => <g key={d}><path d={`M${d * 30} -62L${d * 34 + 3 * Math.sin(a)} -106`} stroke={o} strokeWidth={11} strokeLinecap="round" /><circle cx={d * 34 + 3 * Math.sin(a)} cy={-114} r={21} fill={C} stroke={T} strokeWidth={6} /><circle cx={d * 34 + 9 + 3 * Math.sin(a)} cy={-114} r={9} fill={T} /></g>)}<path d="M-26 14Q0 38 28 14" stroke={C} strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d="M-94 -24Q0 -62 94 -24L90 -44Q0 -84 -90 -44Z" fill={C} /><path d="M-60 -50l12 18M-20 -60l8 20M20 -61l6 20M58 -51l2 17" stroke={T} strokeWidth={9} /></g></g>); };
  return (
    <Sv bg={C}>
      <defs><pattern id="h1" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={6} cy={6} r={3.6} fill={T} opacity={0.75} /></pattern><pattern id="h2" width={15} height={15} patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><circle cx={7} cy={7} r={4.6} fill={T} /></pattern><pattern id="h3" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={8} cy={8} r={3} fill={R} opacity={0.6} /></pattern></defs>
      <circle cx={960} cy={360} r={210} fill={R} /><circle cx={953} cy={366} r={210} fill="none" stroke={T} strokeWidth={5} opacity={0.7} />
      {seq(3, (i) => <path key={i} d={`M${200 + i * 620 + 50 * wave(t, 1, i / 3)} ${130 + (i % 2) * 70}h250q26 -4 20 -26t-44 -18q-20 -46 -84 -34q-44 -30 -80 8q-50 -6 -50 36q-36 8 -12 34Z`} fill={C} stroke={T} strokeWidth={6} />)}
      <rect y={370} width={W} height={200} fill="url(#h2)" />{seq(6, (i) => <path key={i} d={`M${-160 + fr((i % 2 ? t : -t) * 2) * 160} ${392 + i * 30}${seq(14, () => 'q40 -15 80 0t80 0').join('')}`} stroke={i % 2 ? C : T} strokeWidth={9} fill="none" />)}
      <path d={sm(seq(18, (i) => [i * 120 - 60, 566 + 17 * Math.sin(i * 1.1) + 15 * wave(t, 1)])) + 'V640H-60Z'} fill={C} stroke={T} strokeWidth={6} />
      <path d={'M-20 1100' + seq(18, (i) => `L${i * 120 - 60} ${592 + 15 * Math.sin(i * 1.1 + 0.4)}`).join('') + 'V1100Z'} fill="#ffdfae" /><path d="M0 590H1920V1080H0Z" fill="url(#h3)" />
      <g transform={`translate(${-fr(t * 4) * 1280} 0)`}>{[0, 1, 2].map((q) => <g key={q} transform={`translate(${q * 1280} 0)`}>{SD.filter(([, y]) => y > 620).map(([x, y, a], i) => a > 0.93 ? <g key={i} transform={`translate(${x} ${y})`}><path d="M0 14C-26 4 -22 -18 0 -22C22 -18 26 4 0 14Z" fill={C} stroke={T} strokeWidth={4} /><path d="M0 12L-9 -14M0 12V-18M0 12L9 -14" stroke={T} strokeWidth={3} /></g> : <path key={i} d={`M${x} ${y}h${14 + a * 30}`} stroke={T} strokeWidth={4} strokeLinecap="round" opacity={0.45} />)}{[300, 940].map((x, i) => <g key={x}><path d={`M${x} 690V${520}`} stroke={T} strokeWidth={11} strokeLinecap="round" /><path d={`M${x + 4} 522L${x + 100} ${552 + 9 * wave(t, 4, i * 0.0)}L${x + 4} 592Z`} fill={R} /></g>)}</g>)}</g>
      <Crab x={1400 + 60 * wave(t, 1, 0.3)} y={720} s={0.72} p={0.2} o={R} /><Crab x={520 + 70 * wave(t, 1)} y={800} s={0.95} p={0.5} o={R} /><Crab x={1090 + 80 * wave(t, 1, 0.6)} y={920} s={1.2} p={0} o={R} />
      {seq(26, (i) => { const u = fr(t * 9 + i / 26 * 3), b = [[520 + 70 * wave(t, 1), 890], [1090 + 80 * wave(t, 1, 0.6), 1040], [1400 + 60 * wave(t, 1, 0.3), 790]][i % 3], x = b[0] - 150 - u * (70 + (i * 37) % 130), y = b[1] - 4 * (30 + (i * 23) % 50) * u * (1 - u); return <circle key={i} cx={x} cy={y} r={lerp(8, 3, u)} fill={i % 2 ? T : R} opacity={1 - u} />; })}
      {GR.map(([x, y, a], i) => <circle key={i} cx={x} cy={y} r={1.4} fill={a > 0.5 ? T : C} opacity={0.45} />)}
      <path d={`M0 ${H}`} opacity={0} />
    </Sv>
  );
};
