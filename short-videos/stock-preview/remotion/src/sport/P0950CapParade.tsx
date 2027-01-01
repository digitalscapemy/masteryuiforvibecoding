import React from 'react';
import {useT, wave} from '../lib';
import {arr, mod, S, sh} from './kit1720';

/** Corak berulang rata: topi kasket basikal polos tergantung berbaris, muncung terangkat berombak. */
const N = '#1f2c4f', R = '#d23b3b', CR = '#f7ecd6', B = '#7fa9c4', M = '#e6a93a';
const SET = [[CR, N, R], [R, CR, N], [N, M, CR], [B, CR, R], [M, N, CR], [CR, R, B], [N, CR, R]];
export const P0950CapParade: React.FC = () => {
  const t = useT(), DX = 320, DY = 270;
  const cap = (x: number, y: number, k: number, key: React.Key, w: number) => { const [f, s, b] = SET[k % 7], up = 0.5 - 0.5 * Math.cos(6.2832 * (t * 2 - w)), a = -26 * up * up, hop = -15 * up * up; return <g key={key} transform={`translate(${x} ${y})`}>
    <ellipse cx={4} cy={98} rx={104 - 12 * up} ry={11} fill="#101a33" opacity={0.32} /><path d="M0 -118V-96" stroke={M} strokeWidth={6} /><circle cy={-122} r={9} fill={M} />
    <g transform={`translate(0 ${hop}) rotate(${3 * wave(t, 2, -w)})`}><path d="M-98 46Q-108 -74 -6 -84Q96 -78 98 38Q2 62 -98 46Z" fill={f} /><path d="M-98 46Q-108 -74 -6 -84Q-60 -50 -54 54Q-78 52 -98 46Z" fill={sh(f, -0.13)} /><path d="M-36 -80Q-44 -20 -38 55Q-14 58 12 56Q8 -20 16 -82Q-8 -88 -36 -80Z" fill={s} /><path d="M-24 -82Q-31 -20 -26 56M5 -84Q-3 -20 0 57" stroke={b} strokeWidth={5} fill="none" /><path d="M-98 30Q2 50 98 22V40Q2 66 -98 48Z" fill={b} /><path d="M-94 39Q2 58 94 31" stroke={sh(b, 0.4)} strokeWidth={2.4} strokeDasharray="8 6" fill="none" /><circle cx={-6} cy={-85} r={8} fill={b} /><path d="M40 -66Q70 -40 76 4" stroke={sh(f, 0.35)} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
      <g transform={`translate(56 40) rotate(${a})`}><path d={`M-52 2Q0 20 44 -4Q92 ${10 + 10 * up} 106 ${36 + 4 * up}Q70 56 10 46Q-36 36 -52 2Z`} fill={sh(f, -0.2)} /><path d={`M-52 2Q0 20 44 -4Q88 ${4 + 8 * up} 102 28Q62 42 8 34Q-36 28 -52 2Z`} fill={f} /><path d="M-38 12Q10 32 92 22" stroke={s} strokeWidth={6} fill="none" /></g></g></g>; };
  return <S bg="#31466f">
    {arr(13, (i) => <rect key={i} x={i * 160 - mod(t) * 320} y={0} width={80} height={1080} fill="#2b3e64" />)}
    {arr(4, (j) => arr(9, (i) => { const dir = j % 2 ? -1 : 1, y = 130 + j * DY - 40; return cap(mod(i * DX + (j % 2) * 160 + dir * t * DX * 9, DX * 9) - 300, y + 24, i * 2 + j * 3, `${i}-${j}`, i / 3 + j * 0.25); }))}
    {arr(4, (j) => <g key={j}><path d={`M0 ${130 + j * DY - 40 - 98}H1920`} stroke={M} strokeWidth={9} /><path d={`M0 ${130 + j * DY - 40 - 101}H1920`} stroke="#ffe0a0" strokeWidth={2.5} /></g>)}
  </S>;
};
