import React, {useMemo} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0257JobsTears: React.FC = () => {
  const t = useT(), n = 48;
  const P = useMemo(() => { const c: number[][] = R(400).map((i) => { const a = (i / 400) * TAU; return [640 + 430 * Math.sin(a) * (1 + 0.1 * Math.cos(3 * a)), 560 + 340 * Math.sin(2 * a) * 0.92 + 40 * Math.cos(a)]; }); const L = [0]; for (let i = 1; i <= 400; i++) L.push(L[i - 1] + Math.hypot(c[i % 400][0] - c[i - 1][0], c[i % 400][1] - c[i - 1][1])); return {c, L, T: L[400]}; }, []);
  const at = (s: number) => { const d = fr(s) * P.T; let lo = 0, hi = 400; while (hi - lo > 1) { const m = (lo + hi) >> 1; P.L[m] <= d ? (lo = m) : (hi = m); } const f = (d - P.L[lo]) / (P.L[lo + 1] - P.L[lo]), a = P.c[lo], b = P.c[(lo + 1) % 400]; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
  const off = (4 * t) / n;
  return (
    <Svg bg="#e6dcc6">
      <defs><pattern id="l" width={12} height={12} patternUnits="userSpaceOnUse"><rect width={12} height={12} fill="#e9dfca" /><path d="M0 3H12M0 9H12" stroke="#d5c8aa" strokeWidth={2.4} /><path d="M3 0V12M9 0V12" stroke="#f4ecdb" strokeWidth={2} /></pattern>{[['#ffffff', '#c9ccd0', '#737a84'], ['#f2f4f4', '#9fa8ae', '#4c545e'], ['#fff9ec', '#d8c9b0', '#8d7a60'], ['#e9e4ef', '#a79fb4', '#57506a']].map((c, i) => <Rg key={i} id={`b${i}`} c={c} x={0.36} y={0.3} r={0.8} />)}<Lg id="lf" c={['#6fae62', '#3f7f4c']} h /></defs>
      <rect width={W} height={H} fill="url(#l)" />
      <g transform="translate(90 1100)">{R(5).map((i) => <g key={i} transform={`rotate(${i * 13 - 4 + wave(t, 1, i * 0.13) * 1.6})`}><path d={`M0 0C20 -300 10 -600 ${40} -${1020 - i * 90}`} stroke="#5d9455" strokeWidth={12} fill="none" />{R(4).map((j) => <g key={j} transform={`translate(${12 + j * 4} ${-250 - j * 180}) rotate(${(j % 2 ? 1 : -1) * 52})`}><path d={leaf(330 - j * 30, 24)} fill="url(#lf)" /><path d={`M0 0V-${300 - j * 30}`} stroke="#b9dfa0" strokeWidth={3} /></g>)}{R(5).map((j) => <g key={j} transform={`translate(${24 + j * 6} ${-520 - j * 85})`}><path d={`M0 0Q20 10 ${26} 44`} stroke="#5d9455" strokeWidth={4} fill="none" /><path d="M26 40C44 56 44 84 26 92C8 84 8 56 26 40Z" fill={`url(#b${j % 4})`} /></g>)}</g>)}</g>
      <path d={sm(P.c.filter((_, i) => i % 8 === 0), true)} transform="translate(8 12)" stroke="#6b5836" strokeOpacity={0.25} strokeWidth={6} fill="none" /><path d={sm(P.c.filter((_, i) => i % 8 === 0), true)} stroke="#b3382f" strokeWidth={4.5} fill="none" />
      {R(n).map((i) => { const g = i / n + off + 0.0085 * Math.sin(TAU * 2 * (i / n + off)), [x, y, a] = at(g), c = i % 2 ? 1 : 0, big = i % 2 === 0; return <g key={i}><ellipse cx={x + 10} cy={y + 15} rx={big ? 34 : 24} ry={big ? 25 : 22} fill="#54452b" opacity={0.3} transform={`rotate(${(a * 360) / TAU} ${x + 10} ${y + 15})`} /><g transform={`translate(${x} ${y}) rotate(${(a * 360) / TAU})`}>{big ? <><path d="M-38 0C-30 -14 -14 -27 8 -27C28 -27 36 -14 36 0C36 14 28 27 8 27C-14 27 -30 14 -38 0Z" fill={`url(#b${(i / 2) % 2 ? 2 : 0})`} /><path d="M-24 6C-10 14 10 18 26 12M-20 -6C-6 -2 14 0 30 -4" stroke="#5c5a5a" strokeOpacity={0.35} strokeWidth={2} fill="none" /><circle cx={35} r={4.5} fill="#4a3c2c" /></> : <><circle r={19} fill="url(#b1)" /><circle cx={17} r={3.4} fill="#33302c" /></>}<ellipse cx={-4} cy={-13} rx={11} ry={5} fill="#fff" opacity={0.9} transform={`rotate(${(-a * 360) / TAU} 0 0)`} /></g></g>; })}
      {c5(t)}
    </Svg>
  );
};
const c5 = (t: number) => <g transform={`translate(1210 960) rotate(${wave(t, 1) * 8})`}>{R(7).map((i) => <path key={i} d="M0 -26C16 -12 16 14 0 24C-16 14 -16 -12 0 -26Z" transform={`translate(${Math.cos(i * 2.4) * (20 + i * 11)} ${Math.sin(i * 2.4) * (16 + i * 7)}) rotate(${i * 70})`} fill={`url(#b${i % 4})`} stroke="#6b5836" strokeOpacity={0.3} strokeWidth={2} />)}</g>;
