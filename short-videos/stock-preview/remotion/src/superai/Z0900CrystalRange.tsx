// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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
const RG2 = rg(4, (L) => { const r = mulberry32(L * 11 + 40), T = [], b = [620, 720, 850, 1010][L], n = [7, 6, 5, 5][L]; for (let i = 0; i < n; i++) { const w = [360, 430, 560, 620][L] * (0.8 + r() * 0.5), h = [330, 330, 360, 300][L] * (0.6 + r() * 0.6) * (L > 1 ? (Math.abs((i + 0.5) / n - 0.5) * 1.3 + 0.45) : 1), x = (i + 0.5 + (r() - 0.5) * 0.4) * 1920 / n, pk = [x + (r() - 0.5) * w * 0.14, b - h], l = [x - w / 2, b + 120], q = [x + w / 2, b + 120], m = [x + (r() - 0.35) * w * 0.14, b + 120], c1 = [lp(pk[0], l[0], 0.42) , lp(pk[1], l[1], 0.38)], c2 = [lp(pk[0], q[0], 0.45), lp(pk[1], q[1], 0.42)], i1 = [lp(pk[0], m[0], 0.35) - w * 0.1, lp(pk[1], m[1], 0.4)], i2 = [lp(pk[0], m[0], 0.5) + w * 0.13, lp(pk[1], m[1], 0.5)], e = Math.floor(r() * 2); T.push([[pk, c1, i1], -0.9, 0.3, e, i], [[c1, l, i1], -0.6, 0.0, e, i], [[i1, l, m], -0.3, -0.2, e, i], [[pk, i1, i2], 0.0, 0.5, e, i], [[i1, m, i2], 0.15, -0.1, e, i], [[pk, i2, c2], 0.6, 0.4, e, i], [[i2, q, c2], 0.85, 0.1, e, i], [[i2, m, q], 0.5, -0.3, e, i]); } return T; });
const PC = [[['#b06a9a', '#ffd9e6'], ['#5f9aa0', '#d9f5ea']], [['#a8457f', '#ffb9d2'], ['#2f8a7f', '#b0f2d8']], [['#8a2a6a', '#ff94bd'], ['#12705f', '#7ff0c0']], [['#5a1a50', '#f06aa0'], ['#0a4a45', '#45d8a0']]];
/** banjaran gunung daripada hablur berfaset: cahaya subuh bergerak, kabus. */
export const Z0900CrystalRange: React.FC = () => {
  const t = useT();
  const la = -0.9 + 1.2 * (0.5 - 0.5 * Math.cos(TAU * t)), sx = lp(420, 1300, 0.5 - 0.5 * Math.cos(TAU * t)), sy = 330 - 60 * Math.sin(Math.PI * (0.5 - 0.5 * Math.cos(TAU * t)));
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="sk" s={[[0, '#5b6fc0'], [0.35, '#c98fc4'], [0.62, '#ffc2a8'], [0.8, '#ffe6c0']]} /><RG id="su" u={[sx, sy, 560]} s={[[0, '#fff7dc', 1], [0.12, '#ffe7b0', 0.8], [0.5, '#ffd0a0', 0.25], [1, '#ffd0a0', 0]]} /><LG id="ms" s={[[0, '#ffe9dc', 0], [0.5, '#ffeee4', 0.75], [1, '#ffe9dc', 0]]} /></defs>
        <rect width={W} height={H} fill="url(#sk)" /><rect width={W} height={H} fill="url(#su)" /><circle cx={sx} cy={sy} r={58} fill="#fffbea" />
        {RG2.map((T, L) => <g key={L}><rect y={[690, 800, 920, 1060][L]} width={W} height={400} fill={['#e0a6b8', '#c96f9c', '#a8457f', '#7a2460'][L]} />{T.map(([P, ax, ay, e, i], n) => { const l = cl(0.5 - ax * Math.sin(la) * 0.9 + ay * 0.3 - ax * la * 0.25 + 0.05 * wave(t, 2, hs(i, n))), C = PC[L][e], sp = l > 0.86 ? (l - 0.86) * 4 : 0; return <path key={n} d={pl(P)} fill={mix(mix(C[0], C[1], l), '#fffaf0', sp)} stroke="#fff" strokeWidth={1.4} strokeOpacity={0.35} strokeLinejoin="round" />; })}
          {T.filter((q, n) => n % 8 === 0).map((q, n) => { const k = Math.pow(0.5 + 0.5 * wave(t, 2, hs(n, L)), 12), p = q[0][0], R = 40 * k; return R > 1 && <path key={`s${n}`} d={`M${p[0]} ${p[1] - R}L${p[0] + R * 0.12} ${p[1] - R * 0.12}L${p[0] + R} ${p[1]}L${p[0] + R * 0.12} ${p[1] + R * 0.12}L${p[0]} ${p[1] + R}L${p[0] - R * 0.12} ${p[1] + R * 0.12}L${p[0] - R} ${p[1]}L${p[0] - R * 0.12} ${p[1] - R * 0.12}Z`} fill="#fff" />; })}
          {rg(4, (i) => <ellipse key={`m${i}`} cx={fr(i / 4 + L * 0.13 + t * (L % 2 ? 1 : -1)) * 3000 - 540} cy={[690, 800, 940, 1090][L]} rx={520} ry={54} fill="url(#ms)" />)}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
