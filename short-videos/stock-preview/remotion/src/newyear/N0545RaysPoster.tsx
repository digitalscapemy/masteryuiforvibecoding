import React from 'react';
import {TAU, useT, wave} from '../lib';
import {ez, fr, hold, pg, row, Svg} from './N0401Kit';

/** Poster konstruktivis: 2028 condong raksasa; sinar merah/hitam memancar dan berputar dari sifar; bintang empat bucu, bulatan, palang diagonal. */
const RD = '#d8281e', BK = '#16130f', CR = '#efe2c4', G = row('G', '2028', 960, 430, 270, 430, 120);
export const N0545RaysPoster: React.FC = () => {
  const t = fr(useT() + 0.2), ox = 765, oy = 645, n = 20, rot = (360 / n) * 2 * t;
  return (
    <Svg bg={CR}>
      <defs><pattern id="g" width={110} height={110} patternUnits="userSpaceOnUse">{Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * i * 29 + i * 37) % 110} cy={(i * i * 13 + i * 61) % 110} r={0.8 + (i % 3) * 0.5} fill={i % 2 ? '#fff6df' : '#16130f'} opacity={0.35} />)}</pattern></defs>
      <rect width={1920} height={1080} fill={CR} /><g transform={`translate(${ox} ${oy}) rotate(${rot})`}>{Array.from({length: n}, (_, i) => { const a = (i * TAU) / n, b = ((i + 0.5) * TAU) / n; return <polygon key={i} points={pg([[0, 0], [1900 * Math.cos(a), 1900 * Math.sin(a)], [1900 * Math.cos(b), 1900 * Math.sin(b)]])} fill="#e8a92e" />; })}</g>
      {[0, 0.5].map((p) => { const u = fr(t * 2 + p); return <circle key={p} cx={ox} cy={oy} r={180 + 1300 * u} fill="none" stroke={BK} strokeWidth={34 * (1 - u) + 2} opacity={0.9 * (1 - ez(u, 0.5, 1))} />; })}<circle cx={ox} cy={oy} r={420 + 10 * wave(t, 2)} fill={CR} /><circle cx={ox} cy={oy} r={420 + 10 * wave(t, 2)} fill="none" stroke={BK} strokeWidth={16} />
      <g transform="rotate(-9 960 540)"><polygon points="-200,880 2200,880 2200,960 -200,960" fill={BK} />{Array.from({length: 26}, (_, i) => <rect key={i} x={-220 + i * 100 + 100 * t} y={904} width={54} height={32} fill={CR} transform={`skewX(-20)`} style={{transformOrigin: '0 920px'}} />)}<polygon points="-200,290 2200,290 2200,322 -200,322" fill={BK} />
        {G.map((g) => { const k = hold(t, g.i * 0.02, 0.06 + g.i * 0.02, 0.9, 1), y = 10 * wave(t, 2, g.i * 0.12); void k; return <g key={g.i} fill="none" strokeLinejoin="miter" transform={`translate(0 ${y})`}><path d={g.d} stroke={CR} strokeWidth={140} /><path d={g.d} stroke={BK} strokeWidth={112} transform="translate(16 16)" /><path d={g.d} stroke={CR} strokeWidth={122} /><path d={g.d} stroke={g.i % 2 ? RD : BK} strokeWidth={108} /></g>; })}</g>
      {Array.from({length: 14}, (_, i) => { const u = fr(t + i * 0.3719), a = (i * TAU) / 14 + 0.2, R = 250 + 1150 * u, x = ox + R * Math.cos(a), y = oy + R * 0.9 * Math.sin(a), s = 0.25 + 1.25 * u, o = Math.min(1, u * 8) * Math.min(1, (1 - u) * 6); return <g key={i} transform={`translate(${x} ${y}) rotate(${180 * u + i * 30}) scale(${s})`} opacity={o}><path d="M0 -52L12 -12L52 0L12 12L0 52L-12 12L-52 0L-12 -12Z" fill={i % 3 ? BK : CR} stroke={i % 3 ? CR : BK} strokeWidth={7} strokeLinejoin="round" /></g>; })}
      <rect width={1920} height={1080} fill="url(#g)" /><rect x={18} y={18} width={1884} height={1044} fill="none" stroke={CR} strokeWidth={36} /><rect x={40} y={40} width={1840} height={1000} fill="none" stroke={BK} strokeWidth={8} />
    </Svg>
  );
};
