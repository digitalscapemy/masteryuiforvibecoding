import React from 'react';
import {TAU, useT} from '../lib';
import {fr, pl, seq, Sv} from './P0601StartCorral';

/** Poster Swiss: lorong melengkung merah, blok bergerak ikut lorong. */
export const P0751SwissLanes: React.FC = () => {
  const t = useT(), CX = 1920, CY = 1080, R0 = 330, D = 118, N = 9, P = (d: number, a: number) => [CX + Math.cos(a) * d, CY + Math.sin(a) * d];
  const arc = (a: number, b: number, d0: number, d1: number) => pl([...seq(41, (i) => P(d1, a + ((b - a) * i) / 40)), ...seq(41, (i) => P(d0, b + ((a - b) * i) / 40))]);
  const A = Math.PI, B = 1.5 * Math.PI;
  return (
    <Sv bg="#e3120b">
      {seq(N, (i) => <path key={i} d={arc(A - 0.1, B + 0.1, R0 + i * D, R0 + i * D + 9)} fill="#fff" />)}<path d={arc(A - 0.1, B + 0.1, 0, R0)} fill="#fff" />
      {/* blok setiap lorong: panjang & arah berlainan, tempoh = suku bulatan */}
      {seq(N - 1, (i) => { const d = R0 + i * D + 9, n = 1 + (i % 2), L = 0.2 + 0.09 * ((i * 5) % 4); return seq(2, (k) => { const u = fr(t * n + k / 2 + i * 0.27), a = A - 0.75 + u * (Math.PI / 2 + 1.5), w = i % 3 === 1; return <g key={`${i}${k}`}><path d={arc(a, a + L, d, d + D - 9)} fill={w ? '#fff' : '#a80a05'} />{!w && <path d={arc(a + L, a + L + 0.022, d, d + D - 9)} fill="#fff" />}</g>; }); })}
      {seq(5, (i) => { const d = R0 + (1 + i * 1.6 | 0) * D + 9 + (D - 9) / 2, a = A - 0.3 + fr(t * 2 + i * 0.23) * (Math.PI / 2 + 0.6), [x, y] = P(d, a); return <circle key={i} cx={x} cy={y} r={(D - 9) / 2 - 15} fill="#111" />; })}
      {/* nombor tiada: petak grid Swiss di kiri atas */}
      <path d="M96 96H540V118H96Z" fill="#fff" />{seq(4, (i) => { const u = 0.5 + 0.5 * Math.sin(TAU * (t + i * 0.14)); return <path key={i} d={`M96 ${166 + i * 44}H${96 + 150 + 294 * u}V${180 + i * 44}H96Z`} fill={i === 0 ? '#111' : '#fff'} />; })}
      <path d={pl(seq(3, (i) => [150 + 54 * Math.cos(TAU * (i / 3 + t / 3 * 1)), 430 + 54 * Math.sin(TAU * (i / 3 + t / 3 * 1))]))} fill="#111" />
      {seq(3, (i) => { const o = 0.5 + 0.5 * Math.sin(TAU * (2 * t - i * 0.12)); return <path key={i} d={`M${250 + i * 62} 384l46 46l-46 46h-34l46 -46l-46 -46Z`} fill="#fff" opacity={0.35 + 0.65 * o} />; })}
    </Sv>
  );
};
