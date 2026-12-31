import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Dinding jubin: corak kod petak abstrak terbalik gelombang demi gelombang menjadi mata kail. */
const S = 60, C = 32, R = 18;
const HOOK = ['..........XXX.', '.........X...X', '.........X...X', '..........XXX.', '...........X..', '...........X..', '...........X..', '...........X..', '...X.......X..', '...XX......X..', '...XXX.....X..', '...XXXX....X..', '...X.......X..', '...XX.....XX..', '....XX...XX...', '.....XXXXX....'];
const r0 = mulberry32(109);
const eye = (x: number, y: number, ox: number, oy: number) => { const a = Math.max(Math.abs(x - ox - 3), Math.abs(y - oy - 3)); return a > 3.5 ? null : a === 2 ? 0 : 1; };
const CELLS = Array.from({length: C * R}, (_, i) => {
  const x = i % C, y = Math.floor(i / C), qx = x - 2, qy = y - 1;
  const inside = qx >= 0 && qx < 16 && qy >= 0 && qy < 16;
  let a = inside ? (r0() > 0.5 ? 1 : 0) : 0; r0();
  if (inside) { for (const [ox, oy] of [[0, 0], [9, 0], [0, 9]]) { const e = eye(qx, qy, ox, oy); if (e !== null) a = e; else if (qx >= ox - 1 && qx <= ox + 7 && qy >= oy - 1 && qy <= oy + 7) a = 0; } }
  const b = inside && HOOK[qy]?.[qx - 1] === 'X' ? 2 : 0;
  return {x, y, a, b, inside, j: r0()};
});
const COL = [['#f4ead6', '#d9c8a6', '#fffaf0'], ['#23262f', '#0d0f15', '#4a5060'], ['#e63b2e', '#a01f18', '#ff8a78']];

export const Y109CodeTiles: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#8f7f62'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff6dd" stopOpacity=".3" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#2a1c10" stopOpacity=".42" /></linearGradient>
        </defs>
        {CELLS.map((c, i) => {
          const d = (c.x + c.y) / (C + R) * 0.22 + c.j * 0.03;
          const p = (((t - 0.12 - d) % 1) + 1) % 1, q = (((t - 0.62 - d) % 1) + 1) % 1, D = 0.07;
          const flipping = p < D ? p / D : q < D ? q / D : -1;
          const showB = p < q; // selepas flip pertama papar B
          const st = flipping < 0 ? (showB ? c.b : c.a) : flipping < 0.5 ? (p < D ? c.a : c.b) : p < D ? c.b : c.a;
          const sy = flipping < 0 ? 1 : Math.max(0.05, Math.abs(Math.cos(Math.PI * flipping))), dark = 1 - sy;
          const k = COL[st], X = c.x * S, Y = c.y * S;
          return (
            <g key={i} transform={`translate(${X + S / 2} ${Y + S / 2}) scale(1 ${sy.toFixed(3)})`}>
              <rect x={-27} y={-27} width={54} height={54} rx={7} fill={k[1]} /><rect x={-27} y={-27} width={54} height={49} rx={7} fill={k[0]} />
              <path d="M-19 -21H17" stroke={k[2]} strokeWidth={4} strokeLinecap="round" opacity={0.9} />
              {dark > 0.03 && <rect x={-27} y={-27} width={54} height={54} rx={7} fill={flipping < 0.5 ? '#000' : '#fff'} opacity={dark * 0.42} />}
            </g>
          );
        })}
        <rect width={W} height={H} fill="url(#lt)" />
      </svg>
    </AbsoluteFill>
  );
};
