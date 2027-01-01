import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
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
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;

export const X0593PaperFireworks: React.FC = () => {
  const t = useT(), F = [[420, 330, 230, ['#e8404a', '#ffb84c', '#fff0d0'], 0, 12], [980, 250, 200, ['#ffb84c', '#fff0d0', '#e8404a'], 0.25, 10], [1500, 340, 250, ['#ff7a8a', '#e8404a', '#ffd98a'], 0.5, 14], [1220, 560, 130, ['#5ac0c8', '#fff0d0', '#ffb84c'], 0.75, 9], [700, 590, 140, ['#ffd98a', '#ff7a5c', '#fff0d0'], 0.62, 10]] as [number, number, number, string[], number, number][];
  return (
    <Svg bg="#1a1f5c">
      <defs><filter id="ps" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="11" stdDeviation="7" floodColor="#070a2c" floodOpacity="0.55" /></filter><Rg id="bg" a={[0.5, 0.35, 0.85]} s={[[0, '#3a3f9c'], [0.6, '#232870'], [1, '#14184a']]} /></defs><Full f="url(#bg)" />{rng(3, 46, (r, i) => <path key={i} d={star(r() * W, r() * 720, 5 + r() * 7, 4, 0.34)} fill="#fff0d0" opacity={f1(0.3 + 0.35 * (0.5 + 0.5 * wave(t, 1 + (i % 2), r())))} />)}
      {F.map(([x, y, R, C, p, n], f) => { const u = mod(t * 2 + p), ray = (L: number) => { const a = ss(0.16 + L * 0.06, 0.4 + L * 0.06, u), b = 1 - ss(0.76 + (2 - L) * 0.04, 0.94 + (2 - L) * 0.02, u), bo = 1 + 0.12 * Math.sin(Math.PI * clamp((u - 0.34 - L * 0.06) / 0.14)); return a * b * bo; }, k = clamp(u / 0.18); return <g key={f}>{k < 1 && <g><path d={`M${x - 7} ${f1(lerp(900, y + 60, k))}h14v${f1(70 * (1 - k * 0.4))}h-14Z`} fill={C[1]} /><path d={star(x, lerp(890, y, k), 20, 5, 0.5)} fill={C[2]} /></g>}{[0, 1, 2].map((L) => { const s = ray(L); return s > 0.01 ? <g key={L} filter="url(#ps)"><g transform={`translate(${x} ${y}) rotate(${f1(L * 180 / n + (1 - s) * -40)}) scale(${f1(s)})`}>{ar(n, (i) => { const r = R * [1, 0.72, 0.44][L], w = r * 0.17; return <g key={i} transform={`rotate(${f1((i / n) * 360)})`}><path d={`M0 0L${f1(-w * 0.5)} ${f1(-r * 0.6)}C${f1(-w)} ${f1(-r * 0.86)} ${f1(-w * 0.6)} ${f1(-r)} 0 ${f1(-r)}C${f1(w * 0.6)} ${f1(-r)} ${f1(w)} ${f1(-r * 0.86)} ${f1(w * 0.5)} ${f1(-r * 0.6)}Z`} fill={C[L]} /><path d={`M0 0L${f1(w * 0.5)} ${f1(-r * 0.6)}C${f1(w)} ${f1(-r * 0.86)} ${f1(w * 0.6)} ${f1(-r)} 0 ${f1(-r)}Z`} fill="#000" opacity={0.1} />{L === 0 && <circle cy={f1(-r * 0.84)} r={f1(w * 0.26)} fill="#232870" />}</g>; })}<circle r={R * 0.12} fill={C[(L + 1) % 3]} /></g></g> : null; })}</g>; })}
      {[[820, '#3a3488', 70, 1.6], [890, '#a82a4a', 60, 2.1], [970, '#d8404a', 50, 1.7]].map(([y, c, a, n]: any, j) => <g key={j} filter="url(#ps)"><path d={sm(ar(17, (i) => [i * 125 - 40, y + Math.sin((i / 16) * TAU * n + j * 1.7) * a])) + 'L2000 1200L-60 1200Z'} fill={c} /></g>)}{[[260, 860, 1], [1640, 850, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} filter="url(#ps)"><path d="M-60 40V-10H60V40Z" fill="#ffd98a" /><path d="M-90 -6C-60 -14 -50 -34 -40 -50H40C50 -34 60 -14 90 -6Z" fill="#e8404a" /><path d="M-44 -50V-84H44V-50Z" fill="#ffd98a" /><path d="M-70 -80C-46 -88 -38 -104 -30 -118H30C38 -104 46 -88 70 -80Z" fill="#e8404a" /><path d="M-12 40V6H12V40ZM-9 -52V-76H9V-52Z" fill="#232870" /></g>)}
    </Svg>
  );
};
