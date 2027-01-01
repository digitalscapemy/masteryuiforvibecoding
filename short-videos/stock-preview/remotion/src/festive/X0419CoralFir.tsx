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
const Shade: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="url(#sd)" opacity={o} />;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0419CoralFir: React.FC = () => {
  const t = useT(), cx = 1260, C = ['#ff7f8a', '#ffb05c', '#f25f9a', '#9a6fe0', '#ff6a5a', '#ffd06a'];
  const fish = (i: number, s: number, c1: string, c2: string, k: number) => { const fl = wave(t, 10, i * 0.13) * 14; return <g transform={`scale(${s} ${Math.abs(s)})`}><path d={`M-44 0L${-84 + fl * 0.3} ${-28 + fl}L-74 0L${-84 + fl * 0.3} ${28 + fl}Z`} fill={c2} /><path d="M-10 -26C6 -50 30 -48 34 -42C28 -34 26 -26 24 -20Z" fill={c2} /><path d="M-52 0C-28 -36 30 -40 62 -2C30 36 -28 34 -52 0Z" fill={c1} /><path d="M-18 -26C-10 -8 -10 10 -18 24L-2 28C6 10 6 -10 -2 -30ZM22 -28C30 -10 30 10 22 26L32 20C40 6 40 -8 32 -22Z" fill={c2} opacity={0.85} /><circle cx={44} cy={-6} r={6} fill="#fff" /><circle cx={45} cy={-6} r={3.4} fill="#16213c" /></g>; };
  const F = ar(13, (i) => { const k = 0.1 + (i / 13) * 0.86, sp = i % 3 === 2 ? -1 : 1, a = i * 1.9 + sp * t * TAU, r = 120 + k * 330, s = 0.62 + (i % 4) * 0.14, z = Math.sin(a); return {z, e: <T key={i} x={cx + Math.cos(a) * r} y={170 + k * 660 + z * r * 0.17 + wave(t, 2, i * 0.2) * 9} s={f1((1 + z * 0.24) * 100) / 100}>{fish(i, (-Math.sin(a) * sp > 0 ? 1 : -1) * s * (0.35 + 0.65 * Math.abs(Math.sin(a))), ['#ffd23f', '#3fc3ff', '#ff8f3f', '#f9f4ff'][i % 4], ['#2b5fd0', '#ffe27a', '#ffffff', '#7a4fd0'][i % 4], i)}</T>}; });
  return (
    <Svg>
      <defs><Lg id="wa" s={[[0, '#6fe3de'], [0.35, '#22a6c0'], [0.75, '#11608f'], [1, '#0b3a66']]} /><Lg id="ry" s={[[0, '#eafff6', 0.5], [1, '#eafff6', 0]]} /><Lg id="sa" s={[[0, '#e7cf9a'], [1, '#7c8a86']]} /></defs><Full f="url(#wa)" />
      {ar(7, (i) => { const x = 250 + i * 270 + wave(t, 1, i * 0.16) * 46; return <path key={i} d={poly([[x - 40, -20], [x + 60, -20], [x - 130, 960], [x - 330, 960]])} fill="url(#ry)" opacity={f1(0.35 + 0.2 * wave(t, 1, i * 0.37))} />; })}
      <path d="M0 850C140 740 260 760 380 830C460 720 620 730 720 850C900 800 1100 830 1920 760V1080H0Z" fill="#0f5a84" opacity={0.7} />{ar(11, (i) => { const x = 40 + i * 76 + (i > 6 ? 900 : 0), h = 210 + (i % 4) * 70; return <path key={i} d={sm(ar(7, (j) => [x + wave(t, 1, j * 0.13 + i * 0.1) * j * 7, 960 - (j / 6) * h]))} stroke={i % 2 ? '#1c8a78' : '#136a6c'} strokeWidth={20 - (i % 3) * 4} strokeLinecap="round" fill="none" opacity={0.75} />; })}
      <path d="M0 930C400 880 800 940 1200 915C1500 900 1700 930 1920 905V1080H0Z" fill="url(#sa)" />{rng(3, 70, (r, i) => <ellipse key={i} cx={f1(r() * W)} cy={f1(945 + r() * 125)} rx={f1(3 + r() * 10)} ry={f1(2 + r() * 4)} fill={i % 2 ? '#fff3cf' : '#7f7a66'} opacity={0.5} />)}
      <Shade x={cx} y={950} w={430} h={46} />
      {F.filter((f) => f.z < 0).map((f) => f.e)}
      <path d={`M${cx - 46} 950L${cx - 20} 200L${cx + 20} 200L${cx + 46} 950Z`} fill="#7a3f62" />
      {ar(9, (j) => { const k = j / 8, y = 232 + k * 660, w = 60 + k * 300, n = 5 + Math.round(k * 7); return <g key={j}>{ar(n, (i) => { const u = n > 1 ? i / (n - 1) - 0.5 : 0, x = cx + u * 2 * w * 0.92, c = C[(i * 2 + j) % 6], s = 0.72 + k * 0.5, sw = wave(t, 1, i * 0.08 + j * 0.11) * 4, ty = (i + j) % 4; return <T key={i} x={x} y={y + (1 - Math.abs(u) * 2) * 22 + Math.abs(u) * 30} r={u * 78 + sw} s={f1(s * 100) / 100}>{ty === 0 ? <g>{[-44, -20, 6, 30, 50].map((a, m) => <path key={m} d={`M0 16Q${a * 0.5} -20 ${a * 1.25} ${-64 - (m % 2) * 22}`} stroke={m % 2 ? c : mix(c, '#3a1050', 0.22)} strokeWidth={15} strokeLinecap="round" fill="none" />)}{[-44, 6, 50].map((a, m) => <circle key={m} cx={a * 1.25} cy={-66} r={4.5} fill="#fff" opacity={0.7} />)}</g> : ty === 1 ? <g><path d="M-62 4C-66 -56 -30 -86 2 -84C40 -86 68 -52 60 4C30 22 -30 22 -62 4Z" fill={c} />{ar(6, (m) => <path key={m} d={`M${-44 + m * 17} 2C${-50 + m * 20} -24 ${-30 + m * 14} -44 ${-34 + m * 14} -66`} stroke={mix(c, '#3a1050', 0.36)} strokeWidth={5} fill="none" strokeLinecap="round" />)}</g> : ty === 2 ? <g>{[-32, 0, 32].map((a, m) => <g key={m}><path d={`M${a - 15} 14L${a * 1.2 - 21} ${-62 - (m % 2) * 24}L${a * 1.2 + 21} ${-62 - (m % 2) * 24}L${a + 15} 14Z`} fill={c} /><ellipse cx={a * 1.2} cy={-62 - (m % 2) * 24} rx={21} ry={9} fill={mix(c, '#3a1050', 0.6)} stroke={mix(c, '#ffffff', 0.4)} strokeWidth={4} /></g>)}</g> : <g>{ar(9, (m) => <path key={m} d={`M0 14Q${(m - 4) * 7} -30 ${f1((m - 4) * 15 + sw * 2)} ${-66 + Math.abs(m - 4) * 5}`} stroke={mix(c, '#ffffff', 0.25)} strokeWidth={8} strokeLinecap="round" fill="none" />)}{ar(9, (m) => <circle key={m} cx={f1((m - 4) * 15 + sw * 2)} cy={-66 + Math.abs(m - 4) * 5} r={7} fill={mix(c, '#ffffff', 0.7)} />)}</g>}</T>; })}</g>; })}
      <Glow x={cx} y={150} r={150} c="#ffe9a0" o={0.7 + 0.2 * wave(t, 2)} /><path d={star(cx, 156, 78, 5, 0.5)} fill="#ffb13c" stroke="#ffb13c" strokeWidth={16} strokeLinejoin="round" />{ar(5, (i) => [0.35, 0.65, 0.9].map((k) => <circle key={i + '' + k} cx={f1(cx + Math.sin(i * TAU / 5) * 74 * k)} cy={f1(156 - Math.cos(i * TAU / 5) * 74 * k)} r={f1(7 - k * 3)} fill="#fff0b8" />))}
      {F.filter((f) => f.z >= 0).map((f) => f.e)}
      {rng(14, 34, (r, i) => { const x = [310, 800, 1620][i % 3] + (r() - 0.5) * 70, k = mod(r() + t * 2), s = 4 + r() * 12; return <g key={i} opacity={f1(Math.min(1, (1 - k) * 4, k * 8))}><circle cx={f1(x + wave(t, 3, r()) * 14)} cy={f1(940 - k * 960)} r={f1(s)} fill="#dffcff" fillOpacity={0.25} stroke="#eaffff" strokeWidth={2.4} /></g>; })}
    </Svg>
  );
};
