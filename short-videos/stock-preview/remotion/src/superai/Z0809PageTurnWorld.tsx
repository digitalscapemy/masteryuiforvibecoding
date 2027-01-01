// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Lengkung licin melalui titik (Catmull-Rom). */
const sm = (P: number[][], z = false) => { const n = P.length, g = (i: number) => (z ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]); let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const LY = (k) => rg(5, (i) => { const r = mulberry32(k * 50 + i + 3), b = 470 + i * 118, P = rg(13, (j) => [j * 170 - 60, b + (r() - 0.5) * (k ? 200 - i * 26 : 110)]); return k ? pl([...P, [2100, 1200], [-100, 1200]]) : sm(P) + 'L2100 1200L-100 1200Z'; }), L = [LY(0), LY(1)], r0 = mulberry32(2), ST = rg(70, () => [r0() * 1920, r0() * 620, 1.5 + r0() * 3]);
const C = [['#f6b999', '#ee9a86', '#d77b7f', '#a95f7b', '#6f4467'], ['#3b3f8f', '#343281', '#4a2f8a', '#2b2468', '#181743']];
const World = ({k, t}) => <g><rect width={W} height={H} fill={`url(#k${k})`} />
  {k ? <g>{ST.map((s, i) => <circle key={i} cx={s[0]} cy={s[1]} r={s[2]} fill="#fff" opacity={0.55 + 0.45 * wave(t, 1 + (i % 3), i * 0.17)} />)}<circle cx={1450} cy={300} r={150} fill="#000" opacity={0.25} transform="translate(12 16)" /><circle cx={1450} cy={300} r={150} fill="#f08bb0" /><path d="M1310 260q140 50 284-20M1302 320q150 60 296-8M1330 384q120 30 244-20" stroke="#c65c92" strokeWidth={16} fill="none" /><ellipse cx={1450} cy={300} rx={250} ry={48} fill="none" stroke="#ffd98a" strokeWidth={16} transform="rotate(-16 1450 300)" strokeDasharray="660 300" strokeDashoffset={-92} /><circle cx={980} cy={190} r={50} fill="#7fe0d2" /></g>
    : <g>{rg(4, (i) => <circle key={i} cx={1380} cy={430} r={380 - i * 80} fill="#fff3d6" opacity={0.28} />)}<circle cx={1380} cy={430} r={120} fill="#fff6df" />{rg(3, (i) => <g key={i} transform={`translate(${700 + i * 400 + 30 * wave(t, 1, i * 0.3)} ${190 + i * 62})`}><path d="M-90 20a34 34 0 0 1 20-60a50 50 0 0 1 92-8a36 36 0 0 1 60 68Z" fill="#c97a72" opacity={0.35} transform="translate(8 12)" /><path d="M-90 20a34 34 0 0 1 20-60a50 50 0 0 1 92-8a36 36 0 0 1 60 68Z" fill="#fffaf0" /></g>)}</g>}
  {L[k].map((d, i) => <g key={i}><path d={d} fill="#1a0e33" opacity={0.25} transform="translate(0 -13)" /><path d={d} fill={C[k][i]} />
    {k ? rg(4, (j) => { const x = 260 + j * 480 + i * 97, y = 560 + i * 118, h = 90 + ((i * 3 + j * 5) % 5) * 22; return i > 1 && <g key={j} transform={`translate(${x % 1900} ${y})`}><path d={`M-24 60L-30 ${-h * 0.6}L0 ${-h}L0 60Z`} fill="#7fe8e0" /><path d={`M0 ${-h}L26 ${-h * 0.5}L22 60H0Z`} fill="#3aa5c4" /></g>; }) : rg(5, (j) => { const x = (140 + j * 410 + i * 133) % 1920, y = 560 + i * 118; return i > 1 && <g key={j} transform={`translate(${x} ${y})`}><rect x={-5} y={-20} width={10} height={80} fill="#4b2c48" /><ellipse cy={-50} rx={32} ry={54} fill={['#e46a5e', '#c64f66', '#8c3f68'][i - 2]} /></g>; })}</g>)}</g>;
/** halaman landskap diselak mendedahkan dunia lain: halaman melengkung diselak. */
export const Z0809PageTurnWorld: React.FC = () => {
  const t = useT();
  const q = fr(t + 0.27) * 2, k = Math.floor(q), e = ss(0.22, 0.9, q - k), A = k % 2, B = 1 - A, f = lp(2260, -520, e), tl = 150 * Math.sin(Math.PI * e), w = cl((2260 - f) * 0.36, 0, 420), fx = (y) => f + tl * (0.5 - y / H) * 2;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="k0" s={[[0, '#f9cfa8'], [0.6, '#fde7c5']]} /><LG id="k1" s={[[0, '#10113a'], [0.7, '#46358f']]} /><clipPath id="c"><path d={`M-10 0H${fx(0)}L${fx(H)} ${H}H-10Z`} /></clipPath><LG id="fl" u={[f - w, 0, f, 0]} s={[[0, '#fdf6e8'], [0.45, '#fff'], [0.8, '#d9c8b4'], [1, '#8f7a72']]} /><LG id="sd" u={[f, 0, f + 200, 0]} s={[[0, '#08061c', 0.6], [1, '#08061c', 0]]} /><LG id="s2" u={[f - w - 110, 0, f - w, 0]} s={[[0, '#08061c', 0], [1, '#08061c', 0.42]]} /></defs>
        <World k={B} t={t} />
        {e > 0 && e < 1 && <path d={`M${fx(0)} 0H${fx(0) + 200}L${fx(H) + 200} ${H}H${fx(H)}Z`} fill="url(#sd)" />}
        <g clipPath="url(#c)"><World k={A} t={t} />{e > 0 && e < 1 && <path d={`M${fx(0) - w - 110} 0H${fx(0) - w}L${fx(H) - w} ${H}H${fx(H) - w - 110}Z`} fill="url(#s2)" />}</g>
        {e > 0 && e < 1 && <path d={`M${fx(0)} 0L${fx(H)} ${H}L${fx(H) - w * 0.9} ${H}Q${f - w * 1.1} 540 ${fx(0) - w * 0.9} 0Z`} fill="url(#fl)" />}
      </svg>
    </AbsoluteFill>
  );
};
