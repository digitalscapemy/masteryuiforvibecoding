import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Op art: dua set gelang hitam bersilang; corak gangguan bergerak, cakera merah tenang di tengah. */
export const W465MoireRings: React.FC = () => {
  const t = useT(), P = 24, NR = 52, R = 250;
  const set = (ox: number, oy: number, sh: number) => Array.from({length: NR}, (_, i) => { const r = (i + sh) * P + 4; return <circle key={i} cx={960 + ox} cy={540 + oy} r={r} />; });
  const a = TAU * t, d = 58 + 26 * wave(t, 1, 0.25), ox = Math.cos(a) * d, oy = Math.sin(a) * d;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="r" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#ff5a45" /><stop offset="1" stopColor="#d0261c" /></radialGradient></defs>
      <rect width={W} height={H} fill="#f6efe0" />
      <g fill="none" stroke="#17151a" strokeWidth={11.5}>{set(ox, oy, t * 2 % 1)}</g>
      <g fill="none" stroke="#17151a" strokeWidth={11.5}>{set(-ox, -oy, 1 - (t * 2 % 1))}</g>
      {[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <circle key={i} cx={960} cy={540} r={R + 20 + u * 900} fill="none" stroke="#e8392c" strokeWidth={26 * Math.sin(Math.PI * u)} />; })}
      <circle cx={960} cy={540} r={R + 26} fill="#f6efe0" /><circle cx={960} cy={540} r={R + 6 * wave(t, 2)} fill="url(#r)" />
    </svg></AbsoluteFill>
  );
};
