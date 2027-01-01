import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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

export const X0591BambooClappers: React.FC = () => {
  const t = useT(), u = mod(t * 4), op = Math.sin(Math.PI * u) ** 0.8 * 27, h = Math.exp(-u * 6) * ss(0, 0.05, u), X = 640, Y = 330;
  const plate = (k: string, d: number) => <g key={k}><path d="M-84 -60C-90 120 -96 300 -104 470C-60 500 60 500 104 470C96 300 90 120 84 -60C40 -84 -40 -84 -84 -60Z" fill={d ? 'url(#b2)' : 'url(#b1)'} />{[-56, -30, -8, 18, 44, 64].map((x, i) => <path key={x} d={`M${x} -56C${x * 1.04} 140 ${x * 1.12} 320 ${x * 1.2} 470`} stroke={i % 2 ? '#fff0c0' : '#8a5a20'} strokeWidth={3} fill="none" opacity={0.35} />)}<path d="M-96 250C-40 268 40 268 96 250L97 272C40 290 -40 290 -97 272Z" fill="#a8702c" /><path d="M-96 250C-40 268 40 268 96 250" stroke="#fff0c0" strokeWidth={4} fill="none" opacity={0.7} /><circle cx={-34} cy={-22} r={13} fill="#4a2410" /><circle cx={34} cy={-22} r={13} fill="#4a2410" /><path d="M-70 -40C-76 100 -80 240 -84 420" stroke="#fff8dc" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.45} /></g>;
  return (
    <Svg bg="#8f1a26">
      <defs><Lg id="sl" a={[0, 0, 1, 1]} s={[[0, '#c8303a'], [0.5, '#9c1c28'], [1, '#5e0e1a']]} /><Lg id="b1" a={[0, 0, 1, 0]} s={[[0, '#b8782c'], [0.3, '#f6d68a'], [0.6, '#e2ae54'], [1, '#9c6220']]} /><Lg id="b2" a={[0, 0, 1, 0]} s={[[0, '#7a4a18'], [0.4, '#c9933c'], [1, '#6a3c12']]} /></defs><Full f="url(#sl)" />
      {ar(11, (i) => { const p = i / 11; return <path key={i} d={sm(ar(9, (j) => [-60 + j * 255, -200 + i * 140 + j * 34 + Math.sin(j * 1.1 + i * 0.7 + TAU * t) * 34]))} stroke={i % 2 ? '#ff8a84' : '#3a0610'} strokeWidth={60 + (i % 3) * 26} opacity={f1(0.07 + 0.03 * wave(t, 1, p))} fill="none" />; })}{[[1180, 260], [1560, 520], [1240, 800], [1740, 180], [1700, 860]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 30})`} opacity={0.16}>{ar(6, (q) => <path key={q} d="M0 -10C-26 -40 -20 -74 0 -86C20 -74 26 -40 0 -10Z" fill="#ffc86a" transform={`rotate(${q * 60})`} />)}</g>)}
      {[0, 1, 2].map((i) => <path key={i} d={`M${X + 150 + i * 46} ${Y + 300 + i * 20}A${180 + i * 50} ${180 + i * 50} 0 0 0 ${X + 160 + i * 50} ${Y + 60 - i * 26}`} stroke="#ffe0a0" strokeWidth={9} fill="none" strokeLinecap="round" opacity={f1(h * (0.8 - i * 0.2))} />)}{[0, 1, 2].map((i) => <path key={'l' + i} d={`M${X - 150 - i * 46} ${Y + 300 + i * 20}A${180 + i * 50} ${180 + i * 50} 0 0 1 ${X - 160 - i * 50} ${Y + 60 - i * 26}`} stroke="#ffe0a0" strokeWidth={9} fill="none" strokeLinecap="round" opacity={f1(h * (0.8 - i * 0.2))} />)}
      <g transform={`translate(${X} ${f1(Y - h * 8)}) rotate(${f1(-9 + wave(t, 1) * 3)})`}><g transform="translate(26 40) scale(1)" opacity={0.32}><path d="M-84 -60C-90 120 -96 300 -104 470C-60 500 60 500 104 470C96 300 90 120 84 -60Z" fill="#2c040c" /></g><g transform={`rotate(${f1(-op)} 0 -30)`}>{plate('b', 1)}</g><g transform={`rotate(${f1(op * 0.45)} 0 -30)`}>{plate('a', 0)}</g><path d="M-34 -22C-50 -90 50 -90 34 -22" stroke="#e8303a" strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M-30 -30C-44 -80 44 -80 30 -30" stroke="#ff8a7a" strokeWidth={5} fill="none" strokeLinecap="round" />
        {[-1, 1].map((s) => { const a = s * 20 + wave(t, 4, s * 0.1) * 9 + s * op * 0.3; return <g key={s} transform={`translate(${s * 30} -50) rotate(${f1(a - s * 64)})`}><path d={`M0 0Q${f1(s * 20 + wave(t, 4, 0.1) * 10)} 60 0 120`} stroke="#e8303a" strokeWidth={9} fill="none" /><circle cy={124} r={21} fill="#f2b84a" /><path d="M-13 140H13L17 156H-17Z" fill="#f2b84a" />{[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${i * 3.4} 156Q${f1(i * 5 + wave(t, 4, 0.2) * 10)} 210 ${f1(i * 7 + wave(t, 4, 0.3) * 22)} ${270 - Math.abs(i) * 4}`} stroke={i % 2 ? '#e8303a' : '#ff6a5c'} strokeWidth={7} fill="none" strokeLinecap="round" />)}</g>; })}</g>
      {rng(5, 26, (r, i) => { const k = mod(r() + t); return <circle key={i} cx={f1(r() * W)} cy={f1(1100 - k * 1140)} r={f1(2 + r() * 4)} fill="#ffe0a0" opacity={f1(0.5 * Math.sin(Math.PI * k))} />; })}
    </Svg>
  );
};
