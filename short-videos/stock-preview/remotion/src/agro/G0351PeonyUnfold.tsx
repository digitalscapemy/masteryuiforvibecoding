import React, {useMemo} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0351PeonyUnfold: React.FC = () => {
  const t = useT(), o = 0.5 - 0.5 * Math.cos(TAU * t);
  const pet = (w: number, l: number, sd: number) => { const r = mulberry32(sd), n = 9, e = R(n).map((i) => { const u = i / (n - 1), x = (u - 0.5) * 2 * w, y = -l * (0.72 + 0.3 * Math.sin(u * Math.PI)) + (i % 2 ? 1 : -1) * (5 + r() * 8); return [x, y]; }); return `M0 0C${-w * 0.5} ${-l * 0.1} ${-w * 1.05} ${-l * 0.4} ${e[0][0]} ${e[0][1]}` + sm(e).replace(/^M[^C]*/, '') + `C${w * 1.05} ${-l * 0.4} ${w * 0.5} ${-l * 0.1} 0 0Z`; };
  const P = useMemo(() => R(6).map((k) => R(7).map((i) => pet(118 - k * 11, 250 - k * 27, k * 10 + i))), []);
  const Peo = ({x, y, s, k}: {x: number; y: number; s: number; k: number}) => <g transform={`translate(${x} ${y}) scale(${s})`}>{P.map((ring, j) => <g key={j}>{ring.map((d, i) => { const n = 7, a = (i / n) * 360 + j * 27 + (1 - k) * (j * 7), sc = (0.62 + 0.38 * k) * (1 + 0.02 * wave(t, 2, i * 0.13 + j * 0.2)), up = (1 - k) * (20 + j * 5); return <g key={i} transform={`translate(0 ${up}) rotate(${a}) scale(${sc * (0.72 + 0.28 * k)} ${sc})`}><path d={d} fill={`url(#p${Math.min(3, Math.floor(j / 1.5))})`} stroke="#a83a5c" strokeWidth={2} />{[-0.5, -0.25, 0, 0.25, 0.5].map((q) => <path key={q} d={`M0 -14Q${q * 110} ${-100 + j * 9} ${q * (200 - j * 18)} ${-(226 - j * 25) * (1 - Math.abs(q) * 0.24)}`} stroke="#c95a7c" strokeWidth={1.2} opacity={0.45} fill="none" />)}</g>; })}</g>)}{R(34).map((i) => { const a = i * 2.4, q = (14 + Math.sqrt(i) * 8) * (0.5 + 0.5 * k); return <g key={i} opacity={ss(0.3, 0.8, k)}><path d={`M0 0L${Math.cos(a) * q} ${Math.sin(a) * q}`} stroke="#e8c05a" strokeWidth={1.6} /><circle cx={Math.cos(a) * q} cy={Math.sin(a) * q} r={4.4} fill="#f2c12e" stroke="#a8701c" strokeWidth={1} /></g>; })}</g>;
  const Lf = ({x, y, a, s}: {x: number; y: number; a: number; s: number}) => <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, x / 600) * 2.5}) scale(${s})`}>{[-42, 0, 42].map((b) => <g key={b} transform={`translate(0 -40) rotate(${b})`}><path d="M0 0C-46 -40 -48 -130 0 -220C48 -130 46 -40 0 0Z" fill="url(#lf)" stroke="#2c4a34" strokeWidth={2} /><path d={`M0 0V-206` + R(5).map((i) => `M0 ${-30 - i * 32}q-18 -14 -32 -34M0 ${-30 - i * 32}q18 -14 32 -34`).join('')} stroke="#2c4a34" strokeWidth={1.5} fill="none" opacity={0.7} /></g>)}<path d="M0 30V-40" stroke="#6b5a3a" strokeWidth={6} /></g>;
  const bq = TAU * t, bx = 900 + Math.cos(bq) * 90, by = 300 + Math.sin(bq * 2) * 50, f = 0.35 + 0.65 * Math.abs(wave(t, 10));
  return (
    <Svg bg="#efe2c4">
      <defs><Rg id="b" c={['#f8eed6', '#eddfbd', '#d3bb8a']} x={0.6} r={0.85} />{[['#fff3f2', '#f6a9bc'], ['#fde2e4', '#ee86a2'], ['#fbcdd6', '#e5648a'], ['#f7b3c4', '#d23f70']].map((c, i) => <linearGradient key={i} id={`p${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient>)}<Lg id="lf" c={['#8fae7a', '#4f7a5c']} /></defs><rect width={W} height={H} fill="url(#b)" />
      {R(70).map((i) => <path key={i} d={`M0 ${i * 15.5}H1920`} stroke="#c9ad78" strokeWidth={1} opacity={0.3} />)}{R(120).map((i) => <path key={i} d={`M${i * 16} 0V1080`} stroke="#c9ad78" strokeWidth={1} opacity={0.2} />)}
      <path d="M1560 1100C1520 940 1440 860 1380 700C1340 600 1330 560 1320 520M1480 920C1580 860 1660 820 1700 700M1440 840C1330 850 1180 860 1100 800" stroke="#7a5f44" strokeWidth={17} strokeLinecap="round" fill="none" /><path d="M1560 1100C1520 940 1440 860 1380 700" stroke="#a88a64" strokeWidth={5} strokeLinecap="round" fill="none" />
      <Lf x={1230} y={760} a={-74} s={1.15} /><Lf x={1500} y={700} a={44} s={1.1} /><Lf x={1540} y={930} a={80} s={1.1} /><Lf x={1130} y={820} a={-120} s={0.9} /><Lf x={1380} y={900} a={-150} s={0.85} /><Lf x={1720} y={720} a={100} s={0.95} /><Lf x={1060} y={520} a={-50} s={0.6} />
      <Peo x={1700} y={640} s={0.62} k={0.2 + 0.7 * (1 - o)} /><Peo x={1320} y={440} s={1.34} k={0.25 + 0.75 * (0.5 + 0.5 * Math.cos(TAU * t))} /><Peo x={1090} y={790} s={0.4} k={0.12 + 0.3 * o} />
      <g transform={`translate(${bx} ${by}) rotate(${-20 + wave(t, 1) * 16})`}>{[-1, 1].map((m) => <g key={m} transform={`scale(${m * f} 1)`}><path d="M2 0C30 -70 96 -80 104 -40C106 -10 60 6 2 6Z" fill="#f6dfa8" stroke="#3a2a24" strokeWidth={2.5} /><path d="M2 4C50 6 76 30 64 58C46 72 16 46 2 14Z" fill="#f2c878" stroke="#3a2a24" strokeWidth={2.5} /><path d="M14 -6Q50 -50 92 -56M14 -2Q56 -24 98 -34" stroke="#3a2a24" strokeWidth={1.6} fill="none" /><circle cx={78} cy={-46} r={6} fill="#3a2a24" /></g>)}<path d="M0 -22V34" stroke="#3a2a24" strokeWidth={8} strokeLinecap="round" /><path d="M0 -24Q-8 -44 -20 -50M0 -24Q8 -44 20 -50" stroke="#3a2a24" strokeWidth={2} fill="none" /></g>
      {R(7).map((i) => { const q = fr(t + i / 7), x = 1260 - q * 700 + (i * 83) % 420; return <g key={i} transform={`translate(${x + Math.sin(q * 9 + i) * 40} ${500 + q * 620}) rotate(${q * 400 + i * 60}) scale(${0.28})`} opacity={Math.sin(q * Math.PI)}><path d={P[0][i]} fill="url(#p1)" stroke="#a83a5c" strokeWidth={5} /></g>; })}
    </Svg>
  );
};
