import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

const U = 118, A = [0.866, 0.5], B = [-0.866, 0.5];
const P = (x: number, y: number, z: number): [number, number] => [860 + (x * A[0] + y * B[0]) * U, 345 + (x * A[1] + y * B[1]) * U - z];
const pt = (a: [number, number][]) => a.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ');
const ROWS = [[1, 1, 1, 1, 1, 1, 1, 1, 2], [1.5, 1, 1, 1, 1, 1, 1, 1, 1.5], [1.75, 1, 1, 2, 1, 1, 1, 1.25], [1.25, 1.25, 5, 1.25, 1.25]];
type K = {x: number; y: number; w: number; c: number};
const KEYS: K[] = [];
ROWS.forEach((row, y) => { let x = 0; row.forEach((w, i) => { KEYS.push({x, y, w, c: y === 2 && i === 3 ? 9 : i === 0 || i === row.length - 1 ? 1 : y === 3 && i === 2 ? 2 : 0}); x += w; }); });
KEYS.sort((a, b) => a.x + a.w / 2 + a.y - (b.x + b.w / 2 + b.y));
const COL: Record<number, string[]> = {0: ['#fff7f0', '#f3dccd', '#dcb9a6', '#fffdfb'], 1: ['#8fb7f2', '#6b93d8', '#4e74ba', '#a9caf8'], 2: ['#ffb59a', '#ef8f72', '#cf6d54', '#ffc6b0'], 9: ['#2fd39a', '#1fae7c', '#138560', '#52e6b2']};

/** Papan kekunci isometrik: kekunci beralun, kekunci mangga hijau ditekan berirama. */
export const Y008KeycapWave: React.FC = () => {
  const t = useT();
  const press = pulse(t, 0.25, 0.035) + pulse(t, 0.75, 0.035);
  const slab = (x0: number, x1: number, y0: number, y1: number, z: number, h: number, c: string[]) => <><polygon points={pt([P(x0, y1, z), P(x1, y1, z), P(x1, y1, z - h), P(x0, y1, z - h)])} fill={c[1]} /><polygon points={pt([P(x1, y0, z), P(x1, y1, z), P(x1, y1, z - h), P(x1, y0, z - h)])} fill={c[2]} /><polygon points={pt([P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)])} fill={c[0]} /></>;
  return (
    <AbsoluteFill style={{background: '#ffd9c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9da" /><stop offset="1" stopColor="#f9b999" /></linearGradient>
          <radialGradient id="g"><stop offset="0" stopColor="#4dffc0" stopOpacity="0.85" /><stop offset="1" stopColor="#4dffc0" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <polygon points={pt([P(-0.4, 5.4, -60), P(10.6, 5.4, -60), P(11.4, 5.9, -60), P(11.4, 0.6, -60), P(10.4, -0.4, -60)])} fill="#c97e62" opacity={0.28} />
        {slab(-0.35, 10.35, -0.35, 4.35, 8, 62, ['#3f4d77', '#2f3b61', '#222c4c'])}
        {slab(-0.15, 10.15, -0.15, 4.15, 8, 1, ['#2a3557', '#2a3557', '#2a3557'])}
        {KEYS.map((k, i) => {
          const cx = k.x + k.w / 2, sp = k.c === 9, d = Math.hypot(cx - 5.75, k.y - 2);
          const z = 62 + 24 * wave(t, 2, -(cx + k.y) / 9) + (sp ? 6 - 50 * press : 18 * pulse(t, 0.25 + d * 0.02, 0.03) + 18 * pulse(t, 0.75 + d * 0.02, 0.03)), c = COL[k.c], g = 0.05, q = 0.15;
          const x0 = k.x + g, x1 = k.x + k.w - g, y0 = k.y + g, y1 = k.y + 1 - g, X0 = k.x + q, X1 = k.x + k.w - q, Y0 = k.y + q - 0.03, Y1 = k.y + 1 - q - 0.03;
          const m = P(cx, k.y + 0.47, z);
          return (
            <g key={i} strokeLinejoin="round">
              <polygon points={pt([P(x0, y0, 10), P(x1, y0, 10), P(x1, y1, 10), P(x0, y1, 10)])} fill="#151c35" opacity={0.55} />
              <polygon points={pt([P(X0, Y1, z), P(X1, Y1, z), P(x1, y1, z - 52), P(x0, y1, z - 52)])} fill={c[1]} stroke={c[1]} strokeWidth={4} /><polygon points={pt([P(X1, Y0, z), P(X1, Y1, z), P(x1, y1, z - 52), P(x1, y0, z - 52)])} fill={c[2]} stroke={c[2]} strokeWidth={4} />
              <polygon points={pt([P(X0, Y0, z), P(X1, Y0, z), P(X1, Y1, z), P(X0, Y1, z)])} fill={c[0]} stroke={c[0]} strokeWidth={9} /><polygon points={pt([P(X0 + 0.07, Y0 + 0.07, z), P(X1 - 0.07, Y0 + 0.07, z), P(X1 - 0.07, Y1 - 0.07, z), P(X0 + 0.07, Y1 - 0.07, z)])} fill={c[3]} stroke={c[3]} strokeWidth={6} />
              {sp ? <><circle cx={m[0]} cy={m[1]} r={170} fill="url(#g)" opacity={0.25 + 0.65 * press} /><g transform={`matrix(${A[0]} ${A[1]} ${B[0]} ${B[1]} ${m[0]} ${m[1]})`}><path d="M-17 -6V-18a17 17 0 0 1 34 0V-6" fill="none" stroke="#fff" strokeWidth={8} /><rect x={-26} y={-8} width={52} height={38} rx={7} fill="#fff" /><circle cy={8} r={6} fill="#1fae7c" /><rect x={-2.5} y={8} width={5} height={12} fill="#1fae7c" /></g></>
                : k.w < 1.3 && k.c === 0 && <g transform={`matrix(${A[0]} ${A[1]} ${B[0]} ${B[1]} ${m[0]} ${m[1]})`}><circle cx={-20} cy={-20} r={5} fill="#d59d86" /><rect x={-10} y={-24} width={22} height={8} rx={4} fill="#e2b7a4" /></g>}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
