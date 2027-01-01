// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const TS = 46, NX = 43, NY = 25, TL = rg(NX * NY, (n) => { const i = n % NX, j = Math.floor(n / NX), r = mulberry32(n + 5), q = () => (r() - 0.5) * 7, h = TS / 2 - 2.6; return {i, j, d: pl([[-h + q(), -h + q()], [h + q(), -h + q()], [h + q(), h + q()], [-h + q(), h + q()]]), a: (r() - 0.5) * 5, l: r(), g: r()}; }), PA = ['#f7f6f0', '#dfe8f2', '#a9c4e6', '#5d8fd0', '#2a5cb0', '#123a80', '#0c2558'];
/** isyarat gelombang dalam mozek seramik: gelombang melintas jubin. */
export const Z0941TesseraSignal: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#cfc8b8'], [1, '#b3aa97']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {TL.map(({i, j, d, a, l, g}, n) => { const u = i / 42, y0 = 12 + 5.4 * Math.sin(TAU * (u * 2 - t)) + 2.4 * Math.sin(TAU * (u * 5 + t + 0.2)), y1 = 12 - 4.6 * Math.sin(TAU * (u * 2 - t) + 0.9) + 1.8 * Math.sin(TAU * (u * 3 - 2 * t)), v = Math.max(Math.exp(-(((j - y0) / 1.5) ** 2)) * 1, 0.62 * Math.exp(-(((j - y1) / 1.2) ** 2)), 0.3 * (0.5 + 0.5 * Math.sin(TAU * (j / 6.25 + 0.12 * Math.sin(TAU * (u * 2 - t))))) * (Math.abs(j - 12) > 9 ? 1.6 : 0.35)), k = cl(v * 0.98 + (l - 0.5) * 0.1, 0, 0.999) * 6, c0 = Math.floor(k), col = mix(mix(PA[c0], PA[c0 + 1], ss(0.25, 0.75, k - c0)), '#ffffff', 0.1 * (g - 0.3)); return <g key={n} transform={`translate(${i * TS - 6} ${j * TS - 12}) rotate(${a})`}><path d={d} fill="#6d6452" opacity={0.5} transform="translate(2.5 3.5)" /><path d={d} fill={col} stroke={col} strokeWidth={2.6} strokeLinejoin="round" /><path d="M-15 -14Q0 -19 14 -15L12 -11Q-2 -14 -13 -9Z" fill="#fff" opacity={0.28 + 0.32 * g} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
