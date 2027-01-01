// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** jubin berputar berperingkat | gelombang selak merentas dinding jubin | dinding | depan | op art | hitam, putih, merah | penuh */
export const U0470FlipTileWave: React.FC = () => {
  const t = (useT() + 0.12) % 1;
  const NX = 16, NY = 9, S = 120;
  return (
    <AbsoluteFill style={{background: '#101012'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#101012" />
        {A(NX * NY, (i) => { const x = i % NX, y = Math.floor(i / NX), d = Math.hypot(x - 7.5, (y - 4) * 1.1) / 9.5, q = fr(t * 2 - d * 0.55), f = cl(q / 0.34), e = f * f * (3 - 2 * f), half = Math.floor(t * 2 - d * 0.55 + 10) % 2, c = Math.cos(Math.PI * e), b = ((x + y) % 2 === 0) !== (half === 0), A1 = b ? '#f3f1ea' : '#1b1b1f', B1 = b ? '#1b1b1f' : '#f3f1ea', fr0 = c > 0, w = Math.max(0.02, Math.abs(c)), dir = (x + y) % 2, face = fr0 ? B1 : A1, mid = Math.sin(Math.PI * e);
          return <g key={i} transform={`translate(${x * S + 60} ${y * S + 60})`}>{mid > 0.02 && <rect x={-60} y={-60} width={120} height={120} fill="#d92b22" />}<g transform={dir ? `scale(${w} 1)` : `scale(1 ${w})`}><rect x={-60} y={-60} width={120} height={120} fill={face} /><path d={['M-60 -60H60A120 120 0 0 1 -60 60Z', 'M60 60H-60A120 120 0 0 1 60 -60Z'][(x + y) % 2]} fill={face === '#f3f1ea' ? '#1b1b1f' : '#f3f1ea'} /><rect x={-60} y={-60} width={120} height={120} fill="#000" opacity={0.35 * mid * (fr0 ? 1 : 0.5)} /></g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
