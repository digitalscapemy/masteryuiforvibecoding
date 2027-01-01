import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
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

export const X0521ButterflyReeds: React.FC = () => {
  const t = useT(), B = [[1180, 380, 1.25, 0, 0], [1560, 300, 0.95, 0.3, 1], [820, 480, 0.85, 0.6, 2], [1740, 560, 0.8, 0.45, 0], [1380, 610, 0.7, 0.8, 2], [520, 600, 0.55, 0.15, 1]], C = [['#ffb02e', '#ff6a3c', '#fff0b0'], ['#5fd0e8', '#3f7fd6', '#e6fbff'], ['#ff8ab0', '#d8508a', '#ffe6ee']];
  const reed = (x: number, y: number, h: number, c: string, p: number, k: any, w = 7) => { const s = (wave(t, 2, -x / 1900 + p * 0.1) * 0.7 + wave(t, 1, p) * 0.4) * h * 0.11; return <g key={k}><path d={`M${f1(x - w)} ${y}Q${f1(x + s * 0.3)} ${f1(y - h * 0.5)} ${f1(x + s)} ${f1(y - h)}Q${f1(x + w + s * 0.3)} ${f1(y - h * 0.5)} ${f1(x + w)} ${y}Z`} fill={c} />{h > 240 && <path d={`M${f1(x + s * 0.92)} ${f1(y - h * 0.94)}q-9 -26 ${f1(s * 0.1 + 4)} -62q15 30 4 62Z`} fill={mix(c, '#e9c98a', 0.55)} />}</g>; };
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#1f2f66'], [0.4, '#5a5aa0'], [0.7, '#e08a8a'], [1, '#ffd29a']]} /></defs><Full f="url(#sk)" />{rng(3, 34, (r, i) => <path key={i} d={`M${f1(r() * W - 200)} ${f1(r() * 620)}q${f1(150 + r() * 200)} ${f1(r() * 30 - 15)} ${f1(300 + r() * 500)} ${f1(r() * 20 - 10)}`} stroke={['#8a80c0', '#ffb0a0', '#3a4a86', '#ffe0b8'][i % 4]} strokeWidth={f1(14 + r() * 34)} opacity={0.16} strokeLinecap="round" fill="none" />)}<Stars t={t} n={50} seed={6} h={300} />
      <circle cx={380} cy={640} r={92} fill="#fff0cc" opacity={0.95} /><Glow x={380} y={640} r={420} c="#ffdf9a" o={0.7} /><path d="M0 760C260 680 520 720 800 690C1100 640 1500 700 1920 660V1080H0Z" fill="#5a4a86" /><path d="M0 820C400 760 900 820 1300 770C1600 750 1800 780 1920 760V1080H0Z" fill="#3a3468" />
      {rng(5, 70, (r, i) => reed(r() * W, 940, 160 + r() * 200, ['#4a4a80', '#5c5490'][i % 2], r(), i, 5))}
      {B.map(([x, y, s, p, ci], i) => { const sy = wave(t, 1, p) * 16, by = wave(t, 2, p + 0.1) * 10, fl = 0.42 + 0.58 * Math.abs(Math.cos(TAU * (t * 4 + p) / 1)), c = C[ci], g = 0.82 + 0.14 * wave(t, 3, p); return <g key={i}><path d={`M${x} 1000Q${f1(x + sy * 0.3)} ${f1((1000 + y) / 2)} ${f1(x + sy)} ${f1(y + by + 20)}`} stroke="#c9a468" strokeWidth={8 * s} fill="none" strokeLinecap="round" /><Glow x={x + sy} y={y + by} r={330 * s} c={c[0]} o={f1(g * 0.55)} /><g transform={`translate(${f1(x + sy)} ${f1(y + by)}) rotate(${f1(-10 + wave(t, 1, p) * 8)}) scale(${s})`}>{[-1, 1].map((f) => <g key={f} transform={`scale(${f1(f * fl)} 1)`}><path d="M6 -6C40 -110 130 -170 196 -140C226 -110 196 -20 120 14C80 30 30 20 6 6Z" fill={c[0]} /><path d="M6 6C50 20 120 30 136 78C146 130 90 160 56 126C30 96 10 50 6 6Z" fill={c[1]} /><path d="M26 -14C60 -80 120 -124 168 -112C180 -90 156 -36 106 -8C76 6 44 0 26 -14Z" fill={c[2]} opacity={0.75} /><circle cx={138} cy={-88} r={17} fill={c[1]} /><circle cx={98} cy={-48} r={12} fill={c[1]} /><path d="M40 30C70 40 104 56 106 84C100 108 74 104 62 84Z" fill={c[2]} opacity={0.6} /><path d="M6 -6C40 -110 130 -170 196 -140C226 -110 196 -20 120 14C80 30 30 20 6 6M6 6C50 20 120 30 136 78C146 130 90 160 56 126C30 96 10 50 6 6M6 0L190 -130M6 0L204 -60M6 4L124 110" stroke="#7a4420" strokeWidth={4.5} fill="none" strokeLinejoin="round" opacity={0.8} /></g>)}<path d="M-9 -44C-11 -60 11 -60 9 -44L7 56C4 76 -4 76 -7 56Z" fill="#6a3418" /><path d={`M-4 -54Q${f1(-26 + by * 0.3)} -96 -44 -100M4 -54Q${f1(26 + by * 0.3)} -96 44 -100`} stroke="#6a3418" strokeWidth={5} fill="none" strokeLinecap="round" /><circle cx={-44} cy={-100} r={6} fill="#6a3418" /><circle cx={44} cy={-100} r={6} fill="#6a3418" /></g></g>; })}
      {rng(7, 110, (r, i) => reed(r() * W, 1100, 200 + r() * 260 * (0.4 + 0.6 * Math.abs(r() - 0.3)), ['#22244e', '#2c2c5c', '#1a1c40', '#3a3468'][i % 4], r(), i))}
      {rng(9, 24, (r, i) => { const p = r(); return <circle key={i} cx={f1(r() * W + wave(t, 1, p) * 50)} cy={f1(620 + r() * 380 + wave(t, 2, p) * 24)} r={4} fill="#fff0a8" opacity={f1(0.5 + 0.5 * wave(t, 3, p * 5))} />; })}
    </Svg>
  );
};
