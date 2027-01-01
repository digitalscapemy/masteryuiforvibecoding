import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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

export const X0436MantaNight: React.FC = () => {
  const t = useT(), fl = (p: number) => wave(t, 3, p), C = ['#ffd76a', '#ff8a7a', '#8ff0d4', '#b9b4ff'], X = 1120 + wave(t, 1) * 30, Y = 430 + wave(t, 1, 0.2) * 36;
  const wing = (s: number, k: number) => { const a = fl(0) * 120 * k, b = fl(-0.1) * 60 * k; return `M${s * 0} ${-150 * k}C${s * 120 * k} ${-170 * k} ${s * 300 * k} ${-150 * k - b} ${s * 560 * k} ${-60 * k - a}C${s * 420 * k} ${-20 * k - b * 0.8} ${s * 300 * k} ${60 * k - b * 0.4} ${s * 170 * k} ${140 * k}C${s * 110 * k} ${190 * k} ${s * 50 * k} ${210 * k} 0 ${230 * k}Z`; };
  const cloud = (y: number, s: number, sp: number, c: string, e: string, am: number) => { const p = ar(12, (i) => [i * 160, y - am * (0.5 + 0.5 * Math.sin(i * TAU / 12 * s + s)), 132 + 26 * Math.sin(i * TAU / 12 * (s + 1))]); return <g transform={`translate(${f1(-mod(t * sp) * W)} 0)`}>{[[e, -9], [c, 0]].map(([f, d]: any) => <g key={f} fill={f} transform={`translate(0 ${d})`}>{[-W, 0, W, W * 2].map((o) => p.map((q, i) => <circle key={o + "c" + i} cx={q[0] + o} cy={q[1]} r={q[2]} />))}<rect x={0} y={y - 16} width={W * 2} height={500} /></g>)}</g>; };
  const tail = ar(30, (i) => { const k = i / 29; return [-k * 30 + wave(t, 2, -k * 1.1) * 90 * k, 220 + k * 420]; });
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#0e1240'], [0.6, '#2b2f84'], [1, '#7a5fb8']]} /></defs><Full f="url(#sk)" />
      {[760, 600, 440].map((r, i) => <circle key={r} cx={430} cy={230} r={r + wave(t, 1, i * 0.15) * 9} fill={['#1b1f5c', '#252a72', '#313788'][i]} opacity={0.6} />)}
      {rng(4, 46, (r, i) => { const x = r() * W, y = r() * 760, s = (9 + r() * 15) * (0.85 + 0.2 * wave(t, 1 + (i % 3), r())); return <g key={i}><path d={star(x + 4, y + 5, s, i % 2 ? 5 : 4, i % 2 ? 0.5 : 0.28, i * 20)} fill="#070926" opacity={0.4} /><path d={star(x, y, s, i % 2 ? 5 : 4, i % 2 ? 0.5 : 0.28, i * 20)} fill={['#fff0c9', '#c9ccff'][i % 2]} /></g>; })}
      <circle cx={436} cy={240} r={124} fill="#070926" opacity={0.35} /><circle cx={430} cy={230} r={124} fill="#fff0c9" /><circle cx={394} cy={200} r={24} fill="#ecd6a4" /><circle cx={462} cy={270} r={34} fill="#ecd6a4" />
      {cloud(880, 2, 1, '#4a4aa6', '#6d6cc8', 90)}
      <g transform={`translate(${f1(X)} ${f1(Y)}) rotate(${f1(62 + wave(t, 1, 0.1) * 6)}) scale(0.8)`}>
        <g transform="translate(16 22)" opacity={0.4} fill="#070926"><path d={wing(1, 1)} /><path d={wing(-1, 1)} /></g>
        <path d={sm(tail)} stroke="#181c56" strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d={wing(1, 1)} fill="#3c49b8" /><path d={wing(-1, 1)} fill="#4f5fd6" /><path d={wing(1, 0.84)} fill="#4f5fd6" /><path d={wing(-1, 0.84)} fill="#6a7cf0" /><path d={wing(1, 0.62)} fill="#6a7cf0" /><path d={wing(-1, 0.62)} fill="#8c9cff" />
        <path d="M-70 -130C-100 -200 -90 -240 -60 -236C-40 -220 -40 -180 -30 -146ZM70 -130C100 -200 90 -240 60 -236C40 -220 40 -180 30 -146Z" fill="#3c49b8" /><path d="M0 -158C70 -158 104 -110 90 -20C78 80 40 170 0 226C-40 170 -78 80 -90 -20C-104 -110 -70 -158 0 -158Z" fill="#2c368f" /><path d="M0 -130C46 -130 70 -96 60 -26C50 50 26 110 0 150C-26 110 -50 50 -60 -26C-70 -96 -46 -130 0 -130Z" fill="#3c49b8" />
        {[-84, 84].map((x) => <g key={x}><circle cx={x} cy={-104} r={16} fill="#fff0c9" /><circle cx={x} cy={-107} r={8} fill="#0e1240" /></g>)}{rng(6, 22, (r, i) => { const s = i % 2 ? 1 : -1, u = 110 + r() * 250, v = -80 + r() * 90; return <circle key={i} cx={f1(s * u)} cy={f1(v - fl(-0.05) * 60 * (u / 420) ** 1.5)} r={f1(5 + r() * 9)} fill="#c9ccff" opacity={0.75} />; })}{ar(5, (i) => <path key={i} d={star(0, -84 + i * 46, 15 - i * 1.6, 5, 0.5)} fill="#ffd76a" />)}
        {tail.filter((_, i) => i % 3 === 2).map((p, i) => { const c = C[i % 4], on = 0.45 + 0.55 * Math.max(0, wave(t, 4, -i / 7)); return <g key={i}><Glow x={p[0]} y={p[1]} r={74} c={c} o={f1(on)} /><circle cx={f1(p[0])} cy={f1(p[1])} r={17} fill={c} /><circle cx={f1(p[0] - 5)} cy={f1(p[1] - 5)} r={5} fill="#fff" /></g>; })}
      </g>
      {cloud(985, 3, 2, '#8d86d8', '#aea9ee', 60)}{cloud(1070, 1, 3, '#d9d4f8', '#f4f2ff', 50)}
    </Svg>
  );
};
