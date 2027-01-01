import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, lerp, pl, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(12), HILLS = [['#9fb7c4', 430, 60], ['#7c9fae', 480, 46], ['#5b8795', 530, 34]] as const;
const DAB = seq(190, () => ({x: r() * W, y: 620 + r() ** 0.8 * 460, w: 40 + r() * 150, c: ['#2f6f86', '#4b93a5', '#1f5670', '#7bb8be', '#e9c9a0'][Math.floor(r() * 5)], p: r()}));
const deck = (x: number) => 560 - 46 * Math.sin((Math.PI * (x + 100)) / 2120);
/** Jambatan gantung ditutup untuk maraton, gaya guas. */
export const P0606BridgeMarathon: React.FC = () => {
  const t = useT(), T = [520, 1400], top = 150;
  const cab = (x: number) => x < T[0] ? lerp(deck(-60) - 30, top, ((x + 60) / (T[0] + 60)) ** 1.7) : x > T[1] ? lerp(top, deck(1980) - 30, 1 - (1 - (x - T[1]) / (1980 - T[1])) ** 1.7) : top + 300 * (1 - ((x - 960) / 440) ** 2);
  const Tower = ({x}: {x: number}) => <g><path d={`M${x - 34} 900L${x - 24} ${top - 12}H${x - 4}L${x - 8} 900Z`} fill="#c8553a" /><path d={`M${x + 8} 900L${x + 4} ${top - 12}H${x + 24}L${x + 34} 900Z`} fill="#9c3b2b" />{[190, 300, 410, 640].map((y) => <path key={y} d={`M${x - 24} ${y}h50v22h-50Z`} fill="#b34a33" />)}<path d={`M${x - 60} 880h120l16 60h-152Z`} fill="#6c6a6c" /><path d={`M${x - 60} 880h120l4 14h-128Z`} fill="#9c958f" /></g>;
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#f1d9b8'], [0.5, '#f6e6cd'], [1, '#d9e1d8']]} /><G id="w" s={[[0, '#9cc3c4'], [0.3, '#3f8499'], [1, '#173f57']]} /></defs>
      <rect width={W} height={H} fill="url(#s)" /><circle cx={1180} cy={330} r={74} fill="#f2a46a" opacity={0.85} />
      {seq(6, (i) => <path key={i} d={`M${i * 350 - 120 + 30 * wave(t, 1, i / 6)} ${110 + (i % 3) * 70}q120 -34 240 -6t210 2q-140 30 -250 20t-200 -16Z`} fill="#fff8ea" opacity={0.75} />)}
      {HILLS.map(([c, y, a], k) => <path key={k} d={sm(seq(14, (i) => [i * 160 - 80, y + a * Math.sin(i * 1.9 + k * 2) - a])) + 'V700H-80Z'} fill={c} />)}
      <rect y={600} width={W} height={480} fill="url(#w)" />
      {DAB.map((d, i) => <path key={i} d={`M${d.x + 26 * Math.sin(TAU * (t + d.p))} ${d.y}q${d.w / 2} ${-3 - (d.y - 600) / 60} ${d.w} 0q${-d.w / 2} ${4 + (d.y - 600) / 60} ${-d.w} 0`} fill={d.c} opacity={0.3 + 0.3 * (0.5 + 0.5 * wave(t, 2, d.p))} />)}
      {[[0, 800, 1, 1], [0.45, 700, 0.55, -1]].map(([p, y, s, d], i) => { const x = d > 0 ? fr(t + p) * 2300 - 190 : 2110 - fr(t + p) * 2300; return <g key={i} transform={`translate(${x} ${y + 5 * wave(t, 3, p)}) scale(${s * d} ${s})`}><path d="M-170 26q-60 8 -130 4" stroke="#dff1ee" strokeWidth={7} opacity={0.7} fill="none" /><path d="M-110 0H120L84 36H-84Z" fill="#fbf3e4" /><path d="M-106 12H110L104 20H-98Z" fill="#d8573c" /><path d="M-60 -4V-34H40L60 -4Z" fill="#35566b" /><path d="M-54 -28H36" stroke="#f4d9a8" strokeWidth={7} /><path d="M-20 -34V-70" stroke="#35566b" strokeWidth={5} /></g>; })}
      <Tower x={T[0]} /><Tower x={T[1]} />
      {seq(66, (i) => { const x = i * 30 - 20; return Math.abs(x - T[0]) > 20 && Math.abs(x - T[1]) > 20 ? <path key={i} d={`M${x} ${cab(x)}V${deck(x)}`} stroke="#8d4436" strokeWidth={2.6} /> : null; })}
      {[[-60, T[0]], [T[0], T[1]], [T[1], 1980]].map(([a, b], i) => <path key={i} d={pl(seq(41, (j) => { const x = lerp(a, b, j / 40), e = 0.01; return [x, cab(i === 0 ? Math.min(x, T[0] - e) : i === 2 ? Math.max(x, T[1] + e) : x)]; }), false)} stroke="#a8432f" strokeWidth={11} fill="none" />)}
      {/* panji kecil pada kabel utama */}
      {seq(29, (i) => { const x = T[0] + 24 + i * 29.8, y = cab(x) + 4, f = 7 * wave(t, 3, i * 0.13); return <path key={i} d={`M${x} ${y}h21L${x + 10 + f} ${y + 30}Z`} fill={['#f3c14e', '#3f8a8c', '#fbf3e4', '#d8573c'][i % 4]} />; })}
      <path d={`${pl(seq(50, (i) => [i * 40 - 20, deck(i * 40 - 20)]), false)}V660${seq(50, (i) => `L${1940 - i * 40} ${deck(1940 - i * 40) + 40}`).join('')}Z`} fill="#7c3a2f" />
      <path d={pl(seq(50, (i) => [i * 40 - 20, deck(i * 40 - 20)]), false)} stroke="#4a5560" strokeWidth={17} fill="none" /><path d={pl(seq(50, (i) => [i * 40 - 20, deck(i * 40 - 20) - 2]), false)} stroke="#f7ead2" strokeWidth={4} strokeDasharray="26 20" strokeDashoffset={-46 * 4 * t} fill="none" />
      {seq(33, (i) => { const x = i * 61 - 10, y = deck(x) - 8; return <path key={i} d={`M${x - 7} ${y}L${x} ${y - 24}L${x + 7} ${y}Z`} fill="#ef7f3c" />; })}
      {seq(5, (i) => { const x = 160 + i * 400, y = deck(x) - 6, b = 4 * wave(t, 2, i / 5); return <g key={i}><path d={`M${x} ${y}V${y - 84}Q${x + 3} ${y - 90} ${x + b} ${y - 100}`} stroke="#4b3a36" strokeWidth={4} fill="none" /><ellipse cx={x + b} cy={y - 124} rx={21} ry={26} fill={i % 2 ? '#f3c14e' : '#3f8a8c'} /><ellipse cx={x + b - 7} cy={y - 133} rx={6} ry={9} fill="#fff" opacity={0.6} /></g>; })}
    </Sv>
  );
};
