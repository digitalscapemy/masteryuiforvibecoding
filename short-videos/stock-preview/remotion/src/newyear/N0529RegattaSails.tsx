import React from 'react';
import {TAU, useT, wave} from '../lib';
import {cl, fr, row, Svg} from './N0401Kit';

/** Poster nautika tiga warna: empat perahu layar besar bertanda 2 0 2 8, condong mengikut angin; letupan bendera jalur; laut jalur berombak; bingkai tali. */
const NV = '#12264f', RD = '#d8362f', WH = '#f7f3e8', B: [number, number, number, number][] = [[0, 300, 190, 150], [0.25, 1180, 150, 130], [0.5, 1620, 210, 150], [0.75, 720, 170, 120]];
const wv = (y: number, a: number, L: number, p: number) => { let d = `M-20 1100V${y}`; for (let x = -20; x <= 1940; x += 20) d += `L${x} ${(y + a * Math.sin(TAU * (x / L + p))).toFixed(1)}`; return d + 'V1100Z'; };
export const N0529RegattaSails: React.FC = () => {
  const t = fr(useT() + 0.07);
  const boat = (i: number) => { const x = 330 + i * 420, p = i * 0.21, y = 850 + (i % 2) * 26 + 12 * wave(t, 2, p), r = 4 + 3.5 * wave(t, 2, p + 0.2), bl = 34 + 12 * wave(t, 1, p), c = i % 2 ? RD : WH, ink = i % 2 ? WH : NV; return <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-16 20V-590" stroke={WH} strokeWidth={11} strokeLinecap="round" /><path d={`M-4 -560Q${150 + bl} -330 ${196 + bl * 0.6} -40Q90 ${-58} -4 -40Z`} fill={c} stroke={NV} strokeWidth={6} strokeLinejoin="round" /><path d={`M-4 -430Q${80 + bl * 0.5} -418 ${104 + bl * 0.7} -400M-4 -130Q${90 + bl * 0.5} -140 ${184 + bl * 0.6} -124`} stroke={ink} strokeOpacity={0.35} strokeWidth={4} fill="none" /><path d={`M-28 -540Q${-110 - bl * 0.6} -290 ${-150 - bl * 0.3} -50Q-80 -40 -28 -56Z`} fill={i % 2 ? WH : RD} stroke={NV} strokeWidth={6} strokeLinejoin="round" />{row('R', '2028'[i], 66 + bl * 0.34, -336, 82, 150, 0).map((g) => <path key={g.i} d={g.d} fill="none" stroke={ink} strokeWidth={27} strokeLinecap="round" strokeLinejoin="round" transform={`skewY(${3 * wave(t, 1, p)})`} />)}<path d={`M-16 -590Q20 ${-604 + 8 * wave(t, 5, p)} 64 ${-586 + 10 * wave(t, 5, p + 0.3)}L-16 -560Z`} fill={RD} /><path d="M-176 -20H190Q170 50 120 62H-110Q-156 50 -176 -20Z" fill={i % 2 ? WH : RD} stroke={NV} strokeWidth={6} /><path d="M-168 4H183" stroke={i % 2 ? RD : WH} strokeWidth={11} />{[-90, -30, 30, 90].map((q) => <circle key={q} cx={q} cy={30} r={7} fill={NV} />)}</g>; };
  return (
    <Svg bg={NV}>
      <rect width={1920} height={1080} fill={NV} />{Array.from({length: 48}, (_, i) => <circle key={i} cx={(i * i * 97 + i * 211) % 1920} cy={40 + ((i * i * 53 + i * 31) % 560)} r={2 + (i % 3)} fill={WH} opacity={0.5 + 0.4 * wave(t, 2, i * 0.19)} />)}
      {B.map(([s, x, y, R], k) => { const u = fr(t - s) / 0.34; if (u >= 1) return null; const e = 1 - (1 - u) ** 3; return <g key={k} transform={`translate(${x} ${y})`} opacity={1 - u ** 4}>{Array.from({length: 16}, (_, i) => <g key={i} transform={`rotate(${i * 22.5 + 11})`}>{[0.45, 0.7, 0.95].map((q, j) => <rect key={q} x={R * e * q} y={-8 * (1 - u * 0.6)} width={R * 0.17 * (1 - 0.5 * u)} height={16 * (1 - u * 0.6)} rx={3} fill={(i + j) % 2 ? RD : WH} />)}</g>)}<circle r={16 * (1 - u)} fill={WH} /></g>; })}
      <path d={wv(700, 8, 480, t)} fill="#24407c" />{[0, 2].map(boat)}<path d={wv(850, 14, 384, -t)} fill="#1b3468" />{[1, 3].map(boat)}<path d={wv(906, 17, 640, t)} fill="#3a5da6" /><path d={wv(950, 15, 480, -t)} fill={WH} /><path d={wv(966, 15, 480, -t)} fill={RD} /><path d={wv(1002, 13, 384, t)} fill={NV} />
      <rect x={26} y={26} width={1868} height={1028} rx={26} fill="none" stroke={WH} strokeWidth={16} /><rect x={26} y={26} width={1868} height={1028} rx={26} fill="none" stroke={RD} strokeWidth={16} strokeDasharray="22 22" strokeDashoffset={-44 * 3 * t} pathLength={5720} />{[[26, 26], [1894, 26], [26, 1054], [1894, 1054]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={28} fill={NV} stroke={WH} strokeWidth={9} />)}{0 * cl(0)}
    </Svg>
  );
};
