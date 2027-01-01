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
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;

export const X0511OilPaperUmbrella: React.FC = () => {
  const t = useT(), X = 1250, Y = 430, N = 24, a0 = t * TAU / N * 6, R = 400, V = (i: number, r: number) => { const a = (i / N) * TAU + a0, x = Math.sin(a) * r, z = Math.cos(a) * r; return [X + x * 0.98 + 0.12 * z * 0, Y - 190 + (r / R) ** 1.7 * 190 + z * 0.27, Math.cos(a)]; };
  const blob = (x: number, y: number, rx: number, ry: number, s: number, c: string, o: number) => <g key={s}>{[1.06, 1, 0.88].map((k, j) => <path key={j} d={sm(rng(s + j, 15, (r, i) => { const a = (i / 15) * TAU, m = k * (0.92 + r() * 0.13); return [x + Math.cos(a) * rx * m, y + Math.sin(a) * ry * m]; }), true)} fill={c} opacity={o * 0.5} />)}</g>, gl = 0.85 + 0.08 * wave(t, 3) + 0.05 * wave(t, 8);
  return (
    <Svg bg="#e9efe9">
      <defs><Lg id="bg" s={[[0, '#dfe8e6'], [0.6, '#c4d4d6'], [1, '#8fa9b4']]} /></defs><Full f="url(#bg)" />{blob(500, 260, 560, 240, 3, '#f6efe0', 0.6)}{blob(1500, 300, 520, 280, 9, '#cfe0d8', 0.6)}{blob(200, 700, 360, 200, 14, '#a9c2c6', 0.5)}
      <path d="M0 560C40 520 60 430 80 420C240 400 420 400 560 420C580 430 600 480 640 510H1920V760H0Z" fill="#8aa3ab" opacity={0.28} /><path d="M60 410C200 380 420 380 590 410L640 440C420 420 220 420 10 440Z" fill="#4f6672" opacity={0.5} /><path d="M90 440H540V740H90Z" fill="#f4f0e4" opacity={0.6} /><circle cx={320} cy={600} r={112} fill="#8fb09a" opacity={0.5} /><circle cx={320} cy={600} r={112} fill="none" stroke="#5c7480" strokeWidth={9} opacity={0.5} />
      {ar(9, (i) => <path key={i} d={sm(ar(7, (j) => [250 + i * 17 + wave(t, 1, j * 0.1 + i * 0.07) * j * 2, 700 - j * (22 + (i % 3) * 5)]))} stroke="#5f8a6c" strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" />)}
      <path d="M0 760C500 740 1300 770 1920 750V1080H0Z" fill="#9fb4ba" opacity={0.9} />{ar(5, (j) => ar(9, (i) => <path key={j + '-' + i} d={`M${i * 240 - 60 + (j % 2) * 120} ${778 + j * 62}h${210}l16 48h-240Z`} fill={['#8aa0a8', '#a9bcc2', '#95abb2'][(i + j) % 3]} opacity={0.45} />))}
      <ellipse cx={X} cy={930} rx={500} ry={90} fill="#ffb07a" opacity={0.4 * gl} /><ellipse cx={X} cy={940} rx={380} ry={60} fill="#e2503a" opacity={0.25} /><Glow x={X} y={500} r={620} c="#ffb46a" o={0.6 * gl} />
      {ar(N, (i) => { const a = V(i, R), b = V(i + 1, R), m = (a[2] + b[2]) / 2; return m < 0 ? <path key={i} d={`M${X} ${Y - 190}L${f1(a[0])} ${f1(a[1])}Q${f1((a[0] + b[0]) / 2)} ${f1((a[1] + b[1]) / 2 - 9)} ${f1(b[0])} ${f1(b[1])}Z`} fill="#8f241c" /> : null; })}
      {ar(N, (i) => { const p = V(i, R * 0.97); return <path key={i} d={`M${X} ${Y + 50}L${f1(lerp(X, p[0], 0.56))} ${f1(lerp(Y - 120, p[1], 0.56) + 12)}`} stroke="#a8763c" strokeWidth={3.4} opacity={0.8} />; })}<path d={`M${X} ${Y - 180}V910`} stroke="#7a4f2a" strokeWidth={17} strokeLinecap="round" /><path d={`M${X - 4} ${Y - 180}V905`} stroke="#c99a5c" strokeWidth={5} strokeLinecap="round" /><Glow x={X} y={Y + 10} r={260} c="#fff0bc" o={gl} />
      {ar(N, (i) => { const P = ar(7, (j) => V(i, (j / 6) * R)), Q = ar(7, (j) => V(i + 1, (j / 6) * R)), m = (P[6][2] + Q[6][2]) / 2, sd = Math.sin(((i + 0.5) / N) * TAU + a0); return m >= -0.02 ? <g key={i}><path d={sm(P.map((q) => [q[0], q[1]])) + `Q${f1((P[6][0] + Q[6][0]) / 2)} ${f1((P[6][1] + Q[6][1]) / 2 - 11)} ${f1(Q[6][0])} ${f1(Q[6][1])}` + sm(Q.slice().reverse().map((q) => [q[0], q[1]])).replace('M', 'L')} fill={mix('#c9302a', '#ff8a5c', clamp(0.5 - 0.3 * sd + 0.2 * m))} /><path d={`M${f1(lerp(P[3][0], Q[3][0], 0))} ${f1(P[3][1])}L${f1(Q[3][0])} ${f1(Q[3][1])}L${f1(Q[4][0])} ${f1(Q[4][1])}L${f1(P[4][0])} ${f1(P[4][1])}Z`} fill="#ffd9a8" opacity={0.28} /><path d={sm(P.map((q) => [q[0], q[1]]))} stroke="#7a1f16" strokeWidth={3} fill="none" opacity={0.7} /></g> : null; })}
      {ar(8, (i) => { const a = ((i * 3 + 1.5) / N) * TAU + a0, z = Math.cos(a), p = [X + Math.sin(a) * R * 0.66, Y - 190 + 0.66 ** 1.7 * 190 + z * R * 0.66 * 0.27]; return z > 0.05 ? <g key={i} transform={`translate(${f1(p[0])} ${f1(p[1])}) scale(${f1(0.35 + 0.65 * z)} ${f1(0.5 + 0.2 * z)})`}>{ar(5, (k) => <path key={k} d="M0 0C-26 -14 -24 -48 0 -50C24 -48 26 -14 0 0Z" fill="#fff4ea" transform={`rotate(${k * 72})`} opacity={0.92} />)}<circle r={9} fill="#f2b04a" /></g> : null; })}
      <ellipse cx={X} cy={Y - 192} rx={34} ry={14} fill="#5a3418" /><path d={`M${X - 9} ${Y - 196}C${X - 9} ${Y - 236} ${X + 9} ${Y - 236} ${X + 9} ${Y - 196}Z`} fill="#8a5a30" />
      {ar(N, (i) => { const p = V(i, R), k = mod(t * 4 + (i * 7 % N) / N); return p[2] > 0 ? <g key={i}><circle cx={f1(p[0])} cy={f1(p[1] + 5)} r={5} fill="#eef8fb" opacity={0.9} /><path d={`M${f1(p[0])} ${f1(p[1] + 8 + k * k * 430)}v${f1(8 + k * 17)}`} stroke="#f4fbff" strokeWidth={4.4} strokeLinecap="round" opacity={f1(0.9 * (1 - k))} /></g> : null; })}
      <path d={`M${X} 905C${X} 950 ${X - 52} 950 ${X - 52} 912`} stroke="#7a4f2a" strokeWidth={15} fill="none" strokeLinecap="round" />
      {rng(5, 120, (r, i) => { const k = mod(r() + t * (6 + (i % 3))), x = r() * 2100 - 60, y = -80 + k * 1180, l = 34 + r() * 40, u = Math.abs(x - X) < 380 && y > 330 && y < 900; return u ? null : <path key={i} d={`M${f1(x - k * 60)} ${f1(y)}l${f1(-l * 0.06)} ${f1(l)}`} stroke="#f4fbff" strokeWidth={2.4} opacity={0.6} strokeLinecap="round" />; })}
      {rng(15, 26, (r, i) => { const k = mod(r() + t * 3), x = r() * W, y = 790 + r() * 270; return Math.abs(x - X) < 360 && y < 900 ? null : <ellipse key={i} cx={f1(x)} cy={f1(y)} rx={f1(6 + k * 46)} ry={f1(2 + k * 11)} stroke="#f4fbff" strokeWidth={2.6} fill="none" opacity={f1(0.8 * (1 - k))} />; })}
      {rng(19, 12, (r, i) => { const k = mod(r() + t); return <path key={i} d="M0 0C10 -12 28 -8 30 4C20 14 6 12 0 0Z" fill="#f2a0a4" transform={`translate(${f1(300 + r() * 1500 - k * 200)} ${f1(-30 + k * 1100)}) rotate(${f1(k * 540)})`} opacity={0.8} />; })}
    </Svg>
  );
};
