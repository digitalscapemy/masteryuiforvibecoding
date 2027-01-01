import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {fr, lerp, mix, pl, seq, sm, Sv} from './P0601StartCorral';

/** Jambatan tali rimba bertanda reben, vektor rata tebal. */
export const P0645RopeBridgeCourse: React.FC = () => {
  const t = useT(), N = 32, X0 = 330, X1 = 1590, dk = (u: number) => 520 + 150 * 4 * u * (1 - u) + 26 * Math.sin(Math.PI * u) * Math.sin(TAU * (2 * t - u * 1.5)), rp = (u: number) => dk(u) - 118 - 40 * (2 * u - 1) ** 2, sway = (u: number) => 12 * Math.sin(Math.PI * u) * wave(t, 1);
  const P = (u: number, f: (u: number) => number, o = 0) => [lerp(X0, X1, u) + sway(u), f(u) + o];
  const big = (x: number, y: number, s: number, a: number, c: string, p: number) => <g key={`${x}${a}`} transform={`translate(${x} ${y}) rotate(${a + 4 * wave(t, 2, p)}) scale(${s})`}><path d="M0 0C60 -90 190 -110 300 -30C200 60 80 70 0 0Z" fill={c} /><path d="M0 0C100 -24 200 -34 290 -30" stroke={mix(c, '#ffffff', 0.35)} strokeWidth={6} fill="none" />{seq(6, (k) => <path key={k} d={`M${44 + k * 38} ${-12 - k * 3}l34 ${-34}M${44 + k * 38} ${-12 - k * 3}l40 24`} stroke={mix(c, '#0b3b2a', 0.35)} strokeWidth={4} />)}</g>;
  return (
    <Sv bg="#bfe8c8">
      <rect width={W} height={H} fill="#c9ecc9" /><circle cx={960} cy={270} r={190} fill="#fff6c8" />
      {[['#a3d9b4', 300, 60], ['#79c39a', 400, 80], ['#4fa681', 520, 90]].map(([c, y, a], k) => <path key={k} d={sm(seq(17, (i) => [i * 130 - 80, +y - +a * Math.abs(Math.sin(i * 1.27 + k)) + 5 * wave(t, 1, i * 0.1 + k * 0.3)])) + 'V1100H-80Z'} fill={c as string} />)}
      {/* air terjun */}
      <path d="M1110 400H1230L1250 1100H1090Z" fill="#e9fbff" />{seq(7, (i) => <path key={i} d={`M${1118 + i * 17} 404L${1104 + i * 22} 1100`} stroke="#8fd6ea" strokeWidth={6} strokeDasharray="70 50" strokeDashoffset={-120 * (4 + (i % 3)) * t} />)}
      {/* kabus bawah */}
      {seq(3, (k) => <path key={k} d={sm(seq(16, (i) => [i * 150 - 200 + (fr(k % 2 ? t : -t) * 300), 890 + k * 62 - 34 * (i % 2)])) + 'V1100H-300Z'} fill={['#d8f3df', '#ecfaf0', '#ffffff'][k]} />)}
      {/* tebing */}
      <path d="M-20 470H300L362 530L330 640L380 760L300 900L350 1100H-20Z" fill="#9a5f3c" /><path d="M-20 470H300L362 530L340 560H-20Z" fill="#3f9a5c" /><path d="M1940 470H1620L1558 530L1590 640L1540 760L1620 900L1570 1100H1940Z" fill="#84502f" /><path d="M1940 470H1620L1558 530L1580 560H1940Z" fill="#35884f" />
      {[[60, 640, 150], [180, 760, 120], [30, 880, 170], [1700, 660, 150], [1770, 800, 120], [1680, 930, 160]].map(([x, y, w], i) => <path key={i} d={`M${x} ${y}h${w}l-14 16h${-w + 30}Z`} fill={i < 3 ? '#7a4629' : '#673a20'} />)}
      {/* jambatan */}
      <path d={pl(seq(33, (i) => P(i / 32, rp, -10)), false)} stroke="#8a5a2c" strokeWidth={9} fill="none" />
      {seq(N + 1, (i) => { const u = i / N, a = P(u, rp, -10), b = P(u, dk, -14); return <path key={i} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#8a5a2c" strokeWidth={4} />; })}
      {seq(N, (i) => { const u = (i + 0.5) / N, a = P(u, dk), s = (dk(u + 0.02) - dk(u - 0.02)) / ((X1 - X0) * 0.04), g = (Math.atan(s) * 180) / Math.PI; return <g key={i} transform={`translate(${a[0]} ${a[1]}) rotate(${g})`}><path d="M-17 -16H13L19 12H-13Z" fill={i % 3 ? '#e2a95c' : '#d3974a'} /><path d="M-13 12H19V22H-13Z" fill="#a66b30" /></g>; })}
      <path d={pl(seq(33, (i) => P(i / 32, rp, 12)), false)} stroke="#c98a45" strokeWidth={12} fill="none" strokeLinecap="round" />
      {seq(N + 1, (i) => { const u = i / N, a = P(u, rp, 12), b = P(u, dk, 10); return <path key={i} d={`M${a[0]} ${a[1]}L${b[0] + 3} ${b[1]}`} stroke="#c98a45" strokeWidth={5} />; })}
      {/* reben penanda */}
      {seq(11, (i) => { const u = (i + 0.7) / 11.6, a = P(u, rp, 12), w = (q: number) => 15 * wave(t, 3, q + i * 0.13); return <path key={i} d={`M${a[0] - 9} ${a[1]}C${a[0] - 16 + w(0)} ${a[1] + 34} ${a[0] + w(0.1)} ${a[1] + 50} ${a[0] - 14 + w(0.2)} ${a[1] + 88}L${a[0] + w(0.2)} ${a[1] + 78}L${a[0] + 12 + w(0.2)} ${a[1] + 90}C${a[0] + 20 + w(0.1)} ${a[1] + 52} ${a[0] + 6 + w(0)} ${a[1] + 34} ${a[0] + 9} ${a[1]}Z`} fill={i % 2 ? '#ffc928' : '#ff5a3c'} />; })}
      {[[X0 - 22, 1], [X1 + 22, -1]].map(([x, d], i) => <g key={i}><path d={`M${x - 15} 560V300H${x + 15}V560Z`} fill="#6f4524" /><path d={`M${x - 15} 560V300H${x - 3}V560Z`} fill="#8f5c34" />{[330, 346, 470].map((y) => <path key={y} d={`M${x - 20} ${y}H${x + 20}`} stroke="#e2a95c" strokeWidth={9} strokeLinecap="round" />)}<path d={`M${x} 304L${x + d * 96} ${322 + 7 * wave(t, 3, i * 0.3)}L${x} 388Z`} fill="#ff5a3c" /></g>)}
      {big(-60, 190, 1.5, 24, '#1f7a4f', 0)}{big(-80, 40, 1.4, 52, '#2f9a62', 0.3)}{big(-50, 1060, 1.6, -38, '#17633f', 0.6)}{big(-40, 1100, 1.3, -8, '#2f9a62', 0.1)}
      <g transform={`translate(${W} 0) scale(-1 1)`}>{big(-60, 210, 1.5, 20, '#1f7a4f', 0.2)}{big(-80, 30, 1.5, 50, '#2f9a62', 0.5)}{big(-50, 1070, 1.7, -34, '#17633f', 0.8)}{big(-40, 1110, 1.2, -4, '#2f9a62', 0.4)}</g>
      {[0, 0.45].map((o, i) => { const u = fr(t + o), x = -100 + u * 2120, y = 300 + i * 90 + 40 * Math.sin(u * 12.57), w = wave(t, 10, o); return <g key={i} transform={`translate(${x} ${y})`}><path d="M-60 6L-96 -4L-92 16Z" fill="#1f5fc4" /><path d="M-64 4Q-20 -20 30 -8Q44 -4 40 8Q0 24 -64 4Z" fill="#ff5a3c" /><path d={`M-14 -4Q${-34} ${-60 * w} ${-66} ${-76 * w}Q-4 ${-64 * w} 16 0Z`} fill="#ffc928" /><path d="M38 -4Q62 0 44 14Z" fill="#26333a" /><circle cx={28} cy={-1} r={4} fill="#fff" /></g>; })}
    </Sv>
  );
};
