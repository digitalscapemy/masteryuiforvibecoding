import React from 'react';
import {clamp, f1, H, Lg, mulberry32, Rg, Svg, TAU, times, upDown, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Bingkai iluminasi: batang emas merayap dari penjuru, bergulung jadi sulur berbentuk tanduk dengan daun dan buah, kemudian bergulung semula. */
type Sc = {x: number; y: number; r: number; d: number; a: number; at: number};
const curl = (s: Sc) => 'M' + times(40, (i) => { const k = i / 39, a = s.a + s.d * k * 1.55 * TAU, q = s.r * (1 - k) ** 0.8 + 3; return `${f1(s.x + q * Math.cos(a))} ${f1(s.y + q * Math.sin(a))}`; }).join('L');
/** satu suku bingkai (kiri atas), dicermin 4 kali; koordinat dari penjuru */
const Q: Sc[] = [{x: 128, y: 128, r: 74, d: 1, a: Math.PI * 1.25, at: 0}, {x: 290, y: 96, r: 52, d: -1, a: Math.PI * 0.8, at: 0.14}, {x: 430, y: 118, r: 50, d: 1, a: Math.PI * 1.2, at: 0.27}, {x: 562, y: 98, r: 46, d: -1, a: Math.PI * 0.8, at: 0.4}, {x: 686, y: 116, r: 42, d: 1, a: Math.PI * 1.2, at: 0.52}, {x: 798, y: 100, r: 36, d: -1, a: Math.PI * 0.8, at: 0.64}, {x: 96, y: 288, r: 50, d: 1, a: Math.PI * 1.7, at: 0.16}, {x: 116, y: 416, r: 42, d: -1, a: Math.PI * 1.3, at: 0.34}];
const stemH = 'M60 60C130 34 200 150 262 142S340 60 392 66S470 160 526 142S610 58 650 72S730 150 770 134S840 76 900 82', stemV = 'M60 60C34 130 150 190 142 250S62 330 72 376S150 440 128 500';
const leaf = 'M0 0C-14 -14 -14 -40 6 -58C22 -40 18 -14 0 0Z';
export const K450HornScrollFrame: React.FC = () => {
  const t = (useT() + 0.45) % 1, u = 0.1 + 0.9 * upDown(t, 0.02, 0.42, 0.62, 0.98), r = mulberry32(5);
  const Dr: React.FC<{d: string; k: number; w: number}> = ({d, k, w}) => (k <= 0.003 ? null : <g fill="none" strokeLinecap="round"><path d={d} pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={(1 - k).toFixed(4)} transform="translate(4 6)" stroke="#021810" strokeOpacity={0.6} strokeWidth={w} /><path d={d} pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={(1 - k).toFixed(4)} stroke="#a87420" strokeWidth={w} /><path d={d} pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={(1 - k).toFixed(4)} stroke="#f4d47c" strokeWidth={w * 0.55} /><path d={d} pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={(1 - k).toFixed(4)} transform="translate(-1 -1.4)" stroke="#fff6d0" strokeWidth={w * 0.18} /></g>);
  const quarter = (n: number) => (
    <g>
      <Dr d={stemH} k={clamp(u * 1.05)} w={11} /><Dr d={stemV} k={clamp(u * 1.05)} w={11} />
      {Q.map((s, i) => { const k = clamp((u - s.at * 0.8) / 0.34), z = clamp((k - 0.45) / 0.55), p = [s.x + (s.r + 6) * Math.cos(s.a), s.y + (s.r + 6) * Math.sin(s.a)]; return <g key={i}><Dr d={curl(s)} k={k} w={10} />{[0, 1, 2].map((m) => <g key={m} transform={`translate(${f1(p[0] + (m - 1) * 16)} ${f1(p[1])}) rotate(${f1((s.a * 180) / Math.PI + 90 + (m - 1) * 46 + 5 * wave(t, 1, i * 0.13 + n * 0.2))}) scale(${f1(z * (m === 1 ? 0.8 : 0.62) * 100) / 100})`}><path d={leaf} fill={m === 1 ? '#c63d3a' : '#2f8f6a'} stroke="#f4d47c" strokeWidth={4} /></g>)}<circle cx={s.x} cy={s.y} r={f1(9 * z)} fill="#c63d3a" stroke="#f4d47c" strokeWidth={3} /></g>; })}
    </g>
  );
  return (
    <Svg bg="#07382a">
      <defs><Rg id="bg" cx={0.5} cy={0.5} r={0.75} s={[[0, '#12664c'], [0.6, '#0b4836'], [1, '#042319']]} /><pattern id="vl" width={7} height={7} patternUnits="userSpaceOnUse"><path d="M1 6L3 2M5 7L6 4" stroke="#fff" strokeOpacity={0.05} strokeWidth={1.6} /></pattern><Lg id="gl" x2={1} y2={0} s={[[0, '#fff3c0', 0], [0.5, '#fff3c0', 0.15], [1, '#fff3c0', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#vl)" />
      <rect x={26} y={26} width={W - 52} height={H - 52} fill="none" stroke="#d9a843" strokeWidth={6} /><rect x={40} y={40} width={W - 80} height={H - 80} fill="none" stroke="#d9a843" strokeWidth={2} /><rect x={198} y={198} width={W - 396} height={H - 396} fill="none" stroke="#d9a843" strokeWidth={4} />
      <rect x={212} y={212} width={W - 424} height={H - 424} fill="none" stroke="#f4d47c" strokeWidth={4} strokeDasharray="0.1 18" strokeLinecap="round" strokeDashoffset={f1(-useT() * 181)} />
      {[[0, 0, 1, 1], [W, 0, -1, 1], [0, H, 1, -1], [W, H, -1, -1]].map(([x, y, a, b], i) => <g key={i} transform={`translate(${x} ${y}) scale(${a} ${b})`}>{quarter(i)}</g>)}
      <g transform={`translate(${f1(-1200 + useT() * 4200)} 0) skewX(-22)`}><rect width={620} height={H} fill="url(#gl)" /></g>
      {times(30, (i) => { const x = r() * W, y = r() * H, s = Math.max(0, wave(t, 1 + (i % 3), r())) ** 5 * 7; return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(s * 0.6)} fill="#fff3c0" opacity={0.6} />; })}
      <Vig c="#010d08" o={0.45} />
    </Svg>
  );
};
