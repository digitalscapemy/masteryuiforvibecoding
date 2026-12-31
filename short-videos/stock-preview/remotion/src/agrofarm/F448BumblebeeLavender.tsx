import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pastel kapur atas kertas gelap: lebah bumble terbang lapan antara tangkai lavender. */
const r = mulberry32(448);
const PAL = ['#b59af0', '#8f6fe0', '#d3bdfb', '#7455c9', '#e6a9e8'];
type S = {x: number; h: number; l: number; s: number; p: number; z: number; fl: {y: number; d: number; c: string; a: number; q: number}[]};
const mk = (n: number, z: number, h0: number, h1: number, s: number): S[] => Array.from({length: n}, (_, i) => ({x: ((i + 0.5 + (r() - 0.5) * 0.7) / n) * (W + 160) - 80, h: h0 + r() * (h1 - h0), l: (r() - 0.5) * 90, s: s * (0.85 + r() * 0.3), p: r(), z, fl: Array.from({length: 11}, (_, k) => [-1, 0, 1].map((d) => ({y: k * 19 + r() * 5, d, c: PAL[Math.floor(r() * 5)], a: d * (34 + r() * 16), q: 0.85 + r() * 0.3}))).flat()}));
const FAR = mk(26, 0, 330, 520, 0.62), MID = mk(15, 1, 430, 650, 0.95), NEAR = mk(7, 2, 420, 600, 1.5);
const grain = Array.from({length: 1500}, () => [r() * W, r() * H, 0.7 + r() * 1.8]);
const strokes = (n: number, y0: number, y1: number, cs: string[]) => Array.from({length: n}, () => ({x: r() * W - 100, y: y0 + r() * (y1 - y0), l: 90 + r() * 300, w: 8 + r() * 22, c: cs[Math.floor(r() * cs.length)], b: (r() - 0.5) * 24, o: 0.12 + r() * 0.24}));
const SKY = strokes(130, 20, 620, ['#f3b48a', '#e58fa0', '#8d7fd0', '#5b63b8', '#f7d49a', '#6f86c9']), GR = strokes(110, 620, 1090, ['#3f6f5a', '#5a4f9a', '#7fa36a', '#4a3f86', '#2f5a5c']);
const fuzz = Array.from({length: 190}, () => ({a: r() * TAU, d: 0.72 + r() * 0.34, l: 10 + r() * 14, c: r()}));

const Stem: React.FC<{s: S; t: number; bx: number; by: number}> = ({s, t, bx, by}) => {
  const near = Math.exp(-(((s.x - bx) / 190) ** 2)) * (by > 300 ? 1 : 0.4), b = s.l + 12 * wave(t, 2, -s.x / 1600 + s.p * 0.15) * s.s + near * 14 * wave(t, 9, s.p), y = -s.h, o = [0.5, 0.92, 1][s.z];
  return (
    <g transform={`translate(${s.x} ${1100 + s.z * 20})`} opacity={o}>
      {[0, 1, 2].map((k) => <path key={k} d={`M${k * 2.4 - 2} 0Q${b * 0.2 + k * 2} ${y * 0.6} ${b + k * 1.4} ${y}`} stroke={['#8fbf86', '#4f8a6a', '#c6e0a4'][k]} strokeWidth={3.4 * s.s} strokeDasharray={k ? '30 5 12 4' : undefined} fill="none" strokeLinecap="round" opacity={0.85} />)}
      {[0.25, 0.42].map((u, k) => <path key={k} d={`M${b * u * u} ${y * u}q${(k ? -1 : 1) * 30 * s.s} ${-60 * s.s} ${(k ? -1 : 1) * 54 * s.s} ${-86 * s.s}`} stroke="#8fb892" strokeWidth={8 * s.s} strokeLinecap="round" fill="none" opacity={0.65} />)}
      <g transform={`translate(${b} ${y}) rotate(${b * 0.12}) scale(${s.s})`}>{s.fl.map((f, i) => <g key={i} transform={`translate(${f.d * 11} ${-f.y + 6}) rotate(${f.a}) scale(${f.q * (1 - f.y / 420)})`}><path d="M-6 4C-13 -8 -9 -26 1 -32M0 5C-3 -10 0 -24 3 -33M6 4C12 -8 9 -22 4 -31" stroke={f.c} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.92} /><path d="M-3 -4C-4 -14 -1 -22 2 -27" stroke="#fff" strokeOpacity={0.42} strokeWidth={2.6} fill="none" strokeLinecap="round" /></g>)}<path d="M0 -196C-8 -208 -5 -222 1 -230C8 -220 8 -208 2 -196" stroke="#d3bdfb" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
    </g>
  );
};

export const F448BumblebeeLavender: React.FC = () => {
  const t = useT(), pos = (q: number) => [1000 + 430 * Math.sin(TAU * q), 400 + 120 * Math.sin(TAU * 2 * q) + 16 * Math.sin(TAU * 7 * q)], [bx, by] = pos(t), [nx, ny] = pos(t + 0.003), dir = Math.cos(TAU * t), face = Math.max(-1, Math.min(1, dir * 5)), tilt = Math.max(-18, Math.min(18, ((ny - by) / 0.003) * 0.012)) * Math.sign(face || 1);
  void nx;
  const fl = wave(t, 44);
  const front = Math.cos(TAU * t) > 0;
  const bee = (
    <g transform={`translate(${bx} ${by}) rotate(${tilt}) scale(${(Math.abs(face) < 0.16 ? 0.16 * Math.sign(face || 1) : face) * 1.08} 1.08)`}>
      <g opacity={0.8}>{[[-10, -58, -36], [26, -58, 4]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + fl * (i ? 22 : 26)})`}><path d="M0 0C-34 -40 -40 -110 -4 -136C36 -120 34 -40 0 0Z" fill="#dfe9ff" fillOpacity={0.42} stroke="#f7faff" strokeWidth={5} strokeDasharray="20 4 9 3" strokeLinecap="round" /><path d="M-2 -8C-10 -50 -8 -90 -2 -122M2 -20L18 -80M-6 -50L-20 -88" stroke="#fff" strokeOpacity={0.7} strokeWidth={3} fill="none" /></g>)}</g>
      <path d="M-92 6C-96 -52 -40 -78 10 -70C66 -66 98 -36 96 4C94 44 46 66 -8 62C-58 60 -90 44 -92 6Z" fill="#2a2036" /><path d="M10 -70C66 -66 98 -36 96 4C94 34 68 54 34 60C50 20 44 -30 10 -70Z" fill="#f2b632" /><path d="M-92 6C-94 -20 -84 -40 -66 -54C-60 -20 -62 24 -70 46C-84 38 -92 24 -92 6Z" fill="#f4ecdc" /><path d="M-54 -62C-46 -30 -46 26 -54 54L-28 60C-18 20 -18 -34 -30 -70Z" fill="#f2b632" />
      {fuzz.map((f, i) => { const x = Math.cos(f.a) * 94 * f.d, y = Math.sin(f.a) * 66 * f.d - 4, c = x > 26 ? (f.c > 0.4 ? '#ffd766' : '#d9921f') : x > -22 ? (f.c > 0.6 ? '#5a4a6c' : '#1b1424') : x > -52 ? (f.c > 0.4 ? '#ffd766' : '#d9921f') : x > -66 ? '#2a2036' : f.c > 0.4 ? '#fffaf0' : '#d5c8b4'; return <path key={i} d={`M${x} ${y}l${Math.cos(f.a) * f.l - 5} ${Math.sin(f.a) * f.l}`} stroke={c} strokeWidth={5.4} strokeLinecap="round" opacity={0.92} />; })}
      <circle cx={104} cy={6} r={35} fill="#2a2036" />{Array.from({length: 18}, (_, i) => <path key={i} d={`M${104 + Math.cos(i * 0.35 + 3) * 30} ${6 + Math.sin(i * 0.35 + 3) * 30}l${Math.cos(i * 0.35 + 3) * 12} ${Math.sin(i * 0.35 + 3) * 12}`} stroke={i % 3 ? '#3f3252' : '#f2b632'} strokeWidth={5} strokeLinecap="round" />)}<ellipse cx={118} cy={0} rx={12} ry={16} fill="#0f0a16" /><circle cx={122} cy={-6} r={4.6} fill="#fff" />
      <path d={`M120 -24Q${140 + 4 * fl} -52 166 -48M112 -28Q${126 + 4 * fl} -62 148 -66`} stroke="#1b1424" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M-30 58q-8 22 -24 28M6 60q0 24 -12 32M40 54q8 22 0 34" stroke="#1b1424" strokeWidth={8} fill="none" strokeLinecap="round" /><circle cx={-54} cy={80} r={13} fill="#ffb02e" /><circle cx={-58} cy={76} r={5} fill="#ffe08a" />
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#2b2950'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#40437f" /><stop offset="0.45" stopColor="#a9739a" /><stop offset="0.6" stopColor="#e8a283" /><stop offset="0.66" stopColor="#4a4a7c" /><stop offset="1" stopColor="#23263f" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {SKY.map((s, i) => <path key={i} d={`M${s.x} ${s.y}q${s.l / 2} ${s.b} ${s.l} 0`} stroke={s.y < 260 ? ['#5b63b8', '#8d7fd0', '#6f86c9'][i % 3] : s.c} strokeOpacity={s.o} strokeWidth={s.w} strokeLinecap="round" fill="none" />)}
        <path d="M0 640C300 590 620 620 960 604C1300 590 1600 622 1920 596V700H0Z" fill="#6f5fae" opacity={0.75} />{GR.map((s, i) => <path key={i} d={`M${s.x} ${s.y}q${s.l / 2} ${s.b * 0.4} ${s.l} 0`} stroke={s.c} strokeOpacity={s.o * 1.3} strokeWidth={s.w} strokeLinecap="round" fill="none" />)}
        {FAR.map((s, i) => <Stem key={i} s={s} t={t} bx={-999} by={0} />)}
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => { const [x, y] = pos(t - 0.011 * k - 0.012); return <path key={k} d={`M${x - 9} ${y}q9 -7 18 0`} stroke="#fff3cf" strokeWidth={4.6} strokeLinecap="round" fill="none" opacity={0.75 - k * 0.075} />; })}
        {!front && bee}
        {MID.map((s, i) => <Stem key={i} s={s} t={t} bx={bx} by={by} />)}
        {front && bee}
        {NEAR.map((s, i) => <Stem key={i} s={{...s, h: s.h * 0.62}} t={t} bx={-999} by={0} />)}
        <g fill="#1d1c38" opacity={0.4}>{grain.map((g, i) => i % 2 ? <circle key={i} cx={g[0]} cy={g[1]} r={g[2]} /> : null)}</g><g fill="#fff" opacity={0.16}>{grain.map((g, i) => i % 2 ? null : <circle key={i} cx={g[0]} cy={g[1]} r={g[2]} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
