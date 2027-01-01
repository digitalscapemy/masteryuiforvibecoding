import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** jejambat berjalin seperti simpul dengan titik kenderaan | aliran */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const LP = (k: number) => N(241).map((i) => { const a = (i / 240) * TAU, r = 1; return k === 0 ? [960 + Math.sin(a) * 620 + Math.sin(a * 2) * 210 * r, 540 + Math.cos(a) * 190 - Math.cos(a * 2) * 250] : [960 + Math.cos(a) * 720, 540 + Math.sin(a) * 300]; });
const A = LP(0), B = LP(1);
const S0: React.FC = () => {
  const t = useT();
const K = '#1c1c1c', road = (P: number[][], c: string, w = 62) => <><path d={pl(P, false)} stroke={K} strokeWidth={w + 16} fill="none" /><path d={pl(P, false)} stroke={c} strokeWidth={w} fill="none" /><path d={pl(P, false)} stroke="#f6efdc" strokeWidth={4} fill="none" strokeDasharray="22 18" /></>;
const dots = (P: number[][], n: number, v: number, o: number, c: string[], lo = -1, hi = 999) => N(n).map((i) => { const s = mod(i / n + v * t) * 240, j = Math.floor(s), p = P[j], q = P[(j + 1) % 241], f = s - j, dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1; if (s < lo || s > hi) return null; return <circle key={i} cx={p[0] + dx * f - dy / L * o} cy={p[1] + dy * f + dx / L * o} r={11} fill={c[i % c.length]} stroke={K} strokeWidth={4} />; });
const segs = (P: number[][], c: string, n: number, D: (lo: number, hi: number) => React.ReactNode, pick: number) => N(n).filter((i) => i % 2 === pick).map((i) => { const a = Math.floor(i * 240 / n), b = Math.floor((i + 1) * 240 / n); return <g key={i}>{road(P.slice(a, b + 1), c)}{D(a, b)}</g>; });
const CA = ['#f6efdc', '#f0b429', '#1c1c1c'], CB = ['#f6efdc', '#d93a2b', '#2a6fc9'];
const dA = (lo?: number, hi?: number) => <>{dots(A, 27, 1 / 27 * 9, 15, CA, lo, hi)}{dots(A, 24, -1 / 24 * 8, -15, CA, lo, hi)}</>, dB = (lo?: number, hi?: number) => <>{dots(B, 24, 1 / 24 * 9, 15, CB, lo, hi)}{dots(B, 21, -1 / 21 * 6, -15, CB, lo, hi)}</>;
return <>
  <rect width={W} height={H} fill="#f6efdc" /><circle cx={420} cy={300} r={260} fill="#f0b429" /><rect x={1240} y={560} width={430} height={430} fill="#2a6fc9" /><path d="M1180 90H1700L1440 480Z" fill="#d93a2b" /><path d="M250 980A230 230 0 0 1 710 980Z" fill={K} />
  <path d={pl(A, false)} stroke={K} strokeWidth={78} fill="none" opacity={0.16} transform="translate(14 18)" /><path d={pl(B, false)} stroke={K} strokeWidth={78} fill="none" opacity={0.16} transform="translate(14 18)" />
  {road(A, '#d93a2b')}{dA()}{road(B, '#f0b429')}{dB()}{segs(A, '#d93a2b', 12, dA, 1)}{road(B.slice(50, 71), '#f0b429')}{dB(50, 70)}{road(B.slice(168, 193), '#f0b429')}{dB(168, 192)}
  <circle cx={960} cy={540} r={40 + 7 * wave(t, 3)} fill={K} /><circle cx={960} cy={540} r={20} fill="#f0b429" /><Gr c={K} o={0.12} n={600} />
</>;
};

export const Z0667FlyoverKnot: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
