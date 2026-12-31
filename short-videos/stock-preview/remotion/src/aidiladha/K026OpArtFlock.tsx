import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Op art: grid muka biri-biri membesar dan mengecil sebagai gelombang; papan catur melengkung menimbulkan ilusi bonjol. */
const N = 20, M = 12, K = '#0c0c0e', V = '#fbfbf7', L = '#c8ff2e';
const f = (n: number) => n.toFixed(1);
export const K026OpArtFlock: React.FC = () => {
  const t = useT();
  const B = [{x: 480 + wave(t, 1) * 210, y: 560 + wave(t, 1, 0.25) * 170, r: 520, s: 1.05}, {x: 1470 + wave(t, 1, 0.4) * 190, y: 500 + wave(t, 2, 0.1) * 130, r: 540, s: 1.1}];
  const warp = (x: number, y: number): [number, number] => { let X = x, Y = y; for (const b of B) { const dx = x - b.x, dy = y - b.y, d = Math.hypot(dx, dy) / b.r; if (d < 1.0) { const k = (1 - d * d) ** 2 * b.s; X += dx * k * 0.5; Y += dy * k * 0.5; } } return [X, Y]; };
  const cw = (W + 240) / N, chh = (H + 200) / M, P = (i: number, j: number) => warp(-120 + i * cw, -100 + j * chh);
  const cells: React.ReactNode[] = [];
  for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) {
    const a = P(i, j), b = P(i + 1, j), c = P(i + 1, j + 1), d = P(i, j + 1), odd = (i + j) % 2, fg = odd ? V : K, bg = odd ? K : V;
    const cx = (a[0] + b[0] + c[0] + d[0]) / 4, cy = (a[1] + b[1] + c[1] + d[1]) / 4, w = (Math.hypot(b[0] - a[0], b[1] - a[1]) + Math.hypot(c[0] - d[0], c[1] - d[1])) / 2, h = (Math.hypot(d[0] - a[0], d[1] - a[1]) + Math.hypot(c[0] - b[0], c[1] - b[1])) / 2, rot = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
    if (cx < -160 || cx > W + 160 || cy < -160 || cy > H + 160) continue;
    const pop = Math.max(0, wave(t, 1, -(i * 0.05 + j * 0.03))) ** 16, hi = (i * 5 + j * 7) % 13 === 0, sc = (0.84 + 0.12 * wave(t, 2, -(i + j) / 16)) / 100, bl = pop > 0.4 ? 1 - Math.min(0.9, (pop - 0.4) * 2) : 1;
    cells.push(
      <g key={i + '-' + j}>
        <path d={`M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}L${f(c[0])} ${f(c[1])}L${f(d[0])} ${f(d[1])}Z`} fill={bg} stroke={bg} strokeWidth={0.8} />
        <g transform={`translate(${f(cx)} ${f(cy)}) rotate(${f(rot + 7 * wave(t, 2, (i - j) / 11))}) scale(${(w * sc).toFixed(4)} ${(h * sc).toFixed(4)})`}>
          <path d="M-22 -34A13 13 0 0 1 0 -42A13 13 0 0 1 22 -34A13 13 0 0 1 36 -16A12 12 0 0 1 38 6A13 13 0 0 1 28 26A14 14 0 0 1 10 38A12 12 0 0 1 -10 38A14 14 0 0 1 -28 26A13 13 0 0 1 -38 6A12 12 0 0 1 -36 -16A13 13 0 0 1 -22 -34Z" fill={hi ? L : fg} />
          <path d="M-17 -12C-14 -26 14 -26 17 -12C18 6 12 30 0 32C-12 30 -18 6 -17 -12Z" fill={hi ? K : bg} /><path d="M-18 -10C-30 -16 -44 -8 -47 4C-36 8 -24 4 -18 -10ZM18 -10C30 -16 44 -8 47 4C36 8 24 4 18 -10Z" fill={hi ? K : bg} stroke={hi ? L : fg} strokeWidth={2.4} />
          <ellipse cx={-7.5} cy={-3} rx={3.6} ry={4 * bl} fill={hi ? L : fg} /><ellipse cx={7.5} cy={-3} rx={3.6} ry={4 * bl} fill={hi ? L : fg} /><path d="M-5 17L0 22L5 17M0 22V27" stroke={hi ? L : fg} strokeWidth={2.6} fill="none" strokeLinecap="round" />
        </g>
      </g>,
    );
  }
  return <AbsoluteFill style={{background: V}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{cells}</svg></AbsoluteFill>;
};
