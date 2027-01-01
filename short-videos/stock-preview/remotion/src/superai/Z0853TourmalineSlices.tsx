// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
/** Lengkung licin melalui titik (Catmull-Rom). */
const sm = (P: number[][], z = false) => { const n = P.length, g = (i: number) => (z ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]); let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const SL = rg(28, (n) => { const r = mulberry32(n * 7 + 3), i = n % 7, j = Math.floor(n / 7), m = 54, a0 = r() * TAU, q = 142 + r() * 26, jt = rg(6, () => [r(), r()]); const sh = (k, w) => sm(rg(m, (s) => { const a = s / m * TAU, tri = 1 / (Math.cos(((a + a0) % (TAU / 3) + TAU / 3) % (TAU / 3) - TAU / 6) * 0.55 + 0.55), R = q * k * (tri * 0.92) * (1 + w * (0.02 * Math.sin(a * 7 + jt[0][0] * 9) + 0.014 * Math.sin(a * 13 + jt[1][0] * 9))); return [R * Math.cos(a), R * Math.sin(a)]; }), true); return {x: i * 296 + (j % 2) * 148 - 40, y: j * 292 + 102, k: [1, 0.93, 0.86, 0.8, 0.74, 0.66, 0.54, 0.4, 0.26].map((v) => sh(v, 1.5 - v * 0.6)), v: n % 3, ph: r(), cr: rg(4, () => [r() * TAU, 0.2 + r() * 0.5, r() * TAU]), q}; });
const PAL = [['#0c4a34', '#1b7d55', '#46b07c', '#9fdcae', '#f3f5dc', '#ffc4cf', '#f77f9c', '#e0446f', '#b81f52'], ['#103f4a', '#1f7077', '#4fae9e', '#b3e3c4', '#fdf3e0', '#ffb3c8', '#ee6a98', '#c93780', '#8c1f6a'], ['#2c4a14', '#5c8a2a', '#94bd55', '#d5e5a4', '#fff5e0', '#ffd0b8', '#ff9a8c', '#ec5f6c', '#c2315a']];
/** hirisan turmalin tembikai bercahaya belakang: cahaya menyapu hirisan. */
export const Z0853TourmalineSlices: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#fff8ea'], [1, '#f2e2cc']]} />{PAL.map((p, i) => <RG key={i} id={`g${i}`} s={[[0, '#fff', 0.85], [0.5, p[6], 0.3], [1, p[6], 0]]} />)}</defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {SL.map((s, n) => { const u = fr(t * 2 - (s.x + s.y * 0.6) / 2800), gl = Math.exp(-(((u - 0.5) / 0.13) ** 2)), P = PAL[s.v]; return <g key={n} transform={`translate(${s.x} ${s.y}) rotate(${7 * wave(t, 1, s.ph)})`}><path d={s.k[0]} fill="#6b4a3a" opacity={0.22} transform="translate(9 14)" /><path d={s.k[0]} fill={P[5]} opacity={0.3} transform="translate(5 8) scale(1.04)" />
          {s.k.map((d, i) => <path key={i} d={d} fill={P[i]} opacity={i ? 0.92 : 1} />)}{s.k.slice(1, 8).map((d, i) => <path key={`l${i}`} d={d} fill="none" stroke="#fff" strokeWidth={1.6} opacity={0.35} />)}
          {s.cr.map(([a, l, b], i) => { const p = pol(0, 0, s.q * 0.15, a), q = pol(p[0], p[1], s.q * l, b); return <path key={`c${i}`} d={`M${p[0]} ${p[1]}L${(p[0] + q[0]) / 2 + 6} ${(p[1] + q[1]) / 2 - 5}L${q[0]} ${q[1]}`} stroke="#fff" strokeWidth={2.4} fill="none" opacity={0.5} />; })}
          <circle r={s.q * 1.05} fill={`url(#g${s.v})`} opacity={0.18 + 0.8 * gl} /><path d={s.k[0]} fill="none" stroke="#fff" strokeWidth={4} opacity={0.3 + 0.6 * gl} /><ellipse cx={-s.q * 0.36} cy={-s.q * 0.42} rx={s.q * 0.28} ry={s.q * 0.1} fill="#fff" opacity={0.3 + 0.5 * gl} transform={`rotate(-38 ${-s.q * 0.36} ${-s.q * 0.42})`} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
