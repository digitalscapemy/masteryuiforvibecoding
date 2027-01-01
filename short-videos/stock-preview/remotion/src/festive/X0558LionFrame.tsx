import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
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
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
/** Titik elips (arah jam). */
const el = (x: number, y: number, a: number, b: number, n = 40, s = 0, e = TAU) => ar(n + 1, (i) => { const q = s + ((e - s) * i) / n; return [x + Math.cos(q) * a, y + Math.sin(q) * b]; });
/** Bulu: gerigi lembut di sebelah luar garisan titik p (arah jam), panjang l, n helai, condong s. */
const tuft = (p: number[][], l: number, n: number, s = 0) => { const at = (u: number) => { const q = Math.min(0.99999, u) * (p.length - 1), m = Math.floor(q); return [lerp(p[m][0], p[m + 1][0], q - m), lerp(p[m][1], p[m + 1][1], q - m)]; }; let d = ''; for (let i = 0; i < n; i++) { const a = at(i / n), b = at((i + 1) / n), dx = b[0] - a[0], dy = b[1] - a[1], h = Math.hypot(dx, dy) || 1, X = dy / h, Y = -dx / h, k = l * (i % 2 ? 0.82 : 1); d += `${i ? '' : `M${f1(a[0])} ${f1(a[1])}`}Q${f1(a[0] + X * k * 0.6)} ${f1(a[1] + Y * k * 0.6)} ${f1((a[0] + b[0]) / 2 + X * k + (dx / h) * s)} ${f1((a[1] + b[1]) / 2 + Y * k + (dy / h) * s)}Q${f1(b[0] + X * k * 0.45)} ${f1(b[1] + Y * k * 0.45)} ${f1(b[0])} ${f1(b[1])}`; } return d + 'Z'; };

export const X0558LionFrame: React.FC = () => {
  const t = useT(), k = ss(0.06, 0.34, t) * (1 - ss(0.66, 0.94, t)), K = '#4a2618', o = {stroke: K, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const}, fl = wave(t, 1) * 7;
  const at = (i: number) => `translate(${f1(740 + (i - 2) * 218 * k)} ${f1(560 - (i - 2) * 26 * k + fl)}) skewY(${f1(-6 * k)}) scale(${f1(lerp(1.24, 0.72, k))} ${f1(lerp(1.24, 0.98, k))})`;
  const sh = 'M-170 60C-196 -80 -120 -190 0 -190C120 -190 196 -80 170 60C160 130 80 140 0 130C-80 140 -160 130 -170 60Z';
  return (
    <Svg bg="#f6e8cc">
      <defs><Rg id="bg" a={[0.36, 0.5, 0.8]} s={[[0, '#fff6e2'], [1, '#ecd4a8']]} /><pattern id="gr" width={60} height={60} patternUnits="userSpaceOnUse"><path d="M60 0H0V60" fill="none" stroke="#d2b27c" strokeWidth={2} opacity={0.4} /></pattern></defs><Full f="url(#bg)" /><Full f="url(#gr)" /><path d="M0 930H1920V1080H0Z" fill="#c98f58" /><path d="M0 930H1920V942H0Z" fill="#8a5a34" />{[[1500, 1000, 6], [1560, 1024, -4], [1420, 1030, 2]].map(([x, y, r], i) => <path key={i} d="M0 0H330" stroke={['#e6c07a', '#d9a95c', '#f0d39a'][i]} strokeWidth={13} strokeLinecap="round" transform={`translate(${x} ${y}) rotate(${r})`} />)}<ellipse cx={740} cy={930} rx={f1(lerp(260, 700, k))} ry={24} fill="#8a5a34" opacity={0.3} />
      <path d={`M${f1(740 - 500 * k)} ${f1(560 + 52 * k + fl)}L${f1(740 + 500 * k)} ${f1(560 - 52 * k + fl)}`} stroke={K} strokeWidth={4} strokeDasharray="14 12" opacity={0.6 * k} />
      <g transform={at(0)}><path d={tuft(el(0, -20, 196, 186), 84, 30, wave(t, 2) * 8)} fill="#ffc23c" {...o} /><path d={tuft(el(0, -20, 170, 162), 60, 26, wave(t, 2, 0.1) * 8)} fill="#e8402f" {...o} /><circle cy={-20} r={120} fill="#f6e8cc" {...o} /></g>
      <g transform={at(1)}><path d={sh} fill="#f6e8cc" fillOpacity={0.3} stroke="#c98a3c" strokeWidth={13} /><path d={sh} fill="none" stroke="#f0cf8a" strokeWidth={5} />{[-0.66, -0.33, 0, 0.33, 0.66].map((u) => <g key={u}><path d={`M${u * 100} -186C${u * 300} -100 ${u * 300} 40 ${u * 150} 130`} stroke="#c98a3c" strokeWidth={9} fill="none" /><path d={`M${u * 100} -186C${u * 300} -100 ${u * 300} 40 ${u * 150} 130`} stroke="#f0cf8a" strokeWidth={3} fill="none" /></g>)}{[-120, -60, 0, 60].map((y) => { const w = 176 * Math.sqrt(1 - ((y + 20) / 190) ** 2); return <g key={y}><path d={`M${f1(-w)} ${y}Q0 ${y + 40} ${f1(w)} ${y}`} stroke="#c98a3c" strokeWidth={9} fill="none" />{[-0.5, 0, 0.5].map((u) => <rect key={u} x={f1(u * w * 1.1 - 7)} y={f1(y + 20 - Math.abs(u) * 16 - 7)} width={14} height={14} rx={3} fill="#e8402f" />)}</g>; })}</g>
      <g transform={at(2)}><path d={sh} fill="#e8402f" {...o} /><path d="M-40 -186C-30 -130 -30 -110 0 -96C30 -110 30 -130 40 -186Z" fill="#ffc23c" {...o} />{[-1, 1].map((s) => <g key={s}><path d={`M${s * 126} 50q${s * 34} -6 ${s * 28} -40q${s * -26} -20 ${s * -40} 4q0 20 ${s * 20} 18`} stroke="#ffc23c" strokeWidth={9} fill="none" strokeLinecap="round" /><circle cx={s * 78} cy={-34} r={54} fill="#7a1420" {...o} /><path d={`M${s * 40} 90q${s * 50} 16 ${s * 90} -10`} stroke="#ffc23c" strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}</g>
      <g transform={at(3)}>{[-1, 1].map((s) => <g key={s}><circle cx={s * 78} cy={-34} r={48} fill="#fff" {...o} /><circle cx={s * 70} cy={-30} r={26} fill="#1c1018" /><circle cx={s * 70 - 9} cy={-41} r={9} fill="#fff" /><path d={`M${s * 130} -134C${s * 170} -210 ${s * 220} -200 ${s * 230} -180C${s * 226} -130 ${s * 190} -100 ${s * 160} -92Z`} fill="#2f9c74" {...o} /></g>)}<path d="M-50 44C-60 14 -30 4 0 2C30 4 60 14 50 44C30 64 -30 64 -50 44Z" fill="#2f9c74" {...o} /><path d="M-96 84C-90 150 -50 172 0 172C50 172 90 150 96 84Q0 110 -96 84Z" fill="#e8402f" {...o} /><path d="M-70 98C-60 136 -34 146 0 146C34 146 60 136 70 98Q0 118 -70 98Z" fill="#5a0c1c" /></g>
      <g transform={at(4)}>{[-1, 1].map((s) => <path key={s} d={tuft([[20, -74], [60, -108], [112, -102], [140, -66]].map(([x, y]) => [x * s, y]).sort((a, b) => a[0] - b[0]), 46, 9, wave(t, 2) * 5)} fill="#fff8ea" {...o} />)}<path d={tuft([[110, 88], [0, 104], [-110, 88]], 40, 13, wave(t, 2, 0.2) * 8)} fill="#fff8ea" {...o} /><path d="M-24 -184C-40 -236 -10 -262 22 -272C14 -246 34 -226 26 -184Z" fill="#ffc23c" {...o} /><path d={tuft(el(0, -182, 36, 14), 24, 12)} fill="#fff8ea" {...o} /><circle cy={-128} r={25} fill="#fff8ea" {...o} /><circle cy={-128} r={15} fill="#9ad8ec" />{[-1, 1].map((s) => <circle key={s} cx={f1(s * 88)} cy={f1(54 + wave(t, 2, 0.1) * 4)} r={17} fill="#ff8a3c" {...o} />)}</g>
      {ar(5, (i) => { const x = 740 + (i - 2) * 218 * k; return <g key={i} opacity={f1(ss(0.7, 1, k))}><path d={`M${f1(x)} ${f1(800 - (i - 2) * 26 * k)}V864`} stroke={K} strokeWidth={4} strokeDasharray="5 9" /><circle cx={f1(x)} cy={876} r={15} fill={['#ffc23c', '#d9a95c', '#e8402f', '#2f9c74', '#fff8ea'][i]} stroke={K} strokeWidth={4} /></g>; })}
    </Svg>
  );
};
