// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const COL = ['#4b2d1f', '#5d3a24', '#724a29', '#8a5f2c', '#9c7a2f', '#9a9136', '#8fa243', '#b5b04a', '#e0a63c', '#ef7f34', '#f4623a'];
/** pokok daripada segi empat Pythagoras: bergoyang, sudut berubah. */
export const Z0830PythagorasTree: React.FC = () => {
  const t = useT();
  const D = COL.map(() => ''), lit = [], rec = (x, y, s, a, d, b) => { const ux = Math.cos(a), uy = Math.sin(a), vx = uy, vy = -ux, A = [x, y], B = [x + ux * s, y + uy * s], C = [B[0] + vx * s, B[1] + vy * s], E = [x + vx * s, y + vy * s]; D[d] += pl([A, B, C, E]); if (d < 5 || (d > 6 && b % 5 === 0)) lit.push([(A[0] + C[0]) / 2, (A[1] + C[1]) / 2, s, d, b]); if (d >= 10) return; const th = 0.74 + 0.075 * wave(t, 1, d * 0.05) + 0.03 * wave(t, 2, d * 0.09 + b * 0.01) + (d % 2 ? 0.1 : -0.06), l = s * Math.cos(th), q = s * Math.sin(th), a1 = a - th; rec(E[0], E[1], l, a1, d + 1, b * 2); const ap = [E[0] + l * Math.cos(a1), E[1] + l * Math.sin(a1)]; rec(ap[0], ap[1], q, a1 + Math.PI / 2, d + 1, b * 2 + 1); };
  rec(560, 905, 152, 0.0 + 0.012 * wave(t, 1), 0, 1);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#f3e3bd" /><circle cx={640} cy={420} r={400} fill="#f8cf7a" /><circle cx={640} cy={420} r={300} fill="#fbdc97" />
        {[[1500, 210, 1], [1180, 120, 0.7]].map(([x, y, s], i) => <path key={i} d={`M${x + 40 * wave(t, 1, i * 0.4)} ${y}h${220 * s}a${26 * s} ${26 * s} 0 0 1 0 ${52 * s}h${-220 * s}a${26 * s} ${26 * s} 0 0 1 0 ${-52 * s}Z`} fill="#fff8e2" />)}
        <path d="M0 860Q520 760 980 880T1920 820V1080H0Z" fill="#a9ab55" /><path d="M0 940Q560 850 1040 930T1920 920V1080H0Z" fill="#7b8a3f" /><path d="M0 1000Q700 930 1920 1010V1080H0Z" fill="#56662f" />
        <path d="M560 905L712 905L1180 1010L980 1030Z" fill="#33401d" opacity={0.35} />
        {D.map((d, i) => <path key={i} d={d} fill={COL[i]} stroke="#f3e3bd" strokeWidth={i < 4 ? 3 : i < 7 ? 1.5 : 0.8} />)}
        {lit.map(([x, y, s, d, b], i) => { const k = Math.exp(-(((fr(t * 2 - d / 11 + 0.5) - 0.5) / 0.07) ** 2)); return k > 0.03 && <circle key={i} cx={x} cy={y} r={Math.max(4, s * 0.27)} fill="#fff6c9" opacity={k} />; })}
        {rg(14, (i) => { const k = fr(t + hs(i, 2)), x = 300 + hs(i, 4) * 760 + 220 * k + 40 * Math.sin(TAU * (k * 2 + hs(i, 7))); return <rect key={i} x={-9} y={-9} width={18} height={18} fill={COL[8 + (i % 3)]} transform={`translate(${x} ${330 + k * 620}) rotate(${k * 720})`} opacity={Math.min(1, k * 6, (1 - k) * 6)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
