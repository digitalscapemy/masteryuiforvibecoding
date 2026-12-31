import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Ruang majlis: kusyen berjambul mengembang dan mengempis bergilir seperti gelombang. 3D lembut. */
const COL = [['#2f4a9a', '#6d8be0', '#182a63'], ['#e0a02c', '#ffd980', '#9a6412'], ['#c2496a', '#f79bb0', '#7c2340'], ['#2c8a86', '#7fd3c6', '#14524f'], ['#efe2cc', '#ffffff', '#c0a982']];
const star = (n: number, a: number, b: number) => Array.from({length: n * 2}, (_, i) => { const q = (i * Math.PI) / n, r = i % 2 ? b : a; return `${i ? 'L' : 'M'}${(Math.cos(q) * r).toFixed(1)} ${(Math.sin(q) * r).toFixed(1)}`; }).join('') + 'Z';
/** kusyen: tepi cekung bila kempis, cembung bila kembang (f 0..1) */
const cush = (s: number, f: number) => { const b = s * (-0.16 + 0.3 * f), c = s * (1 - 0.0 * f); return `M${-c} ${-c}Q0 ${-c - b} ${c} ${-c}Q${c + b} 0 ${c} ${c}Q0 ${c + b * 0.7} ${-c} ${c}Q${-c - b} 0 ${-c} ${-c}Z`; };
const Cushion: React.FC<{i: number; f: number; s: number; c: number; m: number}> = ({i, f, s, c, m}) => {
  const [a, l, d] = COL[c], p = cush(s, f), k = 0.62 + 0.3 * f, g = c === 1 || c === 4 ? COL[(c + 1) % 5][0] : '#ffe0a0';
  return (
    <g>
      {s > 85 && [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y], q) => <g key={q} transform={`translate(${x * s} ${y * s}) rotate(${(Math.atan2(y, x) * 180) / Math.PI - 90 + 12 * (f - 0.5)})`}><circle cy={8} r={13} fill={d} /><path d="M-11 16L-17 58M-5 18L-7 64M2 18L3 66M8 18L13 62M12 15L22 54" stroke={l} strokeWidth={6} strokeLinecap="round" /></g>)}
      <path d={p} fill={a} /><path d={p} fill={`url(#c${c})`} />
      <g transform={`scale(${k})`}>
        {m === 0 && <g><path d={star(8, s * 0.86, s * 0.62)} fill="none" stroke={g} strokeWidth={9} strokeLinejoin="round" /><path d={star(8, s * 0.5, s * 0.3)} fill={g} /><circle r={s * 0.14} fill={a} /></g>}
        {m === 1 && <g fill="none" stroke={g} strokeWidth={10}>{[0.3, 0.58, 0.86].map((q) => <path key={q} d={`M0 ${-s * q}L${s * q} 0L0 ${s * q}L${-s * q} 0Z`} strokeLinejoin="round" />)}<circle r={s * 0.09} fill={g} /></g>}
        {m === 2 && <g fill={g}>{Array.from({length: 8}, (_, q) => <path key={q} d={`M0 ${-s * 0.18}C${-s * 0.24} ${-s * 0.42} ${-s * 0.16} ${-s * 0.76} 0 ${-s * 0.9}C${s * 0.16} ${-s * 0.76} ${s * 0.24} ${-s * 0.42} 0 ${-s * 0.18}Z`} transform={`rotate(${q * 45})`} opacity={q % 2 ? 0.65 : 1} />)}<circle r={s * 0.13} /></g>}
      </g>
      <path d={p} fill="url(#hl)" /><path d={cush(s * 0.94, f)} fill="none" stroke={l} strokeWidth={4} strokeDasharray="15 11" opacity={0.75} />
      <g stroke={d} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.55 * (1 - f)}><path d={`M${-s * 0.86} ${-s * 0.86}Q${-s * 0.5} ${-s * 0.6} ${-s * 0.4} ${-s * 0.36}M${s * 0.86} ${-s * 0.86}Q${s * 0.52} ${-s * 0.6} ${s * 0.44} ${-s * 0.4}M${-s * 0.86} ${s * 0.86}Q${-s * 0.5} ${s * 0.6} ${-s * 0.42} ${s * 0.44}M${s * 0.86} ${s * 0.86}Q${s * 0.5} ${s * 0.62} ${s * 0.4} ${s * 0.4}`} /></g>
    </g>
  );
};
export const M440MajlisCushions: React.FC = () => {
  const t = useT(), N = 7;
  const pf = (i: number) => { const p = 0.5 + 0.5 * wave(t, 2, 0.25 - i / N); return p * p * (3 - 2 * p); };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7dcc8" /><stop offset="1" stopColor="#eab79c" /></linearGradient>
          <linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8324c" /><stop offset="1" stopColor="#6d1a34" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d58f6c" /><stop offset="1" stopColor="#a85f4a" /></linearGradient>
          {COL.map((c, i) => <radialGradient key={i} id={`c${i}`} cx="0.36" cy="0.28" r="0.85"><stop offset="0" stopColor={c[1]} stopOpacity={0.75} /><stop offset="0.45" stopColor={c[0]} stopOpacity={0} /><stop offset="1" stopColor={c[2]} stopOpacity={0.95} /></radialGradient>)}
          <radialGradient id="hl" cx="0.34" cy="0.24" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity={0.42} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {[320, 960, 1600].map((x) => <g key={x}><path d={`M${x - 250} 720V330C${x - 250} 190 ${x - 110} 160 ${x} 74C${x + 110} 160 ${x + 250} 190 ${x + 250} 330V720Z`} fill="#fbe9da" /><path d={`M${x - 214} 720V338C${x - 214} 220 ${x - 94} 190 ${x} 116C${x + 94} 190 ${x + 214} 220 ${x + 214} 338V720Z`} fill="#f3cdb5" /></g>)}
        <path d={`M0 32H${W}`} stroke="#c2496a" strokeWidth={14} opacity={0.55} /><path d={Array.from({length: 25}, (_, i) => `M${i * 80} 40l40 34l40 -34`).join('')} stroke="#c2496a" strokeWidth={6} fill="none" opacity={0.4} />
        <rect y={905} width={W} height={175} fill="url(#fl)" />
        {/* tilam majlis */}
        <path d={`M-20 748H${W + 20}V930H-20Z`} fill="url(#st)" /><rect x={-20} y={728} width={W + 40} height={50} rx={24} fill="#c8506a" /><path d={`M0 740H${W}`} stroke="#ffb3bd" strokeWidth={7} opacity={0.6} /><path d={Array.from({length: 24}, (_, i) => `M${i * 84 + 10} 854l32 -34l32 34l-32 34Z`).join('')} fill="none" stroke="#f0b95a" strokeWidth={7} strokeLinejoin="round" /><path d={Array.from({length: 24}, (_, i) => `M${i * 84 + 34} 854l8 -9l8 9l-8 9Z`).join('')} fill="#f0b95a" /><path d={Array.from({length: 97}, (_, i) => `M${i * 20} 926v22`).join('')} stroke="#f0b95a" strokeWidth={7} strokeLinecap="round" />
        <path d={`M0 1010H${W}`} stroke="#8d4a3c" strokeWidth={4} opacity={0.4} />
        {/* kusyen belakang besar + depan kecil */}
        {Array.from({length: N}, (_, i) => { const f = pf(i), s = 118 * (0.88 + 0.16 * f), x = 960 + (i - 3) * 286; return <g key={i}><ellipse cx={x + 10} cy={738} rx={s * 1.05} ry={16} fill="#4a0f26" opacity={0.45} /><g transform={`translate(${x} ${732 - s - 16 * f}) rotate(${(i % 2 ? 1 : -1) * (5 - 3 * f)})`}><Cushion i={i} f={f} s={s} c={i % 5} m={i % 3} /></g></g>; })}
        {Array.from({length: N - 1}, (_, i) => { const f = pf(i + 3.5), s = 74 * (0.88 + 0.18 * f), x = 960 + (i - 2.5) * 286; return <g key={i}><ellipse cx={x + 6} cy={750} rx={s * 1.05} ry={12} fill="#4a0f26" opacity={0.4} /><g transform={`translate(${x} ${746 - s * 1.24 - 10 * f}) rotate(${45 + 4 * wave(t, 2, i / N)})`}><Cushion i={i} f={f} s={s * 0.86} c={(i + 3) % 5} m={(i + 1) % 3} /></g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
