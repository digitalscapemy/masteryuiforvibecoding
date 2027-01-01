import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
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

export const X0578CymbalClash: React.FC = () => {
  const t = useT(), u = mod(t * 4), op = u < 0.1 ? 0 : Math.sin(Math.PI * ((u - 0.1) / 0.9)) ** 1.15, h = Math.exp(-u * 4) * ss(0, 0.05, u) * (1 - ss(0.88, 1, u)), K = '#3a1420', R = '#d8303a', G = '#f2b84a', o = {stroke: K, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const}, sh = Math.sin(u * 70) * h * 7;
  const cy = (s: number) => <g transform={`translate(${f1(960 + s * (34 + op * 190))} ${f1(660 - op * 40)}) scale(${s} 1) rotate(${f1(op * 22 + sh * 0.3)})`}><path d={`M96 0C150 ${f1(40 + wave(t, 4) * 14)} 160 120 ${f1(210 + wave(t, 4, 0.1) * 26)} 170M100 6C130 70 120 140 ${f1(150 + wave(t, 4, 0.15) * 26)} 210`} stroke={R} strokeWidth={17} fill="none" strokeLinecap="round" /><path d={`M${f1(210 + wave(t, 4, 0.1) * 26)} 170l34 60M${f1(210 + wave(t, 4, 0.1) * 26)} 170l12 70M${f1(210 + wave(t, 4, 0.1) * 26)} 170l-14 66M${f1(150 + wave(t, 4, 0.15) * 26)} 210l30 62M${f1(150 + wave(t, 4, 0.15) * 26)} 210l4 70M${f1(150 + wave(t, 4, 0.15) * 26)} 210l-22 62`} stroke={R} strokeWidth={9} strokeLinecap="round" /><path d="M0 -250C30 -250 44 -140 44 0C44 140 30 250 0 250C-22 250 -34 140 -34 0C-34 -140 -22 -250 0 -250Z" fill={G} {...o} /><path d="M24 -70C80 -66 100 -40 100 0C100 40 80 66 24 70C40 30 40 -30 24 -70Z" fill="#ffd98a" {...o} /><path d="M12 -210C26 -180 32 -130 34 -84M34 84C32 130 26 180 12 210M-12 -190C-20 -120 -20 120 -12 190" {...o} strokeWidth={5} fill="none" /><path d="M62 -34C76 -26 80 -12 80 4" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" /></g>;
  return (
    <Svg bg="#fdf0dc">
      <circle cx={960} cy={660} r={f1(330 + 30 * h)} fill="#ffd9b0" opacity={0.7} />{ar(3, (i) => { const k = mod(u + i * 0.0) * 1 + i * 0.16; return <circle key={i} cx={960} cy={660} r={f1(280 + k * 420)} fill="none" stroke={R} strokeWidth={f1(9 * (1 - k * 0.7))} strokeDasharray="44 26" opacity={f1(Math.max(0, (1 - u) * ss(0, 0.06, u) * (0.6 - i * 0.16)))} />; })}
      {ar(28, (i) => { const a = (i / 28) * TAU + 0.05, L = i % 2 ? 120 : 210, d = 330 + (1 - h) * 190, c = Math.cos(a), s = Math.sin(a) * 0.86; return Math.abs(c) > 0.985 ? null : <path key={i} d={`M${f1(960 + c * d)} ${f1(660 + s * d)}L${f1(960 + c * (d + L * (0.25 + h)))} ${f1(660 + s * (d + L * (0.25 + h)))}`} stroke={i % 2 ? R : K} strokeWidth={i % 2 ? 8 : 11} strokeLinecap="round" opacity={f1(Math.min(1, h * 2.6))} />; })}
      {cy(-1)}{cy(1)}<g transform={`translate(960 660) scale(${f1(0.3 + 0.9 * (1 - h))})`} opacity={f1(Math.min(1, h * 1.9))}><path d={star(0, 0, 120, 12, 0.5, 15)} fill="#fff6e4" {...o} /></g>
      {[[300, 760, 0], [1640, 760, 0.5], [240, 420, 0.25], [1700, 400, 0.75], [500, 920, 0.4], [1430, 930, 0.9]].map(([x, y, p], i) => { const b = Math.abs(wave(t, 2, p)) * 26; return <g key={i} transform={`translate(${x} ${f1(y - b)}) rotate(${f1(wave(t, 2, p) * 12)})`}>{i % 3 === 2 ? <path d={star(0, 0, 32, 4, 0.34)} fill={G} {...o} strokeWidth={6} /> : i % 2 ? <path d="M-44 20C-70 20 -70 -14 -42 -14C-38 -44 6 -44 14 -16C36 -26 58 -8 48 20Z" fill="#fff6e4" {...o} strokeWidth={6} /> : <g><path d="M-16 26V-40L32 -52V12" fill="none" {...o} strokeWidth={6} /><ellipse cx={-28} cy={28} rx={15} ry={11} fill={R} {...o} strokeWidth={5} /><ellipse cx={20} cy={14} rx={15} ry={11} fill={R} {...o} strokeWidth={5} /></g>}</g>; })}<path d="M140 1010C500 994 1400 1020 1780 1004" {...o} strokeWidth={6} fill="none" /><path d="M700 1036H1220" {...o} strokeWidth={5} opacity={0.5} />
    </Svg>
  );
};
