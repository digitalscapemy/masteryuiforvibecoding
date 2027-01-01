// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const N = 24, J = 9;
/** origami berpusar mengembang seperti layar suria: mengembang dan menguncup. */
export const Z0829OrigamiFlasher: React.FC = () => {
  const t = useT();
  const e = 0.5 - 0.5 * Math.cos(TAU * t), CX = 800, CY = 540, P = (i, j) => { const rr = 62 + j * lp(17, 48, e) + (i % 2 ? 1 : -1) * lp(13, 3, e) * (j ? 1 : 0), a = i * TAU / N + j * lp(0.5, 0.115, e) + e * 1.2; return [rr * Math.cos(a), rr * Math.sin(a)]; };
  const F = []; for (let j = J - 1; j >= 0; j--) for (let i = 0; i < N; i++) { const A = P(i, j), B = P(i + 1, j), C = P(i + 1, j + 1), D = P(i, j + 1); [[A, B, C], [A, C, D]].forEach((q, k) => { const cx = (q[0][0] + q[1][0] + q[2][0]) / 3, cy = (q[0][1] + q[1][1] + q[2][1]) / 3, l = 0.5 + 0.5 * Math.cos(Math.atan2(cy, cx) + 2.3 + (i % 2 ? 0.9 : -0.9)), sh = cl(0.5 + (i % 2 ? 0.26 : -0.22) * (1.2 - e * 0.4) + (l - 0.5) * 0.4 + (k ? 0.05 : -0.05)); F.push([pl(q), (i >> 1) % 2 === 0 ? mix('#a63c0c', '#ffb06a', sh) : mix('#0c4456', '#58b2c4', sh)]); }); }
  const rim = pl(rg(N, (i) => P(i, J)));
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[800, 480, 1300]} s={[[0, '#f8f1e4'], [1, '#dccdb2']]} /><filter id="bl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={11} /></filter></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {rg(5, (i) => <circle key={i} cx={CX} cy={CY} r={200 + i * 75} fill="none" stroke="#a98f66" strokeWidth={2} strokeDasharray="5 12" opacity={0.35} />)}
        <g transform={`translate(${CX + lp(30, 16, e)} ${CY + lp(44, 22, e)})`} filter="url(#bl)"><path d={rim} fill="#4d3518" opacity={0.38} /></g>
        <g transform={`translate(${CX} ${CY})`}>{F.map(([d, c], i) => <path key={i} d={d} fill={c} stroke={c} strokeWidth={0.8} strokeLinejoin="round" />)}<path d={rim} fill="none" stroke="#fff" strokeWidth={3} opacity={0.6} /><path d={pl(rg(N, (i) => P(i, 0)))} fill="#fff8ea" stroke="#c9ae80" strokeWidth={3} /><circle r={34} fill="#ffb02e" /><circle r={34} fill="none" stroke="#fff" strokeWidth={5} /><circle cx={-10} cy={-11} r={9} fill="#fff" opacity={0.7} /></g>
      </svg>
    </AbsoluteFill>
  );
};
