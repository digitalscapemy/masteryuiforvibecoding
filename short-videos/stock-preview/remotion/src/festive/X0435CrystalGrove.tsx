import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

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
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0435CrystalGrove: React.FC = () => {
  const t = useT();
  const cr = (x: number, y: number, h: number, w: number, hue: string[], p: number, k: number) => { const top = [x, y - h], L: any[] = [], T3 = 4; for (let j = 0; j < T3; j++) { const k0 = j / T3, y0 = y - h + h * (k0 === 0 ? 0 : k0 * 0.86 - 0.04), y1 = y - h + h * (k0 + 0.25) * 0.9, r0 = k0 === 0 ? 0 : w * k0 * 0.52, r1 = w * (k0 + 0.25) * 1; const xs = [-1, -0.45, 0.12, 0.62, 1]; for (let i = 0; i < 4; i++) { const s = 0.5 + 0.5 * wave(t, 2, -(i * 0.13 + j * 0.1) + p), c = mix(mix(hue[0], hue[1], i / 3), '#ffffff', s * s * 0.55 * (i < 2 ? 1 : 0.5)); L.push(<path key={j + '-' + i} d={poly([[x + xs[i] * r0, y0], [x + xs[i + 1] * r0, y0], [x + xs[i + 1] * r1, y1 + (Math.abs(xs[i + 1]) < 1 ? 16 : 0)], [x + xs[i] * r1, y1 + (Math.abs(xs[i]) < 1 ? 16 : 0)]])} fill={c} stroke="#ffffff" strokeOpacity={0.35} strokeWidth={1.5} />); } L.push(<path key={j + 'u'} d={poly([[x - r1, y1], [x - r1 * 0.45, y1 + 16], [x + r1 * 0.12, y1 + 16], [x + r1 * 0.62, y1 + 16], [x + r1, y1], [x + r1 * 0.3, y1 + 30], [x - r1 * 0.3, y1 + 30]])} fill={mix(hue[1], '#0a0a3a', 0.45)} />); } return <g key={k}><Glow x={x} y={y - h * 0.4} r={h * 0.85} c={hue[0]} o={0.28 + 0.1 * wave(t, 1, p)} />{L}<path d={star(top[0], top[1], f1(26 + 12 * wave(t, 2, p)), 4, 0.14)} fill="#fff" /></g>; };
  const gp = (seed: number, y0: number, rows: number, dy: number, a: string, b: string) => { const r = mulberry32(seed), n = 12, P = ar(rows + 1, (j) => ar(n + 1, (i) => [(i / n) * 2100 - 90 + (r() - 0.5) * 70, y0 + j * dy + (r() - 0.5) * (j ? dy * 0.6 : 50)])); const o: any[] = []; for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) { const c = mix(a, b, r()), d = mix(a, b, r()); o.push(<path key={`${j}-${i}`} d={poly([P[j][i], P[j][i + 1], P[j + 1][i]])} fill={c} stroke={c} />, <path key={`${j}-${i}b`} d={poly([P[j][i + 1], P[j + 1][i + 1], P[j + 1][i]])} fill={d} stroke={d} />); } return o; };
  const V = [['#8ff6ff', '#4a5be0'], ['#e6a8ff', '#6a35c8'], ['#a8ffe6', '#2a7ec8']];
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#0a0c3a'], [0.5, '#2f2c8a'], [0.85, '#8a6fe0'], [1, '#d6c4ff']]} /><Lg id="be" s={[[0, '#d9fbff', 0.5], [1, '#d9fbff', 0]]} /></defs><Full f="url(#sk)" /><Stars t={t} n={130} seed={6} h={560} />
      {[[0, 0.1], [1, 0.45], [2, 0.8]].map(([i, p]) => <path key={i} d={sm([...ar(8, (j) => [j * 290 - 60, 150 + i * 70 + wave(t, 1, j * 0.13 + p) * 46]), ...ar(8, (j) => [(7 - j) * 290 - 60, 320 + i * 80 + wave(t, 1, (7 - j) * 0.13 + p + 0.1) * 46])], true)} fill={['#4ff0d8', '#8f7bff', '#ff8fe0'][i]} opacity={0.1} />)}
      {ar(12, (i) => { const x = -40 + i * 180, h = 150 + (i * 83) % 190; return <g key={i}><path d={poly([[x - 150, 660], [x, 660 - h], [x + 30, 660]])} fill="#6a62cf" /><path d={poly([[x, 660 - h], [x + 30, 660], [x + 170, 660]])} fill="#463fa8" /></g>; })}
      {gp(3, 640, 2, 90, '#8f86e6', '#b9b3ff')}
      {cr(430, 760, 260, 84, V[2], 0.3, 1)}{cr(620, 775, 180, 62, V[1], 0.6, 2)}{cr(1760, 770, 380, 120, V[1], 0.15, 3)}{cr(940, 780, 300, 96, V[0], 0.8, 4)}
      {gp(7, 770, 2, 80, '#a9a4f4', '#d9d6ff')}
      {cr(1500, 900, 470, 150, V[2], 0.55, 5)}{cr(1210, 930, 700, 215, V[0], 0, 6)}{cr(1010, 940, 250, 80, V[1], 0.4, 7)}{cr(1420, 965, 220, 76, V[1], 0.7, 8)}
      <path d={poly([[1210, 420], [1260, 420], [620 + wave(t, 1) * 60, 1080], [300 + wave(t, 1) * 60, 1080]])} fill="url(#be)" opacity={0.35} />
      {gp(11, 930, 2, 90, '#cfccff', '#f6f5ff')}
      {[[180, 960, 0.9], [1700, 985, 1.1], [760, 1000, 0.7]].map(([x, y, s], i) => <T key={i} x={x} y={y} s={s}>{[[-46, -28, 80], [0, 0, 130], [44, 24, 94], [78, 44, 50]].map(([a, r, h], j) => <g key={j} transform={`translate(${a} 10) rotate(${r})`}><path d={poly([[-20, 0], [-20, -h + 26], [0, -h], [0, 0]])} fill={mix(V[i][0], '#ffffff', 0.2 + 0.3 * wave(t, 2, j * 0.2))} /><path d={poly([[20, 0], [20, -h + 26], [0, -h], [0, 0]])} fill={V[i][1]} /></g>)}</T>)}
      {rng(14, 44, (r, i) => { const x = r() * W, y = 260 + r() * 760, k = Math.max(0, wave(t, 2 + (i % 3), r())); return k > 0.1 ? <path key={i} d={star(x, y, 22 * k, 4, 0.16)} fill="#fff" opacity={0.9} /> : null; })}
    </Svg>
  );
};
