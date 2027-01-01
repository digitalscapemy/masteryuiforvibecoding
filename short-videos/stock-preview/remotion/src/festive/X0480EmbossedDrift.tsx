import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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
const star = (x: number, y: number, r: number, n = 5, k = 0.42, a = -90) => poly(ar(n * 2, (i) => { const q = ((a + (i * 180) / n) * Math.PI) / 180, R = i % 2 ? r * k : r; return [x + Math.cos(q) * R, y + Math.sin(q) * R]; }));
/** Hablur salji enam lengan (garis). */
const flake = (x: number, y: number, r: number, a = 0) => ar(6, (i) => { const q = a + (i * TAU) / 6, c = Math.cos(q), s = Math.sin(q), P = (u: number, v: number) => `${f1(x + (c * u - s * v) * r)} ${f1(y + (s * u + c * v) * r)}`; return `M${P(0, 0)}L${P(1, 0)}M${P(0.45, 0)}L${P(0.68, 0.2)}M${P(0.45, 0)}L${P(0.68, -0.2)}M${P(0.7, 0)}L${P(0.88, 0.15)}M${P(0.7, 0)}L${P(0.88, -0.15)}`; }).join('');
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
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;

export const X0480EmbossedDrift: React.FC = () => {
  const t = useT(), lx = Math.cos(TAU * t) * 9, N = 8;
  return (
    <Svg bg="#f3f5f8">
      <defs>{ar(N, (j) => <Lg key={j} id={'w' + j} s={[[0, mix('#ffffff', '#e6ebf2', j / N)], [0.5, mix('#eef1f6', '#dfe5ee', j / N)], [1, mix('#dde3ec', '#cdd6e2', j / N)]]} />)}<Lg id="bg" s={[[0, '#fdfdfe'], [1, '#e6eaf0']]} /></defs><Full f="url(#bg)" />
      {rng(3, 15, (r, i) => { const x = 90 + ((i * 127) % 1800), y = 60 + r() * 330, s = 13 + r() * 23; return <g key={i}><path d={star(x - 2 - lx * 0.25, y - 3, s, 5, 0.48, i * 24)} fill="#b9c3d2" opacity={0.8} /><path d={star(x + 2 + lx * 0.25, y + 3, s, 5, 0.48, i * 24)} fill="#ffffff" /><path d={star(x, y, s, 5, 0.48, i * 24)} fill="#e9edf3" /></g>; })}
      {ar(N, (j) => { const y = 430 + j * 92, pts = ar(15, (i) => [i * 150 - 90, y + Math.sin(i * 0.72 + j * 1.4 + TAU * t * (j % 2 ? 1 : -1)) * (46 - j * 2) + Math.sin(i * 1.5 + j * 2.1 + TAU * t) * 13]), d = sm(pts), full = d + 'L2100 1200L-90 1200Z'; return <g key={j}><path d={full} fill="#8796ad" opacity={0.1} transform={`translate(${f1(-lx * 2)} -26)`} /><path d={full} fill="#8796ad" opacity={0.13} transform={`translate(${f1(-lx)} -13)`} /><path d={full} fill="#8796ad" opacity={0.16} transform="translate(0 -5)" /><path d={full} fill={`url(#w${j})`} /><path d={d} stroke="#ffffff" strokeWidth={5} fill="none" /><path d={d} stroke="#b9c5d6" strokeWidth={2} fill="none" strokeDasharray="2 15" strokeLinecap="round" transform="translate(0 24)" />
        {ar(7, (i) => { const q = pts[(i * 2 + (j % 2) + 1)], x = q[0] + 40, yy = q[1] + 54, s = 15 + ((i + j) % 3) * 6, f = (i + j) % 3 === 0; const sp = f ? flake(x, yy, s, 0.3) : star(x, yy, s, 5, 0.48, i * 30); return f ? <g key={i} fill="none" strokeWidth={5} strokeLinecap="round"><path d={sp} stroke="#a9b6c9" transform="translate(-1.5 -2)" opacity={0.8} /><path d={sp} stroke="#ffffff" transform="translate(1.5 2)" /><path d={sp} stroke="#d5dce7" /></g> : <g key={i}><path d={sp} fill="#a9b6c9" transform="translate(-2 -3)" opacity={0.8} /><path d={sp} fill="#ffffff" transform="translate(2 3)" /><path d={sp} fill="#d9e0ea" /></g>; })}</g>; })}
    </Svg>
  );
};
