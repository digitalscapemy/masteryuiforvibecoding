import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;

/** gula pudina bulat sebagai gear | gear pudina saling memutar | mesin abstrak | depan | grafik geometri | merah, putih, mint | kiri */
export const X0220PeppermintGears: React.FC = () => {
  const t = useT();
  const m = 15, gr = (x: number, y: number, n: number, dir: number, off: number, c: string) => { const r = n * m * 0.5, a = (dir * 360 * t * 24) / n + off, ro = r + 16, ri = r - 15, w = TAU / n; const pts = N(n).flatMap((i) => [[ri, -0.5], [ri, -0.26], [ro, -0.14], [ro, 0.14], [ri, 0.26]].map(([q, k]) => [q * Math.cos((i + k) * w), q * Math.sin((i + k) * w)])); const k = Math.round(n / 4) * 2, R0 = ri - 16;
    return <g key={`${x}${y}`} transform={`translate(${x} ${y})`}><g transform={`translate(12 16) ${rot(a)}`}><path d={P(pts)} fill="#1c6b5c" opacity={0.3} /></g><g transform={rot(a)}><path d={P(pts)} fill={c} /><circle r={R0} fill="#fff" />{N(k / 2).map((i) => { const b = (i * 2 * TAU) / k, e = b + TAU / k, tw = 0.55; return <path key={i} d={`M0 0Q${R0 * 0.55 * Math.cos(b - tw)} ${R0 * 0.55 * Math.sin(b - tw)} ${R0 * Math.cos(b)} ${R0 * Math.sin(b)}A${R0} ${R0} 0 0 1 ${R0 * Math.cos(e)} ${R0 * Math.sin(e)}Q${R0 * 0.55 * Math.cos(e - tw)} ${R0 * 0.55 * Math.sin(e - tw)} 0 0Z`} fill={c} />; })}<circle r={R0 * 0.2} fill="#fff" /><circle r={R0 * 0.09} fill={c} /></g><path d={`M${-R0 * 0.72} ${-R0 * 0.3}A${R0 * 0.78} ${R0 * 0.78} 0 0 1 ${-R0 * 0.1} ${-R0 * 0.77}`} stroke="#fff" strokeWidth={R0 * 0.09} opacity={0.75} fill="none" strokeLinecap="round" /></g>; };
  const nx = (x: number, y: number, n1: number, n2: number, deg: number) => { const d = (n1 + n2) * m * 0.5 + 2, a = (deg * Math.PI) / 180; return [x + d * Math.cos(a), y + d * Math.sin(a)]; };
  const ph = (n1: number, o1: number, n2: number, deg: number) => { const g = (((deg - o1) * n1) / 360); return deg + 180 + ((g - 0.5) * 360) / n2 * 1; };
  const A = [1290, 560], nA = 32, B = nx(A[0], A[1], nA, 16, -38), C = nx(A[0], A[1], nA, 24, 52), D = nx(A[0], A[1], nA, 16, 168), E = nx(B[0], B[1], 16, 24, 200), F = nx(C[0], C[1], 24, 16, 172), K = nx(B[0], B[1], 16, 16, 40);
  const oB = ph(nA, 0, 16, -38), oC = ph(nA, 0, 24, 52), oD = ph(nA, 0, 16, 168), oF = ph(24, oC, 16, 172), oK = ph(16, oB, 16, 40);
  return <Sv bg="#a9e6d3"><defs><R id="b" x={0.67} y={0.5} r={0.75} s="0 #d3f7ea, .6 #a6e4d1, 1 #78cbb4" /></defs><rect width={W} height={H} fill="url(#b)" />{N(20).map((i) => N(11).map((j) => <circle key={`${i}${j}`} cx={i * 100 + (j % 2) * 50} cy={j * 100 + 40} r={5} fill="#fff" opacity={0.35} />))}
    {gr(A[0], A[1], nA, 1, 0, '#e0293b')}{gr(B[0], B[1], 16, -1, oB, '#17937a')}{gr(C[0], C[1], 24, -1, oC, '#e0293b')}{gr(D[0], D[1], 16, -1, oD, '#17937a')}{gr(F[0], F[1], 16, 1, oF, '#e0293b')}{gr(K[0], K[1], 16, 1, oK, '#e0293b')}
  </Sv>;
};
