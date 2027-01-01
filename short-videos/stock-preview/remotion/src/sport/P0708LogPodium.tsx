import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, mix, seq, Sv} from './P0601StartCorral';

const r = mulberry32(621), TR = seq(26, (i) => ({x: r() * W, w: 20 + (i / 26) * 60, k: i / 26, s: r()})), FF = seq(34, () => [r() * W, 300 + r() * 600, r(), r()]), LV = seq(60, () => [r() * W, 890 + r() * 180, r() * 180, r()]);
/** Podium tiga batang balak berlumut dalam hutan; kunang-kunang. */
export const P0708LogPodium: React.FC = () => {
  const t = useT(), LG = [{x: 700, h: 210, R: 132, y: 880}, {x: 1260, h: 150, R: 124, y: 890}, {x: 980, h: 330, R: 148, y: 920}];
  const Fern = ({x, y, s, p, f = 1}: {x: number; y: number; s: number; p: number; f?: number}) => <g transform={`translate(${x} ${y}) scale(${s * f} ${s})`}>{seq(6, (i) => { const a = -78 + i * 27 + 3.5 * wave(t, 2, p + i * 0.1); return <g key={i} transform={`rotate(${a})`}><path d="M0 0Q-8 -80 6 -170" stroke="#2f6b35" strokeWidth={4} fill="none" />{seq(9, (j) => <path key={j} d={`M${-2 + j * 0.6} ${-22 - j * 16}q${34 - j * 3} -16 ${52 - j * 4.6} -2q-26 10 -${52 - j * 4.6} 2M${-2 + j * 0.6} ${-22 - j * 16}q-${34 - j * 3} -16 -${52 - j * 4.6} -2q26 10 ${52 - j * 4.6} 2`} fill={(i + j) % 2 ? '#4f9a4a' : '#6bb85c'} />)}</g>; })}</g>;
  return (
    <Sv>
      <defs><G id="b" s={[[0, '#173a33'], [0.5, '#4f8f62'], [0.78, '#a9c77a'], [1, '#2a4a2c']]} /><G id="lt" r s={[[0, '#fdf7c4', 0.85], [1, '#e6f2a0', 0]]} /><G id="bk" a={[0, 0, 1, 0]} s={[[0, '#3a2416'], [0.3, '#8a5f3c'], [0.6, '#6d472b'], [1, '#2a180e']]} /><G id="gr" s={[[0, '#5f8f45'], [1, '#1f3a20']]} /><G id="ff" r s={[[0, '#fdff9a', 0.95], [0.25, '#e9ff6a', 0.5], [1, '#e9ff6a', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><ellipse cx={980} cy={480} rx={620} ry={480} fill="url(#lt)" />
      {TR.map((q, i) => { const c = mix('#8fb47a', '#1b3327', q.k ** 0.8), x = Math.abs(q.x - 980) < 320 * q.k + 100 ? q.x + (q.x < 980 ? -360 : 360) * q.k : q.x; return <g key={i}><path d={`M${x - q.w * 0.75} ${780 + q.k * 120}C${x - q.w * 0.4} 600 ${x - q.w * 0.45} 200 ${x - q.w * 0.4} -20H${x + q.w * 0.4}C${x + q.w * 0.45} 200 ${x + q.w * 0.4} 600 ${x + q.w * 0.75} ${780 + q.k * 120}Z`} fill={c} />{q.k > 0.4 && seq(4, (j) => <path key={j} d={`M${x - q.w * 0.3 + j * q.w * 0.2} ${40 + j * 60}C${x - q.w * 0.2 + j * q.w * 0.17} 300 ${x - q.w * 0.3 + j * q.w * 0.2} 500 ${x - q.w * 0.34 + j * q.w * 0.24} 740`} stroke="#0e2018" strokeWidth={4} fill="none" opacity={0.5} />)}</g>; })}
      {[[520, 0], [820, 0.3], [1180, 0.6]].map(([x, p], i) => <path key={i} d={`M${x + 40 * wave(t, 1, p)} -20h130L${x - 110 + 60 * wave(t, 1, p)} 920h-240Z`} fill="#fdf7c4" opacity={0.12 + 0.05 * wave(t, 2, p)} />)}
      {/* dedaun atas */}
      {seq(24, (i) => <ellipse key={i} cx={i * 84} cy={20 + (i % 3) * 30} rx={130} ry={86} fill={i % 2 ? '#1b4230' : '#245539'} transform={`rotate(${3 * wave(t, 1, i * 0.1)} ${i * 84} 0)`} />)}
      <path d="M-20 830C400 780 1500 780 1940 830V1100H-20Z" fill="url(#gr)" />
      <Fern x={480} y={900} s={1.2} p={0} /><Fern x={1520} y={900} s={1.25} p={0.3} f={-1} /><Fern x={830} y={830} s={0.7} p={0.5} />
      {LG.map((q, i) => { const e = q.R * 0.27, top = q.y - q.h; return <g key={i}><ellipse cx={q.x + 20} cy={q.y + 8} rx={q.R * 1.25} ry={e * 1.2} fill="#0e2013" opacity={0.5} /><path d={`M${q.x - q.R} ${top}V${q.y}Q${q.x} ${q.y + e * 2} ${q.x + q.R} ${q.y}V${top}Z`} fill="url(#bk)" />{seq(15, (j) => { const u = -0.94 + j * 0.134, x = q.x + q.R * u, d = e * Math.sqrt(1 - u * u); return <path key={j} d={`M${x} ${top + d}q${6 * Math.sin(j * 2)} ${q.h * 0.3} ${-3} ${q.h * 0.55}t4 ${q.h * 0.4}`} stroke="#1f110a" strokeWidth={6 * Math.sqrt(1 - u * u) + 1} fill="none" opacity={0.6} />; })}
        {/* lumut menjurai */}
        <path d={`M${q.x - q.R - 3} ${top}` + seq(13, (j) => { const u = -1 + (j + 0.5) / 6.5, x = q.x + q.R * u, d = e * Math.sqrt(Math.max(0, 1 - u * u)); return `Q${x - 9} ${top + d + 34 + 34 * fr(j * 0.618 + i * 0.3)} ${x + q.R / 13} ${top + d + 8}`; }).join('') + `L${q.x + q.R + 3} ${top}Z`} fill="#5f9a3f" />
        <ellipse cx={q.x} cy={top} rx={q.R} ry={e} fill="#f0cf9a" /><ellipse cx={q.x} cy={top} rx={q.R} ry={e} fill="none" stroke="#7fb454" strokeWidth={9} />{[0.8, 0.62, 0.45, 0.3, 0.16].map((k) => <ellipse key={k} cx={q.x + 4} cy={top} rx={q.R * k} ry={e * k} fill="none" stroke="#b98a52" strokeWidth={3.5} />)}<path d={`M${q.x} ${top}l${q.R * 0.7} ${e * 0.5}`} stroke="#9a6c3a" strokeWidth={4} />
        {/* cendawan */}
        {[[0.5, 0.45], [0.68, 0.62], [0.36, 0.68]].slice(0, 1 + i).map(([u, v], j) => <g key={j} transform={`translate(${q.x + q.R * u * (i === 1 ? -1 : 1)} ${top + q.h * v})`}><path d="M-24 0Q0 -30 24 0Q0 9 -24 0Z" fill="#ef8a4a" /><path d="M-24 0Q0 9 24 0L16 5H-16Z" fill="#ffe3bd" /></g>)}
      </g>; })}
      <Fern x={330} y={1040} s={1.5} p={0.2} /><Fern x={1690} y={1050} s={1.6} p={0.7} f={-1} /><Fern x={1130} y={1040} s={0.8} p={0.4} />
      {LV.map(([x, y, a, q], i) => <path key={i} d="M-12 0Q0 -9 12 0Q0 9 -12 0Z" fill={q > 0.5 ? '#c9943f' : '#8f6a33'} transform={`translate(${x} ${y}) rotate(${a})`} opacity={0.85} />)}
      {FF.map(([x, y, p, q], i) => { const X = x + 90 * Math.sin(TAU * (t + p)) , Y = y + 60 * Math.sin(TAU * (2 * t + q)), o = Math.max(0, wave(t, 2 + (i % 3), q)) ** 1.5; return <g key={i} opacity={o}><circle cx={X} cy={Y} r={26} fill="url(#ff)" /><circle cx={X} cy={Y} r={3.5} fill="#ffffe0" /></g>; })}
    </Sv>
  );
};
