import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kristal salji gergasi: cabang bercambah dari tengah ke hujung, kemudian surut; salji halus di belakang kaca beku. */
const cl = (x: number) => Math.min(1, Math.max(0, x)), ease = (x: number) => { const k = cl(x); return k * k * (3 - 2 * k); };
const Shard: React.FC<{l: number; w: number; g: number}> = ({l, w, g}) => (g < 0.01 ? null : <g><path d={`M0 0L${-w * g} ${-l * g * 0.24}L${-w * 0.62 * g} ${-l * g * 0.86}L0 ${-l * g}L0 0Z`} fill="url(#fa)" /><path d={`M0 0L${w * g} ${-l * g * 0.24}L${w * 0.62 * g} ${-l * g * 0.86}L0 ${-l * g}Z`} fill="url(#fb)" /><path d={`M0 0L${-w * g} ${-l * g * 0.24}L${-w * 0.62 * g} ${-l * g * 0.86}L0 ${-l * g}L${w * 0.62 * g} ${-l * g * 0.86}L${w * g} ${-l * g * 0.24}ZM0 0V${-l * g}`} fill="none" stroke="#fff" strokeWidth={2.4} strokeOpacity={0.85} strokeLinejoin="round" /></g>);
const Arm: React.FC<{e: number; R: number}> = ({e, R}) => {
  const g = ease(e / 0.72), B: [number, number, number][] = [[0.28, 96, 11], [0.44, 168, 15], [0.6, 138, 13], [0.75, 92, 11], [0.87, 52, 8]];
  return <g><Shard l={R} w={17} g={0.12 + 0.88 * g} />{B.map(([u, l, w], i) => { const q = ease((e - u * 0.66) / 0.34), y = -R * u; return [-1, 1].map((s) => <g key={`${i}${s}`} transform={`translate(0 ${y}) rotate(${s * 60})`}><Shard l={l} w={w} g={q} />{i > 0 && i < 4 && [0.42, 0.7].map((v) => [-1, 1].map((z) => <g key={`${v}${z}`} transform={`translate(0 ${-l * v * q}) rotate(${z * 60})`}><Shard l={l * 0.3} w={6} g={ease((q - v) / (1 - v))} /></g>))}</g>); })}
    <g transform={`translate(0 ${-R * (0.12 + 0.88 * g)})`}>{[-1, 0, 1].map((s) => <g key={s} transform={`rotate(${s * 60})`}><Shard l={s ? 46 : 58} w={12} g={ease((e - 0.74) / 0.26)} /></g>)}</g></g>;
};
export const M340SnowflakeGrowth: React.FC = () => {
  const t = useT(), e = 0.62 + 0.38 * Math.cos(TAU * t), r = mulberry32(12), rot = 60 * t;
  const fern = (x: number, y: number, a: number, s: number, i: number) => <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke="#e9f8ff" strokeLinecap="round" fill="none"><path d="M0 0Q20 -140 6 -300" strokeWidth={5} />{Array.from({length: 15}, (_, k) => { const u = k / 15, l = 92 * (1 - u) + 12; return <g key={k} transform={`translate(${26 * u * (1 - u) * 2.4 + 6 * u} ${-20 - 270 * u})`}>{[-1, 1].map((q) => <g key={q}><path d={`M0 0Q${q * l * 0.5} ${-l * 0.24} ${q * l} ${-l * 0.72}`} strokeWidth={3} />{[0.4, 0.66].map((v) => <path key={v} d={`M${q * l * v} ${-l * v * 0.46}l${q * 4} -20M${q * l * v} ${-l * v * 0.46}l${q * 20} -3`} strokeWidth={2} />)}</g>)}</g>; })}</g>;
  return (
    <AbsoluteFill style={{background: '#0d3563'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.5" r="0.75"><stop offset="0" stopColor="#7fc4ea" /><stop offset="0.4" stopColor="#3a86c4" /><stop offset="1" stopColor="#0a2a58" /></radialGradient>
          <linearGradient id="fa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity="0.96" /><stop offset="1" stopColor="#a9dcf5" stopOpacity="0.85" /></linearGradient><linearGradient id="fb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#bfe6fa" stopOpacity="0.9" /><stop offset="1" stopColor="#4f9ad6" stopOpacity="0.85" /></linearGradient>
          <radialGradient id="ha"><stop offset="0" stopColor="#eafaff" stopOpacity="0.8" /><stop offset="1" stopColor="#bfe6fa" stopOpacity="0" /></radialGradient>
          <radialGradient id="bk"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="0.8" stopColor="#dff4ff" stopOpacity="0.3" /><stop offset="1" stopColor="#dff4ff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* bokeh + salji */}
        {Array.from({length: 18}, (_, i) => <circle key={i} cx={r() * W + wave(t, 1, r()) * 30} cy={r() * H + wave(t, 1, r()) * 24} r={40 + r() * 100} fill={i % 4 ? 'url(#bk)' : 'url(#ha)'} opacity={0.22 + 0.12 * wave(t, 1, r())} />)}
        {Array.from({length: 90}, (_, i) => { const u = (r() + t * (1 + (i % 2))) % 1, x = r() * W + wave(u, 1, r()) * 50, s = 2 + r() * 5; return <circle key={i} cx={x} cy={-20 + u * (H + 40)} r={s} fill="#fff" opacity={0.35 + 0.35 * r()} />; })}
        {/* bunga fros di tepi */}
        <g opacity={0.62}>{[[-10, 1090, 34, 1.25], [170, 1100, 10, 1], [360, 1110, -14, 0.72], [-20, 760, 74, 1], [-20, 470, 96, 0.7], [1930, 1090, -34, 1.25], [1750, 1100, -10, 1.02], [1560, 1110, 16, 0.7], [1940, 760, -76, 1], [1940, 450, -98, 0.72], [-10, -10, 140, 1.05], [220, -20, 168, 0.74], [1930, -10, -140, 1.05], [1700, -20, -168, 0.74]].map(([x, y, a, s], i) => fern(x, y, a, s, i))}</g>
        <circle cx={960} cy={540} r={470 + 40 * e} fill="url(#ha)" opacity={0.35 + 0.35 * e} />
        {/* kristal */}
        <g transform={`translate(960 540) rotate(${rot})`}>
          {Array.from({length: 6}, (_, i) => <g key={i} transform={`rotate(${i * 60})`}><Arm e={e} R={455} /></g>)}
          {[[150, 0.55, 'url(#fb)'], [112, 0.75, 'url(#fa)'], [66, 0.9, '#fff']].map(([R, k, f], i) => { const q = (R as number) * ((k as number) + (1 - (k as number)) * e), h = Array.from({length: 6}, (_, j) => { const a = (j / 6) * TAU + (i % 2 ? TAU / 12 : 0); return `${(q * Math.sin(a)).toFixed(1)} ${(-q * Math.cos(a)).toFixed(1)}`; }).join('L'); return <path key={i} d={`M${h}Z`} fill={f as string} stroke="#fff" strokeWidth={4} strokeLinejoin="round" opacity={0.95} />; })}
          {/* bintang bersudut di tengah */}
          <path d={Array.from({length: 24}, (_, i) => { const a = (i / 24) * TAU, q = i % 2 ? 26 : i % 4 ? 40 : 54; return `${i ? 'L' : 'M'}${(q * Math.sin(a)).toFixed(1)} ${(-q * Math.cos(a)).toFixed(1)}`; }).join('') + 'Z'} fill="#3a86c4" opacity={0.85} />
          {Array.from({length: 36}, (_, i) => { const a = (i / 6) * TAU, R = 120 + Math.floor(i / 6) * 62, o = Math.max(0, wave(t, 3, -R / 500)) ** 3 * ease((e - R / 700) * 3); return <circle key={i} cx={R * Math.sin(a)} cy={-R * Math.cos(a)} r={7} fill="#fff" opacity={o} />; })}
        </g>
        {Array.from({length: 12}, (_, i) => { const a = (i / 12) * TAU + 0.4, R = 300 + ((i * 83) % 330), s = (8 + (i % 3) * 7) * Math.max(0, wave(t, 2, i * 0.17)); return <path key={i} transform={`translate(${960 + R * 1.3 * Math.cos(a)} ${540 + R * 0.8 * Math.sin(a)})`} d={`M0 ${-s * 2.4}L${s * 0.3} ${-s * 0.3}L${s * 2.4} 0L${s * 0.3} ${s * 0.3}L0 ${s * 2.4}L${-s * 0.3} ${s * 0.3}L${-s * 2.4} 0L${-s * 0.3} ${-s * 0.3}Z`} fill="#fff" />; })}
      </svg>
    </AbsoluteFill>
  );
};
