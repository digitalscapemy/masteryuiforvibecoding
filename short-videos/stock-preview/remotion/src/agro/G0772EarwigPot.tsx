import React from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Kartun comel: pasu terbalik atas galah; cocopet menjenguk dari jerami bergilir, satu naik galah, mata berkelip. */
export const G0772EarwigPot: React.FC = () => {
  const t = useT();
  const K = '#4a2414';
  const Ea = ({p, s = 1}: {p: number; s?: number}) => { const bl = pulse(fr(t * 2 + p), 0.6, 0.02); return <g transform={`scale(${s})`} strokeLinecap="round">{[-1, 1].map((d) => [0, 26, 50].map((y, i) => <path key={`${d}${i}`} d={`M${d * 15} ${y}L${d * 42} ${y - 8 + i * 10 + 5 * wave(t, 8, i * 0.5 + (d > 0 ? 0.5 : 0))}`} stroke={K} strokeWidth={6} />))}<path d="M-22 -4C-26 60 -24 120 0 132C24 120 26 60 22 -4Z" fill="#c9662c" stroke={K} strokeWidth={6} />{[56, 76, 96, 114].map((y) => <path key={y} d={`M${-20 + (y > 110 ? 6 : 0)} ${y}H${20 - (y > 110 ? 6 : 0)}`} stroke={K} strokeWidth={4} />)}<path d="M-20 0H20V44Q0 54 -20 44Z" fill="#e88a3c" stroke={K} strokeWidth={5} /><path d="M0 2V48" stroke={K} strokeWidth={4} />{[-1, 1].map((d) => <path key={d} d={`M${d * 7} 130C${d * (30 + 5 * wave(t, 4, p))} 140 ${d * 27} 172 ${d * 5} 178`} stroke={K} strokeWidth={8} fill="none" />)}<circle cy={-24} r={31} fill="#e88a3c" stroke={K} strokeWidth={6} />{[-12, 12].map((x) => <g key={x} transform={`translate(${x} -28) scale(1 ${1 - bl * 0.88})`}><circle r={10} fill="#fff" stroke={K} strokeWidth={3} /><circle cy={-2} r={5} fill={K} /></g>)}<path d="M-8 -9Q0 -2 8 -9" stroke={K} strokeWidth={4} fill="none" /><ellipse cx={-20} cy={-14} rx={6} ry={4} fill="#ff9a8a" /><ellipse cx={20} cy={-14} rx={6} ry={4} fill="#ff9a8a" />{[-1, 1].map((d) => <path key={d} d={`M${d * 12} -50Q${d * 24} -86 ${d * (46 + 9 * wave(t, 3, p))} ${-96 + 7 * wave(t, 3, p + 0.2)}`} stroke={K} strokeWidth={5} fill="none" />)}</g>; };
  const Lf = (x: number, y: number, a: number, s: number, c: string, k: number) => <g key={k} transform={`translate(${x} ${y}) rotate(${a + 4 * wave(t, 1, k * 0.13)}) scale(${s})`}><path d="M0 0C-70 -60 -80 -180 0 -270C80 -180 70 -60 0 0Z" fill={c} stroke="#2f6a34" strokeWidth={6} /><path d="M0 0V-230M0 -70l-36 -34M0 -70l36 -34M0 -130l-34 -34M0 -130l34 -34" stroke="#d3f0a0" strokeWidth={6} strokeLinecap="round" fill="none" /></g>;
  const CX = 760;
  return (
    <Sv bg="#cdeccf">
      <defs><G id="b" c={['#dff5f2', '#d6f0c9 1 .6', '#a9dc92']} /><G id="tc" h c={['#a8482a', '#e8865a 1 .3', '#d9683c 1 .6', '#8f3a20']} /><G id="in" c={['#5a2414', '#2c0f08']} /><clipPath id="ms"><rect x={300} y={628} width={920} height={500} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#b)" />{[[260, 160, 1], [1420, 190, 1.2]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + 30 * wave(t, 1, i * 0.4)} ${y}) scale(${s})`} d="M-110 36Q-140 36 -130 8Q-116 -18 -84 -8Q-70 -56 -18 -46Q28 -70 60 -22Q108 -28 114 10Q120 36 92 36Z" fill="#fff" opacity={0.85} />)}
      {R(12, (i) => <path key={i} d={`M${i * 170 - 20} 1000V${560 + (i % 2) * 15}l34 -40l34 40V1000Z`} fill="#fdf4e0" stroke="#d9c8a0" strokeWidth={5} />)}<path d="M0 690H1920M0 850H1920" stroke="#e8d8b4" strokeWidth={26} />
      {R(13, (i) => Lf(40 + i * 160, 1070, -24 + ((i * 37) % 50), 0.84 + (i % 3) * 0.14, ['#5fb04a', '#7cc45a', '#4a9a44'][i % 3], i))}
      {/* galah */}
      <rect x={CX - 17} y={560} width={34} height={560} fill="#d9b45f" stroke="#8a6424" strokeWidth={6} />{[700, 850, 1000].map((y) => <path key={y} d={`M${CX - 21} ${y}h42`} stroke="#8a6424" strokeWidth={10} strokeLinecap="round" />)}
      {/* bahagian dalam pasu + jerami */}
      <ellipse cx={CX} cy={628} rx={262} ry={54} fill="url(#in)" stroke={K} strokeWidth={8} />
      <g clipPath="url(#ms)">{R(46, (i) => { const u = i / 45 * 2 - 1, L = 54 + ((i * 53) % 80), a = u * 34 + ((i * 29) % 30) - 15 + 3 * wave(t, 1, i * 0.1); return <path key={i} d={`M${CX + u * 234} 612q${a * 0.4} ${L * 0.5} ${a} ${L}`} stroke={['#f5d76a', '#e0b23c', '#fff0a8', '#c99a2c'][i % 4]} strokeWidth={8} fill="none" strokeLinecap="round" />; })}
        {[[-150, 0], [-62, 0.45], [86, 0.2], [166, 0.7]].map(([x, p], i) => { const u = fr(t * 2 + p), d = ss(0.05, 0.25, u) * (1 - ss(0.62, 0.8, u)); return <g key={i} transform={`translate(${CX + x} ${520 + 146 * d}) rotate(${180 + 7 * wave(t, 4, p)})`}><g transform="translate(0 -20) scale(1 1)"><Ea p={p} s={0.88} /></g></g>; })}
        {R(30, (i) => { const u = i / 29 * 2 - 1, L = 34 + ((i * 41) % 44), a = u * 24 + ((i * 23) % 20) - 10; return <path key={`f${i}`} d={`M${CX + u * 230} ${628 + 42 * Math.sqrt(1 - u * u)}q${a * 0.4} ${L * 0.5} ${a} ${L}`} stroke={['#f5d76a', '#fff0a8', '#e0b23c'][i % 3]} strokeWidth={7} fill="none" strokeLinecap="round" />; })}</g>
      {/* pasu terbalik */}
      <path d={`M${CX - 224} 560L${CX - 156} 190Q${CX} 150 ${CX + 156} 190L${CX + 224} 560Q${CX} 620 ${CX - 224} 560Z`} fill="url(#tc)" stroke={K} strokeWidth={9} strokeLinejoin="round" /><path d={`M${CX - 268} 628L${CX - 256} 536Q${CX} 600 ${CX + 256} 536L${CX + 268} 628Q${CX} 704 ${CX - 268} 628Z`} fill="url(#tc)" stroke={K} strokeWidth={9} strokeLinejoin="round" /><ellipse cx={CX} cy={186} rx={154} ry={28} fill="#e8956a" stroke={K} strokeWidth={8} /><ellipse cx={CX} cy={186} rx={28} ry={8} fill={K} /><path d={`M${CX - 128} 244L${CX - 176} 510M${CX - 226} 570L${CX - 232} 610`} stroke="#ffc9a4" strokeWidth={15} strokeLinecap="round" opacity={0.8} />
      {/* muka pasu comel: daun hiasan */}
      <g transform={`translate(${CX} 390)`}><path d="M0 70V-20" stroke="#fff0d9" strokeWidth={9} strokeLinecap="round" /><path d="M0 20C-60 10 -84 -36 -76 -70C-30 -66 -4 -30 0 20ZM0 10C60 0 84 -46 76 -80C30 -76 4 -40 0 10Z" fill="#fff0d9" /></g>
      {/* seekor memanjat */}
      {(() => { const u = fr(t * 1 + 0.3), y = mix(1180, 720, ss(0, 0.45, u)) + 460 * ss(0.6, 1, u), dn = ss(0.5, 0.57, u); return <g transform={`translate(${CX} ${y}) rotate(${180 * dn}) translate(0 -40)`}><Ea p={0.15} s={0.8} /></g>; })()}
      {R(7, (i) => { const u = fr(t + i / 7), x = 1180 + ((i * 233) % 640), y = 330 + ((i * 131) % 360); return <g key={i} transform={`translate(${x + 40 * Math.sin(TAU * u)} ${y + 24 * Math.sin(TAU * 2 * u)})`}><ellipse cx={-7} cy={-7} rx={10} ry={6} fill="#fff" opacity={0.85} transform={`rotate(${30 * wave(t, 20, i * 0.3)})`} /><circle r={5} fill="#5a7a3c" /></g>; })}
    </Sv>
  );
};
