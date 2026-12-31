import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cetakan risograph: hirisan buah naga berputar, plat merah jambu dan teal bertindih tak tepat. Ruang teks kanan. */
const pol = (r: number, a: number) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
const seeds = (seed: number, n: number, R: number) => { const r = mulberry32(seed); return Array.from({length: n}, () => ({a: r() * TAU, d: Math.sqrt(r()) * R, r: 4 + r() * 4.5, q: r() * 180})); };
const SA = seeds(5, 230, 292), SB = seeds(12, 120, 190), SC = seeds(18, 64, 118);
const scales = (n: number, R: number, L: number) => Array.from({length: n}, (_, i) => {
  const a = (i / n) * TAU, w = (TAU / n) * 0.62, k = 1 + 0.18 * Math.sin(i * 2.6);
  return {body: `M${pol(R - 14, a - w)}Q${pol(R + L * 0.55 * k, a - w * 0.7)} ${pol(R + L * k, a + w * 0.7)}Q${pol(R + L * 0.35, a + w * 0.5)} ${pol(R - 14, a + w)}Z`, tip: `M${pol(R + L * 0.42 * k, a - w * 0.34)}Q${pol(R + L * 0.75 * k, a - w * 0.1)} ${pol(R + L * k, a + w * 0.7)}Q${pol(R + L * 0.5, a + w * 0.4)} ${pol(R + L * 0.36 * k, a + w * 0.18)}Z`};
});
const Slice: React.FC<{R: number; n: number; L: number; sd: typeof SA; plate: 'p' | 't' | 'y'; red?: boolean}> = ({R, n, L, sd, plate, red}) => {
  const sc = scales(n, R, L);
  if (plate === 'p') return (
    <g><path d={sc.map((s) => s.body).join('')} fill="#ff3d8b" /><circle r={R} fill="#ff3d8b" /><circle r={R - 30} fill={red ? '#ff7db2' : '#f6efe0'} />
      <circle r={R - 30} fill="url(#htp)" /><circle r={R - 30} fill="none" stroke="#ff3d8b" strokeWidth={5} strokeDasharray="26 9 60 12" /></g>
  );
  if (plate === 'y') return <g><path d={sc.map((s) => s.tip).join('')} fill="#ffd23c" /><circle r={R * 0.62} fill="url(#hty)" /></g>;
  return (
    <g><path d={sc.map((s) => s.tip).join('')} fill="#1fa39a" /><circle r={R - 6} fill="none" stroke="url(#htt)" strokeWidth={34} />
      {sd.map((s, i) => <ellipse key={i} cx={Math.cos(s.a) * s.d} cy={Math.sin(s.a) * s.d} rx={s.r} ry={s.r * 0.68} transform={`rotate(${s.q} ${Math.cos(s.a) * s.d} ${Math.sin(s.a) * s.d})`} fill="#11575c" />)}</g>
  );
};
const grain = (() => { const r = mulberry32(77); return Array.from({length: 1100}, () => [r() * W, r() * H, 0.8 + r() * 2.2, r()]); })();

export const F104DragonfruitRiso: React.FC = () => {
  const t = useT();
  const items = [{x: 640, y: 560, R: 330, n: 14, L: 120, sd: SA, d: 1, red: false}, {x: 1130, y: 880, R: 226, n: 11, L: 92, sd: SB, d: -1, red: true}, {x: 1090, y: 190, R: 150, n: 9, L: 70, sd: SC, d: 1, red: false}];
  const plate = (p: 'p' | 't' | 'y', dx: number, dy: number) => (
    <g style={{mixBlendMode: 'multiply'}} transform={`translate(${dx} ${dy})`}>
      {items.map((i, k) => <g key={k} transform={`translate(${i.x} ${i.y + wave(t, 1, k * 0.3) * 8}) rotate(${i.d * 360 * t})`}><Slice R={i.R} n={i.n} L={i.L} sd={i.sd} plate={p} red={i.red} /></g>)}
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#f6efe0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="htp" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(22)"><circle cx="6.5" cy="6.5" r="2.4" fill="#ff3d8b" opacity="0.55" /></pattern>
          <pattern id="htt" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(48)"><circle cx="5.5" cy="5.5" r="3.4" fill="#1fa39a" /></pattern>
          <pattern id="hty" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(5)"><circle cx="6" cy="6" r="3" fill="#ffd23c" opacity="0.7" /></pattern>
          <pattern id="big" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="12" cy="12" r="5" fill="#1fa39a" /></pattern>
          <linearGradient id="fd" x1="0" y1="1" x2="0.5" y2="0"><stop offset="0" stopColor="#fff" /><stop offset="0.8" stopColor="#000" /></linearGradient>
          <mask id="mk"><rect width={W} height={H} fill="url(#fd)" /></mask>
        </defs>
        <rect width={W} height={H} fill="#f6efe0" />
        <g style={{mixBlendMode: 'multiply'}}><circle cx={400} cy={760} r={560} fill="#ffd23c" opacity={0.85} /></g>
        <g mask="url(#mk)" style={{mixBlendMode: 'multiply'}}><rect width={W} height={H} fill="url(#big)" opacity={0.5} /></g>
        {items.map((i, k) => <circle key={k} cx={i.x} cy={i.y + wave(t, 1, k * 0.3) * 8} r={i.R - 26} fill="#f6efe0" />)}
        {plate('y', -6, 5)}{plate('p', 0, 0)}{plate('t', 9, -7)}
        {grain.map((g, i) => <circle key={i} cx={g[0]} cy={g[1]} r={g[2]} fill={g[3] > 0.45 ? '#f6efe0' : '#8a7f70'} opacity={g[3] > 0.45 ? 0.75 : 0.22} />)}
      </svg>
    </AbsoluteFill>
  );
};
