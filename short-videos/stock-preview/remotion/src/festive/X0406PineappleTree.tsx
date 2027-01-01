import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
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
const Shade: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="url(#sd)" opacity={o} />;

export const X0406PineappleTree: React.FC = () => {
  const t = useT(), N = 12, ay = t * TAU, cx = 1270, cy = 640, R = (v: number) => 205 * Math.sin(Math.PI * (0.13 + v * 0.76)) ** 0.62;
  const L = [-0.45, -0.62, 0.64]; const P = (u: number, v: number, k = 1) => { const a = (u / N) * TAU + ay; return [Math.sin(a) * R(v) * k, (v - 0.5) * 520, Math.cos(a) * R(v) * k]; };
  const pr = (p: number[]) => { const c = Math.cos(0.16), s = Math.sin(0.16); return [cx + p[0], cy + p[1] * c - p[2] * s, p[1] * s + p[2] * c]; };
  const F: {z: number; d: string; f: string; k: string}[] = [], M = 9;
  const face = (p: number[][], a: string, b: string, key: string) => { const u = [0, 1, 2].map((i) => p[1][i] - p[0][i]), w = [0, 1, 2].map((i) => p[2][i] - p[0][i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...n) || 1, q = p.map(pr); let d = (n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) / l; const z = q.reduce((m, e) => m + e[2], 0) / q.length; F.push({z, d: poly(q), f: mix(b, a, 0.5 + d * 0.5), k: key}); };
  for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const o = j % 2 ? 0.5 : 0, v = (j + 0.5) / M, c = P(i + 0.5 + o, v, 1.13), q = [P(i + 0.5 + o, v - 0.1), P(i + 1 + o, v), P(i + 0.5 + o, v + 0.1), P(i + o, v)]; if (Math.cos(((i + 0.5 + o) / N) * TAU + ay) < -0.25) continue; q.forEach((e, m) => face([e, q[(m + 1) % 4], c], '#ffd75e', '#a8501c', `b${j}-${i}-${m}`)); }
  ar(4, (r) => ar(9, (i) => { const a = (i / 9) * TAU + r * 0.35 + ay, l = [250, 220, 170, 110][r] * (1 + 0.02 * wave(t, 2, i * 0.1)), sp = [1.05, 0.72, 0.42, 0.14][r], b = -255, tip = [Math.sin(a) * l * sp, b - l * (0.5 + r * 0.42), Math.cos(a) * l * sp], m = [Math.sin(a) * l * sp * 0.5, b - l * (0.42 + r * 0.24), Math.cos(a) * l * sp * 0.5], sx = Math.cos(a) * 32, sz = -Math.sin(a) * 32, base = [Math.sin(a) * 24, b + 12, Math.cos(a) * 24]; face([base, [m[0] + sx, m[1], m[2] + sz], m], '#5fd08a', '#0e5a4a', `l${r}${i}a`); face([base, m, [m[0] - sx, m[1], m[2] - sz]], '#4fbf7c', '#0b4a44', `l${r}${i}b`); face([tip, m, [m[0] + sx, m[1], m[2] + sz]], '#8be29a', '#157058', `l${r}${i}c`); face([tip, [m[0] - sx, m[1], m[2] - sz], m], '#6fd58e', '#0f5f4e', `l${r}${i}d`); }));
  const B = ar(20, (i) => { const v = 0.14 + (i / 20) * 0.76, a = i * 2.4 + ay, p = pr([Math.sin(a) * R(v) * 1.2, (v - 0.5) * 520, Math.cos(a) * R(v) * 1.2]); return {z: p[2], p, c: ['#ef3e56', '#2fb5d8', '#fff3e0', '#8b5cf0'][i % 4]}; });
  F.sort((a, b) => a.z - b.z);
  return (
    <Svg>
      <defs><Rg id="bg" a={[0.66, 0.55, 0.8]} s={[[0, '#fff0b0'], [0.5, '#ffd166'], [1, '#f79d4b']]} /></defs><Full f="url(#bg)" />
      {ar(14, (i) => <path key={i} d={poly([[-100 + i * 160, 0], [60 + i * 160, 0], [-340 + i * 160, 1080], [-500 + i * 160, 1080]])} fill="#fff" opacity={i % 2 ? 0.07 : 0} />)}
      <path d="M0 905L1920 870L1920 1080L0 1080Z" fill="#ee8344" opacity={0.55} /><Shade x={cx + 30} y={925} w={370} h={52} />
      <path d={poly([[cx - 190, 880], [cx + 190, 880], [cx + 150, 965], [cx - 150, 965]])} fill="#d93a54" /><path d={poly([[cx + 20, 880], [cx + 190, 880], [cx + 150, 965], [cx + 10, 965]])} fill="#a82348" /><ellipse cx={cx} cy={880} rx={190} ry={26} fill="#f2637a" />
      {F.filter((f) => f.k[0] === 'b').map((f) => <path key={f.k} d={f.d} fill={f.f} stroke={f.f} strokeWidth={1.2} strokeLinejoin="round" />)}
      {F.filter((f) => f.k[0] === 'l').map((f) => <path key={f.k} d={f.d} fill={f.f} stroke={f.f} strokeWidth={1} strokeLinejoin="round" />)}
      {B.filter((b) => b.z > 10).map((b, i) => <g key={i}><path d={poly(ar(8, (j) => [b.p[0] + Math.cos(j * TAU / 8 + 0.39) * 25, b.p[1] + Math.sin(j * TAU / 8 + 0.39) * 25]))} fill={b.c} /><path d={poly([[b.p[0] - 23, b.p[1] - 9], [b.p[0] - 9, b.p[1] - 23], [b.p[0] + 2, b.p[1] - 2]])} fill="#fff" opacity={0.6} /><path d={poly([[b.p[0] + 23, b.p[1] + 9], [b.p[0] + 9, b.p[1] + 23], [b.p[0] - 9, b.p[1] + 23], [b.p[0] + 2, b.p[1] - 2]])} fill="#20093a" opacity={0.28} /></g>)}
      <Glow x={cx} y={130} r={190} c="#fff6c8" o={0.7 + 0.25 * wave(t, 2)} />
      {ar(10, (i) => { const w = Math.cos(ay), q = (j: number) => { const a = (j / 10) * TAU - TAU / 4, r = j % 2 ? 31 : 76; return [cx + Math.cos(a) * r * (Math.abs(w) * 0.85 + 0.15), 130 + Math.sin(a) * r]; }; return <path key={i} d={poly([[cx, 130], q(i), q(i + 1)])} fill={i % 2 ? '#ffb020' : '#fff0a0'} />; })}
      {rng(4, 26, (r, i) => { const x = r() * 900, y = 120 + r() * 700, s = 8 + r() * 18, p = r(); return <path key={i} d={poly([[x, y - s], [x + s, y + s * 0.7], [x - s, y + s * 0.7]])} fill={['#fff', '#ef3e56', '#1f9f7c'][i % 3]} opacity={0.22 + 0.15 * wave(t, 1, p)} transform={`rotate(${f1(t * 120 * (i % 2 ? 1 : -1) + p * 120)} ${f1(x)} ${f1(y + s * 0.13)})`} />; })}
    </Svg>
  );
};
