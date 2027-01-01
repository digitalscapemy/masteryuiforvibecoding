import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** mata pen dakwat melukis pokok menjalar | garis tumbuh */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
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

const PC = (() => { const o: number[][] = []; for (let i = 0; i <= 400; i++) { const u = i / 400; o.push([620 + 330 * Math.sin(u * 7.6 + 0.4) * (1 - u * 0.3), 1020 - u * 860 + 30 * Math.sin(u * 15)]); } return o; })();
const LF = N(15).map((i) => { const m = 22 + i * 25, p = PC[m], q = PC[m + 3]; return {m, p, a: Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI, s: i % 2 ? 1 : -1, k: i % 3}; });
const S0: React.FC = () => {
  const t = (useT() + 0.76) % 1;
const B = 0.8, k = Math.min(1, t / B), n = Math.max(2, Math.floor(k * 400)), fd = 1 - ss(0.88, 0.99, t), b = t < B ? 0 : ss(B, 1, t), P = [mix(PC[n][0], PC[0][0], b), mix(PC[n][1], PC[0][1], b)], wg = t < B ? 5 * wave(t, 20) : 0, IK = '#17171c';
return <>
  <Bg c={['#fdf9ef', '#f4ead4']} /><path d={blob(1500, 260, 300, 190, 5, 0.3)} fill="#e9dcc0" opacity={0.5} /><g opacity={fd}>
    <path d={sm(PC.filter((_, i) => i <= n && (i % 8 === 0 || i === n)))} stroke={IK} strokeWidth={11} fill="none" strokeLinecap="round" /><path d={sm(PC.filter((_, i) => i <= n && (i % 8 === 0 || i === n)))} stroke="#5a5a66" strokeWidth={2.5} fill="none" transform="translate(-2 -2)" />
    {LF.map((l, i) => { const g = ss(0, 46, n - l.m); if (g <= 0) return null; const sw = 3 * wave(t, 2, i * 0.13); return <g key={i} transform={`translate(${l.p[0]} ${l.p[1]}) rotate(${l.a + l.s * 62 + sw}) scale(${g} ${g * l.s})`}>{l.k < 2 ? <><path d="M0 0C26 -58 96 -70 150 -8C96 30 30 34 0 0Z" fill={IK} /><path d="M10 -3C60 -16 100 -14 140 -8M40 -10L58 -38M66 -14L88 -40M40 -6L56 14M68 -8L88 10" stroke="#fdf9ef" strokeWidth={4} fill="none" strokeLinecap="round" /></> : <><path d="M0 0C40 -30 100 -20 110 16C116 46 76 56 70 30C66 14 88 10 92 24" stroke={IK} strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M34 -18Q46 -50 62 -58" stroke={IK} strokeWidth={5} fill="none" /><circle cx={66} cy={-62} r={15} fill="#c9302c" /><circle cx={61} cy={-67} r={4} fill="#fff" /><path d="M20 -12Q10 -40 20 -58" stroke={IK} strokeWidth={5} fill="none" /><circle cx={22} cy={-62} r={12} fill="#c9302c" /></>}</g>; })}</g>
  {[[300, 940, 17], [330, 972, 8], [930, 880, 11], [1010, 300, 7], [260, 240, 9]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i === 2 ? '#c9302c' : IK} opacity={0.8} />)}
  <g transform={`translate(${P[0]} ${P[1] - 34 * Math.sin(Math.PI * b)}) rotate(${52 + wg})`}><path d="M10 14L330 46L330 90L40 40Z" fill="#5a4a2a" opacity={0.12} transform="rotate(12)" /><path d="M0 0L70 -26C100 -30 128 -26 150 -24V24C128 26 100 30 70 26Z" fill="#e8c25a" /><path d="M0 0L70 -26C100 -30 128 -26 150 -24V-8L60 -4Z" fill="#fff0b8" /><path d="M4 0H84" stroke="#6a4a12" strokeWidth={3.5} /><circle cx={90} r={8} fill="#6a4a12" /><path d="M0 0L16 -6V6Z" fill={IK} /><path d="M146 -30H190V30H146Z" fill="#8f969e" /><path d="M186 -36Q420 -48 620 -32V32Q420 48 186 36Z" fill="#1c2f4a" /><path d="M190 -22Q420 -34 618 -20" stroke="#6f8fb8" strokeWidth={9} fill="none" /><rect x={330} y={-43} width={18} height={86} fill="#e8c25a" /></g>
  <Gr c="#7a5a2a" o={0.1} n={600} />
</>;
};

export const Z0728NibVine: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
