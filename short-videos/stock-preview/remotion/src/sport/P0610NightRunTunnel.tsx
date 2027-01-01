import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {cam, clamp, fr, G, mix, pl, seq, Sv} from './P0601StartCorral';

const r = mulberry32(14), ST = seq(90, () => [r() * W, r() * 420, 0.7 + r() * 1.8, r()]);
/** Terowong gelang LED untuk larian malam: 24 gelang menghala kamera. */
export const P0610NightRunTunnel: React.FC = () => {
  const t = useT(), N = 24, GAP = 3.4, C = cam({y: 1.5, f: 760, cy: 600, x: 0});
  const off = (z: number) => Math.sin(z * 0.055 + 0.2) * (z / 26) * 1.6;
  const rings = seq(N, (i) => ({i, z: (i + 1 - fr(t * 6)) * GAP + 0.4})).reverse();
  const shape = (z: number, R: number) => seq(25, (k) => { const a = Math.PI * (1.12 - (k / 24) * 1.24); return C(off(z) + Math.cos(a) * R, 1.25 + Math.sin(a) * R * 0.98, z); });
  return (
    <Sv bg="#070312">
      <defs><G id="s" s={[[0, '#080418'], [0.55, '#2a0f4a'], [1, '#0a0618']]} /><G id="e" r s={[[0, '#ffe9ff', 0.95], [0.2, '#ff7ae0', 0.5], [1, '#7a2cff', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      {ST.map(([x, y, s, p], i) => <circle key={i} cx={x} cy={y} r={s} fill="#d9c9ff" opacity={0.3 + 0.3 * wave(t, 2, p)} />)}
      <path d={pl([...seq(30, (k) => C(off(k * 2.8 + 1) - 2.05, 0, k * 2.8 + 1)), ...seq(30, (k) => C(off((29 - k) * 2.8 + 1) + 2.05, 0, (29 - k) * 2.8 + 1))])} fill="#150b2b" />
      <ellipse cx={C(off(80), 1, 80)[0]} cy={C(0, 1.4, 80)[1]} rx={330 + 18 * wave(t, 2)} ry={300} fill="url(#e)" />
      {rings.map(({i, z}) => {
        const k = clamp(1 - z / (N * GAP)), col = mix('#ff3fb4', '#2fe6ff', 0.5 + 0.5 * Math.sin(TAU * (((i - Math.floor(t * 6)) / 12) + 0) + TAU * 0)), c2 = (((i + Math.floor(t * 6)) % 6) + 6) % 6 < 3 ? '#ff3fb4' : '#2fe6ff', s = C(0, 0, z)[2], d = pl(shape(z, 2.5), false), f = clamp((z - 0.6) / 2.4);
        void col;
        return (
          <g key={i} fill="none" opacity={k ** 0.7 * f} strokeLinecap="round">
            <path d={d} stroke={c2} strokeWidth={s * 0.34} opacity={0.1} /><path d={d} stroke={c2} strokeWidth={s * 0.2} opacity={0.2} /><path d={d} stroke={c2} strokeWidth={s * 0.085} /><path d={d} stroke="#fff" strokeWidth={s * 0.026} />
            <path d={pl([C(off(z) - 2, 0, z), C(off(z) + 2, 0, z), C(off(z + 1) + 2, 0, z + 1.1), C(off(z + 1) - 2, 0, z + 1.1)])} fill={c2} opacity={0.26} />
          </g>
        );
      })}
      {[-1, 1].map((d) => seq(26, (i) => { const z = (i + 1 - fr(t * 6)) * 3.4 + 0.5, p = C(off(z) + d * 2.05, 0.03, z), q = C(off(z + 1.4) + d * 2.05, 0.03, z + 1.4); return <path key={`${d}${i}`} d={`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`} stroke="#fff" strokeWidth={Math.max(1, p[2] * 0.05)} opacity={clamp(1 - z / 80) * clamp(z / 3)} strokeLinecap="round" />; }))}
    </Sv>
  );
};
