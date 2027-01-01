import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** jubin letupan garis berselang: letupan buka bergilir. */
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const B = (k: number, n: number, c: string, w: number) => rep(n, (i) => { const a = (i / n) * 360, L = i % 2 ? 0.72 : 1, r0 = 24 + 120 * ss(0.25, 1, k) * L, r1 = 24 + 122 * ss(0, 0.62, k) * L; return <g key={i} transform={`rotate(${a})`}>{r1 - r0 > 1 && <path d={`M0 ${-r0}V${-r1}`} stroke={c} strokeWidth={w} strokeLinecap="round" />}<circle cy={-r1 - 10} r={4.4 * ss(0.1, 0.3, k) * (1 - ss(0.75, 1, k))} fill={c} /></g>; });

export const N0991LineFireworkTiles: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#fff4e4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect {...R(W, H)} fill="#fff4e4" />
{rep(7 * 5, (i) => { const gx = i % 7, gy = Math.floor(i / 7), x = gx * 320, y = gy * 270, o = (gx + gy) % 2; return <g key={i} transform={`translate(${x} ${y})`}><rect x={-160} y={-135} width={320} height={270} fill={o ? '#fff4e4' : '#ffe9d3'} /><circle r={9 + 3 * wave(t, 2, gx * 0.1)} fill={o ? '#21496b' : '#ef4f45'} />{B(md(t * 2 - (gx * 3 + gy * 5) * 0.0715), o ? 16 : 20, o ? '#21496b' : '#ef4f45', o ? 5 : 6)}<g transform="translate(160 135)"><path d="M0 -13L3 -3L13 0L3 3L0 13L-3 3L-13 0L-3 -3Z" fill="#f3a93b" transform={`scale(${1 + 0.5 * wave(t, 2, i * 0.17)})`} /></g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
