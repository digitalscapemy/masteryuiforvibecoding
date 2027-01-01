// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const I = (x, y, z) => [520 + (x - y) * 0.866, 330 + (x + y) * 0.5 - z], NX = 11, NY = 4, G = rg(NX * NY, (n) => [n % NX, Math.floor(n / NX)]).sort((a, b) => a[0] + a[1] - b[0] - b[1]);
/** tiang-tiang meninggi secara eksponen ke titik terang: gelombang cahaya naik. */
export const Z0841ExponentialPillars: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#fff3e4'], [1, '#f2d9c3']]} /><RG id="sun" u={[1500, 170, 800]} s={[[0, '#fff8e0'], [0.12, '#ffd48a'], [0.4, '#ff9a4d', 0.4], [1, '#ff9a4d', 0]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#sun)" opacity={0.9 + 0.1 * wave(t, 2)} /><circle cx={1500} cy={170} r={78 + 5 * wave(t, 2)} fill="#fffdf4" />
        {rg(3, (i) => { const k = fr(t + i / 3); return <circle key={i} cx={1500} cy={170} r={90 + 420 * k} fill="none" stroke="#ff8a3c" strokeWidth={5} opacity={0.5 * (1 - k)} />; })}
        {G.map(([i, j], n) => { const s = 104, g = 16, x = i * s, y = j * s - 150, h0 = 15 * Math.pow(1.405, i) * (0.8 + 0.3 * hs(i, j)), h = h0 * (1 + 0.1 * wave(t, 1, -i * 0.06 + j * 0.1)) + 14, w = s - g, A = I(x, y, h), B = I(x + w, y, h), C = I(x + w, y + w, h), D = I(x, y + w, h), c0 = I(x + w, y + w, 0), d0 = I(x, y + w, 0), b0 = I(x + w, y, 0), hot = i / (NX - 1);
          const band = (k, op) => { const z0 = h * k, z1 = Math.min(h, z0 + 14 + 26 * hot); return <g opacity={op}><path d={pl([I(x + w, y, z1), I(x + w, y + w, z1), I(x + w, y + w, z0), I(x + w, y, z0)])} fill="#ff8a3c" /><path d={pl([I(x, y + w, z1), I(x + w, y + w, z1), I(x + w, y + w, z0), I(x, y + w, z0)])} fill="#ffb366" /></g>; };
          return <g key={n}><path d={pl([B, C, c0, b0])} fill={mix('#d6c3b6', '#e8b48e', hot)} /><path d={pl([D, C, c0, d0])} fill={mix('#f3e9e0', '#ffd9b5', hot)} />{rg(3, (q) => { const k = fr(t * 2 + q / 3 - i * 0.05 + j * 0.13); return <g key={q}>{band(k * 0.96, Math.sin(Math.PI * k) * (0.35 + 0.65 * hot))}</g>; })}<path d={pl([A, B, C, D])} fill={mix('#ffffff', '#ffe7c4', hot)} /><path d={pl([D, C, B], 0)} stroke="#fff" strokeWidth={3} fill="none" opacity={0.9} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
