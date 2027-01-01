import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';
import {clamp, ease, fr, G, pl, seq, Sv} from './P0601StartCorral';

const r = mulberry32(19), BUGS = seq(60, () => [r(), r(), r(), Math.floor(r() * 4)]);
const TW = [{x: 210, s: 0.62, y: 640}, {x: 560, s: 0.42, y: 620}, {x: 1260, s: 0.42, y: 620}, {x: 1690, s: 1, y: 690}];
/** Menara lampu limpah menyala bergilir di atas siluet stadium. */
export const P0614FloodlightsOn: React.FC = () => {
  const t = fr(useT() + 0.55), on = (i: number) => { const a = 0.06 + i * 0.1, u = t; const k = ease((u - a) / 0.03) * (1 - ease((u - 0.86 - i * 0.015) / 0.06)); const fl = u > a && u < a + 0.07 ? 0.65 + 0.35 * Math.sign(Math.sin((u - a) * 420)) : 1; return clamp(k * fl); };
  const all = TW.reduce((s, _, i) => s + on(i), 0) / 4;
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#0a1338'], [0.5, '#31417f'], [0.63, '#8a6fa0'], [0.72, '#e39a83']]} /><G id="h" r s={[[0, '#fff', 1], [0.12, '#eaf3ff', 0.75], [0.4, '#a9c8ff', 0.25], [1, '#7fa8ff', 0]]} /><G id="bm" s={[[0, '#eaf3ff', 0.55], [1, '#bcd4ff', 0]]} /><G id="up" s={[[0, '#dfeaff', 0], [1, '#dfeaff', 0.9]]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      {seq(60, (i) => <circle key={i} cx={(i * 397) % W} cy={(i * 211) % 420} r={1 + (i % 3) * 0.6} fill="#fff" opacity={(0.4 + 0.3 * wave(t, 2, i * 0.13)) * (1 - all * 0.7)} />)}
      <ellipse cx={960} cy={760} rx={1000} ry={330} fill="url(#h)" opacity={all * 0.5} />
      {/* tribun belakang */}
      <path d="M-20 760C120 640 420 600 960 596S1800 640 1940 760V1080H-20Z" fill="#1c2450" /><path d="M-20 760C120 640 420 600 960 596S1800 640 1940 760V790C1780 690 1460 640 960 636S140 690 -20 790Z" fill="#0e1434" />
      {seq(34, (i) => { const u = i / 33, x = u * 1960 - 20, y = 596 + 164 * Math.abs(u * 2 - 1) ** 2.6; return <path key={i} d={`M${x} ${y + 2}v34`} stroke="#2c376f" strokeWidth={4} />; })}
      {seq(6, (k) => <path key={k} d={`M-20 ${812 + k * 26}C140 ${712 + k * 27} 460 ${664 + k * 29} 960 ${660 + k * 30}S1780 ${712 + k * 27} 1940 ${812 + k * 26}`} stroke={all > 0.3 ? '#5f78c4' : '#2d3a78'} strokeWidth={10} strokeDasharray="17 7" fill="none" opacity={0.55} />)}
      {/* balapan bersinar */}
      <ellipse cx={960} cy={1000} rx={1020} ry={170} fill="#101a44" /><ellipse cx={960} cy={1000} rx={1020} ry={170} fill="#b5553f" opacity={0.25 + all * 0.75} />
      {seq(5, (k) => <ellipse key={k} cx={960} cy={1000} rx={990 - k * 46} ry={162 - k * 10} fill="none" stroke="#fff" strokeWidth={3} opacity={0.18 + all * 0.6} />)}
      <ellipse cx={960} cy={1000} rx={770} ry={112} fill="#16344a" /><ellipse cx={960} cy={1000} rx={770} ry={112} fill="#3f9d6b" opacity={0.15 + all * 0.8} />
      {TW.map((w, i) => { const k = on(i), s = w.s, top = w.y - 560 * s, hw = 118 * s; return (
        <g key={i}>
          <path d={pl([[w.x - hw, top + 60 * s], [w.x + hw, top + 60 * s], [960 + 620 * (i < 2 ? 0.7 : 0.3) + 60, 1010], [960 - 620 * (i < 2 ? 0.3 : 0.7) - 60, 1010]])} fill="url(#bm)" opacity={k * 0.5} />
          <path d={`M${w.x - 20 * s} ${w.y + 120}L${w.x - 9 * s} ${top + 80 * s}H${w.x + 9 * s}L${w.x + 20 * s} ${w.y + 120}Z`} fill="#070b20" />
          {seq(9, (j) => <path key={j} d={`M${w.x - 16 * s} ${w.y + 60 - j * 58 * s}l${32 * s} ${-52 * s}`} stroke="#1b2350" strokeWidth={4 * s} />)}
          <rect x={w.x - hw} y={top - 70 * s} width={hw * 2} height={150 * s} rx={6} fill="#070b20" />
          {seq(20, (j) => { const o = clamp(k * 20 - j * 0.4); return <g key={j}><circle cx={w.x - hw + (24 + (j % 5) * 47.5) * s} cy={top + (-46 + Math.floor(j / 5) * 35) * s} r={15 * s} fill="#27305e" /><circle cx={w.x - hw + (24 + (j % 5) * 47.5) * s} cy={top + (-46 + Math.floor(j / 5) * 35) * s} r={14 * s} fill="#fbfdff" opacity={o} /></g>; })}
          <ellipse cx={w.x} cy={top + 5 * s} rx={430 * s} ry={330 * s} fill="url(#h)" opacity={k * (0.72 + 0.04 * wave(t, 6, i * 0.2))} />
        </g>); })}
      {BUGS.map(([a, b, c, j], i) => { const w = TW[j]; return <circle key={i} cx={w.x + (a - 0.5) * 300 * w.s + 40 * w.s * wave(t, 2 + (i % 3), c)} cy={w.y - 560 * w.s + (b - 0.3) * 260 * w.s + 30 * w.s * wave(t, 3, c + 0.3)} r={3 * w.s} fill="#fff" opacity={on(j) * 0.8} />; })}
      <path d={`M-20 1080V${1012}C300 ${1046} 700 1062 1940 1040V1080Z`} fill="#060919" />{seq(40, (i) => <path key={i} d={`M${i * 50} 1080v${-44 - 10 * fr(i * 0.37)}`} stroke="#060919" strokeWidth={6} />)}
    </Sv>
  );
};
