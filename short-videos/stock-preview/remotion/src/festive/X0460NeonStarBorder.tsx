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
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;

export const X0460NeonStarBorder: React.FC = () => {
  const t = useT(), x0 = 250, y0 = 180, x1 = 1670, y1 = 900, r = 120;
  const fr = (d: number) => `M${x0 + r - d} ${y0 - d}H${x1 - r + d}M${x1 + d} ${y0 + r - d}V${y1 - r + d}M${x1 - r + d} ${y1 + d}H${x0 + r - d}M${x0 - d} ${y1 - r + d}V${y0 + r - d}`;
  const tube = (d: string, c: string, o: number, w: number, k?: any) => <g key={k} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={c} strokeWidth={w * 6} opacity={Math.round(o * 8) / 100} /><path d={d} stroke={c} strokeWidth={w * 3} opacity={Math.round(o * 20) / 100} /><path d={d} stroke={c} strokeWidth={w} opacity={0.3 + 0.7 * o} /><path d={d} stroke="#ffffff" strokeWidth={w * 0.38} opacity={0.25 + 0.7 * o} /></g>;
  const per = ar(96, (i) => { const P = [[x0 + r, y0 - 48, x1 - r, y0 - 48], [x1 + 48, y0 + r, x1 + 48, y1 - r], [x1 - r, y1 + 48, x0 + r, y1 + 48], [x0 - 48, y1 - r, x0 - 48, y0 + r]], L = [1180, 480, 1180, 480], tot = 3320; let s = (i / 96) * tot, j = 0; while (s > L[j]) { s -= L[j]; j++; } const k = s / L[j], q = P[j]; return [lerp(q[0], q[2], k), lerp(q[1], q[3], k)]; });
  return (
    <Svg bg="#120a26">
      <defs><Rg id="bg" s={[[0, '#2a1a4e'], [0.7, '#150c2c'], [1, '#090515']]} /></defs><Full f="url(#bg)" />
      {ar(12, (j) => ar(20, (i) => <path key={j + '-' + i} d={poly([[i * 100 + (j % 2) * 50 - 50, j * 92], [i * 100 + (j % 2) * 50, j * 92 + 46], [i * 100 + (j % 2) * 50 - 50, j * 92 + 92], [i * 100 + (j % 2) * 50 - 100, j * 92 + 46]])} fill="#fff" opacity={0.012 + 0.03 * ((i * 7 + j * 3) % 5) / 5} />))}
      <Glow x={x0} y={y0} r={520} c="#ff4fa8" o={0.4} /><Glow x={x1} y={y1} r={520} c="#ff4fa8" o={0.4} /><Glow x={x1} y={y0} r={520} c="#3fc8ff" o={0.4} /><Glow x={x0} y={y1} r={520} c="#3fc8ff" o={0.4} />
      {tube(fr(0), '#3fc8ff', 0.8 + 0.15 * wave(t, 2), 13)}{tube(fr(-34), '#ff4fa8', 0.8 - 0.15 * wave(t, 2), 9)}
      {per.map((p, i) => { const k = mod(i / 96 * 4 - t * 4), o = k > 0.6 ? (k - 0.6) / 0.4 : 0; return <g key={i}><circle cx={f1(p[0])} cy={f1(p[1])} r={7} fill={mix('#4a3a6a', '#fff3c4', o)} />{o > 0.1 && <circle cx={f1(p[0])} cy={f1(p[1])} r={f1(12 + 16 * o)} fill="#ffe08a" opacity={f1(o * 3) / 10} />}</g>; })}
      {[[x0, y0, '#ffe27a'], [x1, y0, '#ff4fa8'], [x1, y1, '#ffe27a'], [x0, y1, '#ff4fa8']].map(([x, y, c]: any, i) => { const o = 0.55 + 0.45 * wave(t, 4, i * 0.25), a = -90 + wave(t, 1, i * 0.25) * 9; return <g key={i}>{tube(star(x, y, 104, 5, 0.46, a), c, o, 11)}{tube(star(x, y, 56, 5, 0.46, a), '#8ff0ff', 1 - o * 0.7, 7)}</g>; })}
      {[[480, y0 + 96], [1440, y0 + 96], [480, y1 - 96], [1440, y1 - 96]].map(([x, y], i) => tube(flake(x, y, 30), '#8ff0ff', 0.4 + 0.5 * Math.max(0, wave(t, 2, i * 0.3)), 5, i))}
      {rng(5, 60, (q, i) => { const x = 330 + q() * 1260, y = 250 + q() * 580, k = Math.max(0, wave(t, 1 + (i % 3), q())); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(1 + 2.6 * k)} fill="#fff" opacity={f1(k * 6) / 10} />; })}
    </Svg>
  );
};
