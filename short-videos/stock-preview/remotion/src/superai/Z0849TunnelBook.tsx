// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
/** Lengkung licin melalui titik (Catmull-Rom). */
const sm = (P: number[][], z = false) => { const n = P.length, g = (i: number) => (z ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]); let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const C = ['#2a2463', '#4a2f7c', '#7a3a8c', '#ab4788', '#d85f79', '#f0826a', '#f8ab6c', '#fccf85'];
const hole = (i) => { const n = [18, 9, 26, 12, 7, 30, 14, 20][i], R = [0.96, 0.85, 0.745, 0.645, 0.55, 0.46, 0.375, 0.3][i], r = mulberry32(i + 5), jt = rg(n, () => r()); return sm(rg(n * 4, (j) => { const a = j / (n * 4) * TAU, k = i % 3 === 0 ? Math.abs(Math.sin(a * n / 2)) * 0.1 : i % 3 === 1 ? 0.07 * Math.sin(a * n) + 0.05 * jt[Math.floor(j / 4)] : 0.12 * Math.pow(Math.abs(Math.cos(a * n / 2)), 3); return [1010 * (R + k * 0.7) * Math.cos(a), 610 * (R + k) * Math.sin(a)]; }), true); }, HO = C.map((_, i) => hole(i));
/** buku terowong kertas berlapis menuju cahaya: lapisan bergerak paralaks. */
export const Z0849TunnelBook: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="g" u={[960, 540, 420]} s={[[0, '#fffdf0'], [0.5, '#fff0bd'], [1, '#ffd98f']]} /><RG id="v" u={[960, 540, 1100]} s={[[0.55, '#120a38', 0], [1, '#120a38', 0.45]]} /></defs>
        <rect width={W} height={H} fill="url(#g)" />{rg(3, (i) => { const k = fr(t * 2 + i / 3); return <circle key={i} cx={960} cy={540} r={60 + 300 * k} fill="none" stroke="#fff" strokeWidth={10} opacity={0.5 * Math.sin(Math.PI * k)} />; })}
        {C.map((c, i) => 7 - i).map((i) => { const d = (8 - i) / 8, near = 1 - i / 7, x = 960 + 40 * (near - 0.3) * wave(t, 1), y = 540 + 26 * (near - 0.3) * wave(t, 1, 0.25), s = 1 + 0.035 * wave(t, 1, -i * 0.09), a = (i % 2 ? 1 : -1) * 4 * wave(t, 1, i * 0.12), P = (dx, dy) => `translate(${x + dx} ${y + dy}) scale(${s}) rotate(${a})`, big = 'M-1500-1300H1500V1300H-1500Z';
          return <g key={i}><path d={big + HO[i]} fillRule="evenodd" fill="#2a0f3c" opacity={0.16} transform={P(14, 24)} /><path d={big + HO[i]} fillRule="evenodd" fill="#2a0f3c" opacity={0.24} transform={P(7, 11)} /><path d={big + HO[i]} fillRule="evenodd" fill={C[i]} transform={P(0, 0)} /><path d={HO[i]} fill="none" stroke="#fff" strokeWidth={3} opacity={0.35} transform={P(0, 0)} />
            {i % 3 === 1 && rg(26, (j) => { const b = j / 26 * TAU, q = pol(0, 0, 1, b); return <circle key={j} cx={0} cy={0} r={6} fill={C[Math.max(0, i - 1)]} opacity={0.7} transform={`${P(0, 0)} translate(${q[0] * 1010 * (0.95 - i * 0.096)} ${q[1] * 610 * (1.06 - i * 0.11)})`} />; })}</g>; })}
        <rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
