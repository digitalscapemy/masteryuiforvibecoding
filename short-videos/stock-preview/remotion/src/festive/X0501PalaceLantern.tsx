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
const leaf = (l: number, w: number) => `M0 0C${f1(l * 0.25)} ${f1(-w)} ${f1(l * 0.75)} ${f1(-w * 0.8)} ${f1(l)} 0C${f1(l * 0.75)} ${f1(w * 0.8)} ${f1(l * 0.25)} ${f1(w)} 0 0Z`;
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
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;

export const X0501PalaceLantern: React.FC = () => {
  const t = useT(), X = 1290, a0 = t * TAU / 6 * 1, V = (i: number, r: number, y: number) => { const a = (i / 6) * TAU + a0; return [X + Math.sin(a) * r, y + Math.cos(a) * r * 0.2, Math.cos(a)]; };
  const ring = (r0: number, y0: number, r1: number, y1: number, f: (i: number, s: number, q: number[][]) => React.ReactNode, back = false) => ar(6, (i) => { const A = V(i, r0, y0), B = V(i + 1, r0, y0), C = V(i + 1, r1, y1), D = V(i, r1, y1), m = Math.cos(((i + 0.5) / 6) * TAU + a0), sd = Math.sin(((i + 0.5) / 6) * TAU + a0); return (m > 0.02) !== back ? <g key={i}>{f(i, clamp(0.55 + 0.4 * m - 0.3 * sd), [A, B, C, D])}</g> : null; });
  const flower = (q: number[][], i: number) => { const P = (u: number, v: number) => { const x0 = lerp(q[0][0], q[1][0], u), x1 = lerp(q[3][0], q[2][0], u), y0 = lerp(q[0][1], q[1][1], u), y1 = lerp(q[3][1], q[2][1], u); return [lerp(x0, x1, v), lerp(y0, y1, v)]; }, S = Math.abs(q[1][0] - q[0][0]) / 250; const c = P(0.5, 0.42), d = P(0.36, 0.7); return <g><path d={sm([P(0.2, 0.95), P(0.42, 0.72), P(0.5, 0.45), P(0.74, 0.2)])} stroke="#7a4a2c" strokeWidth={5} fill="none" />{[[c, 1], [d, 0.66]].map(([p, s]: any, k) => <g key={k} transform={`translate(${f1(p[0])} ${f1(p[1])}) scale(${f1(S * s)} ${s})`}>{ar(8, (m) => <path key={m} d="M0 0C-30 -20 -28 -62 0 -66C28 -62 30 -20 0 0Z" fill={['#e0405a', '#f28a94'][m % 2]} transform={`rotate(${m * 45})`} />)}<circle r={15} fill="#ffd76a" /></g>)}{[[0.24, 0.52], [0.74, 0.6], [0.66, 0.84]].map(([u, v], k) => { const p = P(u, v); return <g key={k} transform={`translate(${f1(p[0])} ${f1(p[1])}) scale(${f1(S)} 1) rotate(${k * 110})`}><path d={leaf(62, 18)} fill="#3f8a5a" /></g>; })}</g>; };
  const frame = (q: number[][], c: string, w: number) => <path d={poly(q)} fill="none" stroke={c} strokeWidth={w} strokeLinejoin="round" />, gl = 0.86 + 0.07 * wave(t, 3) + 0.05 * wave(t, 7);
  return (
    <Svg bg="#14060a">
      <defs><Rg id="bg" a={[X, 520, 1150]} u s={[[0, '#7a1c20'], [0.4, '#3a0d14'], [1, '#0e0408']]} /><Lg id="wo" a={[0, 0, 1, 0]} s={[[0, '#5c1a14'], [0.5, '#a83424'], [1, '#3c0e0e']]} /></defs><Full f="url(#bg)" />
      {[150, 560, 1660].map((x, i) => <g key={i}><rect x={x} width={74} height={H} fill="#2a0a10" /><rect x={x + 8} width={14} height={H} fill="#5a1a1c" opacity={0.7} /></g>)}{ar(5, (j) => ar(7, (i) => <path key={j + '-' + i} d={`M${250 + i * 44} ${190 + j * 60}h36v52h-36ZM${262 + i * 44} ${202 + j * 60}h12v28h-12Z`} stroke="#5a1c1e" strokeWidth={4} fill="none" opacity={0.7} />))}
      <Glow x={X} y={500} r={720} c="#ff9a3c" o={gl * 0.75} /><path d="M0 980H1920V1080H0Z" fill="#1c070b" /><ellipse cx={X} cy={1012} rx={520} ry={50} fill="#ff8a3c" opacity={0.22 * gl} />
      <path d={`M${X - 12} 0V120H${X + 12}V0Z`} fill="#c99a3c" />{ring(70, 150, 300, 232, (i, s, q) => <path d={poly(q)} fill={mix('#2c0a0c', '#b03a26', s)} stroke="#e9b94a" strokeWidth={4} />, true)}
      {ring(215, 260, 215, 720, (i, s, q) => <path d={poly(q)} fill="#ffb45a" opacity={0.5} />, true)}<Glow x={X} y={490} r={330} c="#fff0b8" o={gl} />
      {ring(222, 250, 222, 730, (i, s, q) => <g><path d={poly(q)} fill={mix('#f08a3c', '#fff0c4', s)} opacity={0.94} />{flower(q, i)}{frame(q, 'url(#wo)', 19)}{frame(q, '#e9b94a', 3)}</g>)}
      {ring(60, 130, 316, 236, (i, s, q) => <g><path d={poly(q)} fill={mix('#4a1012', '#d24a30', s)} stroke="#f0c65a" strokeWidth={5} strokeLinejoin="round" />{[0.25, 0.5, 0.75].map((k) => <path key={k} d={`M${f1(lerp(q[0][0], q[1][0], k))} ${f1(lerp(q[0][1], q[1][1], k))}L${f1(lerp(q[3][0], q[2][0], k))} ${f1(lerp(q[3][1], q[2][1], k))}`} stroke="#f0c65a" strokeWidth={2.4} opacity={0.7} />)}</g>)}
      {ring(316, 236, 316, 262, (i, s, q) => <path d={poly(q)} fill={mix('#3a0c0e', '#a8321f', s)} stroke="#f0c65a" strokeWidth={4} />)}{ring(262, 722, 262, 764, (i, s, q) => <path d={poly(q)} fill={mix('#3a0c0e', '#b83a24', s)} stroke="#f0c65a" strokeWidth={4} />)}{ring(262, 764, 120, 822, (i, s, q) => <path d={poly(q)} fill={mix('#2a080a', '#8a2418', s)} stroke="#f0c65a" strokeWidth={4} />)}
      {ar(6, (i) => V(i, 322, 240)).map((p, i) => ({p, i})).sort((a, b) => a.p[2] - b.p[2]).map(({p, i}) => { const s = wave(t, 2, (i + t) / 6) * 9; return <g key={i} opacity={p[2] < -0.1 ? 0.45 : 1}><path d={`M${f1(p[0])} ${f1(p[1])}q${f1((p[0] - X) * 0.1)} -6 ${f1((p[0] - X) * 0.14)} -34`} stroke="#f0c65a" strokeWidth={9} fill="none" strokeLinecap="round" /><g transform={`rotate(${f1(s)} ${f1(p[0])} ${f1(p[1])})`}><path d={`M${f1(p[0])} ${f1(p[1])}v64`} stroke="#f0c65a" strokeWidth={4} /><circle cx={f1(p[0])} cy={f1(p[1] + 56)} r={13} fill="#3fa58a" /><circle cx={f1(p[0] - 4)} cy={f1(p[1] + 52)} r={4} fill="#d9fff0" />{ar(7, (k) => <path key={k} d={`M${f1(p[0] + (k - 3) * 2.4)} ${f1(p[1] + 72)}q${f1((k - 3) * 1.6 + s * 0.5)} 60 ${f1((k - 3) * 3 + s)} ${112 - Math.abs(k - 3) * 3}`} stroke={k % 2 ? '#e0352f' : '#b3221f'} strokeWidth={4.4} fill="none" strokeLinecap="round" />)}</g></g>; })}
      <g transform={`rotate(${f1(wave(t, 1) * 3)} ${X} 830)`}><circle cx={X} cy={842} r={22} fill="#f0c65a" />{ar(13, (k) => <path key={k} d={`M${X + (k - 6) * 4} 860q${(k - 6) * 2} 70 ${f1((k - 6) * 5 + wave(t, 2, k * 0.03) * 6)} ${150 - Math.abs(k - 6) * 3}`} stroke={k % 2 ? '#e0352f' : '#b3221f'} strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>
      {rng(8, 34, (r, i) => { const k = mod(r() + t); return <circle key={i} cx={f1(300 + r() * 1500 + wave(t, 1, r()) * 30)} cy={f1(1000 - k * 950)} r={f1(1.5 + r() * 3)} fill="#ffd28a" opacity={f1(0.6 * Math.sin(Math.PI * k))} />; })}
    </Svg>
  );
};
