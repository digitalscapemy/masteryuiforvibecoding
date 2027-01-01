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
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0437SpiralWorldTree: React.FC = () => {
  const t = useT(), G = '#e9c46a', cx = 1240, w = (y: number) => { const k = (y - 300) / 680; return 74 + 40 * k + 150 * Math.max(0, k - 0.62) ** 1.6 * 4; };
  const turns = 4.5, sp = (k: number) => { const y = 960 - k * 640, a = k * turns * TAU; return [cx + Math.cos(a) * (w(y) + 26), y + Math.sin(a) * 16, Math.sin(a)]; };
  const can = (x: number, y: number, r: number, s: number) => { const q = mulberry32(s); const pts = ar(26, (i) => { const a = (i / 26) * TAU, m = r * (0.9 + 0.16 * (i % 2) + q() * 0.08); return [x + Math.cos(a) * m * 1.15 + wave(t, 1, s * 0.13 + i * 0.05) * 5, y + Math.sin(a) * m * 0.8]; }); return <g key={s}><path d={sm(pts, true)} fill="#0f4034" stroke={G} strokeWidth={4} />{ar(Math.round(r / 6), (i) => { const a = q() * TAU, d = Math.sqrt(q()) * r * 0.8, u = x + Math.cos(a) * d * 1.15 + wave(t, 1, s * 0.13) * 5, v = y + Math.sin(a) * d * 0.75; return <path key={i} d={`M${f1(u - 15)} ${f1(v)}q15 -17 30 0M${f1(u - 9)} ${f1(v + 9)}q9 -9 18 0`} stroke={G} strokeWidth={2.6} fill="none" opacity={0.65} strokeLinecap="round" />; })}</g>; };
  const step = (i: number) => sp(i / 74);
  return (
    <Svg>
      <defs><Rg id="bg" a={[0.65, 0.42, 0.75]} s={[[0, '#1b6350'], [0.55, '#0d3b31'], [1, '#051d1a']]} /><Lg id="tk" a={[0, 0, 1, 0]} s={[[0, '#15463a'], [0.5, '#0e352d'], [1, '#08231f']]} /></defs><Full f="url(#bg)" /><Stars t={t} n={90} seed={6} c="#f5dc9a" />
      {[330, 440, 560].map((r, i) => <circle key={r} cx={cx} cy={330} r={r} stroke={G} strokeWidth={2} strokeDasharray={i % 2 ? '4 20' : '60 16 8 16'} fill="none" opacity={0.4} transform={`rotate(${f1((i % 2 ? -1 : 1) * t * 360)} ${cx} 330)`} />)}
      {ar(10, (i) => { const x = i * 108 + 10, h = 110 + (i * 67) % 130; return <path key={i} d={`M${x} 960V${960 - h}M${x - 46} 940L${x} ${960 - h}L${x + 46} 940ZM${x - 30} ${940 - h * 0.35}H${x + 30}`} stroke={G} strokeWidth={2.6} fill="none" opacity={0.35} strokeLinejoin="round" />; })}
      {[[970, 420, 150, 1], [1520, 400, 160, 2], [1060, 250, 150, 3], [1430, 230, 160, 4]].map(([x, y, r, s]) => can(x, y, r, s))}
      {[[-1, 520, 250, 400], [1, 500, 270, 380], [-1, 400, 150, 270], [1, 390, 170, 250]].map(([s, y, l, e], i) => <path key={i} d={`M${cx + s * 50} ${y}C${cx + s * 110} ${y - 20} ${cx + s * l * 0.7} ${e + 60} ${cx + s * l} ${e}`} stroke={G} strokeWidth={9 - i} fill="none" strokeLinecap="round" />)}
      {ar(74, (i) => i).filter((i) => step(i)[2] < 0).map((i) => { const a = step(i), b = step(i + 1); return <path key={i} d={`M${f1(a[0])} ${f1(a[1])}H${f1(b[0])}V${f1(b[1])}`} stroke={G} strokeWidth={3} fill="none" opacity={0.5} />; })}
      <path d={sm([...ar(12, (i) => [cx - w(300 + i * 62), 300 + i * 62]), ...ar(12, (i) => [cx + w(300 + (11 - i) * 62), 300 + (11 - i) * 62])], true)} fill="url(#tk)" stroke={G} strokeWidth={5} />
      {ar(9, (i) => <path key={i} d={sm(ar(10, (j) => { const y = 330 + j * 68; return [cx + ((i - 4) / 4.6) * w(y) + Math.sin(j * 0.9 + i) * 7, y]; }))} stroke={G} strokeWidth={2.2} fill="none" opacity={0.4} />)}
      {[[cx - 20, 870, 1.5], [cx + 46, 690, 1], [cx - 44, 560, 0.9], [cx + 30, 440, 0.8]].map(([x, y, s], i) => <g key={i}><Glow x={x} y={y} r={120 * s} c="#ffdf8a" o={0.55 + 0.25 * wave(t, 2, i * 0.3)} /><T x={x} y={y} s={s}><path d="M-26 40V-12A26 30 0 0 1 26 -12V40Z" fill="#ffe9a8" stroke={G} strokeWidth={5} /><path d="M0 -42V40M-26 4H26" stroke="#a87a24" strokeWidth={3} /><circle cx={12} cy={18} r={3.5} fill="#a87a24" /><path d="M-38 42H38" stroke={G} strokeWidth={6} strokeLinecap="round" /></T></g>)}
      {ar(74, (i) => i).filter((i) => step(i)[2] >= 0).map((i) => { const a = step(i), b = step(i + 1); return <g key={i}><path d={`M${f1(a[0])} ${f1(a[1])}H${f1(b[0])}V${f1(b[1])}`} stroke="#fff0c0" strokeWidth={5} fill="none" /><path d={`M${f1(a[0])} ${f1(a[1])}v-26`} stroke={G} strokeWidth={2.6} /></g>; })}
      {ar(10, (i) => { const k = mod(t + i / 10), p = sp(k), o = Math.min(1, k * 12, (1 - k) * 12) * (p[2] < -0.1 ? 0.18 : 1); return <g key={i} opacity={f1(o)}><Glow x={p[0]} y={p[1] - 30} r={92} c="#ffcf5c" /><circle cx={f1(p[0])} cy={f1(p[1] - 30)} r={10} fill="#fffbe0" /></g>; })}
      {can(1240, 190, 190, 5)}{can(1130, 340, 100, 6)}{can(1370, 340, 104, 7)}<Glow x={cx} y={50} r={170} c="#ffe9a0" o={0.75 + 0.2 * wave(t, 2)} /><path d={star(cx, 54, 50, 8, 0.36)} fill="#fff3c4" stroke={G} strokeWidth={3} />
      {ar(24, (i) => { const a = i * 2.4, d = 40 + (i * 37) % 250, x = cx + Math.cos(a) * d * 1.25, y = 290 + Math.sin(a) * d * 0.66, on = 0.3 + 0.7 * Math.max(0, wave(t, 1 + (i % 3), i * 0.3)); return <g key={i}><Glow x={x} y={y} r={44} c="#ffdf8a" o={f1(on)} /><circle cx={f1(x)} cy={f1(y)} r={6} fill="#fff3c4" /></g>; })}
      <path d={`M0 962C400 940 700 970 1000 958C1040 950 1060 930 1080 920M1400 920C1430 950 1460 962 1500 960C1640 950 1800 966 1920 956`} stroke={G} strokeWidth={5} fill="none" strokeLinecap="round" />{ar(40, (i) => <path key={i} d={`M${i * 50 + 10} ${980 + (i % 3) * 26}h${24 + (i % 4) * 12}`} stroke={G} strokeWidth={2.6} opacity={0.35} strokeLinecap="round" />)}
    </Svg>
  );
};
