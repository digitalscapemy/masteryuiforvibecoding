import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** penunjuk angin atas bumbung beralih ke satu arah | anak panah putar serentak */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const blob = (x: number, y: number, rx: number, ry: number, seed: number, amp = 0.12, t = 0, n = 9) => { const r = mulberry32(seed); return sm(Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, k = 1 + amp * ((r() - 0.5) * 2 + wave(t, 1, r()) * 0.6); return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const RF = R(13, 15, (r, i) => ({x: 60 + (i % 5) * 430 + (Math.floor(i / 5) % 2) * 200 - 60, y: 560 + Math.floor(i / 5) * 190 + r() * 50, w: 300 + r() * 90, h: 130 + r() * 50, a: r() * 360, k: 1 + Math.floor(r() * 2), d: r() > 0.5 ? 1 : -1, c: i % 4, s: Math.floor(i / 5)}));
const S0: React.FC = () => {
  const t = useT();
const al3 = trap(t, 0.16, 0.44, 0.66, 0.9);
return <>
  <Bg c={['#2f5f9a', '#7fb0d6', '#ffd9b0', '#ffb98a']} />{N(5).map((i) => { const x = mod(i * 470 + 2350 * t * (0.0 + 1), 2350) - 260; return <g key={i} opacity={0.9}><path d={blob(x, 150 + (i % 3) * 90, 190, 42, 20 + i, 0.24, 0, 11)} fill="#fff6ea" /><path d={blob(x + 50, 168 + (i % 3) * 90, 130, 22, 40 + i, 0.24, 0, 11)} fill="#f2c9b0" opacity={0.7} /></g>; })}
  {N(9).map((i) => { const u = mod(t * 2 + i / 9); return <path key={i} d={`M${-200 + u * 2200} ${120 + i * 48}q60 -22 120 0t120 0`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5 * al3 * Math.sin(Math.PI * u)} />; })}
  {RF.map((r, i) => { const C = [['#e8703a', '#c9562a'], ['#d9482f', '#b5361f'], ['#26466b', '#1b3454'], ['#f29a4a', '#d97f30']][r.c], sc = 0.62 + r.s * 0.19, spin = r.a + r.k * r.d * 360 * t, tg = 90, df = mod(tg - spin + 180, 360) - 180, an = spin + df * al3 + (1 - al3) * 0 + al3 * 4 * wave(t, 6, i * 0.13), q = Math.cos((an - 90) * Math.PI / 180), dp = Math.sin((an - 90) * Math.PI / 180); return <g key={i} transform={`translate(${r.x} ${r.y})`}>
    <path d={`M${-r.w / 2 + 20} 0H${r.w / 2 - 20}V620H${-r.w / 2 + 20}Z`} fill={['#f7e6cc', '#f2d2b0', '#dfe6ea', '#f7dcc0'][r.c]} /><path d={`M${r.w * 0.1} 0H${r.w / 2 - 20}V620H${r.w * 0.1}Z`} fill="#8a5a4a" opacity={0.16} />{N(2).map((j) => <g key={j}><rect x={-r.w * 0.3 + j * r.w * 0.36} y={40} width={54} height={74} rx={27} fill={cm('#3a4a66', '#ffe08a', 0.5 + 0.5 * wave(t, 1, i * 0.17 + j * 0.3))} /><path d={`M${-r.w * 0.3 + j * r.w * 0.36 + 27} 40v74`} stroke="#fff6ea" strokeWidth={5} /></g>)}
    <path d={`M${-r.w / 2 - 14} 14L${-r.w * 0.16} ${-r.h}H${r.w * 0.16}L${r.w / 2 + 14} 14Z`} fill={C[0]} /><path d={`M${r.w * 0.05} ${-r.h}H${r.w * 0.16}L${r.w / 2 + 14} 14H${r.w * 0.16}Z`} fill={C[1]} />{N(4).map((j) => <path key={j} d={`M${-r.w * (0.2 + j * 0.075)} ${-r.h + 24 + j * 32}${N(7 + j).map(() => `q${r.w * 0.028} 12 ${r.w * 0.056} 0`).join('')}`} stroke="#fff0d8" strokeWidth={4} fill="none" opacity={0.35} />)}
    <g transform={`translate(0 ${-r.h}) scale(${sc})`}><path d="M0 0V-150" stroke="#22304a" strokeWidth={11} /><circle cy={-44} r={13} fill="#ffc53a" /><path d={`M${-118 * q} -120L${92 * q} -120`} stroke="#22304a" strokeWidth={13 + 4 * dp} strokeLinecap="round" /><path d={`M${146 * q} -120L${86 * q} ${-152}L${98 * q} -120L${86 * q} -88Z`} fill="#ffc53a" stroke="#22304a" strokeWidth={6} strokeLinejoin="round" /><path d={`M${-148 * q} -158L${-84 * q} -138V-102L${-148 * q} -82L${-130 * q} -120Z`} fill="#e8703a" stroke="#22304a" strokeWidth={6} strokeLinejoin="round" /><circle cy={-120} r={13} fill="#22304a" /></g></g>; })}
  <Gr c="#22304a" o={0.1} n={800} /><Gr c="#ffffff" o={0.3} n={500} s={4} />
</>;
};

export const Z0756WeathercockRoofs: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
