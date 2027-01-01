import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

/** kotak hati satin berbantal | tudung berpusing perlahan, kilau jahitan | permukaan kaca | 3/4 atas | render satin | merah ros, champagne | kanan */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const star = (R: number, r = R * 0.45, n = 5) => pl(Array.from({length: n * 2}, (_, i) => { const a = (i / n) * Math.PI - Math.PI / 2, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; }));
const heart = (s: number) => `M0 ${s * 0.9}C${-s * 1.5} ${-s * 0.1} ${-s * 0.9} ${-s * 1.1} 0 ${-s * 0.4}C${s * 0.9} ${-s * 1.1} ${s * 1.5} ${-s * 0.1} 0 ${s * 0.9}Z`;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
/** Bayang sentuh. */
const Sh: React.FC<{x: number; y: number; r: number; k?: number; o?: number; c?: string}> = ({x, y, r, k = 0.16, o = 0.35, c = '#000000'}) => <g opacity={o}><radialGradient id={'sh' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.5" stopColor={c} stopOpacity={0.6} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={r * k} fill={`url(#sh${c.slice(1)})`} /></g>;
/** Simpul reben rata dua gelung dengan ekor. */
const Bow: React.FC<{x: number; y: number; s: number; c: string; f?: number; a?: number; tail?: boolean}> = ({x, y, s, c, f = 0, a = 0, tail = true}) => { const d = mix(c, '#20061c', 0.3), l = mix(c, '#ffffff', 0.28); return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{tail && <><path d={`M-4 4C-20 30 ${-34 + f * 8} 50 ${-46 + f * 14} 88L${-30 + f * 14} 80L${-16 + f * 14} 96C${-8 + f * 6} 60 4 30 6 6Z`} fill={d} /><path d={`M4 4C20 30 ${34 + f * 8} 50 ${46 + f * 14} 88L${30 + f * 14} 80L${16 + f * 14} 96C${8 + f * 6} 60 -4 30 -6 6Z`} fill={mix(c, '#20061c', 0.18)} /></>}{[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1) rotate(${f * 4 * k})`}><path d="M0 0C20 -46 84 -66 96 -34C106 -4 92 34 66 30C40 26 16 12 0 0Z" fill={c} /><path d="M6 -2C34 -18 66 -18 78 -6C70 12 44 12 6 2Z" fill={d} /><path d="M18 -22C40 -44 74 -50 84 -34C66 -38 42 -32 18 -22Z" fill={l} /></g>)}<path d="M-15 -14Q0 -20 15 -14Q20 0 15 14Q0 20 -15 14Q-20 0 -15 -14Z" fill={c} /><path d="M-9 -11Q-13 0 -9 11M2 -13Q-2 0 2 13" stroke={d} strokeWidth={2.5} fill="none" /></g>; };


export const C0294QuiltedHeartBox: React.FC = () => {
  const t = useT();
const a = wave(t, 1) * 0.5, HT = Array.from({length: 90}, (_, i) => { const v = (i / 90) * TAU; return [16 * Math.sin(v) ** 3 * 21, -(13 * Math.cos(v) - 5 * Math.cos(2 * v) - 2 * Math.cos(3 * v) - Math.cos(4 * v)) * 21 - 30]; });
  const pr = (x: number, z: number, h: number) => { const X = x * Math.cos(a) - z * Math.sin(a), Z = x * Math.sin(a) + z * Math.cos(a); return [720 + X, 560 + Z * 0.62 - h]; };
  const top = HT.map((p) => pr(p[0] * 1.05, p[1] * 1.05, 130)), low = HT.map((p) => pr(p[0] * 1.05, p[1] * 1.05, 40)), b0 = HT.map((p) => pr(p[0], p[1], 50)), b1 = HT.map((p) => pr(p[0], p[1], -120));
  const wall = (A: number[][], B: number[][], c: string) => A.map((p, i) => { const q = A[(i + 1) % 90], r = B[(i + 1) % 90], s = B[i]; if (q[0] - p[0] > 0.0) return null; const n = Math.atan2(q[1] - p[1], q[0] - p[0]), l = 0.5 + 0.5 * Math.cos(n + 2.4); return <path key={i} d={pl([p, q, r, s])} fill={mix(mix(c, '#1a0008', 0.5), mix(c, '#ffffff', 0.3), l * l)} stroke={mix(mix(c, '#1a0008', 0.5), mix(c, '#ffffff', 0.3), l * l)} strokeWidth={1} />; });
  const gr: number[][] = []; for (let i = -7; i <= 7; i++) for (let j = -7; j <= 7; j++) gr.push([(i - j) * 46, (i + j) * 46 - 20]);
  return <AbsoluteFill><Svg>
    <defs><Lg id="bg" a={[0, 0, 1, 1]} s={[[0, '#fbe6de'], [1, '#e8b9b0']]} /><clipPath id="hc"><path d={pl(top)} /></clipPath><Lg id="tp" a={[0, 0, 1, 1]} s={[[0, '#ff6a78'], [0.5, '#d21d38'], [1, '#8f0a24']]} /></defs><rect width={W} height={H} fill="url(#bg)" /><Gl x={720} y={500} r={820} c="#fff6ee" o={0.75} /><Sh x={740} y={730} r={480} k={0.38} o={0.5} c="#5a0a1c" />
    {wall(b0, b1, '#b8142e')}<path d={pl(b1.map((p) => [p[0], p[1]]))} fill="none" />{wall(top, low, '#e8b65a')}
    <path d={pl(top)} fill="url(#tp)" /><g clipPath="url(#hc)">{gr.map((c, i) => { const q = [[0, -46], [46, 0], [0, 46], [-46, 0]].map(([x, y]) => pr(c[0] + x, c[1] + y, 130)), m = pr(c[0], c[1], 142), gl = pulse(t, md((c[0] - c[1]) / 1500 + 0.5), 0.09); return <g key={i}><path d={pl([q[0], q[3], m])} fill="#ff98a0" opacity={0.42 + gl * 0.5} /><path d={pl([q[0], q[1], m])} fill="#ff6a78" opacity={0.25 + gl * 0.6} /><path d={pl([q[1], q[2], m])} fill="#5a0216" opacity={0.42} /><path d={pl([q[2], q[3], m])} fill="#8f0a24" opacity={0.3} /></g>; })}{gr.map((c, i) => { const q = pr(c[0], c[1] + 46, 130); return <circle key={i} cx={q[0]} cy={q[1]} r={6.5} fill="#ffe7b0" stroke="#8a5a1c" strokeWidth={1.5} />; })}
      <path d={pl([pr(-500, -44, 136), pr(500, -44, 136), pr(500, 44, 136), pr(-500, 44, 136)])} fill="#f1cf94" /><path d={pl([pr(-500, -30, 137), pr(500, -30, 137), pr(500, -14, 137), pr(-500, -14, 137)])} fill="#fff6dc" opacity={0.8} /></g>
    <path d={pl(top)} fill="none" stroke="#f6dca0" strokeWidth={9} strokeLinejoin="round" /><g transform={`translate(${pr(0, 0, 160)[0]} ${pr(0, 0, 160)[1]}) rotate(${(a * 180) / Math.PI * 0.5})`}><Bow x={0} y={0} s={1.5} c="#f1cf94" f={wave(t, 2)} /></g>
    {many(26, 8, (r) => [260 + r() * 940, 200 + r() * 620, r(), 4 + r() * 8]).map((p, i) => <path key={i} d={star(p[3] * 2.2, p[3] * 0.4, 4)} transform={`translate(${p[0]} ${p[1]}) scale(${Math.max(0, wave(t, 2, p[2]))})`} fill="#fff" />)}
    {[0, 1, 2, 3, 4, 5].map((i) => { const u = md(t + i / 6); return <path key={i} d={heart(20 + (i % 3) * 8)} transform={`translate(${1320 + (i * 97) % 460 + Math.sin(u * 7) * 26} ${1060 - u * 1000}) scale(${Math.sin(u * Math.PI)}) rotate(${Math.sin(u * 9) * 12})`} fill="#d21d38" opacity={0.28} />; })}
  </Svg></AbsoluteFill>;
};
