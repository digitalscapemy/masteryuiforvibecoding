// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const N = 22;
/** kotak cermin infiniti dengan jalur lampu: bingkai cahaya masuk ke dalam. */
export const Z0834InfinityMirror: React.FC = () => {
  const t = useT();
  const vx = 70 * wave(t, 1), vy = 34 * wave(t, 1, 0.25);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[960, 540, 1150]} s={[[0, '#150a2c'], [1, '#05030c']]} />{['#ff3fa4', '#3fa9ff'].map((c, i) => <RG key={i} id={`h${i}`} u={[960, 540, 1100]} s={[[0.35, c, 0], [0.75, c, 0.3], [1, c, 0.06]]} />)}</defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {rg(N, (i) => N - 1 - i).map((n) => { const k = n + 1 - fr(t * 4), m = n + Math.floor(t * 4 + 1e-6), z = 1 / (0.34 + k * 0.3), w = 560 * z, h = 300 * z, cx = 960 + vx * (1 - z), cy = 540 + vy * (1 - z), f = Math.pow(0.86, k) * ss(-0.05, 0.5, k), A = m % 2, c = ['#ff3fa4', '#3fa9ff'][A], ht = ['#ffd3ea', '#d6f0ff'][A], on = 0.78 + 0.22 * wave(t, 2, m / 4), R = 26 * z;
          const per = 4 * (w + h), b = {x: cx - w, y: cy - h, width: 2 * w, height: 2 * h, rx: R, fill: 'none'}; return <g key={n} opacity={f}>{[46, 28, 15].map((q, j) => <rect key={j} {...b} stroke={c} strokeWidth={q * z} opacity={[0.07, 0.13, 0.28][j] * on} />)}<rect {...b} stroke={c} strokeWidth={8 * z} opacity={on} /><rect {...b} stroke={ht} strokeWidth={3.4 * z} opacity={on} /><rect {...b} stroke="#fff" strokeWidth={5 * z} strokeLinecap="round" strokeDasharray={`${per * 0.1} ${per * 0.4}`} strokeDashoffset={-per * 0.5 * (A ? 2 : -2) * t - per * 0.06 * m * 0} />{[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, d], j) => { const z2 = 1 / (0.34 + (k + 1) * 0.3); return <path key={j} d={`M${cx + a * w * 0.97} ${cy + d * h * 0.97}L${960 + vx * (1 - z2) + a * 560 * z2} ${540 + vy * (1 - z2) + d * 300 * z2}`} stroke={c} strokeWidth={2 * z} opacity={0.25} />; })}</g>; })}
        <circle cx={960 + vx} cy={540 + vy} r={26} fill="#fff" opacity={0.3} />
      </svg>
    </AbsoluteFill>
  );
};
