import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

type Pt = {x: number; y: number; a: number; k: number; o: number; s: number};
const path = (pts: number[][], n: number, k: number, w: number, s: number, s0: number, du: number): Pt[] => { const L: number[] = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return seq(n).map((i) => { const d = ((i + 0.5) / n) * L[L.length - 1]; let j = 1; while (L[j] < d) j++; const u = (d - L[j - 1]) / (L[j] - L[j - 1]), A = pts[j - 1], B = pts[j], a = Math.atan2(B[1] - A[1], B[0] - A[0]), sd = i % 2 ? 1 : -1; return {x: A[0] + (B[0] - A[0]) * u - Math.sin(a) * w * sd, y: A[1] + (B[1] - A[1]) * u + Math.cos(a) * w * sd, a: (a * 180) / Math.PI + 90, k, o: s0 + (i / n) * du, s}; }); };
const cv = (f: (u: number) => number[]) => seq(60).map((i) => f(i / 59));
const AL = [...path(cv((u) => [-60 + u * 2040, 250 + 90 * Math.sin(u * 4)]), 30, 0, 20, 1, 0.02, 0.34), ...path(cv((u) => [330 + 150 * Math.sin(u * 3.4), 1140 - u * 1220]), 20, 1, 15, 0.95, 0.12, 0.34), ...path(cv((u) => [1980 - u * 2040, 860 + 70 * Math.sin(u * 5 + 1)]), 13, 2, 0, 1.15, 0.24, 0.3), ...path(cv((u) => [1560 + 110 * Math.sin(u * 5), -60 + u * 1200]), 30, 3, 13, 0.85, 0.3, 0.32)];
const SH = (k: number) => k === 0 ? 'M-4 20C-19 16 -17 -14 -7 -30C0 -20 -1 4 -4 20ZM4 20C19 16 17 -14 7 -30C0 -20 1 4 4 20Z' : k === 1 ? 'M0 2C15 2 21 16 15 24C8 29 -8 29 -15 24C-21 16 -15 2 0 2ZM-20 -4C-27 -6 -29 -18 -22 -21C-15 -20 -13 -7 -20 -4ZM-8 -12C-15 -16 -14 -31 -7 -32C0 -31 -1 -14 -8 -12ZM8 -12C15 -16 14 -31 7 -32C0 -31 1 -14 8 -12ZM20 -4C27 -6 29 -18 22 -21C15 -20 13 -7 20 -4Z' : k === 2 ? 'M-20 -14C-31 -18 -31 -52 -20 -58C-9 -52 -9 -18 -20 -14ZM20 -14C31 -18 31 -52 20 -58C9 -52 9 -18 20 -14ZM-7 24C-15 20 -15 4 -7 0C1 4 1 20 -7 24ZM7 58C-1 54 -1 38 7 34C15 38 15 54 7 58Z' : 'M-3 24L0 2L-21 -19L-15 -24L1 -7L0 -33H7L6 -7L23 -23L28 -17L6 3L4 24Z';
export const X0129AnimalTracks: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#f4f8fb">
      <defs><LG id="b" d c={['#ffffff', '#f1f6fa .55', '#d9e6f0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{rg(3, 30, (r, i) => <path key={i} d={`M${r() * W - 200} ${r() * H}q${160 + r() * 200} ${30 + r() * 60} ${420 + r() * 360} ${r() * 30}`} stroke={i % 2 ? '#dbe7f0' : '#ffffff'} strokeWidth={20 + r() * 50} fill="none" strokeLinecap="round" opacity={0.4} />)}{rg(4, 200, (r, i) => <circle key={i} cx={r() * W} cy={r() * H} r={1.5 + r() * 2.5} fill={i % 2 ? '#fff' : '#c3d6e4'} opacity={0.6} />)}
      {AL.map((p, i) => { const u = mod(t + 0.35), ap = ss(p.o, p.o + 0.018, u), fa = 1 - ss(0.84, 0.98, u), k = ap * fa; if (k < 0.01) return null; const q = cl((u - p.o) / 0.05); return <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a}) scale(${p.s})`}><g opacity={fa}><path d={SH(p.k)} fill="#ffffff" stroke="#ffffff" strokeWidth={9} strokeLinejoin="round" opacity={ap} /><path d={SH(p.k)} fill="#8fb0c9" opacity={k} /><path d={SH(p.k)} fill="#b9d0e0" opacity={k} transform="translate(1.6 3)" /></g>{q > 0 && q < 1 && fa > 0.99 && seq(7).map((j) => <circle key={j} cx={Math.cos(j * 0.9) * (18 + q * 40)} cy={Math.sin(j * 0.9) * (18 + q * 40)} r={5 * (1 - q)} fill="#fff" stroke="#c3d6e4" strokeWidth={1} />)}</g>; })}
      {[[110, 90, 1], [1790, 980, 1.2], [1830, 130, 0.8], [90, 960, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${i * 70 + 3 * wave(t, 1, i / 4)})`}><path d="M-90 10Q0 -20 100 6" stroke="#9db8cc" strokeWidth={9} fill="none" opacity={0.6} transform="translate(8 14)" /><path d="M-90 10Q0 -20 100 6" stroke="#6b5444" strokeWidth={7} fill="none" strokeLinecap="round" />{seq(24).map((j) => <path key={j} d={`M${-84 + j * 7.6} ${8 - 22 * Math.sin((j / 24) * 3.1) * 0.9}l15 ${j % 2 ? 27 : -27}`} stroke={j % 3 ? '#3f6f5a' : '#5f9478'} strokeWidth={4.6} strokeLinecap="round" />)}</g>)}
      {[0, 0.5].map((p, i) => { const q = mod(t + p); return <ellipse key={i} cx={q * 3200 - 640} cy={330 + i * 430} rx={460} ry={190} fill="#8fb0c9" opacity={0.12 * Math.sin(q * Math.PI)} />; })}<Snow t={t} n={60} s={6} r={[3, 7]} />
    </Svg>
  );
};
