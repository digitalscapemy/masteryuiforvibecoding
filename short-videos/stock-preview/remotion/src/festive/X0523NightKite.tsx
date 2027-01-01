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

export const X0523NightKite: React.FC = () => {
  const t = useT(), L = '#f6dfa8', kx = 1240 + wave(t, 1) * 90, ky = 290 + wave(t, 2, 0.1) * 46, r = -14 + wave(t, 1, 0.22) * 12, N = 11, tail = ar(41, (i) => { const k = i / 40; return [kx - 30 - k * 470 + Math.sin(k * 9 - TAU * 3 * t) * 46 * k, ky + 120 + k * 430 + Math.cos(k * 7 - TAU * 2 * t) * 40 * k]; });
  return (
    <Svg bg="#121a46">
      <defs><Lg id="sk" s={[[0, '#0c1238'], [0.7, '#1f2c6a'], [1, '#33428a']]} /></defs><Full f="url(#sk)" />
      {rng(4, 60, (q, i) => { const x = q() * W, y = q() * 700, s = 6 + q() * 10, o = 0.5 + 0.5 * wave(t, 1 + (i % 3), q()); return <path key={i} d={`M${f1(x - s)} ${f1(y)}h${f1(s * 2)}M${f1(x)} ${f1(y - s)}v${f1(s * 2)}`} stroke={L} strokeWidth={2.4} strokeLinecap="round" opacity={f1(0.2 + 0.6 * o)} />; })}<circle cx={360} cy={250} r={112} stroke={L} strokeWidth={5} fill="#1a2458" /><path d="M300 200q20 -14 40 0M380 290q26 -12 44 6M330 300q12 -6 22 2" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
      {[[140, 430, 1, 0], [860, 150, 0.8, 0.4], [1560, 560, 1.1, 0.7]].map(([x, y, s, p], i) => <path key={i} transform={`translate(${f1(x + wave(t, 1, p) * 40)} ${y}) scale(${s})`} d="M-130 0H120M-90 -22C-90 -50 -40 -56 -30 -30C-20 -60 40 -56 40 -22C64 -36 92 -20 84 0M-170 22H60" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.55} />)}
      {ar(7, (i) => { const k = mod(t * 2 + i / 7), y = 180 + i * 82; return <path key={i} d={`M${f1(-500 + k * 2700)} ${y}c120 -30 200 30 320 0c60 -16 90 -50 60 -66c-26 -10 -44 16 -24 28`} stroke="#8fa4e8" strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={f1(0.55 * Math.sin(Math.PI * k))} />; })}
      {[[820, 60, '#1c2860'], [890, 44, '#17214f'], [970, 34, '#111a40']].map(([y, a, c]: any, j) => { const P = ar(13, (i) => [i * 165 - 30, y + Math.sin(i * 0.9 + j * 2) * a]); return <g key={j}><path d={sm(P) + 'L2000 1100L-40 1100Z'} fill={c} /><path d={sm(P)} stroke={L} strokeWidth={4.5} fill="none" opacity={0.9} />{ar(26, (i) => { const x = i * 76 + j * 30, k = (x + 30) / 165, b = P[Math.min(12, Math.floor(k))][1], e = P[Math.min(12, Math.floor(k) + 1)][1], yy = lerp(b, e, ss(0, 1, k % 1)), s = wave(t, 3, -x / 700) * 9; return <path key={i} d={`M${x} ${f1(yy + 2)}q${f1(s * 0.4)} -14 ${f1(6 + s)} -28M${x + 9} ${f1(yy + 2)}q${f1(s * 0.4)} -9 ${f1(9 + s)} -19`} stroke={L} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.6} />; })}</g>; })}
      <path d={`M${f1(kx)} ${f1(ky + 20)}Q${f1(1500 + wave(t, 1) * 50)} 640 1700 930`} stroke={L} strokeWidth={2.6} fill="none" opacity={0.85} /><path d="M1684 930h34v40h-34ZM1676 930h50M1676 970h50" stroke={L} strokeWidth={4.5} fill="#111a40" />
      <path d={sm(tail)} stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" />
      {ar(N, (i) => { const p = tail[3 + Math.round((i / (N - 1)) * 37)] ?? tail[40], g = 0.7 + 0.3 * wave(t, 3, -i / 8), c = ['#ff6a4a', '#ffb43c', '#ff8a9a'][i % 3], s = 1 - i * 0.035; return <g key={i}><Glow x={p[0]} y={p[1] + 30} r={104 * s} c={c} o={f1(g * 0.85)} /><g transform={`translate(${f1(p[0])} ${f1(p[1])}) rotate(${f1(wave(t, 3, -i * 0.13) * 16)}) scale(${f1(s)})`}><path d="M0 0V10M-9 10H9M-9 50H9M0 50V66" stroke={L} strokeWidth={4} strokeLinecap="round" /><ellipse cy={30} rx={25} ry={20} fill={c} fillOpacity={0.9} stroke={L} strokeWidth={4} /><path d="M-9 11Q-18 30 -9 49M9 11Q18 30 9 49" stroke={L} strokeWidth={2.4} fill="none" /></g></g>; })}
      <g transform={`translate(${f1(kx)} ${f1(ky)}) rotate(${f1(r)})`} stroke={L} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round"><path d={`M0 -96C60 -120 190 -120 270 -30C200 -44 110 -20 40 20L96 150L30 104L0 130L-30 104L-96 150L-40 20C-110 -20 -200 -44 -270 -30C-190 -120 -60 -120 0 -96Z`} fill="#b8303a" /><path d="M0 -96C22 -96 30 -74 22 -50C14 -20 14 40 0 130C-14 40 -14 -20 -22 -50C-30 -74 -22 -96 0 -96Z" fill="#1a2458" /><circle cx={-9} cy={-66} r={4} fill={L} /><circle cx={9} cy={-66} r={4} fill={L} /><path d="M-5 -50L0 -40L5 -50Z" fill="#ffb43c" strokeWidth={3} />{[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><circle cx={120} cy={-62} r={26} fill="#ffb43c" /><path d="M120 -88V-36M94 -62H146" strokeWidth={3} /><path d="M176 -74Q206 -74 232 -50M60 -84Q70 -40 50 -10M172 -46Q190 -48 208 -40" fill="none" strokeWidth={4} /><path d="M44 52L68 108M30 70L44 100" strokeWidth={4} /></g>)}</g>
    </Svg>
  );
};
