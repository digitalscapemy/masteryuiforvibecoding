import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** penghantar mustahil segi tiga membawa kotak tanpa henti | kotak beredar */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);

const U = 104, HI = 330, CT = [960, 650], NR = [0, 1, 2].map((k) => [-Math.sin(k * TAU / 3), Math.cos(k * TAU / 3)]);
/** Titik daripada jarak (unit U) ke sisi i dan j segi tiga dalam. */
const Pq = (i: number, a: number, j: number, b: number) => { const A = a * U + HI / 3, B = b * U + HI / 3, [x1, y1] = NR[i], [x2, y2] = NR[j], d = x1 * y2 - y1 * x2; return [CT[0] + (A * y2 - B * y1) / d, CT[1] + (x1 * B - x2 * A) / d]; };
const S0: React.FC = () => {
  const t = useT();
const fc = (k: number) => { const a = k, b = (k + 1) % 3, c = (k + 2) % 3; return [Pq(a, 2, b, 1), Pq(a, 2, c, 1), Pq(c, 1, b, 0), Pq(c, 0, b, 0), Pq(c, 0, a, 1), Pq(a, 1, b, 2)]; };
const COL = ['#ffcf3f', '#f08a3c', '#8a5be0'], Q = [0, 1, 2].map((k) => Pq(k, 1.36, (k + 1) % 3, 1.36)), at = (u: number) => { const q = mod(u) * 3, k = Math.floor(q), f = q - k, A = Q[k], B = Q[(k + 1) % 3]; return [mix(A[0], B[0], f), mix(A[1], B[1], f)]; };
const box = (p: number[], i: number) => { const w = 40, H2 = 46, e = w * 0.996, c = ['#ff6f7d', '#ffffff', '#57d6c9'][i % 3]; return <g key={i} transform={`translate(${p[0]} ${p[1] + 22})`}><path d={`M${-e} ${-w * 0.5}L0 0L${e} ${-w * 0.5}V${-w * 0.5 - H2}L0 ${-w - H2}L${-e} ${-w * 0.5 - H2}Z`} fill={sh(c, -0.3)} stroke="#3a1f6b" strokeWidth={6} strokeLinejoin="round" /><path d={`M${-e} ${-w * 0.5}L0 0V${-H2}L${-e} ${-w * 0.5 - H2}Z`} fill={sh(c, -0.12)} /><path d={`M0 ${-H2}L${e} ${-w * 0.5 - H2}L0 ${-w - H2}L${-e} ${-w * 0.5 - H2}Z`} fill={c} stroke="#3a1f6b" strokeWidth={4} strokeLinejoin="round" /><path d={`M0 0V${-H2}`} stroke="#3a1f6b" strokeWidth={4} /></g>; };
return <>
  <Bg c={['#fff3cf', '#ffe3a6']} /><circle cx={960} cy={540} r={500} fill="#fff8e3" />{N(24).map((i) => <circle key={i} cx={960 + Math.cos(i / 24 * TAU + TAU * t / 24 * 2) * 470} cy={540 + Math.sin(i / 24 * TAU + TAU * t / 24 * 2) * 470} r={i % 2 ? 7 : 12} fill="#c9a8f5" />)}
  {[0, 1, 2].map((k) => <path key={k} d={pl(fc(k))} fill={COL[k]} stroke="#3a1f6b" strokeWidth={9} strokeLinejoin="round" />)}{N(42).map((i) => { const a = at(i / 42 + t / 7), b = at(i / 42 + t / 7 + 0.006), L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return <path key={i} d={`M${a[0] - (b[1] - a[1]) / L * 26} ${a[1] + (b[0] - a[0]) / L * 26}L${a[0] + (b[1] - a[1]) / L * 26} ${a[1] - (b[0] - a[0]) / L * 26}`} stroke="#3a1f6b" strokeWidth={6} strokeLinecap="round" opacity={0.4} />; })}
  {N(9).map((i) => at(i / 9 + t / 3)).sort((a, b) => a[1] - b[1]).map((p) => p).map((p, j) => { const i = N(9).find((q) => { const z = at(q / 9 + t / 3); return Math.abs(z[0] - p[0]) < 0.01 && Math.abs(z[1] - p[1]) < 0.01; }) ?? j; return box(p, i); })}
</>;
};

export const Z0684PenroseConveyor: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
