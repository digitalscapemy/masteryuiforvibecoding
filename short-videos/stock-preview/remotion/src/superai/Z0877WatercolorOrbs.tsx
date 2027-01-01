// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
/** Lengkung licin melalui titik (Catmull-Rom). */
const sm = (P: number[][], z = false) => { const n = P.length, g = (i: number) => (z ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]); let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const OB = [[620, 420, 250, 0, 0], [900, 640, 220, 1, 0.14], [420, 700, 190, 2, 0.28], [1060, 330, 170, 3, 0.42], [700, 860, 150, 1, 0.56], [300, 330, 150, 0, 0.7], [1240, 620, 140, 2, 0.84]], CC = [['#ff7fa6', '#e2487c'], ['#5b9cf2', '#2a62c4'], ['#b48af2', '#7446c8'], ['#56cfd0', '#1c8f9c']];
const edge = (s, k) => { const r = mulberry32(s * 13 + 5), f = rg(6, () => [r() * TAU, 0.5 + r()]); return (g) => sm(rg(40, (i) => { const a = i / 40 * TAU; let q = 1; f.forEach(([p, m], n) => (q += 0.02 * m * Math.sin(a * (n + 2) + p))); q += 0.018 * Math.sin(a * 11 + p0(s)) * g; return [q * Math.cos(a), q * Math.sin(a)]; }).map((p) => [p[0] * k, p[1] * k]), true); }, p0 = (s) => s * 1.7;
const ED = OB.map((_, i) => rg(6, (k) => edge(i * 6 + k, 1)(1)));
/** orb cat air mekar di atas kertas: pigmen merebak dan kering. */
export const Z0877WatercolorOrbs: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>{CC.map((c, i) => <RG key={i} id={`w${i}`} s={[[0, c[0], 0.12], [0.6, c[0], 0.3], [0.88, c[0], 0.5], [0.965, c[1], 0.72], [1, c[1], 0.4]]} />)}{CC.map((c, i) => <RG key={`b${i}`} id={`b${i}`} s={[[0, c[1], 0.5], [0.6, c[0], 0.22], [1, c[0], 0]]} />)}<RG id="pp" u={[800, 500, 1300]} s={[[0, '#fffdf8'], [1, '#f1e9db']]} /></defs>
        <rect width={W} height={H} fill="url(#pp)" />{rg(260, (i) => <path key={i} d={`M${hs(i, 1) * W} ${hs(i, 2) * H}l${6 + 12 * hs(i, 3)} ${-4 + 8 * hs(i, 4)}`} stroke={i % 2 ? '#fff' : '#d9cdb8'} strokeWidth={2.5} strokeLinecap="round" opacity={0.5} />)}
        {OB.map(([x, y, R, c, p], i) => { const u = fr(t + p), g = 1 - Math.pow(1 - cl(u / 0.45), 3), o = ss(0, 0.06, u) * (1 - ss(0.78, 1, u)), q = R * (0.25 + 0.75 * g) * (1 + 0.05 * u); return <g key={i} transform={`translate(${x} ${y})`} opacity={o}><path d={ED[i][0]} transform={`scale(${q * 1.12})`} fill={CC[c][0]} opacity={0.09} /><path d={ED[i][1]} transform={`scale(${q}) rotate(${i * 50})`} fill={`url(#w${c})`} /><path d={ED[i][2]} transform={`translate(${q * 0.12} ${q * 0.1}) scale(${q * 0.72 * ss(0.05, 0.6, u)}) rotate(${i * 90})`} fill={`url(#w${(c + 1) % 4})`} opacity={0.4} /><path d={ED[i][3]} transform={`translate(${-q * 0.3} ${q * 0.34}) scale(${q * 0.42 * ss(0.1, 0.7, u)})`} fill={`url(#b${c})`} opacity={0.9} />
          {rg(10, (k) => { const a = k * 0.63 + i, d = q * (1.15 + 0.5 * hs(i, k)); return <circle key={k} cx={d * Math.cos(a)} cy={d * Math.sin(a)} r={(3 + 9 * hs(k, i)) * ss(0.05, 0.2, u)} fill={CC[c][1]} opacity={0.35} />; })}<ellipse cx={-q * 0.36} cy={-q * 0.42} rx={q * 0.2} ry={q * 0.1} fill="#fffdf8" opacity={0.6} transform={`rotate(-38 ${-q * 0.36} ${-q * 0.42})`} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
