import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mod, lerp, clamp, ss, mix, rnd, arr, pts, Shuttle, LINES, rally, Svg, RG} from './bm';

const SEC = arr(6, (r) => { const n = 20 + r * 5; return arr(n, (i) => ({r, a0: (i / n) * TAU, a1: ((i + 1) / n) * TAU, p: rnd(r * 90 + i)()})); }).flat();
export const P0432SeatMapFilling: React.FC = () => {
  const t = useT(), P = (R: number, a: number) => [960 + Math.cos(a) * R * 1.5, 545 + Math.sin(a) * R * 0.94];
  const pal = ['#7af0c8', '#4fd6ff', '#b88cff', '#ff9ad5'];
  return (
    <AbsoluteFill><Svg bg="#1b1240">
      <defs><RG id="g" r={0.7} s={[[0, '#3a2580'], [1, '#150d33']]} /></defs><rect width={W} height={H} fill="url(#g)" />
      {SEC.map((s, i) => { const R0 = 252 + s.r * 49 + (s.r > 2 ? 22 : 0), R1 = R0 + 42, g = 0.014, n = 5, f = mod(s.a0 / TAU + t - s.r * 0.055), on = ss(0, 0.06, f) - ss(0.6, 0.72, f), lit = clamp(on * (s.p > 0.18 ? 1 : 0.15)); const col = pal[(s.r + Math.floor((s.a0 / TAU) * 4)) % 4]; const d = pts([...arr(n, (k) => P(R0, lerp(s.a0 + g, s.a1 - g, k / (n - 1)))), ...arr(n, (k) => P(R1, lerp(s.a1 - g, s.a0 + g, k / (n - 1))))]); const c = P((R0 + R1) / 2, (s.a0 + s.a1) / 2); return <g key={i}><path d={d} fill={mix('#3a2d6e', col, lit)} stroke={mix('#5a4a9a', col, lit)} strokeWidth={2} strokeLinejoin="round" />{lit > 0.5 && <circle cx={c[0]} cy={c[1]} r={5 * lit} fill="#1b1240" opacity={0.6} />}</g>; })}
      <g transform="translate(960 545)"><rect x={-246} y={-122} width={492} height={244} rx={18} fill="#0f0a28" /><rect x={-214} y={-98} width={428} height={196} fill="#2f9a7c" />{LINES.map((l, i) => <rect key={i} x={l[0] * 32 - 1.5} y={l[1] * 32 - 1.5} width={(l[2] - l[0]) * 32 + 3} height={(l[3] - l[1]) * 32 + 3} fill="#eafff6" />)}<path d="M0 -108V108" stroke="#fff" strokeWidth={6} strokeDasharray="7 4" /></g>
      {(() => { const r = rally(t, 6, 790, 1130, 590, 90); return <Shuttle x={r.x} y={r.y} s={0.62} rot={r.rot} spin={TAU * t} pal={{band: '#ff9ad5'}} />; })()}
      {[0, 1, 3].map((i) => { const a = TAU * (i / 4 + 0.125), q = P(640, a); return <g key={i} transform={`translate(${q[0]} ${q[1]})`}><circle r={26 + 5 * wave(t, 2, i / 4)} fill={pal[i]} opacity={0.25} /><circle r={15} fill={pal[i]} /></g>; })}
      <g transform="translate(36 40) scale(0.85)">{pal.map((c, i) => <g key={i}><rect y={i * 44} width={28} height={28} rx={7} fill={c} /><rect x={44} y={i * 44 + 8} width={120 - i * 14} height={12} rx={6} fill="#7a6ab8" /></g>)}</g>
    </Svg></AbsoluteFill>
  );
};
