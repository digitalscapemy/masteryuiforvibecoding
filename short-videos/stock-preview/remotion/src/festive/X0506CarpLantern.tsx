import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;

export const X0506CarpLantern: React.FC = () => {
  const t = useT(), N = 15, X0 = 1560, L = 1050, sp = (k: number) => { const x = X0 - k * L, y = 360 + Math.sin(TAU * (k * 0.9 - t * 2)) * (26 + 62 * k) + wave(t, 1) * 18; return [x, y]; }, wd = (k: number) => 150 * Math.pow(Math.sin(Math.PI * Math.min(0.97, 0.05 + k * 0.92)), 0.7) * (k > 0.9 ? 0.7 : 1), nr = (k: number) => { const a = sp(k), b = sp(k + 0.01), d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; }, ed = (k: number, s: number, m = 1) => { const p = sp(k), n = nr(k), w = wd(k) * m * s; return [p[0] + n[0] * w, p[1] + n[1] * w]; };
  const body = sm([...ar(N + 1, (i) => ed(i / N, 1)), ...ar(N + 1, (i) => ed(1 - i / N, -1))], true), T0 = sp(1), g = 0.85 + 0.1 * wave(t, 4), fin = (k: number, s: number, l: number, h: number) => { const a = ed(k, s, 0.9), b = ed(k + 0.24, s, 0.9), f = wave(t, 3, k) * 24, tip = [(a[0] + b[0]) / 2 - l + f, (a[1] + b[1]) / 2 - s * -1 * h * (s < 0 ? -1 : -1) * -1]; const y = (a[1] + b[1]) / 2 + (ed(k, s)[1] > sp(k)[1] ? h : -h); return <g><path d={`M${a.map(f1).join(' ')}Q${f1(tip[0] + l * 0.7)} ${f1(y)} ${f1(tip[0])} ${f1(y)}Q${f1(tip[0] + l * 0.4)} ${f1(lerp(y, b[1], 0.6))} ${b.map(f1).join(' ')}Z`} fill="#ff7a2c" />{ar(5, (i) => { const q = [lerp(a[0], b[0], (i + 0.5) / 5), lerp(a[1], b[1], (i + 0.5) / 5)]; return <path key={i} d={`M${q.map(f1).join(' ')}L${f1(lerp(q[0], tip[0], 0.7))} ${f1(lerp(q[1], y, 0.8))}`} stroke="#ffe08a" strokeWidth={4} opacity={0.8} />; })}</g>; };
  const roofs = (y: number, c: string, c2: string, s: number, sp2: number) => { const H1 = [[0, 380], [360, 320], [700, 420], [1110, 340], [1470, 450]]; return <g>{[0, 1].map((k) => <g key={k} transform={`translate(${f1(-mod(t * sp2) * W + k * W)} 0)`}>{H1.map(([x, w], i) => { const h = y + ((i * 57 + s * 31) % 90); return <g key={i}><path d={`M${x} 1100V${h + 46}H${x + w}V1100Z`} fill={c2} /><path d={`M${x - 30} ${h + 54}L${x + 6} ${h + 30}C${x + w * 0.25} ${h + 20} ${x + w * 0.4} ${h} ${x + w / 2} ${h}C${x + w * 0.6} ${h} ${x + w * 0.75} ${h + 20} ${x + w - 6} ${h + 30}L${x + w + 30} ${h + 54}Z`} fill="#070a22" opacity={0.4} transform="translate(6 -9)" /><path d={`M${x - 30} ${h + 54}C${x - 10} ${h + 36} ${x + 4} ${h + 34} ${x + 6} ${h + 30}C${x + w * 0.25} ${h + 20} ${x + w * 0.4} ${h} ${x + w / 2} ${h}C${x + w * 0.6} ${h} ${x + w * 0.75} ${h + 20} ${x + w - 6} ${h + 30}C${x + w - 4} ${h + 34} ${x + w + 10} ${h + 36} ${x + w + 30} ${h + 54}Z`} fill={c} />{ar(Math.floor(w / 30), (q) => <path key={q} d={`M${x + 16 + q * 30} ${f1(h + 50)}V${f1(h + 24 - 20 * Math.sin(((q + 0.5) / (w / 30)) * 3.14))}`} stroke="#000" strokeWidth={5} opacity={0.16} />)}{s > 1 && ar(2, (q) => <g key={q}><path d={`M${x + 70 + q * 130} ${h + 160}V${h + 110}A32 32 0 0 1 ${x + 134 + q * 130} ${h + 110}V${h + 160}Z`} fill="#ffc46a" /><path d={`M${x + 102 + q * 130} ${h + 80}v80`} stroke={c2} strokeWidth={6} /></g>)}</g>; })}</g>)}</g>; };
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#121640'], [0.6, '#2c3478'], [1, '#6a5aa8']]} /><Lg id="fi" a={[1, 0, 0, 0]} s={[[0, '#ffe48a'], [0.3, '#ff9a34'], [0.75, '#f2502a'], [1, '#c92a2a']]} /><clipPath id="bo"><path d={body} /></clipPath></defs><Full f="url(#sk)" />
      {rng(4, 36, (r, i) => <path key={i} d={star(r() * W, r() * 620, (8 + r() * 12) * (0.85 + 0.2 * wave(t, 1 + (i % 3), r())), 4, 0.26, i * 30)} fill="#ffe9b8" opacity={0.8} />)}<circle cx={300} cy={210} r={126} fill="#070a22" opacity={0.3} transform="translate(8 11)" /><circle cx={300} cy={210} r={126} fill="#fff0c8" />
      {roofs(720, '#3a3f84', '#2f3474', 1, 1)}
      <Glow x={1060} y={380} r={760} c="#ff9a3c" o={0.55 * g} />
      <g opacity={0.35} transform="translate(12 20)"><path d={body} fill="#070a22" /></g>{fin(0.22, -1, 150, 150)}{fin(0.3, 1, 130, 110)}{fin(0.66, 1, 90, 70)}
      {(() => { const n = nr(1), f = wave(t, 2, -0.95) * 90, P = (x: number, y: number) => `${f1(T0[0] + x)} ${f1(T0[1] + y)}`; return <g><path d={`M${P(60, -40)}C${P(-60, -60 + f * 0.3)} ${P(-170, -190 + f)} ${P(-270, -190 + f)}C${P(-210, -90 + f)} ${P(-190, -40 + f)} ${P(-170, 0 + f * 0.8)}C${P(-190, 50 + f)} ${P(-210, 110 + f)} ${P(-260, 200 + f)}C${P(-160, 190 + f)} ${P(-50, 60 + f * 0.3)} ${P(60, 40)}Z`} fill="#ff7a2c" />{ar(9, (i) => <path key={i} d={`M${P(20, (i - 4) * 7)}Q${P(-90, (i - 4) * 20 + f * 0.5)} ${P(-170 - Math.abs(i - 4) * 18, (i - 4) * 42 + f)}`} stroke="#ffe08a" strokeWidth={4.5} fill="none" />)}{n[0] > 9 ? 1 : null}</g>; })()}
      <path d={body} fill="url(#fi)" /><g clipPath="url(#bo)">{ar(13, (i) => ar(5, (j) => { const k = 0.24 + i * 0.056, v = (j - 2) * 0.42 + (i % 2) * 0.21, p = sp(k), n = nr(k), w = wd(k) * v; return <path key={i + '-' + j} d={`M${f1(p[0] + n[0] * w + 30)} ${f1(p[1] + n[1] * w - 30)}a34 34 0 0 0 0 60`} stroke="#fff0b0" strokeWidth={5} fill="#ffcf5a" fillOpacity={0.24} />; }))}{ar(7, (i) => { const k = 0.3 + i * 0.1, a = ed(k, 1), b = ed(k, -1); return <path key={i} d={`M${a.map(f1).join(' ')}L${b.map(f1).join(' ')}`} stroke="#a82318" strokeWidth={5} opacity={0.45} />; })}</g>
      {(() => { const a = ed(0.2, 1), b = ed(0.2, -1), m = sp(0.24), h = sp(0), e = ed(0.1, h[1] < 9999 ? 1 : -1, 0.34), e2 = ed(0.1, -1, 0.34), eye = e[1] < e2[1] ? e : e2; return <g><path d={`M${a.map(f1).join(' ')}Q${f1(m[0] - 44)} ${f1(m[1])} ${b.map(f1).join(' ')}`} stroke="#fff0b0" strokeWidth={11} fill="none" /><circle cx={f1(eye[0])} cy={f1(eye[1])} r={33} fill="#fffbe8" /><circle cx={f1(eye[0] + 5)} cy={f1(eye[1])} r={18} fill="#2a0c10" /><circle cx={f1(eye[0] + 11)} cy={f1(eye[1] - 7)} r={6} fill="#fff" /><path d={`M${f1(h[0] + 14)} ${f1(h[1] - 24)}q34 ${f1(20 + wave(t, 4) * 5)} 0 ${f1(48 + wave(t, 4) * 8)}`} stroke="#c92a2a" strokeWidth={15} fill="none" strokeLinecap="round" />{[-1, 1].map((s) => <path key={s} d={`M${f1(h[0] - 6)} ${f1(h[1] + 34)}q${40 + s * 20} ${f1(40 + wave(t, 3, s * 0.2) * 14)} ${f1(70 + s * 26)} ${f1(74 + wave(t, 3, 0.2) * 16)}`} stroke="#ffe08a" strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>; })()}
      {[0.28, 0.6].map((k) => { const p = ed(k, 1, 0.95), q = ed(k, -1, 0.95), y = Math.max(p[1], q[1]); return <path key={k} d={`M${f1(p[0])} ${f1(y)}V1000`} stroke="#c99a5c" strokeWidth={9} opacity={0.9} />; })}
      {roofs(820, '#232858', '#3b3f7c', 2, 1)}{roofs(960, '#0f1238', '#1c2050', 3, 2)}
    </Svg>
  );
};
