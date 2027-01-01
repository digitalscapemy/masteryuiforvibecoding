// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const DX = 160, DY = 120;
const TRI = [[-80, 60], [-40, 0], [0, -60], [20, -30], [40, 0], [60, 30], [80, 60], [40, 60], [0, 60], [-40, 60]];
const bird = (f) => [[-92, 26], [-44, 4], [-34, -66 * f], [4, -52 * f], [22, -4], [52, -6], [86, 8], [48, 18], [4, 26], [-44, 24]];
/** segi tiga bertukar menjadi burung gaya metamorfosis: jubin terlepas dan terbang. */
export const Z0804BirdTessellation: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="b" h s={[[0, '#191714'], [0.34, '#2b2723'], [0.62, '#d9cbb0'], [1, '#f3e9d4']]} /></defs>
        <rect width={W} height={H} fill="#efe4cc" />
        {[1, 0].map((up) => rg(11, (j) => rg(20, (i) => {
          const sx = ((i * DX + ((j + up) % 2) * 80 + t * 4 * DX) % (20 * DX)) - 400, m = ss(380, 1560, sx), y = j * DY - 10, ph = i * 0.25 + j * 0.21 + up * 0.5, f = lp(1, 0.25 + 0.95 * wave(t, 5, ph), ss(0.35, 0.8, m)), B = bird(f), s = up ? 1 : -1;
          const P = TRI.map((p, q) => [sx + lp(p[0], B[q][0] * 0.86, m), y + lp(p[1] * s, B[q][1] * 0.9 + (up ? -18 : 42) + 14 * wave(t, 2, ph), m)]);
          const red = ((i % 4) * 7 + j * 5 + up) % 23 === 0, col = red ? '#cf3b2e' : up ? '#1f1b18' : mix('#efe4cc', '#8d3f2c', ss(0.45, 0.9, m));
          return <g key={`${up}${i}-${j}`}><path d={pl(P)} fill={col} stroke={up ? '#1f1b18' : mix('#efe4cc', '#8d3f2c', m)} strokeWidth={m < 0.05 ? 0.8 : 0} strokeLinejoin="round" />{m > 0.4 && <circle cx={P[5][0] + 6} cy={P[5][1] + 9} r={3.4 * ss(0.4, 0.8, m)} fill={up || red ? '#efe4cc' : '#1f1b18'} />}{m > 0.3 && <path d={`M${P[1][0]} ${P[1][1] + 6}L${P[2][0] + 8} ${P[2][1] + 12}M${P[1][0] + 18} ${P[1][1] + 8}L${P[3][0] - 2} ${P[3][1] + 12}`} stroke={up ? '#efe4cc' : '#f3d9b8'} strokeWidth={2.4} opacity={0.6 * ss(0.3, 0.7, m)} />}</g>;
        })))}
      </svg>
    </AbsoluteFill>
  );
};
