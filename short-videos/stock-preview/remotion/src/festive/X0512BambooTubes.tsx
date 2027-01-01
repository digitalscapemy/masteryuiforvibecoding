import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const leaf = (l: number, w: number) => `M0 0C${f1(l * 0.25)} ${f1(-w)} ${f1(l * 0.75)} ${f1(-w * 0.8)} ${f1(l)} 0C${f1(l * 0.75)} ${f1(w * 0.8)} ${f1(l * 0.25)} ${f1(w)} 0 0Z`;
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

export const X0512BambooTubes: React.FC = () => {
  const t = useT(), B = [[1000, 900, 400, 92], [1200, 940, 620, 116], [1400, 910, 480, 100], [1580, 950, 700, 124], [1780, 930, 380, 96], [860, 950, 250, 78]];
  return (
    <Svg bg="#06140f">
      <defs><Rg id="bg" a={[1350, 620, 1150]} u s={[[0, '#2c4a2a'], [0.4, '#13291d'], [1, '#04100c']]} /><Lg id="bb" a={[0, 0, 1, 0]} s={[[0, '#3a4a1c'], [0.3, '#9ab04e'], [0.55, '#6f8434'], [1, '#222e10']]} /><Rg id="in" s={[[0, '#fff6c8'], [0.5, '#ffcf6a'], [1, '#c98a2a']]} /></defs><Full f="url(#bg)" />
      {ar(15, (i) => { const x = i * 136 + 20, s = wave(t, 1, i * 0.13) * 8; return <g key={i} opacity={0.4}><path d={`M${x - 15} 1080C${x - 11} 700 ${f1(x - 9 + s)} 300 ${f1(x - 9 + s * 2)} -20H${f1(x + 13 + s * 2)}C${f1(x + 13 + s)} 300 ${x + 11} 700 ${x + 15} 1080Z`} fill={['#1c3a26', '#234a30'][i % 2]} />{ar(7, (j) => <path key={j} d={`M${f1(x - 15 + s * (1 - j / 7))} ${80 + j * 150}h30`} stroke="#0a1c12" strokeWidth={5} />)}</g>; })}
      {rng(4, 46, (r, i) => { const x = r() * W, y = r() * 330, f = r() > 0.5 ? 1 : -1; return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(70 * f + 50 + wave(t, 1, r()) * 7)})`}><path d={leaf(90 + r() * 70, 11)} fill={['#2f5f38', '#1f4a2c', '#3f7a46'][i % 3]} opacity={0.75} /></g>; })}
      <path d="M0 880C300 820 700 880 1100 850C1500 830 1700 860 1920 840V1080H0Z" fill="#16301f" />{rng(8, 200, (r, i) => <circle key={i} cx={f1(r() * W)} cy={f1(880 + r() * 200)} r={f1(8 + r() * 19)} fill={['#1f4428', '#2c5a32', '#183820', '#3a6c3a'][i % 4]} />)}
      {[[260, 960, 150, 66], [520, 1000, 96, 46], [700, 940, 70, 34]].map(([x, y, a, b], i) => <g key={i}><path d={`M${x - a} ${y}C${x - a} ${y - b} ${x - a * 0.4} ${y - b * 1.5} ${x} ${y - b * 1.4}C${x + a * 0.6} ${y - b * 1.3} ${x + a} ${y - b * 0.6} ${x + a} ${y}C${x + a * 0.5} ${y + b * 0.3} ${x - a * 0.5} ${y + b * 0.3} ${x - a} ${y}Z`} fill="#3a4642" /><path d={`M${x + a * 0.2} ${y - b * 1.38}C${x + a * 0.6} ${y - b * 1.2} ${x + a} ${y - b * 0.6} ${x + a} ${y}C${x + a * 0.7} ${y - b * 0.5} ${x + a * 0.5} ${y - b} ${x + a * 0.2} ${y - b * 1.38}Z`} fill="#c9a860" opacity={0.3} /></g>)}
      {B.slice().sort((p, q) => p[1] - q[1]).map(([x, y, h, w], i) => { const g = 0.84 + 0.08 * wave(t, 4, i * 0.19) + 0.06 * wave(t, 9, i * 0.31), T0 = y - h; return <g key={i}><Glow x={x} y={y - h * 0.45} r={h * 0.72 + 120} c="#ffc85a" o={0.5 * g} /><ellipse cx={x} cy={y + 6} rx={w * 1.7} ry={26} fill="#ffcf6a" opacity={0.4 * g} />
        <path d={`M${x - w / 2} ${y}V${T0 + 26}L${x + w / 2} ${T0 - 46}V${y}C${x + w / 2} ${y + 17} ${x - w / 2} ${y + 17} ${x - w / 2} ${y}Z`} fill="url(#bb)" /><ellipse cx={x} cy={T0 - 10} rx={w * 0.62} ry={w * 0.19} fill="#e3d9a0" transform={`rotate(${f1((Math.atan2(-72, w) * 180) / Math.PI)} ${x} ${T0 - 10})`} /><ellipse cx={x} cy={T0 - 10} rx={w * 0.5} ry={w * 0.13} fill="url(#in)" opacity={g} transform={`rotate(${f1((Math.atan2(-72, w) * 180) / Math.PI)} ${x} ${T0 - 10})`} />
        {[0.34, 0.72].map((k) => <g key={k}><path d={`M${x - w / 2 - 3} ${y - h * k}Q${x} ${y - h * k + 15} ${x + w / 2 + 3} ${y - h * k}`} stroke="#2c3a14" strokeWidth={8} fill="none" /><path d={`M${x - w / 2 - 3} ${y - h * k - 6}Q${x} ${y - h * k + 9} ${x + w / 2 + 3} ${y - h * k - 6}`} stroke="#c9d68a" strokeWidth={4} fill="none" /></g>)}
        {ar(3, (sec) => { const y0 = y - h * [0.17, 0.53, 0.84][sec], rr = Math.min(w * 0.36, h * 0.13), n = [12, 16, 10][sec]; return <g key={sec}>{ar(n, (m) => { const a = (m / n) * TAU + sec, k = m % 2 ? 1 : 0.62, dx = Math.cos(a) * rr * k, dy = Math.sin(a) * rr * k * 1.15, on = 0.6 + 0.4 * wave(t, 2, m / n + i * 0.2 + sec * 0.3); return <g key={m}><circle cx={f1(x + dx)} cy={f1(y0 + dy)} r={f1(5.5 + on * 3.4)} fill="#ffb83c" opacity={f1(0.5 * on)} /><circle cx={f1(x + dx)} cy={f1(y0 + dy)} r={4.6} fill="#fff6cf" opacity={f1(0.5 + 0.5 * on)} /></g>; })}<path d={`M${x - 6} ${y0}a6 9 0 1 0 12 0a6 9 0 1 0 -12 0`} fill="#fff6cf" /></g>; })}
        {ar(2, (s) => ar(Math.floor(h / 34), (m) => <circle key={s + '-' + m} cx={x + (s ? 1 : -1) * w * 0.42} cy={y - 20 - m * 34 + (s ? 0 : 12)} r={2.8} fill="#ffe08a" opacity={f1(0.5 + 0.4 * wave(t, 3, m * 0.12 + s * 0.5))} />))}</g>; })}
      {rng(11, 70, (r, i) => { const x = r() * W, y = 990 + r() * 90, s = wave(t, 2, x / 900) * 8; return <path key={i} d={`M${f1(x)} ${f1(y)}q${f1(s * 0.4)} -22 ${f1(s)} -46`} stroke={['#4a7c3c', '#2f5a30'][i % 2]} strokeWidth={5} strokeLinecap="round" fill="none" />; })}
      {rng(13, 30, (r, i) => { const k = mod(r() + t), x = 760 + r() * 1100; return <circle key={i} cx={f1(x + wave(t, 2, r()) * 30)} cy={f1(940 - k * 640)} r={f1(2 + r() * 3)} fill="#fff0a8" opacity={f1(0.8 * Math.sin(Math.PI * k))} />; })}
    </Svg>
  );
};
