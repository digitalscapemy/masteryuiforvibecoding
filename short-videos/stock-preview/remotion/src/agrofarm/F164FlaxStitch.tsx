import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sulaman bunga flaks pada linen: jahitan satin terbina, kemudian dibuka semula, jarum bergerak di tepi. */
const COL = ['#2f58b8', '#4676d6', '#6b9bec', '#93b9f7', '#3a66c8'];
const sat = (() => { const r = mulberry32(6); return Array.from({length: 5}, () => Array.from({length: 23}, (_, k) => { const a = -1.05 + (k / 22) * 2.1, l = 150 * Math.pow(Math.cos(a * 0.62), 0.6) * (0.96 + r() * 0.08); return {x0: Math.sin(a) * 26, y0: -30 - Math.cos(a) * 6, x1: Math.sin(a) * 86 * (l / 150) + Math.sin(a) * 6, y1: -l * (0.62 + 0.38 * Math.cos(a)) - 18, c: COL[Math.floor(r() * 5)]}; })); })();
const Flower: React.FC<{x: number; y: number; s: number; f: number; r: number; t: number; p: number}> = ({x, y, s, f, r, t, p}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + wave(t, 1, p) * 3}) scale(${s})`} strokeLinecap="round">
    <g opacity={0.5} fill="none" stroke="#a99b7d" strokeWidth={2.5} strokeDasharray="7 7">{[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`rotate(${i * 72})`} d="M-24 -32C-110 -90 -80 -170 0 -172C80 -170 110 -90 24 -32" />)}</g>
    {sat.map((pet, i) => (
      <g key={i} transform={`rotate(${i * 72})`}>
        {pet.map((q, k) => { const u = Math.max(0, Math.min(1, f * 5 * 23 - (i * 23 + k))); return u > 0 ? <g key={k}><path d={`M${q.x0 + 2} ${q.y0 + 4}L${q.x0 + (q.x1 - q.x0) * u + 2} ${q.y0 + (q.y1 - q.y0) * u + 4}`} stroke="#23345e" strokeWidth={8} opacity={0.35} /><path d={`M${q.x0} ${q.y0}L${q.x0 + (q.x1 - q.x0) * u} ${q.y0 + (q.y1 - q.y0) * u}`} stroke={q.c} strokeWidth={8.4} /><path d={`M${q.x0 - 1.5} ${q.y0 - 2}L${q.x0 + (q.x1 - q.x0) * u - 1.5} ${q.y0 + (q.y1 - q.y0) * u - 2}`} stroke="#dbe8ff" strokeWidth={1.8} opacity={0.65} /></g> : null; })}
        {f > (i + 1) / 5.2 && [-1, 0, 1].map((k) => <path key={k} d={`M${k * 9} -36L${k * 26} ${-96 + Math.abs(k) * 12}`} stroke="#1f3f94" strokeWidth={4} />)}
      </g>
    ))}
    {Array.from({length: 13}, (_, i) => { const a = i * 2.4, d = 6.6 * Math.sqrt(i); return <g key={i} transform={`translate(${Math.cos(a) * d} ${Math.sin(a) * d})`}><circle r={8.5} cx={1.5} cy={2.5} fill="#5b3a08" opacity={0.4} /><circle r={8} fill={i % 2 ? '#f4c542' : '#ffdc72'} /><path d="M-5 1Q0 -6 5 1" stroke="#b07d14" strokeWidth={2} fill="none" /></g>; })}
  </g>
);
const Stem: React.FC<{d: string; f: number; w?: number}> = ({d, f, w = 10}) => (
  <g fill="none" strokeLinecap="round"><mask id={`m${d.length}${w}${d.slice(1, 5).trim()}`} maskUnits="userSpaceOnUse" x={-200} y={-200} width={2400} height={1600}><path d={d} pathLength={1} stroke="#fff" strokeWidth={60} strokeDasharray={`${f} 2`} /></mask>
    <g mask={`url(#m${d.length}${w}${d.slice(1, 5).trim()})`}><path d={d} stroke="#26401f" strokeWidth={w} strokeDasharray="24 13" opacity={0.35} transform="translate(3 5)" /><path d={d} stroke="#4c8a45" strokeWidth={w} strokeDasharray="24 13" /><path d={d} stroke="#b4d99a" strokeWidth={2.4} strokeDasharray="24 13" transform="translate(-2 -2)" /></g></g>
);
const Leaf: React.FC<{x: number; y: number; a: number; f: number; c: string}> = ({x, y, a, f, c}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinecap="round">{Array.from({length: 17}, (_, k) => { const u = k / 16, h = 21 * Math.sin(Math.PI * (u * 0.94 + 0.03)); return f * 17 > k ? <g key={k}><path d={`M${k * 7.4} 3L${k * 7.4 + 9} ${-h + 3}M${k * 7.4} 3L${k * 7.4 + 9} ${h + 3}`} stroke="#1f3a1a" strokeWidth={6.5} opacity={0.3} /><path d={`M${k * 7.4} 0L${k * 7.4 + 9} ${-h}`} stroke={c} strokeWidth={6.4} /><path d={`M${k * 7.4} 0L${k * 7.4 + 9} ${h}`} stroke="#3c7a3d" strokeWidth={6.4} /></g> : null; })}</g>
);
const FL = [{x: 560, y: 330, s: 1.42, r: 0, d: 0}, {x: 262, y: 560, s: 0.94, r: 20, d: 0.12}, {x: 870, y: 590, s: 1.02, r: -14, d: 0.2}, {x: 1090, y: 850, s: 0.68, r: 8, d: 0.28}];

export const F164FlaxStitch: React.FC = () => {
  const t = useT(), q = (t + 0.42) % 1, sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
  const f = (d: number) => sm((q - d * 0.5) / 0.26) * (1 - sm((q - 0.66 - d * 0.5) / 0.2));
  const nx = 1920 - t * 4 * 48 * 0, ph = (t * 10) % 1;
  return (
    <AbsoluteFill style={{background: '#e9dfc8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="ln" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#e6dbc1" /><path d="M0 3H6M6 9H12" stroke="#f7efdb" strokeWidth="4.6" /><path d="M3 6V12M9 0V6" stroke="#d3c5a4" strokeWidth="4.6" /><path d="M0 6H12M6 0V12" stroke="#bfae88" strokeWidth="0.8" opacity="0.6" /></pattern>
          <radialGradient id="vg" cx="0.45" cy="0.4" r="0.8"><stop offset="0.4" stopColor="#fff7e2" stopOpacity="0.1" /><stop offset="1" stopColor="#6e5a33" stopOpacity="0.42" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#ln)" />
        {[120, 410, 800, 1310, 1700].map((x, i) => <path key={i} d={`M${x} 0C${x + 40} 360 ${x - 30} 700 ${x + 20} 1080`} stroke="#fff8e6" strokeWidth={60} opacity={0.16} fill="none" />)}
        <Stem d="M640 1000C610 800 590 600 560 380" f={f(0)} /><Stem d="M630 940C540 840 380 760 276 620" f={f(0.12)} /><Stem d="M622 860C700 780 800 740 858 650" f={f(0.2)} /><Stem d="M648 990C800 960 980 960 1082 890" f={f(0.28)} w={9} />
        {[[606, 720, -150, 0.05], [596, 640, -28, 0.08], [470, 806, 150, 0.16], [440, 780, -60, 0.18], [740, 770, 40, 0.24], [860, 958, -50, 0.3], [930, 954, 40, 0.32], [628, 900, 28, 0.02]].map(([x, y, a, d], i) => <Leaf key={i} x={x} y={y} a={a + wave(t, 1, i * 0.12) * 4} f={f(d)} c={i % 2 ? '#7fb56a' : '#5f9d55'} />)}
        {FL.map((o, i) => <Flower key={i} {...o} f={f(o.d)} t={t} p={i * 0.2} />)}
        <g strokeLinecap="round" fill="none">
          <path d="M-60 1040H1980" stroke="#22386f" strokeWidth={11} strokeDasharray="30 34" strokeDashoffset={-ph * 64} opacity={0.3} transform="translate(3 5)" /><path d="M-60 1040H1980" stroke="#3a66c8" strokeWidth={11} strokeDasharray="30 34" strokeDashoffset={-ph * 64} /><path d="M-60 1037H1980" stroke="#cfdefc" strokeWidth={2.4} strokeDasharray="30 34" strokeDashoffset={-ph * 64} />
          <path d="M-60 40H1980" stroke="#3a66c8" strokeWidth={11} strokeDasharray="30 34" strokeDashoffset={ph * 64} /><path d="M-60 37H1980" stroke="#cfdefc" strokeWidth={2.4} strokeDasharray="30 34" strokeDashoffset={ph * 64} />
        </g>
        <g transform={`translate(${1500 + wave(t, 1) * 90 + nx * 0} ${700 + wave(t, 2, 0.1) * 46}) rotate(${-32 + wave(t, 2) * 7})`}>
          <path d="M-150 26C-60 10 100 16 236 26" stroke="#4d3c1c" strokeWidth={12} opacity={0.22} fill="none" strokeLinecap="round" />
          <path d="M-168 0C-60 -9 120 -10 216 -7C234 -6 234 6 216 7C120 10 -60 9 -168 0Z" fill="#c7ccd6" stroke="#7a828f" strokeWidth={2} /><path d="M-140 -1C-40 -5 80 -5 170 -4" stroke="#fff" strokeWidth={3} fill="none" /><ellipse cx={204} cy={0} rx={15} ry={3.4} fill="#5b513a" />
          <path d={`M204 0C300 ${-60 + wave(t, 2, 0.2) * 40} 330 ${120 + wave(t, 1, 0.3) * 50} 250 ${190}C170 ${250 + wave(t, 1) * 40} 330 330 480 ${300 + wave(t, 1, 0.5) * 30}`} stroke="#2f58b8" strokeWidth={6.5} fill="none" strokeLinecap="round" />
        </g>
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
