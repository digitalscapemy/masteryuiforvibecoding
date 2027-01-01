import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';
import {cam, fr, lerp, pl, seq, Sv} from './P0601StartCorral';

const K = '#17130f', P = '#f3e7cf', R = '#c8392b', C = cam({y: 1.6, f: 900, cy: 690}), r = mulberry32(51);
const ST = seq(19, (i) => { const z0 = 2.6 * 1.155 ** i, z1 = 2.6 * 1.155 ** (i + 1), n = 13; return seq(n, (j) => { const a = ((j + (i % 2) * 0.5) / n) * 6.6 - 3.5, b = a + 6.6 / n, g = (b - a) * 0.09, q = (z1 - z0) * 0.09, o = () => (r() - 0.5) * 0.06; return {p: pl([C(a + g + o(), 0, z0 + q), C(b - g, 0, z0 + q + o()), C(b - g + o(), 0, z1 - q), C(a + g, 0, z1 - q + o())]), f: r()}; }); }).flat();
const HS = [0, 1, 2, 3, 4].flatMap((i) => [-1, 1].map((d) => ({d, z0: 2.3 + i * 4.3, z1: 2.3 + (i + 1) * 4.3, h: 5.4 + r() * 2.2, t: Math.floor(r() * 3), c: r() > 0.5}))).reverse();
/** Lorong batu bandar lama berhias bunting, cetakan linocut tiga warna. */
export const P0618CobbleTown: React.FC = () => {
  const t = useT();
  return (
    <Sv bg={P}>
      {seq(40, (i) => { const a = (i / 40) * 6.283 + 0.02, k = 0.5 + 0.5 * wave(t, 2, i * 0.25); return <path key={i} d={pl([[960 + Math.cos(a) * 150, 330 + Math.sin(a) * 150], [960 + Math.cos(a + 0.07) * (420 + 70 * k), 330 + Math.sin(a + 0.07) * (420 + 70 * k)], [960 + Math.cos(a - 0.03) * (420 + 70 * k), 330 + Math.sin(a - 0.03) * (420 + 70 * k)]])} fill={K} opacity={0.9} />; })}
      <circle cx={960} cy={330} r={118} fill={R} />
      {/* menara hujung lorong */}
      <path d={`M890 760V330L960 190L1030 330V760Z`} fill={K} /><path d="M905 342L960 232L1015 342" stroke={P} strokeWidth={5} fill="none" />{seq(9, (i) => <path key={i} d={`M${900 + (i % 2) * 12} ${380 + i * 32}h${50}M${966 + (i % 2) * 8} ${380 + i * 32}h44`} stroke={P} strokeWidth={4} />)}<path d="M936 470V430Q960 400 984 430V470Z" fill={R} stroke={P} strokeWidth={5} />
      <path d={`M960 190V120`} stroke={K} strokeWidth={7} /><path d={`M962 124Q990 ${116 + 9 * wave(t, 3)} 1030 ${128 + 9 * wave(t, 3, 0.2)}L1024 ${156 + 9 * wave(t, 3, 0.2)}Q990 ${146 + 9 * wave(t, 3)} 962 156Z`} fill={R} stroke={K} strokeWidth={4} />
      <path d={pl([C(-30, 0, 60), C(30, 0, 60), C(30, 0, 1.7), C(-30, 0, 1.7)])} fill={K} />
      {ST.map((s, i) => <path key={i} d={s.p} fill={s.f > 0.9 ? R : P} opacity={s.f > 0.9 ? 1 : 0.93} />)}
      {HS.map((h, i) => {
        const X = h.d * 3.3, Q = (y: number, z: number) => C(X, y, z), a = pl([Q(0, h.z0), Q(h.h, h.z0), Q(h.h, h.z1), Q(0, h.z1)]), m = (h.z0 + h.z1) / 2, win = (y: number, z: number, w = 0.75, g = 1.15) => pl([Q(y, z - w / 2), Q(y + g, z - w / 2), Q(y + g, z + w / 2), Q(y, z + w / 2)]);
        return (
          <g key={i}>
            <path d={pl([Q(h.h - 0.1, h.z0 - 0.15), C(h.d * 4.6, h.h + 2.4, m), Q(h.h - 0.1, h.z1 + 0.1)])} fill={h.c ? R : K} stroke={P} strokeWidth={4} />
            <path d={a} fill={K} stroke={P} strokeWidth={4} strokeLinejoin="round" />
            {seq(16, (k) => { const y = 0.2 + (k / 16) * (h.h - 0.4), z = lerp(h.z0, h.z1, 0.08 + fr(k * 0.37) * 0.5), A = Q(y, z), B = Q(y + 0.02, z + 0.9 + fr(k * 0.61) * 0.8); return <path key={k} d={`M${A[0]} ${A[1]}L${B[0]} ${B[1]}`} stroke={P} strokeWidth={Math.min(6, A[2] * 0.02)} opacity={0.75} strokeLinecap="round" />; })}
            {[-1, 1].flatMap((e) => [2.7, 4.3].map((y) => <g key={`${e}${y}`}><path d={win(y, m + e * 1.05)} fill={P} stroke={K} strokeWidth={6} /><path d={win(y + 0.1, m + e * 1.05 - 0.17, 0.26, 0.42)} fill={K} /><path d={win(y + 0.62, m + e * 1.05 - 0.17, 0.26, 0.42)} fill={K} /><path d={win(y + 0.1, m + e * 1.05 + 0.17, 0.26, 0.42)} fill={K} /><path d={win(y + 0.62, m + e * 1.05 + 0.17, 0.26, 0.42)} fill={K} /><path d={win(y - 0.24, m + e * 1.05, 0.95, 0.22)} fill={R} /></g>))}
            <path d={win(0, m, 0.95, 2.05)} fill={h.c ? P : R} stroke={P} strokeWidth={4} /><path d={win(0, m, 0.1, 2)} fill={K} />
          </g>);
      })}
      {/* bunting melintang */}
      {[14, 9.5, 6.3, 4.2].map((z, k) => { const n = 11, L = C(-3.3, 4.7, z), E = C(3.3, 4.7, z), sg = (u: number) => lerp(L[1], E[1], u) + L[2] * (0.75 + 0.05 * wave(t, 2, k * 0.2)) * 4 * u * (1 - u), s = L[2]; return <g key={k}><path d={pl(seq(23, (i) => [lerp(L[0], E[0], i / 22), sg(i / 22)]), false)} stroke={K} strokeWidth={Math.max(3, s * 0.03)} fill="none" />{seq(n, (i) => { const u = (i + 0.5) / n, x = lerp(L[0], E[0], u), y = sg(u), w = s * 0.2, q = s * 0.1 * wave(t, 3, i * 0.13 + k * 0.3); return <path key={i} d={`M${x - w} ${y}L${x + w} ${y}L${x + q} ${y + s * 0.55}Z`} fill={i % 2 ? R : P} stroke={K} strokeWidth={Math.max(2.5, s * 0.022)} strokeLinejoin="round" />; })}</g>; })}
      {[0, 0.34, 0.6].map((o, i) => { const u = fr(t + o), x = -80 + u * 2080, y = 130 + i * 46 + 26 * Math.sin(u * 12.57), w = wave(t, 10, o); return <path key={i} d={`M${x} ${y}q-22 ${-34 * w - 8} -58 ${-26 * w}q30 2 46 18q18 14 34 0q12 -18 44 ${-18 - 26 * w}q-34 2 -66 26Z`} fill={K} />; })}
      <rect x={14} y={14} width={W - 28} height={H - 28} fill="none" stroke={P} strokeWidth={30} /><rect x={28} y={28} width={W - 56} height={H - 56} fill="none" stroke={K} strokeWidth={6} />
    </Sv>
  );
};
