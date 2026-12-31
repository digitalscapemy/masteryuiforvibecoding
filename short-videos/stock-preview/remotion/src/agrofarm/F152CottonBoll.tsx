import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Buah kapas merekah waktu senja, gaya cat air berlapis. */
const ease = (x: number) => x * x * (3 - 2 * x);
const lobePts = (() => { const r = mulberry32(8); return Array.from({length: 5}, () => Array.from({length: 26}, () => { const a = r() * TAU, d = Math.sqrt(r()); return {x: Math.cos(a) * d * 62, y: Math.sin(a) * d * 78, r: 26 + r() * 30, s: r()}; }).sort((p, q) => q.y - p.y)); })();
const fib = (() => { const r = mulberry32(14); return Array.from({length: 46}, () => ({a: -1.5 + r() * 3, l: 30 + r() * 60, c: (r() - 0.5) * 60, p: r()})); })();

const Boll: React.FC<{o: number; t: number; ph: number}> = ({o, t, ph}) => {
  const s = 0.42 + 0.58 * o;
  const L = [[-92, 10, -34], [92, 10, 34], [-52, -70, -14], [54, -72, 14], [0, -8, 0]];
  return (
    <g>
      {[-1, 1].map((d) => <path key={d} transform={`rotate(${d * (18 + 62 * o)})`} d="M-34 20C-70 -60 -40 -150 0 -196C40 -150 70 -60 34 20Z" fill="url(#hk2)" />)}
      <g transform={`translate(0 ${-72 * s - 8}) scale(${s})`}>
        {fib.map((f, i) => <path key={i} transform={`rotate(${(f.a * 360) / TAU})`} d={`M0 -110Q${f.c} ${-130 - f.l * 0.5} ${f.c * 0.6 + wave(t, 2, f.p) * 9} ${-140 - f.l * o}`} stroke="#fffaf0" strokeWidth={2.2} fill="none" opacity={0.6} strokeLinecap="round" />)}
        {L.map(([x, y, rot], i) => (
          <g key={i} transform={`translate(${x * (0.5 + 0.5 * o)} ${y * (0.55 + 0.45 * o)}) rotate(${rot + wave(t, 2, ph + i * 0.2) * 2})`}>
            <ellipse rx={92} ry={108} fill="#c9b3b4" opacity={0.55} cx={6} cy={12} />
            {lobePts[i].map((p, k) => <circle key={k} cx={p.x} cy={p.y} r={p.r} fill={p.s > 0.5 ? 'url(#cf)' : 'url(#cf2)'} />)}
            <path d={`M${-40} 60Q-10 20 -22 -50M30 66Q14 10 30 -44`} stroke="#d8bfb8" strokeWidth={3} fill="none" opacity={0.5} />
          </g>
        ))}
      </g>
      {[-1, 1, 0].map((d) => (
        <g key={d} transform={`translate(${d * 16} 18) rotate(${d * (10 + 78 * o)}) scale(${d ? 1 : 0.94} ${d ? 1 : 1 - 0.66 * o})`}>
          <path d="M-40 6C-76 -60 -36 -136 0 -190C36 -136 76 -60 40 6Q0 26 -40 6Z" fill="url(#hk)" />
          <path d="M0 0C-8 -60 -4 -120 0 -180M-14 0C-34 -50 -30 -100 -8 -160M14 0C34 -50 30 -100 8 -160" stroke="#4a2413" strokeWidth={3} fill="none" opacity={0.55} />
        </g>
      ))}
      <path d="M-46 8C-40 44 -16 56 0 56C16 56 40 44 46 8C20 24 -20 24 -46 8Z" fill="#5a2f18" />
    </g>
  );
};
const Leaf: React.FC<{x: number; y: number; r: number; s: number; c: string; t: number; p: number}> = ({x, y, r, s, c, t, p}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + wave(t, 1, p) * 5}) scale(${s})`}>
    <path d="M0 0C-60 -20 -110 -60 -124 -120C-90 -118 -70 -110 -54 -92C-56 -140 -30 -190 0 -220C30 -190 56 -140 54 -92C70 -110 90 -118 124 -120C110 -60 60 -20 0 0Z" fill={c} opacity={0.92} />
    <path d="M0 0V-190M0 -24Q-50 -50 -100 -104M0 -24Q50 -50 100 -104" stroke="#e9c79a" strokeWidth={3} opacity={0.5} fill="none" />
  </g>
);
const far = (() => { const r = mulberry32(31); return Array.from({length: 210}, (_, i) => { const d = i / 210; return {x: r() * (W + 100) - 50, y: 640 + d * d * 330, s: 5 + d * d * 34, p: r(), g: r()}; }); })();
const wash = (() => { const r = mulberry32(77); return Array.from({length: 16}, () => ({x: r() * W, y: r() * 560, rx: 180 + r() * 340, ry: 26 + r() * 70, c: r() > 0.5 ? '#ffe3bd' : '#d98a78', o: 0.08 + r() * 0.16, p: r()})); })();

export const F152CottonBoll: React.FC = () => {
  const t = useT();
  const op = (p: number) => ease(0.5 - 0.5 * Math.cos(TAU * (t + p)));
  const sw = wave(t, 1) * 12;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7d8fae" /><stop offset="0.32" stopColor="#d5a9a0" /><stop offset="0.6" stopColor="#f8c98d" /><stop offset="0.64" stopColor="#a97456" /><stop offset="1" stopColor="#4c3431" /></linearGradient>
          <radialGradient id="cf" cx="0.36" cy="0.3" r="0.72"><stop offset="0" stopColor="#fffefa" /><stop offset="0.6" stopColor="#fbeee0" /><stop offset="1" stopColor="#e2c8bf" stopOpacity="0.15" /></radialGradient>
          <radialGradient id="cf2" cx="0.36" cy="0.3" r="0.72"><stop offset="0" stopColor="#fffaf0" /><stop offset="0.6" stopColor="#f0dcd2" /><stop offset="1" stopColor="#c8adb0" stopOpacity="0.15" /></radialGradient>
          <linearGradient id="hk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c98a4e" /><stop offset="0.5" stopColor="#8d5128" /><stop offset="1" stopColor="#542a15" /></linearGradient>
          <linearGradient id="hk2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8a5530" /><stop offset="1" stopColor="#3f1f12" /></linearGradient>
          <radialGradient id="sun"><stop offset="0" stopColor="#fff3cf" /><stop offset="0.25" stopColor="#ffdf9e" stopOpacity="0.8" /><stop offset="1" stopColor="#ffd08a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sky)" />
        <circle cx={1500} cy={610} r={520} fill="url(#sun)" />
        {wash.map((q, i) => <ellipse key={i} cx={q.x + wave(t, 1, q.p) * 26} cy={q.y} rx={q.rx} ry={q.ry} fill={q.c} opacity={q.o} />)}
        <path d="M0 648C200 622 420 640 640 628C900 612 1200 640 1500 622C1680 614 1820 630 1920 622V700H0Z" fill="#8a5d58" opacity={0.75} />
        {far.map((f, i) => (
          <g key={i} transform={`translate(${f.x + wave(t, 1, f.x / 900) * f.s * 0.16} ${f.y})`}>
            <path d={`M0 0L${f.s * 0.2} ${f.s * 3.4}`} stroke="#4a2c26" strokeWidth={f.s * 0.13} />
            <ellipse cx={f.s} cy={f.s * 1.5} rx={f.s * 1.3} ry={f.s * 0.7} fill={f.g > 0.5 ? '#6b5a3b' : '#7d4a34'} opacity={0.85} />
            <circle r={f.s} fill="#f7e2d0" /><circle cx={f.s * 0.8} cy={f.s * 0.3} r={f.s * 0.8} fill="#e3c3b6" /><circle cx={-f.s * 0.6} cy={-f.s * 0.2} r={f.s * 0.7} fill="#fff5e6" />
          </g>
        ))}
        <g transform={`translate(${sw} 0)`}>
          <path d={`M${1180 - sw} 1100C1190 940 1290 800 1330 640`} stroke="#5d3420" strokeWidth={20} fill="none" strokeLinecap="round" />
          <path d={`M${1206 - sw * 0.6} 960C1110 900 1010 900 930 850`} stroke="#5d3420" strokeWidth={13} fill="none" strokeLinecap="round" />
          <path d={`M${1262 - sw * 0.3} 820C1400 830 1560 850 1650 790`} stroke="#5d3420" strokeWidth={13} fill="none" strokeLinecap="round" />
          <Leaf x={1226} y={900} r={96} s={1.15} c="#6d7a45" t={t} p={0.1} /><Leaf x={1240} y={860} r={-118} s={1.0} c="#8a7a3c" t={t} p={0.4} /><Leaf x={1300} y={740} r={74} s={0.8} c="#94532f" t={t} p={0.7} />
          <g transform="translate(930 836) rotate(-22) scale(0.72)"><Boll o={op(0.82)} t={t} ph={0.4} /></g>
          <g transform="translate(1656 776) rotate(18) scale(0.86)"><Boll o={op(0.18)} t={t} ph={0.7} /></g>
          <g transform="translate(1332 610) rotate(4) scale(1.62)"><Boll o={op(0.5)} t={t} ph={0} /></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
