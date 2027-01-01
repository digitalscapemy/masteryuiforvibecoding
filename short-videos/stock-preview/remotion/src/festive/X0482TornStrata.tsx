import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);

const TORN = (y: number, s: number, a: number, sp: number) => { const r = mulberry32(s), J = ar(241, () => r()); return (t: number) => { const P: number[][] = [], Q: number[][] = []; for (let i = -4; i <= 244; i++) { const x = i * 8, w = Math.sin(x / 260 + s + wave(t, 1, s * 0.13) * 0.35) * a + Math.sin(x / 97 + s * 2.1) * a * 0.24, j = J[mod(i, 241)], j2 = J[mod(i * 7 + 13, 241)]; P.push([x + wave(t, 1, s * 0.2) * sp, y + w + j * 7]); Q.push([x + wave(t, 1, s * 0.2) * sp, y + w - 7 - j2 * 15 - 5 * Math.sin(i * 0.4 + s)]); } return [poly(Q, false) + 'L2040 1180L-60 1180Z', poly(P, false) + 'L2040 1180L-60 1180Z']; }; };
const LAY = [[470, 1, 64, 26, '#f2c9a2'], [560, 2, 74, -30, '#e8846a'], [650, 3, 62, 34, '#c8323f'], [740, 4, 70, -30, '#7c1f38'], [830, 5, 56, 36, '#3f8a6a'], [915, 6, 50, -34, '#1d5a4a'], [1000, 7, 40, 30, '#0f3530']].map(([y, s, a, sp, c]: any) => ({f: TORN(y, s, a, sp), c, s}));
export const X0482TornStrata: React.FC = () => {
  const t = useT(), my = 320 - wave(t, 1) * 60;
  return (
    <Svg bg="#f8ead2">
      <rect width={W} height={H} fill="#f9ecd6" />{rng(2, 260, (r, i) => <path key={i} d={`M${f1(r() * W)} ${f1(r() * 620)}l${f1(r() * 22 - 11)} ${f1(r() * 12 - 6)}`} stroke="#c9a878" strokeWidth={1.6} opacity={0.35} />)}
      {[1.22, 1].map((k, i) => <g key={k}><path d={sm(rng(8 + i, 40, (r, j) => { const q = (j / 40) * TAU, m = 128 * k * (0.97 + r() * 0.07); return [1340 + Math.cos(q) * m + 7, my + Math.sin(q) * m + 10]; }), true)} fill="#5a3a28" opacity={0.2} /><path d={sm(rng(8 + i, 40, (r, j) => { const q = (j / 40) * TAU, m = 128 * k * (0.97 + r() * 0.07); return [1340 + Math.cos(q) * m, my + Math.sin(q) * m]; }), true)} fill={i ? '#f4b54a' : '#fffaf0'} /></g>)}
      {LAY.map(({f, c, s}, i) => { const [a, b] = f(t); return <g key={i}><path d={a} fill="#3a2018" opacity={0.16} transform="translate(4 -13)" /><path d={a} fill="#3a2018" opacity={0.16} transform="translate(2 -6)" /><path d={a} fill={mix('#ffffff', c, 0.1)} /><path d={b} fill={c} /><clipPath id={'t' + i}><path d={b} /></clipPath><g clipPath={`url(#t${i})`}>{rng(s + 20, 34, (r, j) => { const x = r() * W, y = 430 + i * 90 + r() * 220; return <path key={j} d={`M${f1(x)} ${f1(y)}l${f1(16 + r() * 40)} ${f1(r() * 10 - 5)}`} stroke={j % 2 ? '#fff' : '#000'} strokeWidth={2} opacity={0.1} />; })}{i % 2 === 1 && rng(s + 40, 15, (r, j) => <circle key={j} cx={f1(j * 134 + wave(t, 1, s * 0.2) * 30)} cy={f1(600 + i * 84 + r() * 60)} r={9} fill={mix(c, '#ffffff', 0.5)} opacity={0.6} />)}</g></g>; })}
      {[[300, 860, 1, '#f9ecd6'], [520, 900, 0.72, '#f4b54a'], [1560, 880, 0.9, '#f9ecd6'], [1740, 920, 0.66, '#c8323f']].map(([x, y, s, c]: any, i) => <g key={i} transform={`translate(${f1(x + wave(t, 1, i % 2 ? 1.2 : 1) * 30)} ${y}) scale(${s}) rotate(${f1(wave(t, 1, i * 0.25) * 3)})`}>{[0, 1].map((k) => <path key={k} d={poly(rng(30 + i, 27, (r, j) => { const q = j / 26, L = q < 0.5 ? q * 2 : 2 - q * 2; return [(q < 0.5 ? -1 : 1) * (1 - L) * 110 * (0.94 + r() * 0.12) + (k ? 0 : 6), -L * 280 + r() * 9 + (k ? 0 : 9) + 60]; }))} fill={k ? c : '#1a0d0a'} opacity={k ? 1 : 0.28} />)}</g>)}
      {rng(50, 34, (r, i) => { const k = mod(r() + t * (1 + (i % 2))), s = 8 + r() * 13, x = r() * W + wave(t, 2, r()) * 30, y = -40 + k * 1180, a = r() * 360 + t * 360 * (i % 2 ? 1 : -1); return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})`}><path d={poly([[-s, -s * 0.5], [s * 0.3, -s], [s, s * 0.3], [-s * 0.2, s * 0.9]])} fill="#ffffff" stroke="#cdb695" strokeWidth={1.5} /></g>; })}
    </Svg>
  );
};
