import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

import {loft, shade} from './G0020BelgianBlue';
/** Low-poly: kepala anjing Great Pyrenees di rabung bersalji, kolar merah, salji melintas. */
const WC = (u: number, a: number) => ['#ffffff', '#eef3fa', '#dbe6f3', '#f7f3ea'][Math.floor(Math.abs(Math.sin(u * 17 + a * 31)) * 3.99)];
const HEAD = [
  ...loft([[-1.5, -1.3, 0, 0.9, 0.8], [-0.9, -0.72, 0, 0.86, 0.74], [-0.42, -0.2, 0, 0.66, 0.6], [-0.1, 0.2, 0, 0.52, 0.5]], 11, WC, [0, 0, 1], (i, j) => 1 + 0.12 * Math.sin(i * 3.1 + j * 2.3)),
  ...loft([[-0.3, 0.44, 0, 0.3, 0.3], [-0.06, 0.48, 0, 0.5, 0.48], [0.3, 0.46, 0, 0.47, 0.46], [0.56, 0.34, 0, 0.32, 0.33], [0.86, 0.22, 0, 0.25, 0.25], [1.16, 0.18, 0, 0.21, 0.21], [1.26, 0.18, 0, 0.12, 0.14]], 11, WC),
  ...loft([[1.18, 0.3, 0, 0.1, 0.12], [1.31, 0.31, 0, 0.1, 0.12], [1.36, 0.28, 0, 0.04, 0.05]], 7, () => '#1f2430'),
  ...loft([[-0.52, -0.16, 0, 0.64, 0.62], [-0.36, -0.03, 0, 0.64, 0.62]], 12, () => '#d9303a'),
  ...[1, -1].flatMap((s) => [...loft([[0.02, 0.84, s * 0.36, 0.06, 0.14], [-0.02, 0.7, s * 0.54, 0.05, 0.2], [0.02, 0.42, s * 0.62, 0.05, 0.19], [0.06, 0.2, s * 0.6, 0.02, 0.06]], 6, (u) => u > 0.5 ? '#cfc4b4' : '#e6ddd0', [1, 0, 0]), ...loft([[0.6, 0.56, s * 0.22, 0.06, 0.05], [0.66, 0.56, s * 0.245, 0.055, 0.04], [0.69, 0.56, s * 0.25, 0.01, 0.01]], 7, () => '#241a16', [0, 1, 0])]),
  ...loft([[-0.02, -0.62, 0, 0.09, 0.09], [0.0, -0.78, 0, 0.13, 0.1], [0, -0.9, 0, 0.03, 0.03]], 7, () => '#f2b93a', [1, 0, 0]),
];
const SN = R(6, 170, (r) => [r() * 2300, r(), 1 + Math.floor(r() * 3), 3 + r() * 9, r()]);
export const G0106PyreneesSnow: React.FC = () => {
  const t = useT(), P = shade(HEAD, -0.52 + wave(t, 1) * 0.3, 0.1 + wave(t, 2, 0.2) * 0.05, 330, 640, 620, [-0.3, 0.75, 0.6], '#6fa5d9');
  const mt = (pts: number[][], a: string, b: string, k: number) => <g key={k}>{pts.slice(0, -1).map((p, i) => { const q = pts[i + 1], up = q[1] < p[1]; return <g key={i}><path d={`M${p}L${q}L${q[0]} 1080H${p[0]}Z`} fill={up ? a : b} /><path d={`M${p}L${q}L${(p[0] + q[0]) / 2} ${Math.max(p[1], q[1]) + 90}Z`} fill={up ? mix(a, '#ffffff', 0.35) : mix(b, '#ffffff', 0.18)} /></g>; })}</g>;
  return (
    <AbsoluteFill style={{background: '#8fc0e6'}}><Svg>
      <defs>{lg('s', [[0, '#4f93cf'], [0.7, '#bfe0f4'], [1, '#f7ecdc']])}</defs><rect width={W} height={H} fill="url(#s)" />{R(3, 20, (r, i) => { const x = r() * W, y = r() * 600, s = 100 + r() * 220; return <path key={i} d={`M${x} ${y}l${s} ${r() * 70}l${-s * 0.6} ${60 + r() * 60}z`} fill="#fff" opacity={0.06 + 0.06 * wave(t, 1, r())} />; })}
      {mt([[0, 620], [200, 420], [380, 560], [640, 260], [860, 520], [1080, 330], [1290, 560], [1520, 240], [1740, 500], [1920, 380]], '#9fc3e2', '#6f9cc6', 1)}{mt([[0, 800], [260, 640], [520, 760], [820, 600], [1120, 790], [1400, 560], [1680, 760], [1920, 620]], '#7fabd0', '#4f80ae', 2)}{mt([[0, 960], [400, 900], [800, 980], [1200, 860], [1560, 940], [1920, 840]], '#f4f9fd', '#cfe0ef', 3)}
      {R(7, 9, (r, i) => { const x = 1180 + i * 86 + r() * 30, y = 960 - r() * 40, s = 0.7 + r() * 0.7; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -190L50 -90H-50ZM0 -140L64 -30H-64ZM0 -80L80 40H-80Z" fill="#2f5f6a" /><path d="M0 -190L50 -90H0ZM0 -140L64 -30H0ZM0 -80L80 40H0Z" fill="#1f4450" /><path d="M0 -190L24 -142L-10 -150ZM-64 -30L-20 -104L-30 -44ZM-80 40L-36 -18L-40 24Z" fill="#fff" /></g>; })}
      {P.map((f, i) => <path key={i} d={f.d} fill={f.c} stroke={f.c} strokeWidth={1.4} strokeLinejoin="round" />)}
      {SN.map(([x, p, k, r, q], i) => { const u = (t * k + p) % 1, X = (((x - u * 500) % 2300) + 2300) % 2300 - 180; return <path key={i} transform={`translate(${X + wave(t, k, q) * 30} ${u * 1160 - 40}) rotate(${q * 360 + t * 360})`} d={`M0 ${-r}L${r} 0L0 ${r}L${-r} 0Z`} fill="#fff" opacity={0.9 * Math.min(1, u * 8, (1 - u) * 8)} />; })}
    </Svg></AbsoluteFill>
  );
};
