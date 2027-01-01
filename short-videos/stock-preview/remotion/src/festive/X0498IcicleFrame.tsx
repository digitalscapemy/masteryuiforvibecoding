import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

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
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Snow: React.FC<{t: number; n: number; seed: number; r?: number[]; c?: string; o?: number; k?: number; top?: number; bot?: number}> = ({t, n, seed, r = [1.5, 5], c = '#fff', o = 0.9, k = 1, top = -20, bot = H + 20}) => <g fill={c}>{rng(seed, n, (q, i) => { const z = q(), x = q() * W, y = q(), p = q(), sp = k * (1 + Math.round(z)); return <circle key={i} cx={f1(x + wave(t, 1 + Math.round(p), p) * (18 + 30 * z))} cy={f1(top + mod(y + sp * t) * (bot - top))} r={f1(lerp(r[0], r[1], z * z))} opacity={f1(o * (0.45 + 0.55 * z))} />; })}</g>;

export const X0498IcicleFrame: React.FC = () => {
  const t = useT(), I = rng(7, 31, (r, i) => ({x: -10 + i * 65 + r() * 22, l: 110 + (i % 3 === 0 ? 210 : i % 3 === 1 ? 90 : 20) * (0.6 + r() * 0.7) + 130 * Math.abs((i - 15) / 15) ** 1.4, w: 17 + r() * 17 + (i % 3 === 0 ? 8 : 0), p: r(), k: 1 + Math.floor(r() * 2)}));
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#2f76b8'], [0.55, '#8fc4e8'], [1, '#e9f4fb']]} /><Lg id="ic" a={[0, 0, 1, 0]} s={[[0, '#eaf8ff', 0.95], [0.2, '#7fb9de', 0.75], [0.42, '#f6fdff', 0.9], [0.62, '#8cc4e6', 0.65], [0.84, '#4f8fc0', 0.8], [1, '#dff3ff', 0.95]]} /><Lg id="fa" s={[[0, '#ffffff', 0.9], [0.3, '#ffffff', 0.15], [1, '#ffffff', 0]]} /><Lg id="sn" s={[[0, '#ffffff'], [0.7, '#e6f0fa'], [1, '#a9c6e2']]} /></defs><Full f="url(#sk)" />
      <Glow x={1420} y={420} r={640} c="#fff6d8" o={0.75 + 0.1 * wave(t, 1)} />
      {[[300, 420, 1.2], [980, 600, 0.9], [1620, 700, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${f1(x + wave(t, 1, i * 0.3) * 36)} ${y}) scale(${s})`} opacity={0.5}>{[[-110, 10, 46], [-50, -14, 64], [26, -24, 76], [100, 4, 54]].map(([a, b, r], j) => <circle key={j} cx={a} cy={b} r={r} fill="#fff" />)}</g>)}
      <path d="M0 900C260 800 520 840 800 890C1100 800 1500 800 1920 870V1080H0Z" fill="#c3daee" />{ar(26, (i) => { const x = i * 78 + 10, h = 60 + (i * 37) % 80, y = 880 + Math.sin(i * 0.6) * 14; return <path key={i} d={`M${x} ${y - h}L${x + 26} ${y}H${x - 26}Z`} fill={['#7fa8c6', '#94b9d4'][i % 2]} />; })}<path d="M0 950C400 890 900 960 1300 920C1600 900 1800 930 1920 920V1080H0Z" fill="#f4f9fe" />
      <path d="M0 0H1920V96H0Z" fill="#5a3c2a" /><path d="M0 66H1920V100H0Z" fill="#3c2619" />{ar(20, (i) => <path key={i} d={`M${i * 100 + 40} 0V96`} stroke="#3c2619" strokeWidth={5} />)}
      {I.map(({x, l, w, p}, i) => { const g = 1 + 0.02 * wave(t, 1, p), L = l * g, gl = mod(t * 2 + p), bu = (k: number) => w * (1 - k) ** 0.82 * (1 + 0.1 * Math.sin(k * 17 + i)), pts = [...ar(13, (j) => [x - bu(j / 12) + Math.sin(j * 0.7 + i) * 2, 86 + (j / 12) * L]), ...ar(13, (j) => [x + bu(1 - j / 12) + Math.sin((12 - j) * 0.7 + i) * 2, 86 + (1 - j / 12) * L])]; return <g key={i}><path d={sm(pts, true)} fill="url(#ic)" stroke="#f3fbff" strokeWidth={2.4} /><path d={sm(ar(9, (j) => [x - bu(j / 8) * 0.45 + Math.sin(j * 0.9 + i) * 2, 96 + (j / 8) * L * 0.84]))} stroke="#fff" strokeWidth={f1(w * 0.2)} strokeLinecap="round" fill="none" opacity={0.8} /><path d={sm(ar(9, (j) => [x + bu(j / 8) * 0.4, 96 + (j / 8) * L * 0.7]))} stroke="#3a78ac" strokeWidth={f1(w * 0.13)} strokeLinecap="round" fill="none" opacity={0.35} /><ellipse cx={f1(x - w * 0.2 * (1 - gl))} cy={f1(96 + gl * L * 0.9)} rx={f1(w * 0.34 * (1 - gl) + 1.5)} ry={f1(22 * (1 - gl * 0.5))} fill="#fff" opacity={f1(0.75 * Math.sin(Math.PI * gl))} /><path d={star(x - w * 0.3, 110 + L * 0.3, f1(Math.max(0, wave(t, 2, p * 3)) * 21), 4, 0.1)} fill="#fff" /></g>; })}
      <path d={sm(ar(25, (i) => [i * 82 - 20, 92 + Math.sin(i * 1.3) * 16 + Math.sin(i * 2.7) * 8])) + 'L1960 -10L-20 -10Z'} fill="url(#sn)" />{ar(34, (i) => <path key={i} d={`M${i * 58} ${34 + (i * 17) % 34}q16 -7 32 0`} stroke="#b9d0e6" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.6} />)}
      {I.map(({x, l, w, p, k}, i) => { const q = mod(t * k * 2 + p), y0 = 86 + l, s = ss(0, 0.5, q), f = clamp((q - 0.52) / 0.3), sp = clamp((q - 0.82) / 0.18), yy = 940 + (i % 3) * 20; return <g key={i}>{f <= 0 ? <path d={`M${x} ${f1(y0 - 9)}c9 13 11 20 0 ${f1(20 + 7 * s)}c-11 ${f1(-7 - 7 * s)} -9 -7 0 ${f1(-20 - 7 * s)}Z`} fill="#dff4ff" stroke="#5f9fd0" strokeWidth={1.8} transform={`translate(${f1(x)} ${f1(y0)}) scale(${f1(0.3 + 0.7 * s)}) translate(${f1(-x)} ${f1(-y0)})`} /> : f < 1 ? <ellipse cx={x} cy={f1(lerp(y0 + 12, yy, f * f))} rx={6} ry={f1(9 + f * 9)} fill="#eaf8ff" stroke="#5f9fd0" strokeWidth={1.5} /> : <g opacity={f1(1 - sp)}><ellipse cx={x} cy={yy} rx={f1(8 + sp * 40)} ry={f1(2 + sp * 9)} stroke="#7fb0d6" strokeWidth={3} fill="none" />{[-1, 0, 1].map((m) => <circle key={m} cx={f1(x + m * 26 * sp)} cy={f1(yy - 42 * Math.sin(Math.PI * sp) * (m ? 0.7 : 1))} r={4} fill="#eaf8ff" />)}</g>}{w > 99 ? 1 : null}</g>; })}
      <Snow t={t} n={60} seed={4} r={[2, 6]} />
    </Svg>
  );
};
