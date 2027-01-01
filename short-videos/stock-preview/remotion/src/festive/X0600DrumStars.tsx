import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;

export const X0600DrumStars: React.FC = () => {
  const t = useT(), u = mod(t * 4), h = Math.exp(-u * 4) * ss(0, 0.06, u), X = 960, Y = 610, R = 230;
  return (
    <Svg bg="#1f3f78">
      <defs><Lg id="sk" s={[[0, '#16305f'], [1, '#3f78a8']]} /></defs><Full f="url(#sk)" />{[0, 1, 2].map((i) => { const k = (u + i) / 3; return <circle key={i} cx={X} cy={Y} r={f1(R + 40 + k * 460)} fill="none" stroke="#f6cf5c" strokeWidth={f1(13 * (1 - k))} opacity={f1(0.5 * (1 - k))} strokeDasharray={i === 1 ? '40 24' : undefined} />; })}
      {ar(34, (i) => { const r = mulberry32(i + 5), a = -Math.PI * (0.02 + (i / 33) * 0.96), d = 330 + r() * 560, x = X + Math.cos(a) * d * 1.12, y = Y + Math.sin(a) * d * 0.68, v = mod(u - d / 2600), b = Math.sin(Math.PI * Math.min(1, v / 0.6)) * (40 + r() * 34), s = 12 + r() * 22, c = ['#f6cf5c', '#fff0cc', '#f2906a', '#8fd0d8'][i % 4]; return <g key={i}><path d={`M${f1(x)} ${f1(y - b)}V${f1(y + 46)}`} stroke={c} strokeWidth={2.4} opacity={0.28} /><g transform={`translate(${f1(x)} ${f1(y - b)}) rotate(${f1(v * 90 + i * 20)})`}>{i % 3 === 0 ? <g><path d={star(0, 0, s * 1.3, 4, 0.2)} fill={c} /><path d={star(0, 0, s * 0.8, 4, 0.2, -45)} fill={c} /></g> : i % 3 === 1 ? <path d={star(0, 0, s, 5)} fill={c} /> : ar(4, (q) => <path key={q} d={`M0 ${f1(-s)}V${f1(s)}`} stroke={c} strokeWidth={4} strokeLinecap="round" transform={`rotate(${q * 45})`} />)}</g></g>; })}
      <g transform={`translate(${X} ${Y}) scale(${f1(1 + h * 0.07)})`}><circle r={R + 42} fill="#c8402f" /><circle r={R + 42} fill="none" stroke="#8f2a24" strokeWidth={9} />{ar(36, (i) => <circle key={i} cx={f1(Math.cos(i / 36 * TAU) * (R + 20))} cy={f1(Math.sin(i / 36 * TAU) * (R + 20))} r={9} fill="#f6cf5c" />)}<circle r={R} fill="#fbe7a8" /><path d={`M${-R * 0.5} ${-R * 0.866}A${R} ${R} 0 1 0 ${R * 0.94} ${R * 0.34}A${R * 1.1} ${R * 1.1} 0 0 1 ${-R * 0.5} ${-R * 0.866}Z`} fill="#f2cf7a" /><circle cx={-80} cy={-50} r={38} fill="#ecc368" /><circle cx={70} cy={60} r={52} fill="#e6b85c" /><circle cx={60} cy={-96} r={22} fill="#ecc368" /><circle cx={-60} cy={92} r={26} fill="#e6b85c" />{[0.34, 0.6, 0.84].map((q, i) => <circle key={q} r={f1(R * q + h * 14)} fill="none" stroke="#c98a3c" strokeWidth={f1(2 + h * 7)} opacity={f1(0.16 + h * (0.5 - i * 0.1))} />)}</g>
      {[-1, 1].map((s) => { const v = mod(t * 2 + (s > 0 ? 0.5 : 0)), up = v < 0.06 ? 0 : Math.sin(Math.PI * clamp((v - 0.06) / 0.94)) ** 0.7; return <g key={s} transform={`translate(${X + s * 470} ${Y + 150}) rotate(${f1(s * (up * 30 - 2))}) scale(${s} 1)`}><path d="M10 -8L-350 -118L-356 -98L4 20Z" fill="#f2906a" /><circle cx={-362} cy={-112} r={28} fill="#fff0cc" /><path d="M10 -8L-70 -33L-76 -8L4 20Z" fill="#c8402f" /></g>; })}
      <path d="M0 860C220 720 420 740 620 830C820 900 1040 800 1260 790C1500 770 1700 840 1920 760V1080H0Z" fill="#2f8a8a" /><path d="M0 940C300 840 560 880 820 940C1120 1000 1480 860 1920 920V1080H0Z" fill="#1f6a78" />{ar(13, (i) => { const x = 70 + i * 150, y = 906 + Math.sin(i * 1.7) * 30, s = 0.7 + (i % 3) * 0.2; return <g key={i} transform={`translate(${x} ${y}) scale(${f1(s)}) rotate(${f1(wave(t, 2, i * 0.13) * 2.4)})`}><path d="M0 40V-120" stroke="#16305f" strokeWidth={7} />{i % 2 ? <path d="M0 -190C44 -140 44 -60 0 -30C-44 -60 -44 -140 0 -190Z" fill={['#f2906a', '#f6cf5c'][Math.floor(i / 2) % 2]} /> : <path d="M0 -180L56 -20H-56Z" fill="#8fd0d8" />}<path d="M0 -150V20M0 -90L20 -110M0 -60L-22 -84" stroke="#16305f" strokeWidth={4} fill="none" strokeLinecap="round" /></g>; })}<path d="M0 1020C500 960 900 1040 1300 1004C1600 980 1800 1010 1920 1000V1080H0Z" fill="#16305f" />
    </Svg>
  );
};
