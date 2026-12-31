import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bakteria tanah gaya SEM warna palsu: rod berbulu berenang, berkas flagela berpusar seperti skru. */
const r = mulberry32(412);
type B = {x: number; y: number; a: number; L: number; R: number; c: number; ax: number; ay: number; p: number; k: number; z: number; n: number};
const mk = (x: number, y: number, a: number, L: number, R: number, c: number, z: number): B => ({x, y, a, L, R, c, z, ax: 30 + r() * 50, ay: 16 + r() * 34, p: r(), k: r() > 0.5 ? 1 : -1, n: 4 + Math.floor(r() * 2)});
const BACK = Array.from({length: 15}, (_, i) => mk(r() * W, 220 + r() * 800, r() * 360, 50 + r() * 50, 15 + r() * 10, i % 3, 0));
const MAIN = [mk(1180, 560, -18, 240, 86, 0, 1), mk(560, 800, 14, 170, 62, 1, 1), mk(1640, 850, -40, 150, 56, 0, 1), mk(1600, 330, 24, 130, 48, 2, 1), mk(330, 480, -52, 110, 40, 2, 1)];
const hairs = Array.from({length: 150}, () => ({u: r(), s: r() > 0.5 ? 1 : -1, l: 0.16 + r() * 0.3, b: (r() - 0.5) * 0.4}));
const bumps = Array.from({length: 90}, () => ({u: r() * 2 - 1, v: (r() * 2 - 1) * 0.86, s: 0.03 + r() * 0.07}));
const rocks = Array.from({length: 60}, (_, i) => ({x: (i / 59) * W + (r() - 0.5) * 90, y: 1010 + r() * 90 + Math.abs(i / 59 - 0.5) * -140, s: 40 + r() * 100, k: Math.floor(r() * 3), a: r() * 360}));
const motes = Array.from({length: 60}, () => ({x: r() * W, y: r() * H, s: 1.5 + r() * 4, p: r(), k: 1 + Math.floor(r() * 2)}));
const COL = [['#ffd9b8', '#f58463', '#b03a3f', '#54173a'], ['#fff0b5', '#eab04c', '#a8602c', '#4a2430'], ['#ffd2e0', '#d978a5', '#8b3a79', '#3a1a4c']];

const Bact: React.FC<{b: B; t: number}> = ({b, t}) => {
  const x = b.x + b.ax * wave(t, 1, b.p), y = b.y + b.ay * wave(t, 1, b.p + 0.25 * b.k), a = b.a + 6 * wave(t, 1, b.p + 0.1), {L, R} = b, roll = t * 2 + b.p;
  const fl = Array.from({length: b.n}, (_, i) => { let d = ''; const ph = i / b.n, len = L * (b.z ? 2.5 : 1.7); for (let q = 0; q <= 34; q++) { const u = q / 34, env = Math.min(1, u * 3) * (0.5 + 0.6 * u), px = -L - R * 0.7 - u * len, py = env * R * 0.62 * Math.sin(TAU * (u * 2.6 - t * 10 + ph * 0.55 + b.p)) + (i - (b.n - 1) / 2) * R * (0.16 + 0.42 * u) + (1 - Math.min(1, u * 5)) * 0; d += `${q ? 'L' : 'M'}${px.toFixed(1)} ${py.toFixed(1)}`; } return d; });
  const cap = `M${-L} ${-R}H${L}A${R} ${R} 0 0 1 ${L} ${R}H${-L}A${R} ${R} 0 0 1 ${-L} ${-R}Z`, c = COL[b.c];
  if (!b.z) return <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={0.5}>{fl.slice(0, 2).map((d, i) => <path key={i} d={d} stroke="#5fb3ae" strokeWidth={2.4} fill="none" />)}<path d={cap} fill="#2f8c8e" /><path d={`M${-L} ${-R * 0.55}H${L}`} stroke="#8fd9cf" strokeWidth={R * 0.4} strokeLinecap="round" opacity={0.5} /></g>;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      {fl.map((d, i) => <g key={i}><path d={d} stroke={c[3]} strokeWidth={R * 0.13} fill="none" strokeLinecap="round" opacity={0.75} /><path d={d} stroke={c[1]} strokeWidth={R * 0.075} fill="none" strokeLinecap="round" /><path d={d} stroke={c[0]} strokeWidth={R * 0.025} fill="none" transform={`translate(0 ${-R * 0.02})`} /></g>)}
      {hairs.map((h, i) => { const px = (h.u * 2 - 1) * (L + R * 0.6), e = Math.abs(px) > L ? Math.sqrt(Math.max(0, 1 - ((Math.abs(px) - L) / R) ** 2)) : 1, py = h.s * R * e * 0.97, w = 0.12 * wave(t, 3, h.u * 2 + b.p); return <path key={i} d={`M${px} ${py}q${R * (h.b * 0.4)} ${h.s * R * h.l * 0.5} ${R * (h.b + w)} ${h.s * R * h.l}`} stroke={h.s < 0 ? c[0] : c[2]} strokeWidth={R * 0.028} fill="none" strokeLinecap="round" opacity={0.85} />; })}
      <path d={cap} fill={`url(#b${b.c})`} />
      {bumps.map((m, i) => { const an = Math.asin(m.v) + roll * TAU, v = Math.sin(an), dep = Math.cos(an); if (dep < 0.12) return null; const px = m.u * (L + R * 0.45), lim = Math.abs(px) > L ? 1 - (Math.abs(px) - L) / R : 1; if (Math.abs(v) > lim) return null; return <g key={i}><ellipse cx={px} cy={v * R * 0.94} rx={m.s * R * 1.7} ry={m.s * R * 1.5 * dep} fill={c[3]} opacity={0.32 * dep} /><ellipse cx={px - R * 0.015} cy={v * R * 0.94 - R * 0.03} rx={m.s * R * 1.3} ry={m.s * R * dep} fill={c[0]} opacity={0.34 * dep * (v < 0.2 ? 1 : 0.4)} /></g>; })}
      <path d={`M${-L * 0.96} ${-R * 0.62}H${L * 0.96}`} stroke="#fff" strokeOpacity={0.35} strokeWidth={R * 0.16} strokeLinecap="round" /><path d={cap} fill="none" stroke={c[0]} strokeOpacity={0.55} strokeWidth={R * 0.035} />
      <path d={`M${-L * 0.1} ${-R}Q${-L * 0.1 + R * 0.3} 0 ${-L * 0.1} ${R}`} stroke={c[3]} strokeOpacity={0.45} strokeWidth={R * 0.07} fill="none" />
    </g>
  );
};

export const F412BacteriaSwim: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.55" cy="0.35" r="0.85"><stop offset="0" stopColor="#3fa19c" /><stop offset="0.45" stopColor="#17646b" /><stop offset="1" stopColor="#062a36" /></radialGradient>
          {COL.map((c, i) => <linearGradient key={i} id={`b${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="0.3" stopColor={c[1]} /><stop offset="0.72" stopColor={c[2]} /><stop offset="1" stopColor={c[3]} /></linearGradient>)}
          <linearGradient id="rk" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#4aa79d" /><stop offset="0.35" stopColor="#1b5c63" /><stop offset="1" stopColor="#07212c" /></linearGradient>
          <radialGradient id="vg" r="0.75"><stop offset="0.5" stopColor="#021820" stopOpacity="0" /><stop offset="1" stopColor="#021820" stopOpacity="0.65" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M-40 ${240 + i * 95 + 16 * wave(t, 1, i * 0.12)}C500 ${160 + i * 105} 1200 ${360 + i * 80} 1980 ${200 + i * 100 + 16 * wave(t, 1, i * 0.12 + 0.4)}`} stroke="#8fe0d3" strokeOpacity={0.06} strokeWidth={20 + i * 5} fill="none" />)}
        {BACK.map((b, i) => <Bact key={i} b={b} t={t} />)}
        {rocks.map((k, i) => <path key={i} transform={`translate(${k.x} ${k.y}) rotate(${k.a * 0.15}) scale(${k.s})`} d={['M-1 .3L-.7 -.5L-.1 -.8L.7 -.6L1 .1L.6 .8L-.6 .9Z', 'M-.9 0L-.5 -.7L.3 -.9L.9 -.3L.8 .7L-.4 .9Z', 'M-1 .1L-.4 -.6L.5 -.7L1 0L.7 .9L-.8 .8Z'][k.k]} fill="url(#rk)" stroke="#7fd0c3" strokeOpacity={0.25} strokeWidth={0.025} />)}
        {motes.map((m, i) => <circle key={i} cx={m.x + 30 * wave(t, m.k, m.p)} cy={m.y + 24 * wave(t, m.k, m.p + 0.25)} r={m.s} fill="#c6fff2" opacity={0.28 + 0.2 * wave(t, 2, m.p)} />)}
        {[4, 3, 1, 2, 0].map((i) => <Bact key={i} b={MAIN[i]} t={t} />)}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
